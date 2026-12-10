<?php
if (!defined('_ECRIRE_INC_VERSION')) return;

/**
 * Background job (SPIP job queue), queued by recherche.json: add one batch of articles
 * to the index, then queue itself again until the index is complete.
 */
function recherche_index_tache() {
	include_spip('inc/texte'); // propre()
	include_fichiers_fonctions(); // mes_fonctions.php: get_tags(), url_tag()
	try {
		$complete = recherche_generer_index_minisearch();
	} catch (Throwable $e) {
		spip_log('Search index refresh failed: ' . $e->getMessage(), 'recherche' . _LOG_ERREUR);
		return 0;
	}
	if ($complete === false) {
		// A future date: with $time = 0, SPIP would count the running job as a duplicate.
		job_queue_add('recherche_index_tache', 'Index de recherche', [], 'recherche.json_fonctions', true, time() + 1);
	}
	return 1;
}

/**
 * Add one batch of published articles to the MiniSearch index.
 *
 * @return bool|null true when the index is complete, false when batches remain,
 *     null when another process holds the lock.
 */
function recherche_generer_index_minisearch() {
	if (function_exists('ini_set')) {
		@ini_set('memory_limit', '256M');
	}
	if (function_exists('set_time_limit')) {
		@set_time_limit(120);
	}
	$stateFile = _DIR_TMP . 'recherche_index_state.json';
	$indexFile = _DIR_TMP . 'recherche_index_full.json';
	$lock = fopen($stateFile . '.lock', 'c');
	if (!$lock) {
		throw new RuntimeException('Cannot open the search index lock file');
	}
	if (!flock($lock, LOCK_EX | LOCK_NB)) {
		fclose($lock);
		return null;
	}

	try {
		$sourceModif = (string)($GLOBALS['meta']['derniere_modif'] ?? '');
		$state = is_readable($stateFile)
			? json_decode((string)file_get_contents($stateFile), true)
			: null;
		if (
			!is_array($state)
			|| ($state['version'] ?? null) !== 5
			|| ($state['sourceModif'] ?? null) !== $sourceModif
		) {
			$state = recherche_index_nouvel_etat($sourceModif);
		}
		$state['tagsLastId'] = (int)($state['tagsLastId'] ?? 0);
		$state['tagsComplete'] = (bool)($state['tagsComplete'] ?? false);
		if ($state['complete'] && $state['tagsComplete'] && is_readable($indexFile)) {
			recherche_index_marquer_complet($sourceModif);
			return true;
		}

		$batchSize = 30;
		$rows = sql_allfetsel(
			"id_article, titre, date, lang, CONCAT_WS(' ', NULLIF(surtitre, ''), NULLIF(soustitre, ''), NULLIF(descriptif, ''), NULLIF(chapo, ''), NULLIF(texte, '')) AS texte",
			'spip_articles',
			"statut='publie' AND id_article > " . intval($state['lastId']),
			'id_article',
			'',
			'0,' . $batchSize
		);
		if (!is_array($rows)) {
			throw new RuntimeException('Could not read published articles for search indexing');
		}

		$articleIds = array_map(static fn($row) => (int)$row['id_article'], $rows);
		$urlRows = $articleIds
			? sql_allfetsel(
				'id_objet, url',
				'spip_urls',
				"type='article' AND url IS NOT NULL AND " . sql_in('id_objet', $articleIds)
			)
			: [];
		$urlMap = [];
		foreach ($urlRows as $urlRow) {
			$urlMap[(int)$urlRow['id_objet']] = $urlRow['url'];
		}
		$authorRows = $articleIds
			? sql_allfetsel(
				'l.id_objet, a.nom',
				'spip_auteurs_liens AS l LEFT JOIN spip_auteurs AS a ON a.id_auteur=l.id_auteur',
				"l.objet='article' AND " . sql_in('l.id_objet', $articleIds),
				'l.id_auteur'
			)
			: [];
		$authorMap = [];
		foreach ($authorRows as $authorRow) {
			$name = trim((string)($authorRow['nom'] ?? ''));
			if ($name !== '' && !str_starts_with($name, '@')) {
				$authorMap[(int)$authorRow['id_objet']][] = $name;
			}
		}

		foreach ($rows as $row) {
			$articleId = (int)$row['id_article'];
			$state['lastId'] = $articleId;
			if (isset($state['indexedArticleIds'][$articleId])) {
				continue;
			}

			$shortId = $state['documentCount'];
			$title = recherche_index_nettoyer_titre((string)($row['titre'] ?? ''));
			$rawText = (string)($row['texte'] ?? '');
			if (function_exists('propre')) {
				$rawText = propre($rawText);
			}
			$text = recherche_index_nettoyer_texte($rawText);
			$url = (string)($urlMap[$articleId] ?? '');
			if ($url !== '' && !preg_match('~^https?://~i', $url)) {
				$url = '/' . ltrim($url, '/');
			}

			$state['documentIds'][$shortId] = $articleId;
			$state['indexedArticleIds'][$articleId] = true;
			$state['storedFields'][$shortId] = [
				'titre' => $title,
				'url' => $url,
				'auteur' => implode(', ', array_unique($authorMap[$articleId] ?? [])),
				'date' => (string)($row['date'] ?? ''),
				'lang' => (string)($row['lang'] ?? 'fr'),
				'extrait' => recherche_index_extraire_extrait($text),
				'tags' => recherche_index_extraire_tags($title . ' ' . $rawText),
			];
			recherche_index_indexer_champ($state, $shortId, 0, $title);
			recherche_index_indexer_champ($state, $shortId, 1, $text);
			$state['documentCount']++;
		}

		if (!$state['tagsComplete']) {
			$tagRows = sql_allfetsel(
				"id_article, titre, CONCAT_WS(' ', NULLIF(surtitre, ''), NULLIF(soustitre, ''), NULLIF(descriptif, ''), NULLIF(chapo, ''), NULLIF(texte, '')) AS texte",
				'spip_articles',
				"statut='publie' AND id_article > " . $state['tagsLastId'],
				'id_article',
				'',
				'0,' . $batchSize
			);
			if (!is_array($tagRows)) {
				throw new RuntimeException('Could not read article tags for the search index');
			}
			$shortIdByArticle = array_flip($state['documentIds']);
			foreach ($tagRows as $tagRow) {
				$articleId = (int)$tagRow['id_article'];
				$state['tagsLastId'] = $articleId;
				if (isset($shortIdByArticle[$articleId])) {
					$shortId = $shortIdByArticle[$articleId];
					$state['storedFields'][$shortId]['tags'] = recherche_index_extraire_tags(
						(string)($tagRow['titre'] ?? '') . ' ' . (string)($tagRow['texte'] ?? '')
					);
				}
			}
			if (count($tagRows) < $batchSize) {
				$state['tagsComplete'] = true;
			}
		}

		if (count($rows) < $batchSize) {
			$state['complete'] = true;
		}
		$complete = $state['complete'] && $state['tagsComplete'];
		recherche_ecrire_json_atomique($stateFile, $state);
		// While rebuilding, keep serving the previous complete index, if there is one.
		if ($complete || !isset($GLOBALS['meta']['recherche_index']) || !is_readable($indexFile)) {
			recherche_index_ecrire_json($indexFile, $state);
		}
		if ($complete) {
			recherche_index_marquer_complet($sourceModif);
		}
		return $complete;
	} finally {
		flock($lock, LOCK_UN);
		fclose($lock);
	}
}

/** Record which site version the served index reflects (read by recherche.json). */
function recherche_index_marquer_complet($sourceModif) {
	include_spip('inc/meta');
	ecrire_meta('recherche_index', $sourceModif, 'non');
}

function recherche_index_nouvel_etat($sourceModif) {
	return [
		'version' => 5,
		'sourceModif' => $sourceModif,
		'lastId' => 0,
		'complete' => false,
		'tagsLastId' => 0,
		'tagsComplete' => false,
		'documentCount' => 0,
		'documentIds' => [],
		'indexedArticleIds' => [],
		'fieldLengths' => [],
		'storedFields' => [],
		'fieldLengthSums' => [0, 0],
		'termIndex' => [],
	];
}

/** Import the previously served 100-document index as the starting point. */
function recherche_index_importer_base($state, $base) {
	$state['documentCount'] = (int)($base['documentCount'] ?? 0);
	$state['lastId'] = 0;
	foreach ($base['documentIds'] ?? [] as $shortId => $articleId) {
		$articleId = (int)$articleId;
		$state['documentIds'][$shortId] = $articleId;
		$state['indexedArticleIds'][$articleId] = true;
		$stored = $base['storedFields'][$shortId] ?? [];
		$stored['titre'] = recherche_index_nettoyer_titre((string)($stored['titre'] ?? ''));
		$state['storedFields'][$shortId] = $stored;
		$state['fieldLengths'][$shortId] = $base['fieldLength'][$shortId] ?? [0, 0];
		$state['fieldLengthSums'][0] += (int)($state['fieldLengths'][$shortId][0] ?? 0);
		$state['fieldLengthSums'][1] += (int)($state['fieldLengths'][$shortId][1] ?? 0);
	}

	// Keep the body terms, then rebuild title terms from cleaned titles.
	foreach ($base['index'] ?? [] as [$term, $fields]) {
		if (isset($fields[1])) {
			$state['termIndex'][$term][1] = $fields[1];
		}
	}
	foreach ($state['storedFields'] as $shortId => $stored) {
		$state['fieldLengths'][$shortId][0] = 0;
		$state['fieldLengthSums'][0] -= (int)($base['fieldLength'][$shortId][0] ?? 0);
		recherche_index_indexer_champ($state, (int)$shortId, 0, (string)$stored['titre']);
	}
	return $state;
}

function recherche_index_indexer_champ(&$state, $shortId, $fieldId, $value) {
	$tokens = preg_split('/[\\n\\r\\p{Z}\\p{P}]+/u', $value);
	if ($tokens === false) $tokens = [];
	$state['fieldLengths'][$shortId][$fieldId] = count(array_unique($tokens));
	$state['fieldLengthSums'][$fieldId] += $state['fieldLengths'][$shortId][$fieldId];
	foreach ($tokens as $token) {
		$term = recherche_index_normaliser_terme($token);
		if ($term === '') continue;
		if (!isset($state['termIndex'][$term][$fieldId][$shortId])) {
			$state['termIndex'][$term][$fieldId][$shortId] = 0;
		}
		$state['termIndex'][$term][$fieldId][$shortId]++;
	}
}

function recherche_index_ecrire_json($path, $state) {
	$averageFieldLength = [0, 0];
	if ($state['documentCount'] > 0) {
		$averageFieldLength = array_map(
			static fn($length) => $length / $state['documentCount'],
			$state['fieldLengthSums']
		);
	}
	$flags = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE;
	$tempFile = $path . '.' . getmypid() . '.tmp';
	$output = fopen($tempFile, 'wb');
	if (!$output) {
		throw new RuntimeException('Could not open the serialized search index');
	}

	$metadata = [
		'documentCount' => $state['documentCount'],
		'nextId' => $state['documentCount'],
		'documentIds' => (object)$state['documentIds'],
		'fieldIds' => (object)['titre' => 0, 'texte' => 1],
		'fieldLength' => (object)$state['fieldLengths'],
		'averageFieldLength' => $averageFieldLength,
		'storedFields' => (object)$state['storedFields'],
		'dirtCount' => 0,
	];
	$first = true;
	fwrite($output, '{');
	foreach ($metadata as $key => $value) {
		if (!$first) fwrite($output, ',');
		$first = false;
		fwrite($output, json_encode((string)$key) . ':' . json_encode($value, $flags));
	}
	fwrite($output, ',"index":[');
	$first = true;
	foreach ($state['termIndex'] as $term => $fields) {
		$fieldData = [];
		foreach ($fields as $fieldId => $frequencies) {
			$fieldData[$fieldId] = (object)$frequencies;
		}
		$entry = json_encode([(string)$term, (object)$fieldData], $flags);
		if ($entry === false) {
			fclose($output);
			throw new RuntimeException('Could not serialize a search term');
		}
		if (!$first) fwrite($output, ',');
		$first = false;
		fwrite($output, $entry);
	}
	fwrite($output, '],"serializationVersion":2}');
	fclose($output);
	if (!rename($tempFile, $path)) {
		throw new RuntimeException('Could not publish the serialized search index');
	}
}

function recherche_index_nettoyer_titre($title) {
	$title = mb_scrub($title, 'UTF-8');
	if (function_exists('extraire_multi')) {
		$title = extraire_multi($title);
	}
	$title = preg_replace('~<[^>]*>~u', ' ', $title) ?? $title;
	$title = html_entity_decode($title, ENT_QUOTES | ENT_HTML5, 'UTF-8');
	$title = str_replace('~', ' ', $title);
	return trim(preg_replace('/\\s+/u', ' ', $title) ?? $title);
}

function recherche_index_extraire_extrait($text) {
	if (function_exists('mb_substr')) {
		return mb_substr($text, 0, 110, 'UTF-8') . (mb_strlen($text, 'UTF-8') > 110 ? '…' : '');
	}
	return substr($text, 0, 110) . (strlen($text) > 110 ? '…' : '');
}

function recherche_index_extraire_tags($text) {
	if (!function_exists('get_tags') || !function_exists('url_tag')) {
		return [];
	}
	$tags = get_tags($text);
	if (!$tags) {
		return [];
	}
	$result = [];
	foreach (array_unique($tags) as $tag) {
		$tag = trim((string)$tag);
		if ($tag !== '') {
			$result[] = ['label' => $tag, 'url' => url_tag($tag)];
		}
	}
	return $result;
}

function recherche_index_nettoyer_texte($text) {
	$text = mb_scrub($text, 'UTF-8');
	$text = preg_replace(',\\<(img|doc|emb|image|video|audio|son|text|carte|map)\\d+[^>]*\\>,i', ' ', $text) ?? $text;
	$text = preg_replace(',\\<(code|cadre|math|script|style)\\b.*?\\</\\1\\>,is', ' ', $text) ?? $text;
	$text = preg_replace('~<br\\b[^>]*>~i', ' ', $text) ?? $text;
	$text = preg_replace(',\\[([^\\[\\]]*?)-\\>[^\\]]*\\],', '$1', $text) ?? $text;
	$text = preg_replace('~\\[[a-z]{2,3}(_[a-z]+)?\\]~i', ' ', $text) ?? $text;
	$text = str_replace(['{{{', '}}}', '{{', '}}', '{', '}', '[[', ']]', '|', '~'], ' ', $text);
	$text = preg_replace(',^\\s*-[*#]*\\s*,m', ' ', $text) ?? $text;
	$text = html_entity_decode(supprimer_tags($text), ENT_QUOTES | ENT_HTML5, 'UTF-8');
	return trim(preg_replace(',\\s+,u', ' ', $text) ?? $text);
}

function recherche_index_normaliser_terme($term) {
	if (class_exists('Normalizer')) {
		$term = Normalizer::normalize($term, Normalizer::FORM_D) ?: $term;
	}
	$term = preg_replace('/\\p{M}/u', '', $term) ?? $term;
	return mb_strtolower($term, 'UTF-8');
}

function recherche_ecrire_json_atomique($path, $data) {
	$json = json_encode(
		$data,
		JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE
	);
	if ($json === false) {
		throw new RuntimeException('Could not serialize the search index: ' . json_last_error_msg());
	}
	$tempFile = $path . '.' . getmypid() . '.tmp';
	if (file_put_contents($tempFile, $json, LOCK_EX) === false || !rename($tempFile, $path)) {
		throw new RuntimeException('Could not write the search index file');
	}
}

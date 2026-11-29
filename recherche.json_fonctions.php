<?php
if (!defined('_ECRIRE_INC_VERSION')) return;

/**
 * Advance a MiniSearch 7.2 rebuild by one batch. The previous complete index
 * stays available until the new one has been fully built.
 */
function recherche_generer_index_minisearch() {
	$stateFile = _DIR_TMP . 'recherche_index_state.json';
	$indexFile = _DIR_TMP . 'recherche_index_full.json';
	$lock = fopen($stateFile . '.lock', 'c');
	if (!$lock) {
		throw new RuntimeException('Cannot open the search index lock file');
	}
	if (!flock($lock, LOCK_EX | LOCK_NB)) {
		fclose($lock);
		return;
	}

	try {
		$version = 1;
		$sourceModif = (string)($GLOBALS['meta']['derniere_modif'] ?? '');
		$state = is_readable($stateFile)
			? json_decode((string)file_get_contents($stateFile), true)
			: null;
		if (
			!is_array($state)
			|| ($state['version'] ?? null) !== $version
			|| ($state['sourceModif'] ?? null) !== $sourceModif
		) {
			$state = [
				'version' => $version,
				'sourceModif' => $sourceModif,
				'lastId' => 0,
				'complete' => false,
				'documentCount' => 0,
				'documentIds' => [],
				'fieldLengths' => [],
				'storedFields' => [],
				'fieldLengthSums' => [0, 0],
				'termIndex' => [],
			];
		}
		if ($state['complete']) {
			return;
		}

		$batchSize = 100;
		$rows = sql_allfetsel(
			"id_article, titre, CONCAT_WS(' ', NULLIF(surtitre, ''), NULLIF(soustitre, ''), NULLIF(descriptif, ''), NULLIF(chapo, ''), NULLIF(texte, '')) AS texte",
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

		foreach ($rows as $row) {
			$shortId = $state['documentCount'];
			$articleId = (int)$row['id_article'];
			$title = mb_scrub((string)($row['titre'] ?? ''), 'UTF-8');
			$text = mb_scrub((string)($row['texte'] ?? ''), 'UTF-8');
			$text = preg_replace(',\\<(img|doc|emb|image|video|audio|son|text|carte|map)\\d+[^>]*\\>,i', ' ', $text) ?? $text;
			$text = preg_replace(',\\<(code|cadre|math|script|style)\\b.*?\\</\\1\\>,is', ' ', $text) ?? $text;
			$text = preg_replace(',\\[([^\\[\\]]*?)-\\>[^\\]]*\\],', '$1', $text) ?? $text;
			$text = preg_replace('~\\[[a-z]{2,3}(_[a-z]+)?\\]~i', ' ', $text) ?? $text;
			$text = str_replace(['{{{', '}}}', '{{', '}}', '{', '}', '[[', ']]', '|', '~'], ' ', $text);
			$text = preg_replace(',^\\s*-[*#]*\\s*,m', ' ', $text) ?? $text;
			$text = html_entity_decode(supprimer_tags($text), ENT_QUOTES | ENT_HTML5, 'UTF-8');
			$text = trim(preg_replace(',\\s+,u', ' ', $text) ?? $text);

			$url = (string)($urlMap[$articleId] ?? '');
			if ($url !== '' && !preg_match('~^https?://~i', $url)) {
				$url = '/' . ltrim($url, '/');
			}
			$state['documentIds'][$shortId] = $articleId;
			$state['storedFields'][$shortId] = ['titre' => $title, 'url' => $url];

			foreach ([$title, $text] as $fieldId => $value) {
				$tokens = preg_split('/[\\n\\r\\p{Z}\\p{P}]+/u', $value);
				if ($tokens === false) $tokens = [];
				$uniqueTerms = count(array_unique($tokens));
				$state['fieldLengths'][$shortId][$fieldId] = $uniqueTerms;
				$state['fieldLengthSums'][$fieldId] += $uniqueTerms;
				foreach ($tokens as $token) {
					$term = recherche_index_normaliser_terme($token);
					if ($term === '') continue;
					if (!isset($state['termIndex'][$term][$fieldId][$shortId])) {
						$state['termIndex'][$term][$fieldId][$shortId] = 0;
					}
					$state['termIndex'][$term][$fieldId][$shortId]++;
				}
			}
			$state['documentCount']++;
			$state['lastId'] = $articleId;
		}

		if (count($rows) < $batchSize) {
			$state['complete'] = true;
		}
		recherche_ecrire_json_atomique($stateFile, $state);

		if ($state['complete']) {
			$averageFieldLength = [0, 0];
			if ($state['documentCount'] > 0) {
				$averageFieldLength = array_map(
					static fn($length) => $length / $state['documentCount'],
					$state['fieldLengthSums']
				);
			}

			$serializedTerms = [];
			foreach ($state['termIndex'] as $term => $fields) {
				$fieldData = [];
				foreach ($fields as $fieldId => $frequencies) {
					$fieldData[$fieldId] = (object)$frequencies;
				}
				$serializedTerms[] = [(string)$term, (object)$fieldData];
			}

			$serialized = [
				'documentCount' => $state['documentCount'],
				'nextId' => $state['documentCount'],
				'documentIds' => (object)$state['documentIds'],
				'fieldIds' => (object)['titre' => 0, 'texte' => 1],
				'fieldLength' => (object)$state['fieldLengths'],
				'averageFieldLength' => $averageFieldLength,
				'storedFields' => (object)$state['storedFields'],
				'dirtCount' => 0,
				'index' => $serializedTerms,
				'serializationVersion' => 2,
			];
			recherche_ecrire_json_atomique($indexFile, $serialized);
		}
	} finally {
		flock($lock, LOCK_UN);
		fclose($lock);
	}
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

function recherche_index_normaliser_terme($term) {
	if (class_exists('Normalizer')) {
		$term = Normalizer::normalize($term, Normalizer::FORM_D) ?: $term;
	}
	$term = preg_replace('/\\p{M}/u', '', $term) ?? $term;
	return mb_strtolower($term, 'UTF-8');
}

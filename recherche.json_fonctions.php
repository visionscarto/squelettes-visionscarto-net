<?php
if (!defined('_ECRIRE_INC_VERSION')) return;

/**
 * Build a MiniSearch 7.2 serialized test index for 100 published articles.
 */
function recherche_generer_index_minisearch() {
	if (function_exists('set_time_limit')) {
		set_time_limit(120);
	}
	$cacheFile = _DIR_TMP . 'recherche_index_100.json';
	if (is_file($cacheFile) && filemtime($cacheFile) >= time() - 86400) {
		$cached = json_decode((string)file_get_contents($cacheFile), true);
		if (($cached['serializationVersion'] ?? null) === 2 && isset($cached['index'])) {
			return;
		}
	}
	$rows = sql_allfetsel(
		"id_article, titre, CONCAT_WS(' ', NULLIF(surtitre, ''), NULLIF(soustitre, ''), NULLIF(descriptif, ''), NULLIF(chapo, ''), NULLIF(texte, '')) AS texte",
		'spip_articles',
		"statut='publie'",
		'date_modif DESC, id_article DESC',
		'',
		'0,100'
	);
	$articleIds = array_map(static fn($row) => (int)$row['id_article'], $rows);
	$urlRows = $articleIds
		? sql_allfetsel('id_objet, url', 'spip_urls', "type='article' AND url IS NOT NULL AND " . sql_in('id_objet', $articleIds))
		: [];
	$urlMap = [];
	foreach ($urlRows as $urlRow) {
		$urlMap[(int)$urlRow['id_objet']] = $urlRow['url'];
	}

	$documentIds = [];
	$fieldLengths = [];
	$storedFields = [];
	$index = [];
	$averageFieldLength = [0, 0];
	$documentCount = 0;
	$siteUrl = rtrim($GLOBALS['meta']['adresse_site'] ?? '', '/');

	foreach ($rows as $row) {
		$shortId = $documentCount++;
		$articleId = (int)$row['id_article'];
		$title = (string)($row['titre'] ?? '');
		$text = (string)($row['texte'] ?? '');
		$text = preg_replace(',\\<(img|doc|emb|image|video|audio|son|text|carte|map)\\d+[^>]*\\>,i', ' ', $text);
		$text = preg_replace(',\\<(code|cadre|math|script|style)\\b.*?\\</\\1\\>,is', ' ', $text);
		$text = preg_replace(',\\[([^\\[\\]]*?)-\\>[^\\]]*\\],', '$1', $text);
		$text = preg_replace('~\\[[a-z]{2,3}(_[a-z]+)?\\]~i', ' ', $text);
		$text = str_replace(['{{{', '}}}', '{{', '}}', '{', '}', '[[', ']]', '|', '~'], ' ', $text);
		$text = preg_replace(',^\\s*-[*#]*\\s*,m', ' ', $text);
		$text = html_entity_decode(supprimer_tags($text), ENT_QUOTES | ENT_HTML5, 'UTF-8');
		$text = trim(preg_replace(',\\s+,u', ' ', $text));
		$url = $urlMap[$articleId] ?? '';
		if ($url !== '' && !preg_match('~^https?://~i', $url)) {
			$url = $siteUrl . '/' . ltrim($url, '/');
		}
		$documentIds[$shortId] = $articleId;
		$storedFields[$shortId] = ['titre' => $title, 'url' => $url];

		foreach ([$title, $text] as $fieldId => $value) {
			$tokens = preg_split('/[\\n\\r\\p{Z}\\p{P}]+/u', $value);
			if ($tokens === false) $tokens = [];
			$uniqueTerms = count(array_unique($tokens));
			$fieldLengths[$shortId][$fieldId] = $uniqueTerms;
			$averageFieldLength[$fieldId] += $uniqueTerms;
			foreach ($tokens as $token) {
				$term = recherche_index_normaliser_terme($token);
				if ($term === '') continue;
				if (!isset($index[$term][$fieldId][$shortId])) {
					$index[$term][$fieldId][$shortId] = 0;
				}
				$index[$term][$fieldId][$shortId]++;
			}
		}
	}

	if ($documentCount > 0) {
		$averageFieldLength = array_map(
			static fn($length) => $length / $documentCount,
			$averageFieldLength
		);
	}

	$serializedTerms = [];
	foreach ($index as $term => $fields) {
		$fieldData = [];
		foreach ($fields as $fieldId => $frequencies) {
			$fieldData[$fieldId] = (object)$frequencies;
		}
		$serializedTerms[] = [(string)$term, (object)$fieldData];
	}

	$serialized = [
		'documentCount' => $documentCount,
		'nextId' => $documentCount,
		'documentIds' => (object)$documentIds,
		'fieldIds' => (object)['titre' => 0, 'texte' => 1],
		'fieldLength' => (object)$fieldLengths,
		'averageFieldLength' => $averageFieldLength,
		'storedFields' => (object)$storedFields,
		'dirtCount' => 0,
		'index' => $serializedTerms,
		'serializationVersion' => 2,
	];

	file_put_contents($cacheFile, json_encode($serialized, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
}

function recherche_index_normaliser_terme($term) {
	if (class_exists('Normalizer')) {
		$term = Normalizer::normalize($term, Normalizer::FORM_D) ?: $term;
	}
	$term = preg_replace('/\\p{M}/u', '', $term);
	return mb_strtolower($term, 'UTF-8');
}

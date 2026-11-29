<?php
if (!defined('_ECRIRE_INC_VERSION')) return;

/**
 * Incrementally generate or update the static search index file `recherche_index.json`.
 * This can be called from the SPIP squelette before serving the JSON endpoint.
 */
function recherche_incremental_index() {
    // Path to the static JSON file (site root)
    $cacheFile = _DIR_RACINE . 'recherche_index.json';
    $existingData = [];
    $byId = [];
    $lastCacheMod = null;
    if (is_file($cacheFile)) {
        $json = file_get_contents($cacheFile);
        $existingData = json_decode($json, true) ?? [];
        foreach ($existingData['articles'] ?? [] as $item) {
            $byId[$item['id']] = $item;
            // keep the most recent modification date we saw
            if (!empty($item['date_modif']) && ($lastCacheMod === null || $item['date_modif'] > $lastCacheMod)) {
                $lastCacheMod = $item['date_modif'];
            }
        }
    }

    // Build a WHERE clause to fetch only newer/changed articles
    $where = "statut='publie'";
    if ($lastCacheMod) {
        $where .= " AND date_modif > " . sql_quote($lastCacheMod);
    }

    $rows = sql_allfetsel('id_article, texte, titre, date_modif', 'spip_articles', $where);
    foreach ($rows as $row) {
        $id = (int)$row['id_article'];
        // Build URL (first URL of type article for this id)
        $urlRow = sql_fetsel('url', 'spip_urls', "type='article' AND id_objet=$id AND url IS NOT NULL ORDER BY id_url LIMIT 1");
        $url = $urlRow ? $urlRow['url'] : '';
        // Compute searchable text – same logic as texte_recherche()
        $texte = (string)$row['texte'];
        $texte = preg_replace(',\<(img|doc|emb|image|video|audio|son|text|carte|map)\d+[^>]*\>,i', ' ', $texte);
        $texte = preg_replace(',\<(code|cadre|math|script|style)\b.*?\</\1\>,is', ' ', $texte);
        $texte = preg_replace(',\[([^\[\]]*?)-\>[^\]]*\],', '$1', $texte);
        $texte = preg_replace('~\[[a-z]{2,3}(_[a-z]+)?\]~i', ' ', $texte);
        $texte = str_replace(['{{{', '}}}', '{{', '}}', '{', '}', '[[', ']]', '|', '~'], ' ', $texte);
        $texte = preg_replace(',^\s*-[*#]*\s*,m', ' ', $texte);
        $texte = html_entity_decode(supprimer_tags($texte), ENT_QUOTES | ENT_HTML5, 'UTF-8');
        $texte = trim(preg_replace(',\s+,u', ' ', $texte));
        $texte = mb_substr($texte, 0, 3000);

        $byId[$id] = [
            'id' => $id,
            'url' => $url,
            'titre' => $row['titre'] ?? '',
            'texte' => $texte,
            'bloc' => '', // keep empty – UI can generate later
            'date_modif' => $row['date_modif'],
        ];
    }

    // Assemble final data structure
    $data = [
        'modif' => $GLOBALS['meta']['derniere_modif'] ?? '',
        'articles' => array_values($byId),
    ];

    // Write (atomically) to the cache file
    file_put_contents($cacheFile, json_encode($data, JSON_UNESCAPED_UNICODE|JSON_PRETTY_PRINT));
}
?>
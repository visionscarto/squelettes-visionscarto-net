<?php

// Les squelettes publics utilisent ces fonctions. Les charger explicitement si le cache
// de fonctions des plugins ne les a pas encore enregistrées (notamment après un déploiement).
if (defined('_DIR_PLUGIN_IMAGES') && function_exists('include_spip') && empty($GLOBALS['spip_matrice']['couleur_extraire'])) {
	include_spip('images_fonctions');
}
if (defined('_DIR_PLUGIN_METASPLUS') && function_exists('include_spip') && !function_exists('metasplus_identifier_contexte')) {
	include_spip('metasplus_fonctions');
}

#$a = debug_backtrace();
#var_dump($a);exit;
#var_dump($GLOBALS['meta']);exit;


/*
 *  Extraits de seenthis, pour gestion des tags et urls;
 *
 */
// a passer dans apres-typo
// avant le passage des CAPS auto
define ("_REG_CHARS", "a-z0-9\pN\pL\pM\'‘’°\&\+–\_");
define ("_REG_HASH", "(^|[\s>])(\#["._REG_CHARS."\@\.\/-]*["._REG_CHARS."])");
// caractères ASCII remplacés par `_` dans l'adresse d'un tag : tous sauf a-z, A-Z, 0-9, `.` et `-`
// (A-Z exclu : avec le drapeau i, la classe engloberait aussi les minuscules)
define('_REG_TAG_PONCTUATION', '[\x00-\x2C\x2F\x3A-\x40\x5B-\x60\x7B-\x7F]');
function pretty_hashtags($texte) {
	$texte = echappe_html($texte, '', true);
	// annuler les span class=caps sur #PNUD
	$texte = preg_replace(',\#<span class="caps">([A-Z]+)</span>,S', '#\1', $texte);
	// apostrophe de la typographie de SPIP : même caractère, mais le hashtag ne s'arrête plus
	// au « & » de l'entité (#Afrique_de_l&#8217;est donnait un lien « Afrique_de_l& »)
	$texte = str_replace('&#8217;', '’', $texte);
	$texte = preg_replace_callback("/"._REG_HASH."/ui", "_traiter_hash", $texte);
	return echappe_retour($texte);
}

function _traiter_hash ($regs) {
	$tag = substr($regs[2],1); // supprimer le '#'

	$url = url_tag($tag);
	$tag2 = str_replace('_', '<span style="color:transparent">_</span>', $tag);
	return $le_hash = $regs[1]."<span class='lien_tag'><span class='lien_hash'>#</span><a href=\"$url\">$tag2</a></span>";
	$GLOBALS["num_hash"] ++;
	$GLOBALS["les_hashs"][$GLOBALS["num_hash"]] = $le_hash;
	return "XXXHASH".$GLOBALS["num_hash"]."HASHXXX";
	
}

// Transformer les caracteres utf8 d'une URL (farsi par ex) selon la RFC 1738
// Transformer aussi les caracteres de controle 00-1F, et l'espace 20
// la fonction urlencode_1738() du core ne suffit pas,
// car elle n'encode ni espaces, ni guillemets, etc.
function urlencode_1738_plus($url) {
	$uri = '';

	# nom de domaine accentué ?
	if (preg_match(',^https?://[^/]*,u', $url, $r)) {
		
	}

	$l = strlen($url);
	for ($i=0; $i < $l; $i++) {
		$u = ord($a = $url[$i]);
		if ($u <= 0x20 OR $u >= 0x7F OR in_array($a, array("'",'"','+')))
			$a = rawurlencode($a);
		// le % depend : s'il est suivi d'un code hex, ou pas
		if ($a == '%'
		AND !preg_match('/^[0-9a-f][0-9a-f]$/i', $url[$i+1].$url[$i+2]))
			$a = rawurlencode($a);
		$uri .= $a;
	}
	return quote_amp($uri);
}


function doublons_auteurs($name) {
	static $vu = array();
	static $last = '';

	# deux fois de suite, c'est une de trop
	if ($name == $last) return '';
	$last = $name;

	# les suspects repetitifs
	if (@$vu[$name]++) {
		switch($name) {
			case 'Philippe Rekacewicz':
				return 'Reka';
			case 'Philippe Rivière':
				return 'Fil';
			case 'Agnès Stienne':
				return 'Odilon';
		}
	}

	return $name;
}



function filtrer_rediriger_css($reg) {
	$lien = $reg[1];
	$lien = supprimer_timestamp($lien);
	
	$css = file_get_contents($lien);
	//return "<link rel='stylesheet' href='$lien'>" ;
	
	return "<style>$css</style>";
}



function mini_html($texte) {
	$texte = str_replace("application/mp4", "video/mp4", $texte);

	$texte = preg_replace(",\ +,", " ", $texte);
	$texte = preg_replace(",\n[\t|\ ]*,", "\n", $texte);
	$texte = preg_replace(",\n+,", "\n", $texte);

	$texte = preg_replace(",style='width:[0-9]+px;',", "", $texte);
	
	$texte = str_replace("<script type='text/javascript' src=''></script>", "", $texte);
	$texte = str_replace("<script type='text/javascript' src='", "<script async  type='text/javascript' src='", $texte);
	
	
	//$texte = preg_replace(",(png|jpg|css|gif|js)\?[0-9]*,", "$1", $texte);
	$texte = str_replace("max-width: 100%; height: auto;", "width: 100%; height: auto;", $texte);
	
	$texte = str_replace("<p><br class='manualbr' /></p>\n<ul", "\n<div style='display: none;'></div><ul", $texte);


	$texte = preg_replace_callback(",<link rel=\'stylesheet\' href=[\"\']([^\"\']*)[\"\'] type=\'text\/css\' \/>,", "filtrer_rediriger_css", $texte );

	
	return trim($texte);
}



function include_svg($file) {
	if (file_exists($file)) {
		$texte = file_get_contents($file);
		
		if (preg_match(",<svg(.*)\/svg>,s", $texte, $m)) {
			$texte  = "<svg".$m[1]."/svg>";
		}
		
		return $texte;
	}
}

// filtre couleur_rgba converti une mention de couleur hexadecimale
// en couleur semi_transparente rgba
// [(#COULEUR_HEX|couleur_rgba{0.5})]
	function couleur_rgba($couleur, $alpha) {
		include_spip("inc/filtres_images_lib_mini");
		$couleurs = _couleur_hex_to_dec($couleur);

		$red = $couleurs["red"];
		$green = $couleurs["green"];
		$blue = $couleurs["blue"];
		
		return "rgba($red, $green, $blue, $alpha)";
	}

function get_tags($txt) {
 if (!preg_match_all("/"._REG_HASH."/ui", $txt, $r)) {
   return false;
 }
 return array_map('_tag_cleanup',$r[2]);
}


function _tag_cleanup($tag) {
 return str_replace('_', ' ', sans_accents(mb_strtolower(preg_replace(',^#,S', '', $tag), 'UTF-8')));
}

/**
 * Adresse de la page d'un tag, sans accents ni ponctuation : `#Frontières` → `tag/frontieres`,
 * `#Afrique_de_l’est` → `tag/afrique_de_l_est`. Caractères ASCII autres que lettres, chiffres,
 * `.` et `-` : `_` (voir articles_du_tag). Une seule page par tag, pour les liens des articles
 * comme pour la liste des tags.
 */
function url_tag($tag) {
	$slug = preg_replace('/' . _REG_TAG_PONCTUATION . '/', '_', _tag_cleanup($tag));
	return urlencode_1738_plus('tag/' . $slug);
}

/**
 * Texte sans accents : table de SPIP (translitteration : é → e, ø → o, æ → ae, ’ → '), puis,
 * avec l'extension intl, retrait des signes diacritiques que la table ignore (ā, ī, ē du letton).
 * Sert aux adresses des tags et à la recherche des articles d'un tag : les deux doivent concorder.
 */
function sans_accents($texte) {
	include_spip('inc/charsets');
	$texte = translitteration($texte);
	if (class_exists('Normalizer') and preg_match('/[^\x00-\x7F]/', $texte)) {
		$texte = preg_replace('/\p{Mn}+/u', '', Normalizer::normalize($texte, Normalizer::FORM_D));
	}
	return $texte;
}


function stocker_langue($lang) {
	global $liste_langues;
	$liste_langues[$lang] ++;
}

/*
 * Nécessite une RewriteRule
 * RewriteRule ^(fr|en|es|it|nb|lv)/?$ spip.php?page=langue&lang=$1 [QSA,L]
 */
function sortir_langues_menu($rem) {
	global $liste_langues;
	arsort($liste_langues);

	foreach($liste_langues as $k=>$v) {
		$lang = ucfirst(traduire_nom_langue($k));
		$ret .= " <a class='item' href='$k'><span class='principal'>$lang ($v)</span></a>";
	}
	return $ret;
}

function stocker_tags($liste) {
	global $liste_tags;	
	if ($liste) {
		foreach($liste as $k) {
			if (preg_match('/^[a-z]/', $k))
				$liste_tags["$k"] ++;
		}
	}
	
}

function sortir_tags($rien) {
	global $liste_tags;	
	
		$max = max($liste_tags);
	
		ksort ($liste_tags);
		$lettre_precedente = "";
		foreach($liste_tags as $k=>$v) {
			$ponderation = round(4*($v/$max));
			if ($v >= 1) {
				$lettre = substr($k, 0, 1);
				
				if ($lettre != $lettre_precedente) $ret .= "<li class='intertitre'><span>$lettre</span></li>\n";
				$ret .= "<li><a href='".url_tag($k)."' class='ponderation$ponderation'>$k ($v)</a></li>\n";
				$lettre_precedente = $lettre;
			}
		}
		
		return "<ul id='liste_tags'>$ret</ul>";

}

/**
 * Articles publiés qui portent le hashtag `#tag`, pour content/tag.html : « #tag » suivi d'une
 * limite de mot dans le titre, le sous-titre, le chapo, le texte ou le post-scriptum, sans tenir
 * compte des accents ni de la casse (`okologi` trouve `#Økologi`).
 *
 * Remplace la recherche plein texte ({recherche}), qui choisissait les articles à examiner :
 * elle ignore les mots courts (#ue, #g7, #d3.js) et ne rapproche pas `o` de `ø`, d'où des pages
 * « Aucun résultat » pour des tags pourtant présents.
 *
 * @return int[] numéros d'articles (la boucle applique ensuite statut et date)
 */
function articles_du_tag($tag) {
	return array_keys(_tag_occurrences($tag));
}

/**
 * Le tag tel qu'écrit dans les articles, en minuscules et sans accents : `afrique_de_l_est` →
 * `afrique_de_l'est`. Pour le bloc seenthis : seenthis.net ignore les accents, pas l'apostrophe.
 */
function forme_tag($tag) {
	$formes = array_count_values(_tag_occurrences($tag));
	if (!$formes) {
		return (string) $tag;
	}
	arsort($formes);
	return (string) array_key_first($formes);
}

/**
 * @return array numéro d'article => forme du tag dans l'article (première occurrence)
 */
function _tag_occurrences($tag) {
	static $memo = [];
	$tag = sans_accents(trim((string) $tag));
	if ($tag === '') {
		return [];
	}
	if (isset($memo[$tag])) {
		return $memo[$tag];
	}
	// un `_` de l'adresse vaut `_` ou la ponctuation qu'url_tag() remplace (l'apostrophe de l'est)
	$motif = '/^' . str_replace('_', _REG_TAG_PONCTUATION, preg_quote($tag, '/')) . '\b/i';
	$occurrences = [];
	foreach (hashtags_articles() as $id => $suites) {
		foreach ($suites as $suite) {
			if (preg_match($motif, $suite, $m)) {
				$occurrences[$id] = strtolower($m[0]);
				break;
			}
		}
	}
	return $memo[$tag] = $occurrences;
}

/**
 * Pour chaque article publié, ce qui suit chacun de ses « # » jusqu'à une espace, sans accents.
 * Calculé une fois par modification du site (meta `derniere_modif`) et gardé dans tmp/cache/ :
 * translittérer le texte de tous les articles prend près d'une seconde, et il y a une page par tag.
 */
function hashtags_articles() {
	static $index = null;
	if ($index !== null) {
		return $index;
	}
	// version du format, puis date de la dernière modification du site
	$cle = 'v2:' . ($GLOBALS['meta']['derniere_modif'] ?? '');
	$fichier = _DIR_CACHE . 'hashtags_articles.txt';
	if (lire_fichier($fichier, $contenu)
		and is_array($cache = @unserialize($contenu))
		and ($cache['cle'] ?? null) === $cle
	) {
		return $index = $cache['index'];
	}
	$index = [];
	$articles = sql_allfetsel('id_article, titre, soustitre, chapo, texte, ps', 'spip_articles', "statut='publie'");
	foreach ($articles as $a) {
		$texte = implode(' ', [$a['titre'], $a['soustitre'], $a['chapo'], $a['texte'], $a['ps']]);
		// (?=…) : chaque « # », même collé à un autre (##tag)
		if (preg_match_all('/#(?=(\S+))/u', $texte, $r)) {
			$index[$a['id_article']] = array_map('sans_accents', array_values(array_unique($r[1])));
		}
	}
	ecrire_fichier($fichier, serialize(['cle' => $cle, 'index' => $index]));
	return $index;
}

/**
 * Flux Atom d'un tag sur seenthis.net, pour la boucle DATA de seenthis.html : renvoie le chemin
 * d'une copie gardée dans tmp/cache/seenthis/, ou '' si aucun flux n'est disponible.
 *
 * seenthis.net ne répond pas toujours (certains tags restent plus d'une minute sans réponse) :
 * délai court, pour que le calcul de la page, et la publication du site statique, ne restent pas
 * suspendus. Seule une réponse 200 qui contient un flux est gardée, 24 h. Un tag sans réponse n'est
 * pas redemandé avant une heure ; une copie précédente sert en attendant.
 */
function seenthis_flux_tag($tag) {
	$tag = trim((string) $tag);
	if ($tag === '') {
		return '';
	}
	include_spip('inc/distant');
	$dossier = sous_repertoire(_DIR_CACHE, 'seenthis');
	$flux = $dossier . md5($tag) . '.xml';
	$echec = $dossier . md5($tag) . '.echec';
	$frais = @filemtime($flux) > time() - 24 * 3600;
	$en_attente = @filemtime($echec) > time() - 3600;
	if (!$frais && !$en_attente && function_exists('curl_init')) {
		$ch = curl_init('https://seenthis.net/tag/' . urlencode($tag) . '$/feed');
		curl_setopt_array($ch, [
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_FOLLOWLOCATION => true,
			CURLOPT_MAXREDIRS => 3,
			CURLOPT_CONNECTTIMEOUT => 3,
			CURLOPT_TIMEOUT => 5,
			CURLOPT_MAXFILESIZE => _INC_DISTANT_MAX_SIZE,
			CURLOPT_USERAGENT => _INC_DISTANT_USER_AGENT,
		]);
		$corps = curl_exec($ch);
		$code = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
		if ($code === 200 && is_string($corps) && strpos($corps, '<feed') !== false) {
			ecrire_fichier($flux, $corps);
			@unlink($echec);
		} else {
			ecrire_fichier($echec, (string) $code);
			spip_log("seenthis_flux_tag : pas de flux pour $tag (HTTP $code)", 'seenthis');
		}
	}

	return @file_exists($flux) ? $flux : '';
}

/**
 * Texte d'un article pour l'index de recherche (recherche.json) : champs bruts, sans les
 * raccourcis de SPIP ni le HTML, sur une ligne, coupé à $longueur caractères. Lire les champs
 * bruts (#TEXTE*) est rapide ; calculer #TEXTE pour tous les articles prendrait des minutes.
 */
function texte_recherche($texte, $longueur = 3000) {
	$t = (string) $texte;
	// modèles (<img12|left>, <doc3>…) et blocs sans texte à chercher
	$t = preg_replace(',<(img|doc|emb|image|video|audio|son|text|carte|map)\d+[^>]*>,i', ' ', $t);
	$t = preg_replace(',<(code|cadre|math|script|style)\b.*?</\1>,is', ' ', $t);
	// liens [texte->adresse] : garder le texte ; balises de langue des <multi>
	$t = preg_replace(',\[([^\[\]]*?)->[^\]]*\],', '$1', $t);
	$t = preg_replace('~\[[a-z]{2,3}(_[a-z]+)?\]~i', ' ', $t);
	// intertitres, gras, italique, notes, tableaux, espaces insécables, puces
	$t = str_replace(['{{{', '}}}', '{{', '}}', '{', '}', '[[', ']]', '|', '~'], [' ', ' ', '', '', '', '', ' ', ' ', ' ', ' '], $t);
	$t = preg_replace(',^\s*-[*#]*\s*,m', ' ', $t);
	$t = html_entity_decode(supprimer_tags($t), ENT_QUOTES | ENT_HTML5, 'UTF-8');
	$t = trim(preg_replace(',\s+,u', ' ', $t));
	return $longueur ? mb_substr($t, 0, $longueur) : $t;
}

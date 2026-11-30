// Recherche du site, dans le navigateur : sur le site SPIP comme sur sa copie statique.
// Charge un index MiniSearch sérialisé (squelette recherche.json, désigné par un
// <link rel="preload" data-index-recherche> de la page) et affiche les résultats avec les blocs
// de liste du site. La requête est dans le fragment de l'adresse (/recherche#mots) : elle n'est
// pas envoyée au serveur.

import MiniSearch from './minisearch.js';

const script = document.querySelector('script[data-recherche]');
const options = script ? script.dataset : {};
const conteneur = document.querySelector('#search-results');
let index = null;
let minuterieSaisie;

const formulaire = document.querySelector('.search-form');
formulaire?.addEventListener('submit', (event) => {
  event.preventDefault();
  const valeur = event.currentTarget.elements.recherche.value;
  location.hash = encodeURIComponent(valeur);
});
formulaire?.elements.recherche.addEventListener('input', (event) => {
  const valeur = event.currentTarget.value;
  history.replaceState(null, '', location.pathname + location.search + (valeur ? '#' + encodeURIComponent(valeur) : ''));
  clearTimeout(minuterieSaisie);
  minuterieSaisie = setTimeout(chercher, 150);
});
// minuscules et sans accents : « Écologie » trouve « ecologie »
const normaliser = (mot) => mot.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

async function charger() {
  const lien = document.querySelector('link[data-index-recherche]');
  const r = await fetch(lien.href);
  if (!r.ok) throw new Error(`index de recherche : ${r.status}`);
  const recherche = await MiniSearch.loadJSONAsync(await r.text(), {
    idField: 'id',
    fields: ['titre', 'texte'],
    processTerm: normaliser,
    storeFields: ['titre', 'url', 'auteur', 'date', 'lang', 'extrait', 'tags'],
    searchOptions: {
      combineWith: 'AND',
      boost: {titre: 3},
      prefix: (mot) => mot.length > 2
    }
  });
  return recherche;
}

function requete() {
  // formulaire envoyé sans JavaScript (?recherche=…) : passer au fragment
  const params = new URLSearchParams(location.search);
  if (params.has('recherche')) {
    const q = params.get('recherche');
    params.delete('recherche');
    params.delete('page');
    const reste = params.toString();
    history.replaceState(null, '', location.pathname + (reste ? '?' + reste : '') + '#' + encodeURIComponent(q));
  }
  const brut = location.hash.slice(1);
  try {
    return decodeURIComponent(brut);
  } catch {
    return brut;
  }
}

function message(texte) {
  document.querySelector('#loading-spinner')?.setAttribute('hidden', '');
  const p = document.createElement('p');
  p.className = 'recherche-message';
  p.textContent = texte;
  conteneur.replaceChildren(p);
}

function afficher(resultats) {
  document.querySelector('#loading-spinner')?.setAttribute('hidden', '');
  const grille = document.createElement('div');
  grille.className = 'recherche-resultats';
  for (const resultat of resultats) {
    const carte = document.createElement('article');
    carte.className = 'recherche-resultat';
    const a = document.createElement('a');
    a.className = 'recherche-resultat-lien';
    a.href = resultat.url || '#';
    const titre = document.createElement('span');
    titre.className = 'recherche-resultat-titre';
    titre.textContent = (resultat.titre || 'Article sans titre').replace(/~/g, ' ').replace(/[\t\r\n ]+/g, ' ').trim();
    a.append(titre);
    const date = resultat.date ? new Date(resultat.date.replace(' ', 'T') + 'Z') : null;
    const locale = (resultat.lang || 'fr').replace('_', '-');
    const infos = [resultat.auteur, date && !Number.isNaN(date.valueOf()) ? date.toLocaleDateString(locale, {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'}) : '']
      .filter(Boolean);
    if (infos.length) {
      const meta = document.createElement('span');
      meta.className = 'recherche-resultat-meta';
      meta.textContent = infos.join(' · ');
      a.append(meta);
    }
    if (resultat.extrait) {
      const extrait = document.createElement('span');
      extrait.className = 'recherche-resultat-extrait';
      extrait.textContent = resultat.extrait.slice(0, 110).replace(/~+/g, ' ').replace(/[\t\r\n ]+/g, ' ').trim() + (resultat.extrait.length > 110 ? '…' : '');
      a.append(extrait);
    }
    carte.append(a);
    if (resultat.tags?.length) {
      const tags = document.createElement('div');
      tags.className = 'recherche-resultat-tags';
      for (const tag of resultat.tags) {
        const lien = document.createElement('a');
        lien.href = tag.url;
        lien.textContent = `#${tag.label}`;
        tags.append(lien);
      }
      carte.append(tags);
    }
    grille.append(carte);
  }
  conteneur.replaceChildren(grille);
}

function demoterPagesTechniques(resultats, scoresTitres) {
  for (const resultat of resultats) {
    if (/\/(?:sitemap|plan-du-site|guide-de-styles|404-page-introuvable|qui)(?:[/?#]|$)/i.test(resultat.url || '')) {
      resultat.score = scoresTitres.get(String(resultat.id)) ?? 0;
    }
  }
  return resultats.filter((resultat) => resultat.score > 0).sort((a, b) => b.score - a.score);
}

async function chercher() {
  const saisie = requete();
  const q = saisie.trim();
  for (const champ of document.querySelectorAll('input[name="recherche"]')) {
    if (champ !== document.activeElement) champ.value = saisie;
  }
  if (!q) {
    conteneur.replaceChildren();
    document.querySelector('#loading-spinner')?.setAttribute('hidden', '');
    return;
  }
  try {
    index ??= charger();
    const recherche = await index;
    // une autre recherche a pu partir pendant le chargement
    if (q !== requete().trim()) return;
    let resultats = recherche.search(q);
    let scoresTitres = new Map(recherche.search(q, {fields: ['titre']}).map((resultat) => [String(resultat.id), resultat.score]));
    // faute de frappe : une lettre fausse sur cinq tolérée, seulement si la recherche exacte ne
    // trouve rien (sinon « fellow » trouverait aussi « yellow »)
    if (!resultats.length) {
      const fuzzy = {fuzzy: (mot) => (mot.length > 5 ? 0.1 : false)};
      resultats = recherche.search(q, fuzzy);
      scoresTitres = new Map(recherche.search(q, {...fuzzy, fields: ['titre']}).map((resultat) => [String(resultat.id), resultat.score * 0.05]));
      // Keep typo-tolerant matches well below any exact or prefix match.
      for (const resultat of resultats) resultat.score *= 0.05;
    }
    resultats = demoterPagesTechniques(resultats, scoresTitres);
    if (resultats.length) afficher(resultats);
    else message((options.aucun || 'Aucun résultat pour « @q@ ».').replace('@q@', q));
  } catch (err) {
    index = null;
    console.error(err);
    message(options.erreur || 'La recherche est momentanément indisponible.');
  }
}

addEventListener('hashchange', chercher);
chercher();

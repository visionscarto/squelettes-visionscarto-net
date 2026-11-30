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
  const valeur = event.currentTarget.elements.recherche.value.trim();
  location.hash = encodeURIComponent(valeur);
});
formulaire?.elements.recherche.addEventListener('input', (event) => {
  const valeur = event.currentTarget.value.trim();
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
    storeFields: ['titre', 'url', 'auteur', 'date', 'lang', 'extrait'],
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
    return decodeURIComponent(brut).trim();
  } catch {
    return brut.trim();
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
  const ul = document.createElement('ul');
  ul.className = 'liste-items';
  for (const resultat of resultats) {
    const li = document.createElement('li');
    li.className = 'item recherche-resultat';
    const a = document.createElement('a');
    a.href = resultat.url || '#';
    a.textContent = (resultat.titre || 'Article sans titre').replace(/~/g, ' ');
    li.append(a);
    const date = resultat.date ? new Date(resultat.date.replace(' ', 'T') + 'Z') : null;
    const locale = (resultat.lang || 'fr').replace('_', '-');
    const infos = [resultat.auteur, date && !Number.isNaN(date.valueOf()) ? date.toLocaleDateString(locale, {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'}) : '']
      .filter(Boolean);
    if (infos.length) {
      const small = document.createElement('small');
      small.className = 'recherche-resultat-meta';
      small.textContent = infos.join(' · ');
      li.append(small);
    }
    if (resultat.extrait) {
      const extrait = document.createElement('p');
      extrait.className = 'recherche-resultat-extrait';
      extrait.textContent = resultat.extrait;
      li.append(extrait);
    }
    ul.append(li);
  }
  conteneur.replaceChildren(ul);
}

function demoterPagesTechniques(resultats) {
  for (const resultat of resultats) {
    if (/\/(?:sitemap|plan-du-site|guide-de-styles|404-page-introuvable|qui)(?:[/?#]|$)/i.test(resultat.url || '')) resultat.score *= 0.1;
  }
  return resultats.sort((a, b) => b.score - a.score);
}

async function chercher() {
  const q = requete();
  for (const champ of document.querySelectorAll('input[name="recherche"]')) champ.value = q;
  if (!q) {
    conteneur.replaceChildren();
    document.querySelector('#loading-spinner')?.setAttribute('hidden', '');
    return;
  }
  try {
    index ??= charger();
    const recherche = await index;
    // une autre recherche a pu partir pendant le chargement
    if (q !== requete()) return;
    let resultats = recherche.search(q);
    // faute de frappe : une lettre fausse sur cinq tolérée, seulement si la recherche exacte ne
    // trouve rien (sinon « fellow » trouverait aussi « yellow »)
    if (!resultats.length) {
      resultats = recherche.search(q, {fuzzy: (mot) => (mot.length > 5 ? 0.1 : false)});
      // Keep typo-tolerant matches well below any exact or prefix match.
      for (const resultat of resultats) resultat.score *= 0.05;
    }
    resultats = demoterPagesTechniques(resultats);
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

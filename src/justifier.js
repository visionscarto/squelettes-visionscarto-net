// Justification du chapô et du texte des articles avec fast-justify
// (https://github.com/aidenybai/fast-justify) : les coupures de chaque
// paragraphe sont choisies ensemble, avec l'algorithme de Knuth et Plass.
//
// Le balisage des paragraphes (liens, italiques, appels de notes) est gardé.
// Le script découpe les nœuds texte aux fins de ligne, enveloppe chaque
// morceau dans un <span class="fj"> qui porte l'espacement de sa ligne, et
// ajoute un <br class="fj"> à chaque fin de ligne.
//
// À la copie, le presse-papiers reçoit le texte tel qu'il est écrit (copier).
//
// Source de js/justifier.js : après une modification, lancer « npm run build ».
// Le résultat est un script classique (sans import), regroupé par SPIP avec
// les autres scripts du <head> (inclure/head.html).
import { addHyphenation, breakLines, prepare } from "fast-justify";
import { hyphenate as anglais } from "fast-justify/english";
import { hyphenate as espagnol } from "fast-justify/spanish";
import { fr as francais, it as italien } from "./cesures.js";

const PARAGRAPHES = [
  "article > section.chapo > p",
  "article > section.texte > p",
  "article > section.texte > blockquote > p",
].join(", ");

// éléments en ligne qu'un paragraphe peut contenir ; avec un autre élément
// (image, formulaire…), le paragraphe reste tel quel
const EN_LIGNE = new Set([
  "A", "ABBR", "ACRONYM", "B", "BDI", "BIG", "BR", "CITE", "CODE", "DEL", "DFN", "EM", "I",
  "INS", "KBD", "MARK", "Q", "S", "SAMP", "SMALL", "SPAN", "STRONG", "SUB", "SUP", "TIME",
  "U", "VAR",
]);

// césure : anglais et espagnol fournis par fast-justify, français et italien
// tirés du paquet hyphen. Sans césure, les lignes étroites seraient trop
// lâches : les paragraphes dans une autre langue ne sont pas justifiés.
const CESURES = { en: anglais, es: espagnol, fr: francais, it: italien };

const langueDe = (p) => (p.closest("[lang]")?.lang ?? "").slice(0, 2);

const style = document.createElement("style");
style.textContent = `
  p.fj-mesure { font-variant-ligatures: none; }
  p.fj-p { white-space: nowrap; text-align: left; }
  .fj-sonde { position: absolute; visibility: hidden; white-space: pre; }
  .fj-sonde.fj-capitales { font-variant-caps: small-caps; }
  .fj-ligne { display: flow-root; }
  .fj-trait::after { content: "-"; }
`;

// largeurs mesurées, par style puis par texte
const largeurs = new Map();

export const stats = {};

// lignes rendues au dernier passage : { p, ligne, cible, spans, dernier }
let lignesRendues = [];

const nombre = (valeur) => parseFloat(valeur) || 0;

// remet le paragraphe dans son état d'origine
const defaire = (p) => {
  for (const element of p.querySelectorAll("br.fj, .fj-trait")) element.remove();
  for (const span of p.querySelectorAll("span.fj")) span.replaceWith(...span.childNodes);
  if (p.classList.contains("fj-dessous")) p.style.removeProperty("clear");
  p.classList.remove("fj-p", "fj-mesure", "fj-dessous");
  p.normalize();
};

// remet le paragraphe dans son état d'origine et oublie ses lignes
const annuler = (p) => {
  defaire(p);
  lignesRendues = lignesRendues.filter((ligne) => ligne.p !== p);
};

// compte des paragraphes et des lignes rendus
const compter = () => {
  stats.paragraphes = new Set(lignesRendues.map(({ p }) => p)).size;
  stats.lignes = lignesRendues.length;
  stats.lignesRelachees = lignesRendues.filter(({ ligne }) => ligne.isRelaxed).length;
};

// nœuds texte du paragraphe, en segments séparés par les <br> d'origine ;
// null si le paragraphe contient un élément qui n'est pas du texte en ligne
const collecter = (p) => {
  const segments = [[]];
  const parcours = document.createTreeWalker(p, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let noeud = parcours.nextNode(); noeud; noeud = parcours.nextNode()) {
    if (noeud.nodeType === Node.TEXT_NODE) {
      if (noeud.data) segments.at(-1).push(noeud);
    } else if (noeud.tagName === "BR") {
      segments.push([]);
    } else if (!EN_LIGNE.has(noeud.tagName) || getComputedStyle(noeud).display !== "inline") {
      return null;
    }
  }
  return segments.filter((noeuds) => noeuds.some((noeud) => /\S/.test(noeud.data)));
};

// vrai si la boîte de l'élément en ligne ajoute de la largeur à son texte
const aDesBords = (element) => {
  const s = getComputedStyle(element);
  return ["paddingLeft", "paddingRight", "borderLeftWidth", "borderRightWidth", "marginLeft", "marginRight"]
    .some((propriete) => nombre(s[propriete]) !== 0)
    || ["::before", "::after"].some((pseudo) => !["none", "normal"].includes(getComputedStyle(element, pseudo).content));
};

// pourquoi un paragraphe n'est pas justifié, ou null s'il peut l'être
const raisonIgnorer = (p, calcule, segments) => {
  if (!["start", "left", "justify"].includes(calcule.textAlign)) return "alignement";
  // fast-justify ne gère que le texte de gauche à droite
  if (calcule.direction !== "ltr") return "direction";
  if (!CESURES[langueDe(p)]) return "langue";
  if (segments === null) return "contenu";
  if (segments.length === 0) return "vide";
  // paragraphe entièrement en gras ou en grand : un intertitre, pas du texte courant
  const enGras = (noeud) => p.contains(noeud.parentElement.closest("b, strong, big"));
  if (segments.flat().every((noeud) => !/\S/.test(noeud.data) || enGras(noeud))) return "intertitre";
  return null;
};

// justifie tous les paragraphes : d'abord ceux qui sont à l'écran, puis,
// une fois l'écran affiché, les autres
export const justifier = async () => {
  const debut = performance.now();
  Object.assign(stats, {
    paragraphes: 0, ignores: {}, erreurs: 0, lignes: 0, lignesRelachees: 0, sondes: 0, flottants: 0, refaits: 0,
  });
  const elements = [...document.querySelectorAll(PARAGRAPHES)];
  for (const p of elements) defaire(p);
  lignesRendues = [];

  // les paragraphes justifiés raccourcissent : ceux qui sont juste sous
  // l'écran y remontent, et sont donc traités avec les premiers
  const visible = (p) => {
    const rect = p.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < 1.25 * innerHeight;
  };
  const premiers = elements.filter(visible);
  passage(premiers);
  stats.dureeEcran = Math.round(performance.now() - debut);
  await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
  passage(elements.filter((p) => !premiers.includes(p)));
  stats.duree = Math.round(performance.now() - debut);
  return stats;
};

// justifie les paragraphes donnés, avec une seule mise en page pour les mesures
const passage = (elements) => {
  if (elements.length === 0) return;
  const ignorer = (raison) => (stats.ignores[raison] = (stats.ignores[raison] ?? 0) + 1);

  // flottants (documents à gauche ou à droite) qui peuvent raccourcir des lignes
  const flottants = [...document.querySelectorAll("article > section.chapo *, article > section.texte *")]
    .filter((element) => !element.closest("p") && getComputedStyle(element).float !== "none");
  // boîtes des flottants, marges comprises, qui croisent le rectangle donné
  const flottantsSur = (rect) => flottants.map((element) => {
    const r = element.getBoundingClientRect();
    const s = getComputedStyle(element);
    return {
      top: r.top - nombre(s.marginTop), bottom: r.bottom + nombre(s.marginBottom),
      left: r.left - nombre(s.marginLeft), right: r.right + nombre(s.marginRight), cote: s.float,
    };
  }).filter((r) => r.top < rect.bottom && r.bottom > rect.top && r.left < rect.right && r.right > rect.left);
  const aCote = (p) => flottants.length > 0 && flottantsSur(p.getBoundingClientRect()).length > 0;

  // 1. description d'un paragraphe à justifier, ou raison de l'ignorer (lectures seulement)
  const decrire = (p) => {
    const calcule = getComputedStyle(p);
    const noeuds = collecter(p);
    const raison = raisonIgnorer(p, calcule, noeuds);
    if (raison) return raison;
    const rect = p.getBoundingClientRect();
    return {
      p,
      noeuds,
      langue: langueDe(p),
      largeur: rect.width - nombre(calcule.paddingLeft) - nombre(calcule.paddingRight)
        - nombre(calcule.borderLeftWidth) - nombre(calcule.borderRightWidth),
      flottant: aCote(p),
      hauteurLigne: nombre(calcule.lineHeight) || 1.2 * nombre(calcule.fontSize),
      // première ligne en petites capitales (h2 + p:first-line dans perso.css)
      capitales: getComputedStyle(p, "::first-line").fontVariantCaps === "small-caps",
    };
  };

  // 2. un style par combinaison de propriétés qui changent la largeur du texte
  const cles = new Map();
  const modeles = new Map();
  const cle = (element) => {
    let valeur = cles.get(element);
    if (valeur === undefined) {
      const s = getComputedStyle(element);
      valeur = [s.fontStyle, s.fontVariant, s.fontWeight, s.fontStretch, s.fontSize, s.fontFamily,
        s.letterSpacing, s.wordSpacing, s.textTransform, s.fontFeatureSettings, s.fontKerning].join("|");
      cles.set(element, valeur);
      if (!modeles.has(valeur)) modeles.set(valeur, element);
    }
    return valeur;
  };
  // éléments dont la boîte ajoute de la largeur au texte (marges, bordures,
  // contenu généré comme l'icône des liens externes), et le dernier nœud texte
  // de chacun : son dernier mot porte cette largeur en plus
  const bords = new Map();
  const decouper = (paragraphe) => {
    paragraphe.p.classList.add("fj-mesure");
    const noeuds = paragraphe.noeuds.flat();
    for (const element of paragraphe.p.querySelectorAll("*")) {
      if (element.tagName === "BR" || !aDesBords(element)) continue;
      const dernier = noeuds.findLast((noeud) => element.contains(noeud) && /\S/.test(noeud.data));
      if (dernier) bords.set(dernier, [...(bords.get(dernier) ?? []), element]);
    }
    paragraphe.segments = paragraphe.noeuds.map((noeuds) => ({
      noeuds,
      runs: noeuds.flatMap((noeud) => {
        const style = cle(noeud.parentElement);
        if (!bords.has(noeud)) return [{ text: noeud.data, style }];
        const [, avant, mot, apres] = noeud.data.match(/^([\s\S]*?)(\S+)(\s*)$/);
        // endEdge est rempli après la mesure
        const run = { kind: "unbreakable", text: mot, style, endEdge: 0, elements: bords.get(noeud) };
        return [avant && { text: avant, style }, run, apres && { text: apres, style }].filter(Boolean);
      }),
    }));
  };

  // 3. mesure des textes et des bords qui manquent, en une seule mise en page :
  // une sonde invisible par texte, dans un élément du même style
  const preparer = (segment, langue, mesure) => {
    const prepare_ = prepare(segment.runs, mesure);
    return addHyphenation(prepare_, CESURES[langue], mesure);
  };
  const largeursBords = new Map();
  const mesurer = (liste) => {
    const demandes = new Map();
    for (const { segments, langue } of liste) {
      for (const segment of segments) {
        preparer(segment, langue, (texte, cle_) => {
          if (!largeurs.get(cle_)?.has(texte)) {
            if (!demandes.has(cle_)) demandes.set(cle_, new Set());
            demandes.get(cle_).add(texte);
          }
          return 1;
        });
      }
    }
    const runs = liste.flatMap(({ segments }) => segments.flatMap((segment) => segment.runs));
    const elementsBords = [...new Set(runs.flatMap((run) => run.elements ?? []))].filter((element) => !largeursBords.has(element));
    const avecCapitales = liste.filter(({ capitales }) => capitales);
    if (demandes.size || elementsBords.length || avecCapitales.length) {
      const sonde = (parent, texte, classe = "") => {
        const span = document.createElement("span");
        span.className = `fj-sonde ${classe}`;
        span.textContent = texte;
        parent.append(span);
        return span;
      };
      const sondes = [];
      for (const [cle_, textes] of demandes) {
        for (const texte of textes) sondes.push([cle_, texte, sonde(modeles.get(cle_), texte)]);
      }
      // rapport de largeur entre petites capitales et minuscules, sur le début du paragraphe
      const sondesCapitales = avecCapitales.map((paragraphe) => {
        const texte = paragraphe.p.textContent.replace(/\s+/g, " ").trim().slice(0, 200);
        return [paragraphe, sonde(paragraphe.p, texte), sonde(paragraphe.p, texte, "fj-capitales")];
      });
      // largeur d'une copie vide de l'élément : marges intérieures, bordures et contenu généré
      const sondesBords = elementsBords.map((element) => {
        const copie = element.cloneNode(false);
        copie.removeAttribute("id");
        copie.classList.add("fj-sonde");
        element.after(copie);
        return [element, copie];
      });
      for (const [cle_, texte, span] of sondes) {
        if (!largeurs.has(cle_)) largeurs.set(cle_, new Map());
        largeurs.get(cle_).set(texte, span.getBoundingClientRect().width);
      }
      for (const [paragraphe, minuscules, capitales] of sondesCapitales) {
        paragraphe.rapportCapitales = capitales.getBoundingClientRect().width / minuscules.getBoundingClientRect().width || 1;
      }
      for (const [element, copie] of sondesBords) {
        const s = getComputedStyle(element);
        largeursBords.set(element, copie.getBoundingClientRect().width + nombre(s.marginLeft) + nombre(s.marginRight));
      }
      for (const span of document.querySelectorAll(".fj-sonde")) span.remove();
      stats.sondes += sondes.length;
    }
    for (const run of runs) {
      if (run.elements) run.endEdge = run.elements.reduce((total, element) => total + largeursBords.get(element), 0);
    }
  };

  // 4. coupures et rendu
  const rendus = new Map();
  const traiter = (paragraphe, largeursLignes) => {
    try {
      const lignes = paragraphe.segments.map((segment) => {
        segment.prepare = preparer(segment, paragraphe.langue, (texte, cle_) => largeurs.get(cle_).get(texte));
        // largeur de chaque ligne ; la dernière vaut pour les lignes suivantes
        const cibles = largeursLignes.length ? largeursLignes : [paragraphe.largeur];
        // première ligne en petites capitales : plus courte d'autant que les capitales sont plus larges
        // (breakLines répète la dernière largeur : la largeur normale doit suivre)
        const largeursSolveur = segment === paragraphe.segments[0] && paragraphe.capitales
          ? [cibles[0] / paragraphe.rapportCapitales, ...(cibles.length > 1 ? cibles.slice(1) : cibles)]
          : cibles;
        const resultat = breakLines(segment.prepare, largeursSolveur).lines;
        const lignesSegment = resultat.map((ligne, i) => ({ ligne, cible: cibles[Math.min(i, cibles.length - 1)] }));
        largeursLignes = cibles.slice(resultat.length);
        return lignesSegment;
      });
      rendre(paragraphe, lignes);
      rendus.set(paragraphe.p, paragraphe);
    } catch (erreur) {
      annuler(paragraphe.p);
      stats.erreurs++;
      console.error("justifier", paragraphe.p, erreur);
    }
  };

  // largeur de chaque ligne d'un paragraphe à côté d'un flottant : un bloc
  // flow-root par ligne prend la largeur que les flottants laissent à cette ligne
  const largeursACote = ({ p, largeur, hauteurLigne }) => {
    const mesurerLignes = () => {
      const blocs = Array.from({ length: Math.ceil(p.getBoundingClientRect().height / hauteurLigne) + 4 }, () => {
        const bloc = document.createElement("span");
        bloc.className = "fj-ligne";
        bloc.style.height = `${hauteurLigne}px`;
        return bloc;
      });
      p.prepend(...blocs);
      const rects = blocs.map((bloc) => bloc.getBoundingClientRect());
      for (const bloc of blocs) bloc.remove();
      return rects;
    };
    const assez = (rect) => rect.width > 4 * hauteurLigne;
    let rects = mesurerLignes();
    // une ligne sans assez de place à côté d'un flottant passe dessous. Le navigateur ne
    // déplace pas lui-même une ligne insécable (white-space: nowrap) : Chrome la pose à
    // côté du flottant, hors du paragraphe. Les flottants ne commencent pas plus bas que
    // le paragraphe : seules ses premières lignes peuvent manquer de place, et le
    // paragraphe passe alors sous les flottants qui les gênent (clear).
    const premier = rects.findIndex(assez);
    const rect = p.getBoundingClientRect();
    const s = getComputedStyle(p);
    const haut = rect.top + nombre(s.paddingTop) + nombre(s.borderTopWidth);
    if (premier !== 0 || rects[0].top > haut + 0.5) {
      const bas = premier === -1 ? Infinity : rects[premier].top;
      const cotes = new Set(flottantsSur({ top: haut, bottom: bas, left: rect.left, right: rect.right }).map(({ cote }) => cote));
      if (cotes.size > 0) {
        p.style.clear = cotes.size > 1 ? "both" : [...cotes][0];
        p.classList.add("fj-dessous");
        rects = mesurerLignes();
      }
    }
    return rects.filter(assez).map((r) => Math.min(largeur, r.width));
  };

  // paragraphe déjà rendu, à refaire avec la largeur de chacune de ses lignes
  const refaire = (p) => {
    annuler(p);
    const paragraphe = decrire(p);
    if (typeof paragraphe === "string") return null;
    decouper(paragraphe);
    mesurer([paragraphe]);
    stats.refaits++;
    return paragraphe;
  };

  const paragraphes = [];
  for (const p of elements) {
    const paragraphe = decrire(p);
    if (typeof paragraphe === "string") ignorer(paragraphe);
    else paragraphes.push(paragraphe);
  }
  for (const paragraphe of paragraphes) decouper(paragraphe);
  mesurer(paragraphes);

  // d'abord, d'un coup, les paragraphes loin des flottants
  for (const paragraphe of paragraphes.filter(({ flottant }) => !flottant)) traiter(paragraphe, []);
  // puis, dans l'ordre du texte, ceux qui sont à côté d'un flottant, chacun mesuré
  // une fois les précédents rendus. Un paragraphe justifié change de hauteur et
  // déplace les suivants : un paragraphe déjà rendu en pleine largeur qui se
  // retrouve à côté d'un flottant est refait. Un paragraphe rendu par un passage
  // précédent ne bouge que si un paragraphe de ce passage le précède.
  if (flottants.length > 0) {
    const enAttente = new Map(paragraphes.filter(({ flottant }) => flottant).map((paragraphe) => [paragraphe.p, paragraphe]));
    let deplaces = false;
    for (const p of document.querySelectorAll(PARAGRAPHES)) {
      let paragraphe = enAttente.get(p);
      if (paragraphe || rendus.has(p)) deplaces = true;
      else if (!deplaces) continue;
      if (!paragraphe && !p.classList.contains("fj-p")) continue;
      const aCoteDUnFlottant = aCote(p);
      if (!paragraphe && !aCoteDUnFlottant) continue;
      paragraphe ??= refaire(p);
      if (!paragraphe) continue;
      if (aCoteDUnFlottant) stats.flottants++;
      traiter(paragraphe, aCoteDUnFlottant ? largeursACote(paragraphe) : []);
    }
  }

  // 5. une première ligne en petites capitales est mesurée une fois rendue,
  // et son espacement des mots ajusté pour qu'elle finisse à la marge
  const aCorriger = lignesRendues
    .filter(({ p, spans }) => rendus.get(p)?.capitales && p.matches(".fj-p") && spans[0] === p.querySelector("span.fj"));
  const corrections = aCorriger.map((ligne) => [ligne, ecart(ligne)]);
  for (const [{ spans, ligne }, valeur] of corrections) {
    const espaces = (spans.map((span) => span.textContent).join("").trim().match(/[ \u00A0]+/g) ?? []).length;
    if (espaces === 0 || ligne.isLast) continue;
    for (const span of spans) span.style.wordSpacing = `${nombre(span.style.wordSpacing) - valeur / espaces}px`;
  }

  compter();
};

// écart en px entre la fin rendue d'une ligne et la fin prévue
// (largeur de la ligne, plus la ponctuation qui dépasse) ; la fin rendue
// comprend la boîte des éléments qui se ferment sur la ligne (icône des liens)
const ecart = ({ p, ligne, cible, spans, dernier }) => {
  const debut = spans[0].getBoundingClientRect().left + ligne.startHang;
  const bas = [...dernier.getClientRects()].at(-1);
  let fin = bas.right;
  for (let element = dernier.parentElement; element !== p; element = element.parentElement) {
    const rect = [...element.getClientRects()].at(-1);
    if (Math.abs(rect.bottom - bas.bottom) < bas.height / 2) fin = Math.max(fin, rect.right);
  }
  return fin - debut - cible - ligne.endHang;
};

// pour les tests
export const ecarts = () =>
  lignesRendues.map((rendue) => ({
    ecart: ecart(rendue),
    cible: rendue.cible,
    largeur: rendue.ligne.width,
    debut: rendue.spans[0].getBoundingClientRect().left,
    derniere: rendue.ligne.isLast,
    relachee: rendue.ligne.isRelaxed,
    espaceMots: rendue.ligne.wordSpacing,
    premiereApresIntertitre: rendue.spans[0] === rendue.p.querySelector("span.fj") && rendue.p.matches("h2 + p"),
  }));

// retour à la ligne. Une coupure sans espace (césure, ou après un trait d'union
// du texte) est cachée aux lecteurs d'écran, qui liraient sinon deux mots.
// Une coupure après une espace ne l'est pas : Chromium ne leur donne alors pas
// cette espace, et les deux mots seraient collés.
const retourALaLigne = (sansEspace) => {
  const br = document.createElement("br");
  br.className = "fj";
  if (sansEspace) br.setAttribute("aria-hidden", "true");
  return br;
};

const rendre = ({ p, segments }, lignesParSegment) => {
  p.classList.add("fj-p");
  segments.forEach(({ noeuds, prepare: pr }, index) => {
    const lignes = lignesParSegment[index];
    // début et fin de chaque ligne dans le texte du segment
    const bornes = lignes.map(({ ligne }) => [
      pr.starts[ligne.start] + (ligne.startOffset ?? 0),
      pr.starts[ligne.end - 1] + (ligne.endOffset ?? pr.words[ligne.end - 1].length),
    ]);
    const rendues = lignes.map((l) => ({ p, ...l, spans: [] }));
    let i = 0;
    let fin = 0;
    // une ligne vient de finir : un retour est à placer avant la suivante
    let retour = false;
    for (const noeud of noeuds) {
      const debut = fin;
      fin += noeud.data.length;
      const base = getComputedStyle(noeud.parentElement);
      const morceaux = [];
      let position = debut;
      while (position < fin) {
        if (i >= lignes.length || position < bornes[i][0]) {
          // espace entre deux lignes, ou avant la première
          const suite = i >= lignes.length ? fin : Math.min(fin, bornes[i][0]);
          morceaux.push(document.createTextNode(noeud.data.slice(position - debut, suite - debut)));
          position = suite;
          // le retour va après l'espace entre deux lignes, souvent hors des éléments :
          // un lien qui finit la ligne se ferme (avec son icône) avant le retour à la ligne
          if (retour && i < lignes.length && position === bornes[i][0]) {
            morceaux.push(retourALaLigne(false));
            retour = false;
          }
          continue;
        }
        const { ligne } = lignes[i];
        const suite = Math.min(fin, bornes[i][1]);
        // coupure sans espace (césure) : le retour suit le trait d'union
        if (retour) {
          morceaux.push(retourALaLigne(true));
          retour = false;
        }
        if (suite > position) {
          const span = document.createElement("span");
          span.className = "fj";
          span.textContent = noeud.data.slice(position - debut, suite - debut);
          span.style.wordSpacing = `${nombre(base.wordSpacing) + ligne.wordSpacing}px`;
          span.style.letterSpacing = `${nombre(base.letterSpacing) + ligne.letterSpacing}px`;
          if (position === bornes[i][0] && ligne.startHang) span.style.marginLeft = `${-ligne.startHang}px`;
          rendues[i].spans.push(span);
          rendues[i].dernier = span;
          morceaux.push(span);
        }
        position = suite;
        if (position === bornes[i][1]) {
          if (i < lignes.length - 1 && ligne.isHyphenated) {
            const trait = document.createElement("span");
            trait.className = "fj-trait";
            trait.setAttribute("aria-hidden", "true");
            rendues[i].dernier = trait;
            morceaux.push(trait);
          }
          retour = i < lignes.length - 1;
          i++;
        }
      }
      noeud.replaceWith(...morceaux);
    }
    lignesRendues.push(...rendues);
  });
};

// copie d'une sélection qui touche un paragraphe justifié. Le navigateur
// copierait un retour à la ligne à chaque fin de ligne (un mot coupé deviendrait
// deux mots, le trait de césure n'étant pas copié), et dans le HTML l'espacement
// et le white-space: nowrap de chaque ligne. Le presse-papiers reçoit plutôt
// une copie de la sélection remise dans son état d'origine.
const copier = (event) => {
  // texte d'un champ de formulaire : copie du navigateur
  if (event.target instanceof Element && event.target.closest("input, textarea")) return;
  const selection = getSelection();
  if (!selection || selection.isCollapsed || !event.clipboardData) return;
  const plages = Array.from({ length: selection.rangeCount }, (_, i) => selection.getRangeAt(i));
  const justifies = [...document.querySelectorAll("p.fj-p")];
  if (!plages.some((plage) => justifies.some((p) => plage.intersectsNode(p)))) return;
  const copie = document.createElement("div");
  for (const plage of plages) copie.append(plage.cloneContents());
  defaire(copie);
  for (const p of copie.querySelectorAll(".fj-p")) defaire(p);
  // adresses absolues, comme dans la copie du navigateur
  for (const element of copie.querySelectorAll("[href]")) element.setAttribute("href", element.href);
  for (const element of copie.querySelectorAll("[src]")) element.setAttribute("src", element.src);
  // texte brut : innerText (retours entre les paragraphes, <br> d'origine),
  // qui demande un élément rendu ; il est placé hors de l'écran
  copie.style.cssText = "position: fixed; top: 0; left: -10000px; width: 1000px;";
  document.body.append(copie);
  const texte = copie.innerText;
  copie.remove();
  event.clipboardData.setData("text/plain", texte);
  event.clipboardData.setData("text/html", copie.innerHTML);
  event.preventDefault();
};

// premier passage quand les polices sont chargées, puis à chaque changement de largeur
let file = Promise.resolve();
export const termine = () => file;
const relancer = () => (file = file.then(justifier).catch((erreur) => console.error("justifier", erreur)));

const demarrer = () => {
  // pages sans chapô ni texte d'article : rien à faire
  if (!document.querySelector(PARAGRAPHES)) return;
  document.head.append(style);
  document.fonts.ready.then(() => {
    relancer();
    let largeur = document.querySelector("article")?.clientWidth;
    const observateur = new ResizeObserver(() => {
      const nouvelle = document.querySelector("article")?.clientWidth;
      if (nouvelle === largeur) return;
      largeur = nouvelle;
      requestAnimationFrame(relancer);
    });
    for (const section of document.querySelectorAll("article > section.chapo, article > section.texte")) {
      observateur.observe(section);
    }
  });
  // à l'impression, la largeur du texte change : le texte reprend sa forme d'origine
  addEventListener("beforeprint", () => {
    for (const p of document.querySelectorAll(PARAGRAPHES)) defaire(p);
  });
  addEventListener("afterprint", relancer);
  document.addEventListener("copy", copier);
};

// le script est chargé dans le <head>, sans attendre la page (async)
if (document.readyState === "loading") addEventListener("DOMContentLoaded", demarrer);
else demarrer();

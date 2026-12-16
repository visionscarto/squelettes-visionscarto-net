// Césure française et italienne pour fast-justify : motifs TeX (hyph-fr,
// hyph-it) du paquet hyphen. Chaque fonction renvoie les morceaux du mot,
// que addHyphenation attend.
import { hyphenateSync as francais } from "hyphen/fr";
import { hyphenateSync as italien } from "hyphen/it";

const lettres = (texte) => texte.match(/\p{L}/gu)?.length ?? 0;

// au moins `gauche` lettres avant une coupure et `droite` lettres après
const decouper = (hyphenateSync, gauche, droite) => (word) => {
  const morceaux = [];
  for (const morceau of hyphenateSync(word).split("­")) {
    const avant = morceaux.join("");
    if (morceaux.length > 0 && (lettres(avant) < gauche || lettres(word.slice(avant.length)) < droite)) {
      morceaux[morceaux.length - 1] += morceau;
    } else {
      morceaux.push(morceau);
    }
  }
  return morceaux;
};

// réglages de TeX : 2 et 3 en français (babel), 2 et 2 en italien (hyph-it)
export const fr = decouper(francais, 2, 3);
export const it = decouper(italien, 2, 2);

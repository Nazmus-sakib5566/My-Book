// Word lists for the শব্দার্থ screen: four English kinds, two Bangla

import { BN_ANTONYMS } from "./wordlists/bnAntonyms";
import { BN_SYNONYMS } from "./wordlists/bnSynonyms";
import { GROUP_VERBS } from "./wordlists/groupVerbs";
import { IDIOMS } from "./wordlists/idioms";
import { PREPOSITIONS } from "./wordlists/prepositions";
import { WordEntry } from "./wordlists/types";
import { VOCABULARY } from "./wordlists/vocabulary";

export type WordKind =
  | "vocab"
  | "idiom"
  | "groupVerb"
  | "prep"
  | "bnSyn"
  | "bnAnt";

export type Word = WordEntry & {
  id: string;
  kind: WordKind;
};

export const KINDS: { key: WordKind; title: string }[] = [
  { key: "vocab", title: "Vocabulary" },
  { key: "idiom", title: "Idioms" },
  { key: "groupVerb", title: "Group Verbs" },
  { key: "prep", title: "Prepositions" },
  { key: "bnSyn", title: "সমার্থক শব্দ" },
  { key: "bnAnt", title: "বিপরীত শব্দ" },
];

const SOURCES: Record<WordKind, WordEntry[]> = {
  vocab: VOCABULARY,
  idiom: IDIOMS,
  groupVerb: GROUP_VERBS,
  prep: PREPOSITIONS,
  bnSyn: BN_SYNONYMS,
  bnAnt: BN_ANTONYMS,
};

// The id comes from the kind and the word itself, so stars and
// bookmarks stay on the right word when more words are added later
export const WORDS: Word[] = KINDS.flatMap(({ key }) =>
  SOURCES[key].map((w) => ({ ...w, kind: key, id: `${key}:${w.word.toLowerCase()}` }))
).sort((a, b) =>
  a.word.localeCompare(b.word, isBangla(a.word) ? "bn" : "en", {
    sensitivity: "base",
  })
);

// Bangla script letters and signs
function isBangla(text: string) {
  const c = text.trim().charCodeAt(0);
  return c >= 0x0980 && c <= 0x09ff;
}

// First letter for the letter filter: A to Z, or the Bangla letter
// (অ, আ, ক, খ…); anything else goes under "#"
export const letterOf = (word: string) => {
  const first = word.trim().charAt(0).toUpperCase();
  if (first >= "A" && first <= "Z") return first;
  if (isBangla(first)) return first;
  return "#";
};

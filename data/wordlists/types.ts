// One entry of a word list. Only `word` and `meaning` are needed;
// the rest show on the card when present.
export type WordEntry = {
  word: string; // English word or phrase
  meaning: string; // Bangla meaning
  pos?: string; // part of speech, e.g. "noun", "adj"
  synonyms?: string[];
  antonyms?: string[];
  example?: string;
};

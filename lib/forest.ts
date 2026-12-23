import AsyncStorage from "@react-native-async-storage/async-storage";

import { Book, getUserId } from "./api";

// ========================================
// MILESTONES (books finished, re-reads included)
// ========================================

// The big tree is fully green
export const TREE_FULL = 200;
// Young trees have grown around it
export const GROVE_FULL = 400;
// A whole green forest
export const FOREST_FULL = 1000;

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

// How far each part of the scene has grown, each from 0 to 1
export type Growth = {
  tree: number; // big tree, books 0 to 200
  grove: number; // young trees, books 200 to 400
  forest: number; // the forest, books 400 to 1000
};

export function growthFor(finished: number): Growth {
  return {
    tree: clamp01(finished / TREE_FULL),
    grove: clamp01((finished - TREE_FULL) / (GROVE_FULL - TREE_FULL)),
    forest: clamp01((finished - GROVE_FULL) / (FOREST_FULL - GROVE_FULL)),
  };
}

// Title, line under it, and the next milestone to show progress toward
export function stageFor(finished: number) {
  if (finished <= 0) {
    return {
      title: "একটা মরা গাছ",
      line: "প্রথম বইটা শেষ করুন, গাছটা বাঁচতে শুরু করবে।",
      from: 0,
      to: TREE_FULL,
      goal: "গাছ পুরো সতেজ",
    };
  }

  if (finished < TREE_FULL) {
    return {
      title: "গাছটা বেঁচে উঠছে",
      line: "প্রতিটা বই শেষ হলে নতুন পাতা গজায়।",
      from: 0,
      to: TREE_FULL,
      goal: "গাছ পুরো সতেজ",
    };
  }

  if (finished < GROVE_FULL) {
    return {
      title: "পাশে ছোট গাছ জন্মাচ্ছে",
      line: "বড় গাছটা সতেজ। এখন চারপাশে নতুন চারা।",
      from: TREE_FULL,
      to: GROVE_FULL,
      goal: "সব ছোট গাছ বড়",
    };
  }

  if (finished < FOREST_FULL) {
    return {
      title: "বন তৈরি হচ্ছে",
      line: "দূরে আরো গাছ, মাটিতে ফুল ফুটছে।",
      from: GROVE_FULL,
      to: FOREST_FULL,
      goal: "পুরো সবুজ বন",
    };
  }

  return {
    title: "সবুজ বন 🌳",
    line: `${FOREST_FULL}টা বই! আপনার পুরো বন সতেজ আর সবুজ।`,
    from: FOREST_FULL,
    to: FOREST_FULL,
    goal: "",
  };
}

// ========================================
// COUNT
// ========================================

// Every time a book was read to the end counts, re-reads too.
// A book deleted from History takes its stars with it, so the tree goes back.
export const countFinished = (books: Book[]) =>
  books.reduce((sum, book) => sum + (book.timesRead || 0), 0);

// Books finished since the forest was last opened; remembers this visit
export async function takeFresh(
  count: number,
  place = "forest"
): Promise<number> {
  try {
    const key = `${place}_seen_${(await getUserId()) ?? "me"}`;
    const saved = await AsyncStorage.getItem(key);
    await AsyncStorage.setItem(key, String(count));
    // First visit: nothing to celebrate yet
    return saved === null ? 0 : Math.max(count - Number(saved), 0);
  } catch {
    return 0;
  }
}

// ========================================
// SECOND WORLD: THE RIVER VALLEY (books 1000 to 2000)
// ========================================

export const RIVER_FULL = 1200;
export const FRUIT_FULL = 1400;
export const ANIMALS_FULL = 1600;
export const HOUSE_FULL = 1800;
export const VALLEY_FULL = 2000;

// Books between two valley milestones
const VALLEY_STEP = 200;

// How far each part of the valley has grown, each from 0 to 1
export type ValleyGrowth = {
  river: number; // 1000 to 1200
  fruit: number; // 1200 to 1400
  animals: number; // 1400 to 1600
  house: number; // 1600 to 1800
  rainbow: number; // 1800 to 2000
};

export function valleyGrowthFor(finished: number): ValleyGrowth {
  const part = (end: number) =>
    clamp01((finished - (end - VALLEY_STEP)) / VALLEY_STEP);
  return {
    river: part(RIVER_FULL),
    fruit: part(FRUIT_FULL),
    animals: part(ANIMALS_FULL),
    house: part(HOUSE_FULL),
    rainbow: part(VALLEY_FULL),
  };
}

export function valleyStageFor(finished: number) {
  const steps = [
    {
      to: RIVER_FULL,
      title: "নদী বয়ে আসছে",
      line: "পাহাড় থেকে একটা নদী নেমে আসছে উপত্যকায়।",
      goal: "নদী পুরো বয়ে যাবে",
    },
    {
      to: FRUIT_FULL,
      title: "গাছে ফল ধরছে",
      line: "প্রতিটা বই শেষ হলে গাছে নতুন ফল।",
      goal: "গাছ ভরা ফল",
    },
    {
      to: ANIMALS_FULL,
      title: "পশুপাখি আসছে",
      line: "হরিণ, খরগোশ আর হাঁস উপত্যকায় আসছে।",
      goal: "সব পশুপাখি",
    },
    {
      to: HOUSE_FULL,
      title: "বই পড়ার ঘর তৈরি হচ্ছে",
      line: "নদীর পাড়ে একটু একটু করে ঘরটা উঠছে।",
      goal: "ঘর তৈরি",
    },
    {
      to: VALLEY_FULL,
      title: "আকাশে রংধনু উঠছে",
      line: "উপত্যকার আকাশে রংধনু ফুটে উঠছে।",
      goal: "রংধনু আর জোনাকি",
    },
  ];

  const step = steps.find((s) => finished < s.to);

  if (!step) {
    return {
      title: "জ্ঞানের উপত্যকা সম্পূর্ণ 🌈",
      line: `${VALLEY_FULL}টা বই! রংধনু, জোনাকি আর বই পড়ার ঘর, সব আপনার।`,
      from: VALLEY_FULL,
      to: VALLEY_FULL,
      goal: "",
    };
  }

  return { ...step, from: step.to - VALLEY_STEP };
}

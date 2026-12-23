import { Ionicons } from "@expo/vector-icons";

// Keep keys in sync with Backend/constants/categories.js
export type CategoryKey =
  | "bangla"
  | "english"
  | "math"
  | "ethics"
  | "history"
  | "bangladesh_affairs"
  | "international_affairs"
  | "job_books"
  | "translation_bn_en"
  | "translation_en_bn"
  | "newspaper"
  | "academic"
  | "islamic"
  | "quran"
  | "others";

export type Category = {
  key: CategoryKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  // Main color for icon, text and progress bar
  color: string;
};

export type CategoryGroup = {
  title: string;
  items: Category[];
};

export const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    title: "বিষয়",
    items: [
      { key: "bangla", label: "Bangla", icon: "language", color: "#E8590C" },
      { key: "english", label: "English", icon: "text", color: "#1C7ED6" },
      { key: "math", label: "Math", icon: "calculator", color: "#7048E8" },
      { key: "ethics", label: "Ethics", icon: "ribbon", color: "#D6336C" },
      { key: "history", label: "History", icon: "hourglass", color: "#B7791F" },
      {
        key: "bangladesh_affairs",
        label: "Bangladesh Affairs",
        icon: "flag",
        color: "#C92A2A",
      },
      {
        key: "international_affairs",
        label: "International Affairs",
        icon: "globe",
        color: "#1098AD",
      },
      {
        key: "job_books",
        label: "Job Books",
        icon: "briefcase",
        color: "#8B5E34",
      },
    ],
  },
  {
    title: "Written",
    items: [
      {
        key: "translation_bn_en",
        label: "Translation বাংলা → English",
        icon: "swap-horizontal",
        color: "#4263EB",
      },
      {
        key: "translation_en_bn",
        label: "Translation English → বাংলা",
        icon: "swap-horizontal",
        color: "#AE3EC9",
      },
    ],
  },
  {
    title: "Reading",
    items: [
      { key: "newspaper", label: "Newspaper", icon: "newspaper", color: "#495057" },
      { key: "academic", label: "Academic Book", icon: "school", color: "#5C940D" },
      { key: "islamic", label: "Islamic Book", icon: "moon", color: "#087F5B" },
      { key: "quran", label: "Al-Quran", icon: "book", color: "#2B8A3E" },
    ],
  },
  {
    title: "অন্যান্য",
    items: [
      {
        key: "others",
        label: "Others",
        icon: "ellipsis-horizontal-circle",
        color: "#868E96",
      },
    ],
  },
];

export const CATEGORIES: Category[] = CATEGORY_GROUPS.flatMap(
  (group) => group.items
);

export const DEFAULT_CATEGORY: CategoryKey = "others";

export function getCategory(key?: string): Category {
  return (
    CATEGORIES.find((c) => c.key === key) ??
    CATEGORIES.find((c) => c.key === DEFAULT_CATEGORY)!
  );
}

// Light background version of a category color (#RRGGBB + alpha)
export function tint(color: string, alpha = "1A") {
  return `${color}${alpha}`;
}

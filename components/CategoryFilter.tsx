import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

import {
  CATEGORIES,
  Category,
  CategoryKey,
  getCategory,
} from "../constants/categories";
import { C } from "../constants/theme";

type WithCategory = { category?: string };
type UsedCategory = Category & { count: number };

// Filter state for a list of books, with per-category counts
export function useCategoryFilter<T extends WithCategory>(books: T[]) {
  const [filter, setFilter] = useState<CategoryKey | "all">("all");

  // Categories that have at least one book, in the standard order
  const usedCategories = useMemo<UsedCategory[]>(() => {
    const counts = new Map<CategoryKey, number>();
    for (const book of books) {
      const key = getCategory(book.category).key;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return CATEGORIES.filter((c) => counts.has(c.key)).map((c) => ({
      ...c,
      count: counts.get(c.key)!,
    }));
  }, [books]);

  // Fall back to "all" once the filtered category has no books left
  const activeFilter: CategoryKey | "all" =
    filter !== "all" && usedCategories.some((c) => c.key === filter)
      ? filter
      : "all";

  const visibleBooks =
    activeFilter === "all"
      ? books
      : books.filter(
          (book) => getCategory(book.category).key === activeFilter
        );

  return {
    activeFilter,
    setFilter,
    usedCategories,
    visibleBooks,
    total: books.length,
  };
}

type BarProps = {
  activeFilter: CategoryKey | "all";
  setFilter: (key: CategoryKey | "all") => void;
  usedCategories: UsedCategory[];
  total: number;
};

// Horizontal chips: "All 8", "Math 3", ...
export function CategoryFilterBar({
  activeFilter,
  setFilter,
  usedCategories,
  total,
}: BarProps) {
  if (usedCategories.length === 0) {
    return null;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={s.row}
      style={s.bar}
    >
      <Chip
        label={`All ${total}`}
        active={activeFilter === "all"}
        onPress={() => setFilter("all")}
      />
      {usedCategories.map((c) => (
        <Chip
          key={c.key}
          label={`${c.label} ${c.count}`}
          active={activeFilter === c.key}
          onPress={() => setFilter(c.key)}
        />
      ))}
    </ScrollView>
  );
}

function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[s.chip, active && s.chipActive]}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
    >
      <Text style={[s.text, active && s.textActive]}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  // Android squeezes a horizontal ScrollView above a list; keep its height
  bar: {
    flexGrow: 0,
    flexShrink: 0,
  },

  row: {
    gap: 8,
    paddingHorizontal: 20,
    paddingBottom: 14,
  },

  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.surface,
  },

  chipActive: {
    backgroundColor: C.ink,
    borderColor: C.ink,
  },

  text: {
    color: C.ink,
    fontSize: 13,
    fontWeight: "600",
  },

  textActive: {
    color: "#FFFFFF",
  },
});

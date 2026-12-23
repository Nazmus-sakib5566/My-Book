import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { WordCard } from "../components/words/WordCard";
import { tint } from "../constants/categories";
import { C, MAX_WIDTH } from "../constants/theme";
import { KINDS, WORDS, Word, WordKind, letterOf } from "../data/words";
import { goBack, haptic } from "../lib/feedback";
import { useReadCounts } from "../lib/useReadCounts";

// Starred word ids, kept on this device
const SAVED_KEY = "words_saved";

type Filter = "all" | "saved" | string; // or a letter A–Z / "#"

export default function WordsScreen() {
  const listRef = useRef<FlatList<Word>>(null);

  const [kind, setKind] = useState<WordKind>("vocab");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const { counts: reads, addRead, removeRead } = useReadCounts("words_reads");

  // ========================================
  // SAVED (stars)
  // ========================================

  useEffect(() => {
    AsyncStorage.getItem(SAVED_KEY)
      .then((raw) => {
        if (raw) {
          setSaved(new Set(JSON.parse(raw)));
        }
      })
      .catch(() => {});
  }, []);

  const toggleSave = useCallback((id: string) => {
    haptic.tap();
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      AsyncStorage.setItem(SAVED_KEY, JSON.stringify([...next])).catch(() => {});
      return next;
    });
  }, []);

  // ========================================
  // PRACTICE MODE
  // ========================================

  const toggleReveal = useCallback((id: string) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const togglePractice = () => {
    setPractice((p) => !p);
    setRevealed(new Set());
  };

  // ========================================
  // FILTERED LIST
  // ========================================

  // Letters that have at least one word
  // Words of the chosen kind, and how many each kind has
  const all = useMemo(() => WORDS.filter((w) => w.kind === kind), [kind]);
  const kindCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    WORDS.forEach((w) => {
      counts[w.kind] = (counts[w.kind] ?? 0) + 1;
    });
    return counts;
  }, []);

  const changeKind = (next: WordKind) => {
    setKind(next);
    setFilter((f) => (f === "saved" ? f : "all"));
    setRevealed(new Set());
  };

  const letters = useMemo(
    () => [...new Set(all.map((w) => letterOf(w.word)))],
    [all]
  );

  const savedCount = useMemo(
    () => all.filter((w) => saved.has(w.id)).length,
    [all, saved]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();

    return all.filter((w) => {
      if (filter === "saved" && !saved.has(w.id)) return false;
      if (filter !== "all" && filter !== "saved" && letterOf(w.word) !== filter) {
        return false;
      }
      if (
        q &&
        !w.word.toLowerCase().includes(q) &&
        !w.meaning.toLowerCase().includes(q) &&
        !(w.synonyms ?? []).some((x) => x.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [all, filter, query, saved]);

  // Back to the top whenever the filter changes
  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [kind, filter]);

  // ========================================
  // UI
  // ========================================

  const renderItem = ({ item }: { item: Word }) => (
    <WordCard
      item={item}
      practice={practice}
      showMeaning={!practice || revealed.has(item.id)}
      saved={saved.has(item.id)}
      reads={reads[item.id] ?? 0}
      onRead={addRead}
      onUndoRead={removeRead}
      onToggleReveal={toggleReveal}
      onToggleSave={toggleSave}
    />
  );

  const emptyText =
    all.length === 0
      ? "এখনো কোনো শব্দ যোগ হয়নি।"
      : filter === "saved" && !query
        ? "Bookmark চেপে পছন্দের শব্দ এখানে জমা করুন।"
        : "কিছু পাওয়া যায়নি।";

  return (
    <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
      <StatusBar style="dark" />

      {/* HEADER */}
      <View style={s.header}>
        <Pressable
          style={s.headerButton}
          onPress={goBack}
          hitSlop={4}
          accessibilityLabel="Back"
        >
          <Ionicons name="arrow-back" size={21} color={C.ink} />
        </Pressable>

        <View style={s.flex}>
          <Text style={s.title}>শব্দার্থ</Text>
          <Text style={s.subtitle}>{visible.length} টি শব্দ</Text>
        </View>

        <Pressable
          style={[s.practice, practice && s.practiceActive]}
          onPress={togglePractice}
          accessibilityRole="switch"
          accessibilityState={{ checked: practice }}
        >
          <Ionicons
            name={practice ? "eye-off" : "eye-off-outline"}
            size={16}
            color={practice ? "#FFFFFF" : C.ink}
          />
          <Text style={[s.practiceText, practice && s.practiceTextActive]}>
            Practice
          </Text>
        </Pressable>
      </View>

      {/* KINDS */}
      <View style={s.kinds}>
        {KINDS.map((k) => {
          const active = kind === k.key;
          return (
            <Pressable
              key={k.key}
              style={[s.kind, active && s.kindActive]}
              onPress={() => changeKind(k.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <Text
                style={[s.kindText, active && s.kindTextActive]}
                numberOfLines={1}
              >
                {k.title}
              </Text>
              <Text style={[s.kindCount, active && s.kindTextActive]}>
                {kindCounts[k.key] ?? 0}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* SEARCH */}
      <View style={s.search}>
        <Ionicons name="search" size={18} color={C.muted} />
        <TextInput
          style={s.searchInput}
          placeholder="শব্দ বা অর্থ খুঁজুন… / Search…"
          placeholderTextColor={C.muted}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery("")} hitSlop={10}>
            <Ionicons name="close-circle" size={18} color={C.muted} />
          </Pressable>
        )}
      </View>

      {/* LETTERS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.chipsBar}
        contentContainerStyle={s.chips}
      >
        <Chip
          label={`All ${all.length}`}
          active={filter === "all"}
          onPress={() => setFilter("all")}
        />
        <Chip
          label={`Saved ${savedCount}`}
          color={C.gold}
          active={filter === "saved"}
          onPress={() => setFilter("saved")}
        />
        {letters.map((l) => (
          <Chip
            key={l}
            label={l}
            color={C.accent}
            active={filter === l}
            onPress={() => setFilter(l)}
          />
        ))}
      </ScrollView>

      {/* LIST */}
      <FlatList
        ref={listRef}
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        extraData={{ practice, revealed, saved, reads }}
        contentContainerStyle={s.list}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        initialNumToRender={12}
        windowSize={11}
        ListEmptyComponent={
          <View style={s.empty}>
            <Ionicons
              name={
                all.length === 0
                  ? "book-outline"
                  : filter === "saved"
                    ? "star-outline"
                    : "search-outline"
              }
              size={34}
              color={C.muted}
            />
            <Text style={s.emptyText}>{emptyText}</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function Chip({
  label,
  active,
  color = C.ink,
  onPress,
}: {
  label: string;
  active: boolean;
  color?: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[
        s.chip,
        active
          ? { backgroundColor: color, borderColor: color }
          : { backgroundColor: tint(color === C.ink ? "#868E96" : color) },
      ]}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
    >
      <Text style={[s.chipText, active && s.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

// ========================================
// STYLES
// ========================================

const s = StyleSheet.create({
  safe: {
    flex: 1,
    width: "100%",
    maxWidth: MAX_WIDTH,
    alignSelf: "center",
    backgroundColor: C.bg,
  },

  flex: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
  },

  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.surface,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 2px 8px rgba(19, 41, 31, 0.06)",
  },

  title: {
    color: C.ink,
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.3,
  },

  subtitle: {
    color: C.muted,
    fontSize: 13,
    marginTop: 1,
  },

  practice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    height: 38,
    borderRadius: 12,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
  },

  practiceActive: {
    backgroundColor: C.accent,
    borderColor: C.accent,
  },

  practiceText: {
    color: C.ink,
    fontSize: 13,
    fontWeight: "700",
  },

  practiceTextActive: {
    color: "#FFFFFF",
  },

  kinds: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginHorizontal: 20,
    marginBottom: 12,
  },

  kind: {
    flexBasis: "30%",
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    height: 48,
    paddingHorizontal: 6,
    borderRadius: 12,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
  },

  kindActive: {
    backgroundColor: C.accent,
    borderColor: C.accent,
  },

  kindText: {
    color: C.ink,
    fontSize: 13,
    fontWeight: "700",
  },

  kindCount: {
    color: C.muted,
    fontSize: 11,
    fontWeight: "700",
    marginTop: 1,
  },

  kindTextActive: {
    color: "#FFFFFF",
  },

  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: 46,
    marginHorizontal: 20,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
  },

  searchInput: {
    flex: 1,
    height: "100%",
    color: C.ink,
    fontSize: 15,
  },

  // Android squeezes a horizontal ScrollView above a list; keep its height
  chipsBar: {
    flexGrow: 0,
    flexShrink: 0,
  },

  chips: {
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },

  chip: {
    minWidth: 38,
    alignItems: "center",
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "transparent",
  },

  chipText: {
    color: C.ink,
    fontSize: 13,
    fontWeight: "600",
  },

  chipTextActive: {
    color: "#FFFFFF",
  },

  list: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },

  empty: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },

  emptyText: {
    color: C.muted,
    fontSize: 14,
    textAlign: "center",
  },
});

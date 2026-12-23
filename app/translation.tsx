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

import { SentenceCard } from "../components/translation/SentenceCard";
import { tint } from "../constants/categories";
import { C, MAX_WIDTH } from "../constants/theme";
import { goBack, haptic } from "../lib/feedback";
import { useReadCounts } from "../lib/useReadCounts";
import {
  Direction,
  PARAGRAPH_LIST,
  SENTENCES,
  Sentence,
  TOPICS,
  getTopic,
} from "../data/translations";

// Starred sentence and paragraph ids, kept on this device
const SAVED_KEY = "translation_saved";

type TopicFilter = "all" | "saved" | string;
type Mode = "sentence" | "paragraph";

export default function TranslationScreen() {
  const listRef = useRef<FlatList<Sentence>>(null);

  const [mode, setMode] = useState<Mode>("sentence");
  const [direction, setDirection] = useState<Direction>("bnToEn");
  const [topic, setTopic] = useState<TopicFilter>("all");
  const [query, setQuery] = useState("");
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const { counts: reads, addRead, removeRead } = useReadCounts("translation_reads");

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

  const all = (mode === "sentence" ? SENTENCES : PARAGRAPH_LIST)[direction];
  const unit = mode === "sentence" ? "বাক্য" : "অনুচ্ছেদ";

  // Topics that have items in this mode and direction
  const topics = useMemo(
    () => TOPICS.filter((t) => all.some((x) => x.topic === t.key)),
    [all]
  );

  const changeMode = (next: Mode) => {
    setMode(next);
    setTopic((t) => (t === "saved" ? t : "all"));
    setRevealed(new Set());
  };

  const savedCount = useMemo(
    () => all.filter((s) => saved.has(s.id)).length,
    [all, saved]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();

    return all.filter((s) => {
      if (topic === "saved" && !saved.has(s.id)) return false;
      if (topic !== "all" && topic !== "saved" && s.topic !== topic) return false;
      if (
        q &&
        !s.question.toLowerCase().includes(q) &&
        !s.answer.toLowerCase().includes(q) &&
        !(s.title ?? "").toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [all, topic, query, saved]);

  // Back to the top whenever the filter changes
  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [mode, direction, topic]);

  // ========================================
  // UI
  // ========================================

  const renderItem = ({ item }: { item: Sentence }) => {
    const t = getTopic(item.topic);

    return (
      <SentenceCard
        item={item}
        topicTitle={t?.title ?? ""}
        color={t?.color ?? C.accent}
        practice={practice}
        showAnswer={!practice || revealed.has(item.id)}
        saved={saved.has(item.id)}
        reads={reads[item.id] ?? 0}
        onRead={addRead}
        onUndoRead={removeRead}
        onToggleReveal={toggleReveal}
        onToggleSave={toggleSave}
      />
    );
  };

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
          <Text style={s.title}>অনুবাদ</Text>
          <Text style={s.subtitle}>
            {visible.length} টি {unit}
          </Text>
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

      {/* MODE */}
      <View style={s.modeRow}>
        <ModeTab
          label="বাক্য"
          icon="chatbox-ellipses-outline"
          active={mode === "sentence"}
          onPress={() => changeMode("sentence")}
        />
        <ModeTab
          label="অনুচ্ছেদ"
          icon="document-text-outline"
          active={mode === "paragraph"}
          onPress={() => changeMode("paragraph")}
        />
      </View>

      {/* DIRECTION */}
      <View style={s.segment}>
        <SegmentButton
          label="বাংলা → English"
          active={direction === "bnToEn"}
          onPress={() => setDirection("bnToEn")}
        />
        <SegmentButton
          label="English → বাংলা"
          active={direction === "enToBn"}
          onPress={() => setDirection("enToBn")}
        />
      </View>

      {/* SEARCH */}
      <View style={s.search}>
        <Ionicons name="search" size={18} color={C.muted} />
        <TextInput
          style={s.searchInput}
          placeholder="খুঁজুন… / Search…"
          placeholderTextColor={C.muted}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery("")} hitSlop={10}>
            <Ionicons name="close-circle" size={18} color={C.muted} />
          </Pressable>
        )}
      </View>

      {/* TOPICS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.chipsBar}
        contentContainerStyle={s.chips}
      >
        <Chip
          label={`All ${all.length}`}
          active={topic === "all"}
          onPress={() => setTopic("all")}
        />
        <Chip
          label={`Saved ${savedCount}`}
          color={C.gold}
          active={topic === "saved"}
          onPress={() => setTopic("saved")}
        />
        {topics.map((t) => (
          <Chip
            key={t.key}
            label={t.title}
            color={t.color}
            active={topic === t.key}
            onPress={() => setTopic(t.key)}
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
        initialNumToRender={10}
        windowSize={11}
        ListEmptyComponent={
          <View style={s.empty}>
            <Ionicons
              name={topic === "saved" ? "star-outline" : "search-outline"}
              size={34}
              color={C.muted}
            />
            <Text style={s.emptyText}>
              {topic === "saved" && !query
                ? `Bookmark চেপে পছন্দের ${unit} এখানে জমা করুন।`
                : "কিছু পাওয়া যায়নি।"}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function ModeTab({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[s.modeTab, active && s.modeTabActive]}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
    >
      <Ionicons name={icon} size={17} color={active ? "#FFFFFF" : C.ink} />
      <Text style={[s.modeText, active && s.modeTextActive]}>{label}</Text>
    </Pressable>
  );
}

function SegmentButton({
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
      style={[s.segmentButton, active && s.segmentActive]}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
    >
      <Text style={[s.segmentText, active && s.segmentTextActive]}>
        {label}
      </Text>
    </Pressable>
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

  modeRow: {
    flexDirection: "row",
    gap: 10,
    marginHorizontal: 20,
    marginBottom: 10,
  },

  modeTab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
  },

  modeTabActive: {
    backgroundColor: C.ink,
    borderColor: C.ink,
  },

  modeText: {
    color: C.ink,
    fontSize: 15,
    fontWeight: "700",
  },

  modeTextActive: {
    color: "#FFFFFF",
  },

  segment: {
    flexDirection: "row",
    marginHorizontal: 20,
    padding: 4,
    borderRadius: 14,
    backgroundColor: C.border,
  },

  segmentButton: {
    flex: 1,
    height: 40,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },

  segmentActive: {
    backgroundColor: C.surface,
    boxShadow: "0px 2px 6px rgba(19, 41, 31, 0.08)",
  },

  segmentText: {
    color: C.muted,
    fontSize: 14,
    fontWeight: "700",
  },

  segmentTextActive: {
    color: C.ink,
  },

  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: 46,
    marginHorizontal: 20,
    marginTop: 12,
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

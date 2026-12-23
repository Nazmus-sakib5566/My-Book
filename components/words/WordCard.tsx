import { Ionicons } from "@expo/vector-icons";
import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { C } from "../../constants/theme";
import { Word } from "../../data/words";
import { ReadBar } from "../ReadBar";

type Props = {
  item: Word;
  // Practice mode: meaning hidden until tapped
  practice: boolean;
  showMeaning: boolean;
  saved: boolean;
  reads: number;
  onRead: (id: string) => void;
  onUndoRead: (id: string) => void;
  onToggleReveal: (id: string) => void;
  onToggleSave: (id: string) => void;
};

function WordCardBase({
  item,
  practice,
  showMeaning,
  saved,
  reads,
  onRead,
  onUndoRead,
  onToggleReveal,
  onToggleSave,
}: Props) {
  return (
    <Pressable
      style={s.card}
      onPress={practice ? () => onToggleReveal(item.id) : undefined}
      disabled={!practice}
    >
      {/* WORD + PART OF SPEECH + STAR */}
      <View style={s.top}>
        <View style={s.flex}>
          <Text style={s.word} selectable={!practice}>
            {item.word}
          </Text>
          {item.pos ? <Text style={s.pos}>{item.pos}</Text> : null}
        </View>

        <Pressable
          onPress={() => onToggleSave(item.id)}
          hitSlop={10}
          accessibilityLabel={saved ? "Remove from saved" : "Save"}
        >
          <Ionicons
            name={saved ? "bookmark" : "bookmark-outline"}
            size={20}
            color={saved ? C.gold : C.muted}
          />
        </Pressable>
      </View>

      {showMeaning ? (
        <>
          {/* MEANING */}
          <View style={s.meaningBox}>
            <Text style={s.meaning} selectable={!practice}>
              {item.meaning}
            </Text>
          </View>

          {/* SYNONYMS / ANTONYMS */}
          {item.synonyms?.length ? (
            <WordRow label="সমার্থক" words={item.synonyms} color={C.accent} />
          ) : null}
          {item.antonyms?.length ? (
            <WordRow label="বিপরীত" words={item.antonyms} color={C.danger} />
          ) : null}

          {/* EXAMPLE */}
          {item.example ? (
            <Text style={s.example} selectable={!practice}>
              “{item.example}”
            </Text>
          ) : null}
        </>
      ) : (
        <View style={s.hidden}>
          <Ionicons name="eye-outline" size={16} color={C.muted} />
          <Text style={s.hiddenText}>উত্তর দেখতে tap করুন</Text>
        </View>
      )}

      {/* READ STARS */}
      <ReadBar id={item.id} count={reads} onRead={onRead} onUndo={onUndoRead} />
    </Pressable>
  );
}

function WordRow({
  label,
  words,
  color,
}: {
  label: string;
  words: string[];
  color: string;
}) {
  return (
    <View style={s.row}>
      <Text style={[s.rowLabel, { color }]}>{label}</Text>
      <Text style={s.rowWords}>{words.join(", ")}</Text>
    </View>
  );
}

export const WordCard = memo(WordCardBase);

const s = StyleSheet.create({
  card: {
    backgroundColor: C.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    boxShadow: "0px 3px 12px rgba(19, 41, 31, 0.06)",
  },

  flex: {
    flex: 1,
  },

  top: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },

  word: {
    color: C.ink,
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.2,
  },

  pos: {
    color: C.gold,
    fontSize: 12,
    fontWeight: "700",
    fontStyle: "italic",
    marginTop: 2,
  },

  meaningBox: {
    marginTop: 10,
    paddingLeft: 12,
    borderLeftWidth: 3,
    borderLeftColor: C.accent,
  },

  meaning: {
    color: C.ink,
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 26,
  },

  row: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
  },

  rowLabel: {
    fontSize: 13,
    fontWeight: "800",
  },

  rowWords: {
    flex: 1,
    color: C.ink,
    fontSize: 14,
    lineHeight: 20,
  },

  example: {
    color: C.muted,
    fontSize: 14,
    fontStyle: "italic",
    lineHeight: 21,
    marginTop: 10,
  },

  hidden: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: C.bg,
  },

  hiddenText: {
    color: C.muted,
    fontSize: 13,
    fontWeight: "600",
  },
});

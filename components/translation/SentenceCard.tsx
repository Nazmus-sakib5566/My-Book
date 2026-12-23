import { Ionicons } from "@expo/vector-icons";
import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { tint } from "../../constants/categories";
import { C } from "../../constants/theme";
import { Sentence } from "../../data/translations";
import { ReadBar } from "../ReadBar";

type Props = {
  item: Sentence;
  topicTitle: string;
  color: string;
  showAnswer: boolean;
  // Practice mode: answer hidden until tapped
  practice: boolean;
  saved: boolean;
  reads: number;
  onRead: (id: string) => void;
  onUndoRead: (id: string) => void;
  onToggleReveal: (id: string) => void;
  onToggleSave: (id: string) => void;
};

function SentenceCardBase({
  item,
  topicTitle,
  color,
  showAnswer,
  practice,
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
      {/* META ROW */}
      <View style={s.metaRow}>
        <View style={[s.badge, { backgroundColor: tint(color) }]}>
          <Text style={[s.badgeText, { color }]}>#{item.no}</Text>
        </View>
        <Text style={s.topic} numberOfLines={1}>
          {topicTitle}
        </Text>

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

      {/* PARAGRAPH TITLE */}
      {item.title ? <Text style={s.title}>{item.title}</Text> : null}

      {/* QUESTION */}
      <Text
        style={[s.question, item.title ? s.questionLong : null]}
        selectable={!practice}
      >
        {item.question}
      </Text>

      {/* ANSWER */}
      {showAnswer ? (
        <View style={[s.answerBox, { borderLeftColor: color }]}>
          <Text
            style={[s.answer, item.title ? s.answerLong : null]}
            selectable={!practice}
          >
            {item.answer}
          </Text>
        </View>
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

export const SentenceCard = memo(SentenceCardBase);

const s = StyleSheet.create({
  card: {
    backgroundColor: C.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    boxShadow: "0px 3px 12px rgba(19, 41, 31, 0.06)",
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "800",
  },

  topic: {
    flex: 1,
    color: C.muted,
    fontSize: 12,
    fontWeight: "600",
  },

  question: {
    color: C.ink,
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 26,
  },

  title: {
    color: C.ink,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 8,
  },

  questionLong: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 27,
  },

  answerLong: {
    fontSize: 15,
    lineHeight: 25,
  },

  answerBox: {
    marginTop: 12,
    paddingLeft: 12,
    borderLeftWidth: 3,
  },

  answer: {
    color: C.ink,
    fontSize: 16,
    lineHeight: 25,
    opacity: 0.85,
  },

  hidden: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: C.border,
  },

  hiddenText: {
    color: C.muted,
    fontSize: 14,
  },
});

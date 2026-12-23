import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { C } from "../../constants/theme";
import { WORDS } from "../../data/words";
import { WordsLogo } from "../WordsLogo";

// Entry to the word meaning screen
export function WordsBanner({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      style={({ pressed }) => [s.card, pressed && s.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="শব্দার্থ"
    >
      <View style={s.tile}>
        <WordsLogo size={50} />
      </View>

      <View style={s.text}>
        <Text style={s.title}>শব্দার্থ</Text>
        <Text style={s.subtitle}>
          {WORDS.length} টি · Vocabulary, Idioms, Group Verbs, Prepositions, সমার্থক ও বিপরীত শব্দ
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color={C.muted} />
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: C.surface,
    borderRadius: 20,
    padding: 14,
    marginBottom: 22,
    boxShadow: "0px 3px 12px rgba(19, 41, 31, 0.06)",
  },

  pressed: {
    opacity: 0.85,
  },

  tile: {
    borderRadius: 15,
    boxShadow: "0px 4px 10px rgba(156, 106, 20, 0.3)",
  },

  text: {
    flex: 1,
  },

  title: {
    color: C.ink,
    fontSize: 16,
    fontWeight: "700",
  },

  subtitle: {
    color: C.muted,
    fontSize: 13,
    marginTop: 2,
  },
});

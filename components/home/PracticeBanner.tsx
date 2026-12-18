import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { C } from "../../constants/theme";
import { TOTAL_PARAGRAPHS, TOTAL_SENTENCES } from "../../data/translations";

// Entry to the translation practice screen
export function PracticeBanner({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      style={({ pressed }) => [s.card, pressed && s.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="অনুবাদ অনুশীলন"
    >
      <View style={s.tile}>
        <Ionicons name="language" size={24} color="#7048E8" />
      </View>

      <View style={s.text}>
        <Text style={s.title}>অনুবাদ অনুশীলন</Text>
        <Text style={s.subtitle}>
          {TOTAL_SENTENCES} বাক্য · {TOTAL_PARAGRAPHS} অনুচ্ছেদ · বাংলা ⇄ English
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
    shadowColor: C.ink,
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },

  pressed: {
    opacity: 0.85,
  },

  tile: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#7048E81A",
    justifyContent: "center",
    alignItems: "center",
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

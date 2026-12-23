import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { C } from "../constants/theme";
import { Stars } from "./Stars";

type Props = {
  id: string;
  count: number;
  onRead: (id: string) => void;
  onUndo: (id: string) => void;
};

// Bottom row of a card: one gold star for every time it was read.
// Tap "পড়েছি" for a star; long-press it to take one back.
export function ReadBar({ id, count, onRead, onUndo }: Props) {
  return (
    <View style={s.row}>
      <View style={s.left}>
        {count > 0 ? (
          <>
            <Stars count={count} size={15} />
            <Text style={s.count}>{count} বার পড়া</Text>
          </>
        ) : (
          <Text style={s.none}>এখনো পড়া হয়নি</Text>
        )}
      </View>

      <Pressable
        style={({ pressed }) => [s.button, pressed && s.pressed]}
        onPress={() => onRead(id)}
        onLongPress={count > 0 ? () => onUndo(id) : undefined}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="পড়েছি, একটা star যোগ করুন"
        accessibilityHint="চেপে ধরে রাখলে একটা star কমবে"
      >
        <Ionicons name="star" size={14} color={C.gold} />
        <Text style={s.buttonText}>পড়েছি +1</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  left: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },

  count: {
    color: C.gold,
    fontSize: 12,
    fontWeight: "700",
  },

  none: {
    color: C.muted,
    fontSize: 12,
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    height: 32,
    borderRadius: 10,
    backgroundColor: C.goldSoft,
  },

  pressed: {
    opacity: 0.7,
  },

  buttonText: {
    color: "#7A5A16",
    fontSize: 13,
    fontWeight: "800",
  },
});

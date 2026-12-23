import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { C } from "../constants/theme";

// Most stars drawn; past this the count is written as a number
const MAX_DRAWN = 5;

// One gold star for each time a book was read to the end
export function Stars({ count, size = 14 }: { count: number; size?: number }) {
  if (count <= 0) {
    return null;
  }

  const drawn = Math.min(count, MAX_DRAWN);

  return (
    <View
      style={s.row}
      accessibilityLabel={`${count} বার পড়া হয়েছে`}
      accessible
    >
      {Array.from({ length: drawn }, (_, i) => (
        <Ionicons key={i} name="star" size={size} color={C.gold} />
      ))}
      {count > MAX_DRAWN && (
        <Text style={[s.more, { fontSize: size - 1 }]}>×{count}</Text>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },

  more: {
    color: C.gold,
    fontWeight: "700",
    marginLeft: 3,
  },
});

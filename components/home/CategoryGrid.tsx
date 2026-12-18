import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import {
  CATEGORY_GROUPS,
  CategoryKey,
  tint,
} from "../../constants/categories";
import { C } from "../../constants/theme";

type Props = {
  selected: CategoryKey | null;
  onSelect: (key: CategoryKey) => void;
};

// All categories as colored chips, grouped under small titles
export function CategoryGrid({ selected, onSelect }: Props) {
  return (
    <View>
      {CATEGORY_GROUPS.map((group) => (
        <View key={group.title} style={s.group}>
          <Text style={s.groupTitle}>{group.title}</Text>

          <View style={s.chips}>
            {group.items.map((item) => {
              const active = item.key === selected;

              return (
                <Pressable
                  key={item.key}
                  style={[
                    s.chip,
                    { backgroundColor: active ? item.color : tint(item.color) },
                  ]}
                  onPress={() => onSelect(item.key)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                >
                  <Ionicons
                    name={item.icon}
                    size={15}
                    color={active ? "#FFFFFF" : item.color}
                  />
                  <Text style={[s.chipText, active && s.chipTextActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  group: {
    marginTop: 14,
  },

  groupTitle: {
    color: C.muted,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 10,
  },

  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
  },

  chipText: {
    color: C.ink,
    fontSize: 14,
    fontWeight: "500",
  },

  chipTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

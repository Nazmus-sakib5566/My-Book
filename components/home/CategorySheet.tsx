import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CategoryKey } from "../../constants/categories";
import { C, MAX_WIDTH } from "../../constants/theme";
import { CategoryGrid } from "./CategoryGrid";

type Props = {
  visible: boolean;
  selected: CategoryKey | null;
  onSelect: (key: CategoryKey) => void;
  onClose: () => void;
};

export function CategorySheet({ visible, selected, onSelect, onClose }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <View style={s.flex}>
        <Pressable style={s.backdrop} onPress={onClose} />

        <View style={[s.sheet, { paddingBottom: 16 + insets.bottom }]}>
          <View style={s.handle} />

          <View style={s.header}>
            <Text style={s.title}>Category</Text>
            <Pressable onPress={onClose} hitSlop={10} accessibilityLabel="Close">
              <Ionicons name="close" size={22} color={C.muted} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <CategoryGrid selected={selected} onSelect={onSelect} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  flex: {
    flex: 1,
  },

  backdrop: {
    flex: 1,
    backgroundColor: "rgba(19, 41, 31, 0.35)",
  },

  sheet: {
    width: "100%",
    maxWidth: MAX_WIDTH,
    alignSelf: "center",
    maxHeight: "80%",
    backgroundColor: C.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 10,
  },

  handle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.border,
    marginBottom: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },

  title: {
    color: C.ink,
    fontSize: 18,
    fontWeight: "700",
  },
});

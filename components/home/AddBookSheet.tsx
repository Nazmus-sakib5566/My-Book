import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Alert } from "../../lib/dialog";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CategoryKey } from "../../constants/categories";
import { C, MAX_WIDTH } from "../../constants/theme";
import { PrimaryButton } from "../auth/AuthUI";
import { CategoryGrid } from "./CategoryGrid";

type Props = {
  visible: boolean;
  // Pre-selected category (current filter or last used)
  initialCategory: CategoryKey | null;
  onClose: () => void;
  // Resolves true when the book was saved
  onAdd: (name: string, pages: number, category: CategoryKey) => Promise<boolean>;
};

export function AddBookSheet({ visible, initialCategory, onClose, onAdd }: Props) {
  const insets = useSafeAreaInsets();
  const pagesRef = useRef<TextInput>(null);

  const [name, setName] = useState("");
  const [pages, setPages] = useState("");
  const [category, setCategory] = useState<CategoryKey | null>(null);
  const [saving, setSaving] = useState(false);

  // Fresh form every time the sheet opens
  useEffect(() => {
    if (visible) {
      setName("");
      setPages("");
      setCategory(initialCategory);
    }
  }, [visible, initialCategory]);

  const close = () => {
    if (!saving) {
      onClose();
    }
  };

  const submit = async () => {
    const cleanName = name.trim();
    const total = Number(pages);

    if (!cleanName) {
      Alert.alert("বইয়ের নাম দিন।");
      return;
    }

    if (!pages.trim() || !Number.isInteger(total) || total <= 0) {
      Alert.alert("সঠিক page সংখ্যা দিন।");
      pagesRef.current?.focus();
      return;
    }

    if (!category) {
      Alert.alert("একটি category বাছুন।");
      return;
    }

    setSaving(true);
    const ok = await onAdd(cleanName, total, category);
    setSaving(false);

    if (ok) {
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={close}
    >
      <KeyboardAvoidingView
        style={s.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Pressable style={s.backdrop} onPress={close} />

        <View style={[s.sheet, { paddingBottom: 16 + insets.bottom }]}>
          <View style={s.handle} />

          <View style={s.header}>
            <Text style={s.title}>নতুন বই</Text>
            <Pressable
              onPress={close}
              disabled={saving}
              hitSlop={10}
              accessibilityLabel="Close"
            >
              <Ionicons name="close" size={22} color={C.muted} />
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={s.fields}>
              <TextInput
                style={[s.input, s.flex]}
                placeholder="বইয়ের নাম"
                placeholderTextColor={C.muted}
                value={name}
                onChangeText={setName}
                returnKeyType="next"
                onSubmitEditing={() => pagesRef.current?.focus()}
                editable={!saving}
                autoFocus
              />

              <TextInput
                ref={pagesRef}
                style={[s.input, s.pages]}
                placeholder="Pages"
                placeholderTextColor={C.muted}
                value={pages}
                onChangeText={setPages}
                keyboardType="number-pad"
                maxLength={6}
                editable={!saving}
              />
            </View>

            <CategoryGrid selected={category} onSelect={setCategory} />

            <View style={s.button}>
              <PrimaryButton label="যোগ করুন" onPress={submit} loading={saving} />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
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
    maxHeight: "88%",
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
    marginBottom: 14,
  },

  title: {
    color: C.ink,
    fontSize: 20,
    fontWeight: "800",
  },

  fields: {
    flexDirection: "row",
    gap: 8,
  },

  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: C.border,
    backgroundColor: C.bg,
    paddingHorizontal: 14,
    color: C.ink,
    fontSize: 15,
  },

  pages: {
    width: 90,
    textAlign: "center",
  },

  button: {
    marginTop: 12,
  },
});

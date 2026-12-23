import { Ionicons } from "@expo/vector-icons";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { C, MAX_WIDTH } from "../../constants/theme";
import { PrimaryButton } from "../auth/AuthUI";

type Props = {
  visible: boolean;
  title: string;
  text: string;
  saving: boolean;
  onChangeText: (text: string) => void;
  onSave: () => void;
  onClose: () => void;
};

export function NoteSheet({
  visible,
  title,
  text,
  saving,
  onChangeText,
  onSave,
  onClose,
}: Props) {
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
      <KeyboardAvoidingView
        style={s.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Tap outside to close */}
        <Pressable style={s.backdrop} onPress={onClose} />

        <View style={[s.sheet, { paddingBottom: 20 + insets.bottom }]}>
          <View style={s.handle} />

          <View style={s.header}>
            <Text style={s.title} numberOfLines={2}>
              {title}
            </Text>

            <Pressable
              onPress={onClose}
              disabled={saving}
              hitSlop={10}
              accessibilityLabel="Close"
            >
              <Ionicons name="close" size={22} color={C.muted} />
            </Pressable>
          </View>

          <TextInput
            style={s.input}
            placeholder="Note লিখুন…"
            placeholderTextColor={C.muted}
            value={text}
            onChangeText={onChangeText}
            multiline
            textAlignVertical="top"
            maxLength={5000}
            autoFocus={!text}
          />

          <PrimaryButton label="Save" onPress={onSave} loading={saving} />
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
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 14,
  },

  title: {
    flex: 1,
    color: C.ink,
    fontSize: 18,
    fontWeight: "700",
  },

  input: {
    minHeight: 160,
    maxHeight: 280,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: C.border,
    backgroundColor: C.bg,
    padding: 14,
    color: C.ink,
    fontSize: 15,
    lineHeight: 22,
  },
});

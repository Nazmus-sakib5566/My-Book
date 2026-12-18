import { useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { C } from "../constants/theme";
import { DialogState, setDialogHandler } from "../lib/dialog";

// In-app alert / confirm box, used on web (see lib/dialog.ts)
export function DialogHost() {
  const [dialog, setDialog] = useState<DialogState | null>(null);

  useEffect(() => {
    setDialogHandler(setDialog);
    return () => setDialogHandler(null);
  }, []);

  if (!dialog) {
    return null;
  }

  const cancel = dialog.buttons.find((b) => b.style === "cancel");

  const press = (index: number) => {
    const button = dialog.buttons[index];
    setDialog(null);
    button?.onPress?.();
  };

  const dismiss = () => {
    setDialog(null);
    cancel?.onPress?.();
  };

  return (
    <Modal visible transparent animationType="fade" onRequestClose={dismiss}>
      <View style={s.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={dismiss} />

        <View style={s.box} accessibilityRole="alert">
          <Text style={s.title}>{dialog.title}</Text>
          {dialog.message ? (
            <Text style={s.message}>{dialog.message}</Text>
          ) : null}

          <View style={s.buttons}>
            {dialog.buttons.map((button, index) => {
              const isCancel = button.style === "cancel";
              const isDanger = button.style === "destructive";

              return (
                <Pressable
                  key={`${button.text}-${index}`}
                  onPress={() => press(index)}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    s.button,
                    isCancel
                      ? s.buttonCancel
                      : { backgroundColor: isDanger ? C.danger : C.accent },
                    pressed && s.pressed,
                  ]}
                >
                  <Text style={[s.buttonText, isCancel && s.buttonTextCancel]}>
                    {button.text}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "rgba(31, 48, 40, 0.4)",
  },

  box: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: C.surface,
    borderRadius: 22,
    padding: 22,
  },

  title: {
    color: C.ink,
    fontSize: 18,
    fontWeight: "800",
  },

  message: {
    color: C.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 20,
  },

  button: {
    minWidth: 84,
    paddingHorizontal: 16,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonCancel: {
    backgroundColor: C.bg,
  },

  pressed: {
    opacity: 0.8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  buttonTextCancel: {
    color: C.ink,
  },
});

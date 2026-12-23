import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { ReactNode, forwardRef, useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { C } from "../../constants/theme";

export { C };

// ========================================
// SCREEN LAYOUT
// ========================================

type AuthScreenProps = {
  title: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthScreen({
  title,
  children,
  footer,
}: AuthScreenProps) {
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        style={s.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={s.brandName}>My Book</Text>
          <Text style={s.title}>{title}</Text>

          <View style={s.form}>{children}</View>

          <View style={s.footer}>{footer}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ========================================
// INPUT
// ========================================

type AuthFieldProps = TextInputProps & {
  secure?: boolean;
};

export const AuthField = forwardRef<TextInput, AuthFieldProps>(
  function AuthField({ secure, onFocus, onBlur, ...rest }, ref) {
    const [focused, setFocused] = useState(false);
    const [hidden, setHidden] = useState(true);

    return (
      <View style={[s.field, focused && s.fieldFocused]}>
        <TextInput
          ref={ref}
          style={s.input}
          placeholderTextColor={C.muted}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={secure && hidden}
          {...rest}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
        />

        {secure && (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={10}
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
          >
            <Ionicons
              name={hidden ? "eye-outline" : "eye-off-outline"}
              size={19}
              color={C.muted}
            />
          </Pressable>
        )}
      </View>
    );
  }
);

// ========================================
// BUTTON
// ========================================

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  loading?: boolean;
};

export function PrimaryButton({
  label,
  onPress,
  loading,
}: PrimaryButtonProps) {
  // The free server can take up to a minute to wake: say so after a while
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!loading) {
      return;
    }
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [loading]);

  return (
    <View>
      <Pressable
        onPress={onPress}
        disabled={loading}
        accessibilityRole="button"
        accessibilityState={{ busy: !!loading }}
        style={({ pressed }) => [
          s.button,
          (pressed || loading) && s.buttonPressed,
        ]}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={s.buttonText}>{label}</Text>
        )}
      </Pressable>

      {loading && slow && (
        <Text style={s.slowHint}>
          Server চালু হচ্ছে, প্রথমবার একটু সময় লাগতে পারে…
        </Text>
      )}
    </View>
  );
}

// ========================================
// FOOTER LINK  ("New here? Create account")
// ========================================

type FooterLinkProps = {
  text: string;
  link: string;
  onPress: () => void;
};

export function FooterLink({ text, link, onPress }: FooterLinkProps) {
  return (
    <View style={s.footerRow}>
      <Text style={s.footerText}>{text} </Text>
      <Pressable onPress={onPress} hitSlop={8}>
        <Text style={s.footerLink}>{link}</Text>
      </Pressable>
    </View>
  );
}

// ========================================
// STYLES
// ========================================

const s = StyleSheet.create({
  safe: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    backgroundColor: C.bg,
  },

  flex: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 26,
    paddingVertical: 32,
  },

  brandName: {
    color: C.accent,
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6,
  },

  title: {
    color: C.ink,
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 28,
  },

  form: {
    gap: 14,
  },

  field: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: C.border,
    backgroundColor: C.surface,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 12,
  },

  fieldFocused: {
    borderColor: C.accent,
  },

  input: {
    flex: 1,
    height: "100%",
    color: C.ink,
    fontSize: 15,
  },

  button: {
    height: 54,
    borderRadius: 14,
    backgroundColor: C.accent,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },

  buttonPressed: {
    opacity: 0.8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  slowHint: {
    color: C.muted,
    fontSize: 13,
    textAlign: "center",
    marginTop: 10,
  },

  footer: {
    paddingTop: 24,
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
  },

  footerText: {
    color: C.muted,
    fontSize: 14,
  },

  footerLink: {
    color: C.accent,
    fontSize: 14,
    fontWeight: "700",
  },
});

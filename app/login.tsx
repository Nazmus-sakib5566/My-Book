import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Alert } from "../lib/dialog";

import {
  AuthField,
  AuthScreen,
  C,
  FooterLink,
  PrimaryButton,
} from "../components/auth/AuthUI";
import { apiFetch, saveSession } from "../lib/api";

export default function LoginScreen() {
  const router = useRouter();
  const passwordRef = useRef<TextInput>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      Alert.alert("Email এবং password দিন।");
      return;
    }

    try {
      setLoading(true);

      const data = await apiFetch<{ token?: string; user?: unknown }>(
        "/auth/login",
        {
          method: "POST",
          auth: false,
          body: { email: cleanEmail, password },
        }
      );

      if (!data?.token) {
        throw new Error("Server থেকে token পাওয়া যায়নি।");
      }

      await saveSession(String(data.token), data.user, rememberMe);

      router.replace("/home");
    } catch (error: any) {
      Alert.alert("Login হয়নি", error?.message || "আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      title="Welcome back"
      footer={
        <FooterLink
          text="New here?"
          link="Create account"
          onPress={() => router.replace("/register")}
        />
      }
    >
      <AuthField
        icon="mail-outline"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
        editable={!loading}
      />

      <AuthField
        ref={passwordRef}
        icon="lock-closed-outline"
        placeholder="Password"
        secure
        value={password}
        onChangeText={setPassword}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={handleLogin}
        editable={!loading}
      />

      <Pressable
        style={styles.rememberRow}
        onPress={() => setRememberMe((v) => !v)}
        disabled={loading}
        hitSlop={6}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: rememberMe }}
      >
        <View style={[styles.checkbox, rememberMe && styles.checked]}>
          {rememberMe && (
            <Ionicons name="checkmark" size={14} color="#FFFFFF" />
          )}
        </View>
        <Text style={styles.rememberText}>Remember me</Text>
      </Pressable>

      <PrimaryButton
        label="Log in"
        onPress={handleLogin}
        loading={loading}
      />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    alignSelf: "flex-start",
    paddingVertical: 2,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: C.border,
    backgroundColor: C.surface,
    justifyContent: "center",
    alignItems: "center",
  },

  checked: {
    backgroundColor: C.accent,
    borderColor: C.accent,
  },

  rememberText: {
    color: C.ink,
    fontSize: 14,
  },
});

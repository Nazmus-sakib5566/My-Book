import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { TextInput } from "react-native";
import { Alert } from "../lib/dialog";

import {
  AuthField,
  AuthScreen,
  FooterLink,
  PrimaryButton,
} from "../components/auth/AuthUI";
import { apiFetch, saveSession } from "../lib/api";

export default function LoginScreen() {
  const router = useRouter();
  const passwordRef = useRef<TextInput>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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

      // Always stay logged in
      await saveSession(String(data.token), data.user, true);

      router.replace("/home");
    } catch (error: any) {
      Alert.alert("Login হয়নি", error?.message || "আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      title="Log in"
      footer={
        <FooterLink
          text="Account নেই?"
          link="Create account"
          onPress={() => router.replace("/register")}
        />
      }
    >
      <AuthField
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

      <PrimaryButton
        label="Log in"
        onPress={handleLogin}
        loading={loading}
      />
    </AuthScreen>
  );
}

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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen() {
  const router = useRouter();
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail || !password) {
      Alert.alert("সবগুলো ঘর পূরণ করুন।");
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      Alert.alert("সঠিক email দিন।");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Password কমপক্ষে ৬ অক্ষরের হতে হবে।");
      return;
    }

    try {
      setLoading(true);

      await apiFetch("/auth/register", {
        method: "POST",
        auth: false,
        body: { name: cleanName, email: cleanEmail, password },
      });

      // Log straight in, so the user lands on their books
      const data = await apiFetch<{ token?: string; user?: unknown }>(
        "/auth/login",
        {
          method: "POST",
          auth: false,
          body: { email: cleanEmail, password },
        }
      );

      if (!data?.token) {
        router.replace("/login");
        return;
      }

      await saveSession(String(data.token), data.user);

      router.replace("/home");
    } catch (error: any) {
      Alert.alert(
        "Account তৈরি হয়নি",
        error?.message || "আবার চেষ্টা করুন।"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      title="Create account"
      footer={
        <FooterLink
          text="Have an account?"
          link="Log in"
          onPress={() => router.replace("/login")}
        />
      }
    >
      <AuthField
        icon="person-outline"
        placeholder="Name"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
        autoComplete="name"
        textContentType="name"
        returnKeyType="next"
        onSubmitEditing={() => emailRef.current?.focus()}
        editable={!loading}
      />

      <AuthField
        ref={emailRef}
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
        placeholder="Password (min 6)"
        secure
        value={password}
        onChangeText={setPassword}
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={handleRegister}
        editable={!loading}
      />

      <PrimaryButton
        label="Create account"
        onPress={handleRegister}
        loading={loading}
      />
    </AuthScreen>
  );
}

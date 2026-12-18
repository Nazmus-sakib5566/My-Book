import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { C } from "../constants/theme";

export default function Index() {
  const [target, setTarget] = useState<"/home" | "/login" | null>(null);

  useEffect(() => {
    AsyncStorage.getItem("token")
      .then((token) => setTarget(token ? "/home" : "/login"))
      .catch(() => setTarget("/login"));
  }, []);

  if (!target) {
    return (
      <View
        style={{ flex: 1, justifyContent: "center", backgroundColor: C.bg }}
      >
        <ActivityIndicator size="large" color={C.accent} />
      </View>
    );
  }

  return <Redirect href={target} />;
}

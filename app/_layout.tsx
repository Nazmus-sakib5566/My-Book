import { Stack } from "expo-router";
import { Platform } from "react-native";

import { DialogHost } from "../components/DialogHost";
import { C } from "../constants/theme";

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
          // Same color as the screens, so no white flash between them
          contentStyle: { backgroundColor: C.bg },
        }}
      />

      {/* Alerts on web (native uses the system Alert) */}
      {Platform.OS === "web" && <DialogHost />}
    </>
  );
}

import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { Platform } from "react-native";

// Small vibrations. Ignored on web and on devices without haptics.
const run = (fn: () => Promise<void>) => {
  if (Platform.OS === "web") {
    return;
  }
  fn().catch(() => {});
};

export const haptic = {
  tap: () => run(() => Haptics.selectionAsync()),
  light: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  success: () =>
    run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  warning: () =>
    run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
};

// Back, or Home when there is nothing to go back to (e.g. opened by a link)
export function goBack() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace("/home");
  }
}

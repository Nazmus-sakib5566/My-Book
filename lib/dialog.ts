import { AlertButton, Alert as NativeAlert, Platform } from "react-native";

// React Native's Alert does nothing on web, and browser confirm boxes are
// blocked in some previews. So on web the app shows its own dialog
// (components/DialogHost). Same call shape as Alert.alert.

export type DialogState = {
  title: string;
  message?: string;
  buttons: AlertButton[];
};

let show: ((dialog: DialogState) => void) | null = null;

// Called by DialogHost while it is on screen
export function setDialogHandler(handler: ((dialog: DialogState) => void) | null) {
  show = handler;
}

function alert(title: string, message?: string, buttons?: AlertButton[]) {
  if (Platform.OS !== "web") {
    NativeAlert.alert(title, message, buttons);
    return;
  }

  const list = buttons?.length ? buttons : [{ text: "ঠিক আছে" }];

  if (show) {
    show({ title, message, buttons: list });
  } else {
    window.alert(message ? `${title}\n\n${message}` : title);
  }
}

export const Alert = { alert };

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

import { haptic } from "./feedback";

type Counts = Record<string, number>;

// How many times each item (word, sentence, paragraph) was read,
// kept on this device under the given storage key
export function useReadCounts(storageKey: string) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    AsyncStorage.getItem(storageKey)
      .then((raw) => {
        if (raw) {
          setCounts(JSON.parse(raw));
        }
      })
      .catch(() => {});
  }, [storageKey]);

  const change = useCallback(
    (id: string, by: number) => {
      setCounts((prev) => {
        const value = Math.max(0, (prev[id] ?? 0) + by);
        const next = { ...prev };
        if (value > 0) {
          next[id] = value;
        } else {
          delete next[id];
        }
        AsyncStorage.setItem(storageKey, JSON.stringify(next)).catch(() => {});
        return next;
      });
    },
    [storageKey]
  );

  // One more star
  const addRead = useCallback(
    (id: string) => {
      haptic.success();
      change(id, 1);
    },
    [change]
  );

  // Take back a star tapped by mistake
  const removeRead = useCallback(
    (id: string) => {
      haptic.warning();
      change(id, -1);
    },
    [change]
  );

  return { counts, addRead, removeRead };
}

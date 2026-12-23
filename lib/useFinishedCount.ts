import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";

import { Book, apiFetch, normalizeBook, showApiError } from "./api";
import { countFinished, takeFresh } from "./forest";

// Books finished (re-reads count) and how many are new since the last
// visit to this place. Reloads each time the screen comes into view.
// While developing, ?preview=1500 shows any count (&fresh=3 for new books).
export function useFinishedCount(place: string) {
  const params = useLocalSearchParams<{ preview?: string; fresh?: string }>();
  const previewCount =
    __DEV__ && params.preview ? Number(params.preview) : null;
  const previewFresh = __DEV__ && params.fresh ? Number(params.fresh) : 0;

  const [finished, setFinished] = useState(0);
  const [fresh, setFresh] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const result = await apiFetch<{ data: Book[] }>("/books");
      const total = countFinished((result.data || []).map(normalizeBook));
      setFresh(await takeFresh(total, place));
      setFinished(total);
    } catch (error) {
      showApiError(error, "বই গোনা যায়নি।");
    } finally {
      setLoading(false);
    }
  }, [place]);

  useFocusEffect(
    useCallback(() => {
      if (previewCount === null) {
        load();
      }
    }, [load, previewCount])
  );

  return {
    count: previewCount ?? finished,
    fresh: previewCount === null ? fresh : previewFresh,
    loading: loading && previewCount === null,
    preview: previewCount,
  };
}

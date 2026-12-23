import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Alert } from "../lib/dialog";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  CategoryFilterBar,
  useCategoryFilter,
} from "../components/CategoryFilter";
import { NoteSheet } from "../components/home/NoteSheet";
import { getCategory, tint } from "../constants/categories";
import { C, MAX_WIDTH } from "../constants/theme";
import { Stars } from "../components/Stars";
import {
  ApiError,
  Book,
  apiFetch,
  normalizeBook,
  showApiError,
} from "../lib/api";
import { goBack, haptic } from "../lib/feedback";
import {
  applyLocalCategories,
  removeLocalCategory,
  serverHasCategory,
} from "../lib/localCategories";

const formatDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

export default function History() {
  const loadedOnce = useRef(false);

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [noteBook, setNoteBook] = useState<Book | null>(null);
  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  const filterState = useCategoryFilter(books);

  // ========================================
  // LOAD (finished books, newest first)
  // ========================================

  const loadHistory = useCallback(async (pulled = false) => {
    try {
      if (pulled) {
        setRefreshing(true);
      } else if (!loadedOnce.current) {
        setLoading(true);
      }

      const result = await apiFetch<{ data: Book[] }>(
        "/books?status=completed"
      );

      // An older server ignores ?status, so filter and sort here too
      const finished = (result.data || [])
        .map(normalizeBook)
        .filter((book) => book.completed)
        .sort((a, b) =>
          (b.completedAt ?? "").localeCompare(a.completedAt ?? "")
        );

      setBooks(await applyLocalCategories(finished));
      loadedOnce.current = true;
    } catch (error) {
      showApiError(error, "History load করা যায়নি।");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [loadHistory])
  );

  // ========================================
  // DELETE ONE
  // ========================================

  const deleteBook = (book: Book) => {
    Alert.alert(`"${book.name}" মুছে ফেলবেন?`, "বই আর note স্থায়ীভাবে মুছে যাবে।", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            setBusyId(book._id);
            await apiFetch(`/books/${book._id}`, { method: "DELETE" });
            setBooks((prev) => prev.filter((item) => item._id !== book._id));
            removeLocalCategory(book._id);
          } catch (error) {
            showApiError(error, "মুছে ফেলা যায়নি।");
          } finally {
            setBusyId(null);
          }
        },
      },
    ]);
  };

  // ========================================
  // READ AGAIN (back to Home from page 0, stars kept)
  // ========================================

  const readAgain = (book: Book) => {
    Alert.alert(
      `"${book.name}" আবার পড়বেন?`,
      `বইটি Home-এ ফিরে যাবে, পাতা ০ থেকে। এবার শেষ করলে ${book.timesRead + 1} ⭐ হবে।`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "আবার পড়ুন",
          onPress: async () => {
            try {
              setBusyId(book._id);
              await apiFetch(`/books/${book._id}/read-again`, {
                method: "PATCH",
              });
              haptic.success();
              setBooks((prev) => prev.filter((item) => item._id !== book._id));
            } catch (error) {
              if (error instanceof ApiError && error.status === 404) {
                Alert.alert(
                  "Server update লাগবে",
                  "নতুন server deploy হলে 'আবার পড়ুন' কাজ করবে।"
                );
              } else {
                showApiError(error, "আবার শুরু করা যায়নি।");
              }
            } finally {
              setBusyId(null);
            }
          },
        },
      ]
    );
  };

  // ========================================
  // CLEAR ALL
  // ========================================

  const clearAll = () => {
    haptic.warning();
    Alert.alert(
      "পুরো History মুছবেন?",
      `শেষ করা ${books.length} টি বই আর তাদের note স্থায়ীভাবে মুছে যাবে।`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "সব মুছুন",
          style: "destructive",
          onPress: async () => {
            try {
              await apiFetch("/books/completed", { method: "DELETE" });
              setBooks([]);
            } catch (error) {
              showApiError(error, "History মোছা যায়নি।");
            }
          },
        },
      ]
    );
  };

  // ========================================
  // NOTES
  // ========================================

  const openNote = (book: Book) => {
    setNoteBook(book);
    setNoteText(book.note || "");
  };

  const saveNote = async () => {
    if (!noteBook) {
      return;
    }

    try {
      setSavingNote(true);

      const result = await apiFetch<{ data: Book }>(
        `/books/${noteBook._id}/note`,
        { method: "PATCH", body: { note: noteText.trim() } }
      );

      const saved = normalizeBook(result.data);

      setBooks((prev) =>
        prev.map((item) =>
          item._id !== saved._id
            ? item
            : serverHasCategory(saved)
              ? saved
              : { ...saved, category: item.category }
        )
      );
      setNoteBook(null);
    } catch (error) {
      showApiError(error, "Note save করা যায়নি।");
    } finally {
      setSavingNote(false);
    }
  };

  // ========================================
  // CARD
  // ========================================

  const renderBook = ({ item }: { item: Book }) => {
    const category = getCategory(item.category);
    const hasNote = !!item.note?.trim();
    const busy = busyId === item._id;

    return (
      <View style={[s.card, busy && s.cardBusy]}>
        <View style={s.cardMain}>
          <View style={[s.category, { backgroundColor: tint(category.color) }]}>
            <Ionicons name={category.icon} size={13} color={category.color} />
            <Text
              style={[s.categoryText, { color: category.color }]}
              numberOfLines={1}
            >
              {category.label}
            </Text>
          </View>

          <Text style={s.name} numberOfLines={2}>
            {item.name}
          </Text>

          <View style={s.metaRow}>
            <Ionicons name="checkmark-circle" size={15} color={C.accent} />
            <Text style={s.meta}>
              {item.totalPages} pages · {formatDate(item.completedAt)}
            </Text>
          </View>

          <View style={s.metaRow}>
            <Stars count={item.timesRead} />
            <Text style={s.timesText}>
              {item.timesRead} বার পড়া
            </Text>
          </View>
        </View>

        <View style={s.actions}>
          <Pressable
            style={s.iconButton}
            onPress={() => readAgain(item)}
            disabled={busy}
            hitSlop={4}
            accessibilityLabel="Read again"
          >
            <Ionicons name="refresh" size={18} color={C.gold} />
          </Pressable>

          <Pressable
            style={[s.iconButton, hasNote && s.iconButtonActive]}
            onPress={() => openNote(item)}
            disabled={busy}
            hitSlop={4}
            accessibilityLabel={hasNote ? "View note" : "Add note"}
          >
            <Ionicons
              name={hasNote ? "document-text" : "document-text-outline"}
              size={18}
              color={hasNote ? C.accent : C.muted}
            />
          </Pressable>

          <Pressable
            style={s.iconButton}
            onPress={() => deleteBook(item)}
            disabled={busy}
            hitSlop={4}
            accessibilityLabel="Delete book"
          >
            {busy ? (
              <ActivityIndicator size="small" color={C.danger} />
            ) : (
              <Ionicons name="trash-outline" size={18} color={C.danger} />
            )}
          </Pressable>
        </View>
      </View>
    );
  };

  // ========================================
  // UI
  // ========================================

  return (
    <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
      <StatusBar style="dark" />

      {/* HEADER */}
      <View style={s.header}>
        <Pressable
          style={s.headerButton}
          onPress={goBack}
          hitSlop={4}
          accessibilityLabel="Back"
        >
          <Ionicons name="arrow-back" size={21} color={C.ink} />
        </Pressable>

        <View style={s.flex}>
          <Text style={s.title}>History</Text>
          {!loading && (
            <Text style={s.subtitle}>
              {books.length > 0
                ? `${books.length} টি বই শেষ করেছেন`
                : "এখনো কোনো বই শেষ হয়নি"}
            </Text>
          )}
        </View>

        {books.length > 0 && (
          <Pressable
            style={s.headerButton}
            onPress={clearAll}
            hitSlop={4}
            accessibilityLabel="Clear history"
          >
            <Ionicons name="trash-outline" size={20} color={C.danger} />
          </Pressable>
        )}
      </View>

      {!loading && <CategoryFilterBar {...filterState} />}

      {/* LIST */}
      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={C.accent} />
        </View>
      ) : (
        <FlatList
          data={filterState.visibleBooks}
          keyExtractor={(item) => item._id}
          renderItem={renderBook}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
          refreshing={refreshing}
          onRefresh={() => loadHistory(true)}
          ListEmptyComponent={
            <View style={s.empty}>
              <View style={s.emptyIcon}>
                <Ionicons name="trophy-outline" size={30} color={C.accent} />
              </View>
              <Text style={s.emptyText}>
                শেষ পাতা পর্যন্ত পড়া বইগুলো এখানে জমা হবে।
              </Text>
            </View>
          }
        />
      )}

      <NoteSheet
        visible={!!noteBook}
        title={noteBook?.name ?? ""}
        text={noteText}
        saving={savingNote}
        onChangeText={setNoteText}
        onSave={saveNote}
        onClose={() => !savingNote && setNoteBook(null)}
      />
    </SafeAreaView>
  );
}

// ========================================
// STYLES
// ========================================

const s = StyleSheet.create({
  safe: {
    flex: 1,
    width: "100%",
    maxWidth: MAX_WIDTH,
    alignSelf: "center",
    backgroundColor: C.bg,
  },

  flex: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 18,
  },

  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.surface,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: C.ink,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  subtitle: {
    color: C.muted,
    fontSize: 14,
    marginTop: 2,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  list: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    flexGrow: 1,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: C.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border,
    padding: 16,
    marginBottom: 12,
  },

  cardBusy: {
    opacity: 0.7,
  },

  cardMain: {
    flex: 1,
  },

  category: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: C.accentSoft,
    marginBottom: 8,
    maxWidth: "100%",
  },

  categoryText: {
    color: C.accent,
    fontSize: 12,
    fontWeight: "600",
  },

  name: {
    color: C.ink,
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 21,
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 6,
  },

  meta: {
    color: C.muted,
    fontSize: 13,
  },

  timesText: {
    color: C.gold,
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 2,
  },

  actions: {
    gap: 8,
  },

  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: C.bg,
    justifyContent: "center",
    alignItems: "center",
  },

  iconButtonActive: {
    backgroundColor: C.accentSoft,
  },

  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingBottom: 60,
    gap: 14,
  },

  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: C.accentSoft,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    color: C.muted,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
});

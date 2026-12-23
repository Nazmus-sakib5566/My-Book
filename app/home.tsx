import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Alert } from "../lib/dialog";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import {
  CategoryFilterBar,
  useCategoryFilter,
} from "../components/CategoryFilter";
import { AddBookSheet } from "../components/home/AddBookSheet";
import { BookCard } from "../components/home/BookCard";
import { CategoryGrid } from "../components/home/CategoryGrid";
import { CategorySheet } from "../components/home/CategorySheet";
import { NoteSheet } from "../components/home/NoteSheet";
import { PracticeBanner } from "../components/home/PracticeBanner";
import { WordsBanner } from "../components/home/WordsBanner";
import { StatsCard } from "../components/home/StatsCard";
import { CategoryKey, getCategory } from "../constants/categories";
import { C, MAX_WIDTH } from "../constants/theme";
import {
  ApiError,
  Book,
  LEGACY_NOTES_KEY,
  apiFetch,
  clearSession,
  getUserName,
  normalizeBook,
  showApiError as showError,
} from "../lib/api";
import { haptic } from "../lib/feedback";
import { countFinished } from "../lib/forest";
import {
  applyLocalCategories,
  removeLocalCategory,
  saveLocalCategory,
  serverHasCategory,
} from "../lib/localCategories";

// ========================================
// HELPERS
// ========================================

// Move notes saved on this device by the old app version to the server (one time)
const migrateLocalNotes = async (books: Book[]): Promise<Book[]> => {
  const saved = await AsyncStorage.getItem(LEGACY_NOTES_KEY);

  if (!saved) {
    return books;
  }

  const localNotes: Record<string, string> = JSON.parse(saved);
  const updated = [...books];

  for (let i = 0; i < updated.length; i++) {
    const book = updated[i];
    const localNote = localNotes[book._id]?.trim();

    if (localNote && !book.note) {
      const result = await apiFetch<{ data: Book }>(
        `/books/${book._id}/note`,
        { method: "PATCH", body: { note: localNote } }
      );
      updated[i] = normalizeBook(result.data);
    }
  }

  // Notes for books that are not this user's are dropped too
  await AsyncStorage.removeItem(LEGACY_NOTES_KEY);

  return updated;
};

// ========================================
// SCREEN
// ========================================

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const loadedOnce = useRef(false);

  // Every book, finished ones included (for the stats card)
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [userName, setUserName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [addOpen, setAddOpen] = useState(false);
  const [lastCategory, setLastCategory] = useState<CategoryKey | null>(null);
  const [categoryBook, setCategoryBook] = useState<Book | null>(null);

  const [noteBook, setNoteBook] = useState<Book | null>(null);
  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  // Books still being read; finished ones live in History
  const books = useMemo(
    () => allBooks.filter((book) => !book.completed),
    [allBooks]
  );

  const stats = useMemo(
    () => ({
      reading: books.length,
      // Same count as the forest: every read to the end, re-reads too
      finished: countFinished(allBooks),
      pagesRead: allBooks.reduce((sum, b) => sum + b.currentPage, 0),
    }),
    [allBooks, books]
  );

  const filterState = useCategoryFilter(books);
  const { activeFilter, visibleBooks } = filterState;

  // An older server sends no category back: keep the one shown on screen
  const replaceBook = (updated: Book) => {
    setAllBooks((prev) =>
      prev.map((item) =>
        item._id !== updated._id
          ? item
          : serverHasCategory(updated)
            ? updated
            : { ...updated, category: item.category }
      )
    );
  };

  const removeBook = (id: string) => {
    setAllBooks((prev) => prev.filter((item) => item._id !== id));
  };

  // ========================================
  // LOAD
  // ========================================

  const getBooks = useCallback(async (pulled = false) => {
    try {
      if (pulled) {
        setRefreshing(true);
      } else if (!loadedOnce.current) {
        setLoading(true);
      }

      getUserName().then(setUserName);

      const result = await apiFetch<{ data: Book[] }>("/books");
      let list = (result.data || []).map(normalizeBook);

      try {
        list = await migrateLocalNotes(list);
      } catch (error) {
        // Keep the local notes and try again next time
        console.log("NOTE MIGRATION ERROR:", error);
      }

      setAllBooks(await applyLocalCategories(list));
      loadedOnce.current = true;
    } catch (error) {
      showError(error, "Books load করা যাচ্ছে না।");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Reload whenever Home comes back into view (e.g. from History)
  useFocusEffect(
    useCallback(() => {
      getBooks();
    }, [getBooks])
  );

  // ========================================
  // LOGOUT
  // ========================================

  const logout = () => {
    Alert.alert("Logout করবেন?", undefined, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          // Books, notes and history stay on the server
          await clearSession();
          router.replace("/login");
        },
      },
    ]);
  };

  // ========================================
  // ADD BOOK (from the sheet)
  // ========================================

  const addBook = async (
    name: string,
    totalPages: number,
    category: CategoryKey
  ): Promise<boolean> => {
    try {
      const result = await apiFetch<{ data: Book; restarted?: boolean }>(
        "/books",
        {
          method: "POST",
          body: { name, totalPages, category },
        }
      );

      let book = normalizeBook(result.data);

      // Older server dropped the category: keep it on this device
      if (book.category !== category) {
        await saveLocalCategory(book._id, category);
        book = { ...book, category };
      }

      // A finished book with this name came back from History
      setAllBooks((prev) => [
        book,
        ...prev.filter((item) => item._id !== book._id),
      ]);
      setLastCategory(category);

      if (result.restarted) {
        haptic.success();
        Alert.alert(
          "আবার পড়া শুরু 📖",
          `"${book.name}" আগে ${book.timesRead} বার পড়েছেন। এবার শেষ করলে ${book.timesRead + 1} ⭐ হবে।`
        );
      }
      return true;
    } catch (error) {
      showError(error, "Book add করা যায়নি।");
      return false;
    }
  };

  // ========================================
  // CHANGE CATEGORY
  // ========================================

  const changeCategory = async (key: CategoryKey) => {
    const book = categoryBook;
    setCategoryBook(null);

    if (!book || getCategory(book.category).key === key) {
      return;
    }

    const show = (category: CategoryKey) =>
      setAllBooks((prev) =>
        prev.map((item) =>
          item._id === book._id ? { ...item, category } : item
        )
      );

    try {
      setBusyId(book._id);

      const result = await apiFetch<{ data: Book }>(
        `/books/${book._id}/category`,
        { method: "PATCH", body: { category: key } }
      );

      // The server has it now; the device copy is not needed
      await removeLocalCategory(book._id);
      setAllBooks((prev) =>
        prev.map((item) => (item._id === book._id ? normalizeBook(result.data) : item))
      );
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        // Older server without this route: keep it on this device
        await saveLocalCategory(book._id, key);
        show(key);
      } else {
        showError(error, "Category বদলানো যায়নি।");
      }
    } finally {
      setBusyId(null);
    }
  };

  // ========================================
  // UPDATE PAGE
  // ========================================

  // The page changes on screen at once; the server gets only the last
  // value, a moment after the taps stop. On failure the card goes back.
  const pageTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const lastSaved = useRef<Record<string, Book>>({});

  const sendPage = async (id: string, page: number) => {
    delete pageTimers.current[id];
    const before = lastSaved.current[id];

    try {
      const result = await apiFetch<{ data: Book }>(`/books/${id}/page`, {
        method: "PATCH",
        body: { currentPage: page },
      });

      // A newer tap is waiting: let that one decide what is shown
      if (pageTimers.current[id]) {
        lastSaved.current[id] = normalizeBook(result.data);
        return;
      }

      delete lastSaved.current[id];
      const updated = normalizeBook(result.data);
      replaceBook(updated);

      if (updated.completed) {
        haptic.success();
        const stars = "⭐".repeat(Math.min(updated.timesRead, 5));
        const times =
          updated.timesRead > 1 ? `\n${stars} ${updated.timesRead} বার পড়া হলো!` : "";

        Alert.alert("বই শেষ 🎉", `"${updated.name}" এখন History-তে আছে।${times}`, [
          { text: "ঠিক আছে", style: "cancel" },
          {
            text: "Undo",
            onPress: () => updatePage(updated, updated.totalPages - 1),
          },
        ]);
      }
    } catch (error) {
      if (!pageTimers.current[id]) {
        delete lastSaved.current[id];
        if (before) {
          replaceBook(before);
        }
      }
      showError(error, "Page update করা যায়নি।");
    }
  };

  const updatePage = (book: Book, page: number) => {
    if (!Number.isInteger(page) || page < 0 || page > book.totalPages) {
      return;
    }

    haptic.tap();

    // Remember the server's version once, to go back to on failure
    if (!lastSaved.current[book._id]) {
      lastSaved.current[book._id] = book;
    }

    // Stays in the list until the server confirms it is finished
    replaceBook({
      ...book,
      currentPage: page,
      percentage: Math.round((page / book.totalPages) * 100),
      completed: false,
    });

    clearTimeout(pageTimers.current[book._id]);
    pageTimers.current[book._id] = setTimeout(
      () => sendPage(book._id, page),
      600
    );
  };

  // ========================================
  // DELETE BOOK
  // ========================================

  const deleteBook = (book: Book) => {
    haptic.warning();
    Alert.alert(`"${book.name}" delete করবেন?`, "Note-ও মুছে যাবে।", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          // Drop a page change that has not been sent yet
          clearTimeout(pageTimers.current[book._id]);
          delete pageTimers.current[book._id];
          delete lastSaved.current[book._id];

          try {
            setBusyId(book._id);
            await apiFetch(`/books/${book._id}`, { method: "DELETE" });
            removeBook(book._id);
            removeLocalCategory(book._id);
          } catch (error) {
            showError(error, "Book delete করা যায়নি।");
          } finally {
            setBusyId(null);
          }
        },
      },
    ]);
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

      replaceBook(normalizeBook(result.data));
      setNoteBook(null);
    } catch (error) {
      showError(error, "Note save করা যায়নি।");
    } finally {
      setSavingNote(false);
    }
  };

  // ========================================
  // UI
  // ========================================

  const listHeader = (
    <View>
      <StatsCard name={userName} {...stats} />

      <PracticeBanner onPress={() => router.push("/translation")} />
      <WordsBanner onPress={() => router.push("/words")} />

      {books.length > 0 && (
        <View style={s.sectionRow}>
          <Text style={s.sectionTitle}>পড়ছেন</Text>
          <Text style={s.sectionCount}>{visibleBooks.length}</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
      <StatusBar style="dark" />

      {/* TOP BAR */}
      <View style={s.topBar}>
        <View style={s.brand}>
          <View style={s.logo}>
            <Ionicons name="book" size={18} color="#FFFFFF" />
          </View>
          <Text style={s.brandName}>My Book</Text>
        </View>

        {/* Reading forest: grows with every finished book */}
        <View style={s.treeSlot}>
          <Pressable
            style={({ pressed }) => [s.treeButton, pressed && s.treePressed]}
            onPress={() => router.push("/forest")}
            hitSlop={6}
            accessibilityLabel="আমার বন"
          >
            <MaterialCommunityIcons name="tree" size={24} color={C.accent} />
          </Pressable>
        </View>

        <Pressable
          style={s.topButton}
          onPress={() => router.push("/history")}
          hitSlop={4}
          accessibilityLabel="History"
        >
          <Ionicons name="time-outline" size={21} color={C.ink} />
        </Pressable>

        <Pressable
          style={s.topButton}
          onPress={logout}
          hitSlop={4}
          accessibilityLabel="Logout"
        >
          <Ionicons name="log-out-outline" size={21} color={C.ink} />
        </Pressable>
      </View>

      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={C.accent} />
        </View>
      ) : (
        <>
          <FlatList
            data={visibleBooks}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <BookCard
                book={item}
                busy={busyId === item._id}
                onChangePage={updatePage}
                onCategory={setCategoryBook}
                onNote={openNote}
                onDelete={deleteBook}
              />
            )}
            ListHeaderComponent={
              <>
                {listHeader}
                {/* Filter chips sit edge to edge, outside the list padding */}
                <View style={s.filterBleed}>
                  <CategoryFilterBar {...filterState} />
                </View>
              </>
            }
            contentContainerStyle={[
              s.list,
              { paddingBottom: 110 + insets.bottom },
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            refreshing={refreshing}
            onRefresh={() => getBooks(true)}
            ListEmptyComponent={
              <View style={s.empty}>
                <Text style={s.emptyTitle}>প্রথম বইটি যোগ করুন</Text>
                <Text style={s.emptyText}>
                  Category বাছুন, তারপর বইয়ের নাম আর পাতা দিন।
                </Text>

                {/* Every category; tapping one opens "new book" with it */}
                <View style={s.emptyGrid}>
                  <CategoryGrid
                    selected={null}
                    onSelect={(key) => {
                      setLastCategory(key);
                      setAddOpen(true);
                    }}
                  />
                </View>
              </View>
            }
          />

          {/* ADD BUTTON */}
          <Pressable
            style={({ pressed }) => [
              s.fab,
              { bottom: 24 + insets.bottom },
              pressed && s.fabPressed,
            ]}
            onPress={() => setAddOpen(true)}
            accessibilityLabel="Add book"
          >
            <Ionicons name="add" size={30} color="#FFFFFF" />
          </Pressable>
        </>
      )}

      <AddBookSheet
        visible={addOpen}
        initialCategory={
          activeFilter !== "all" ? activeFilter : lastCategory
        }
        onClose={() => setAddOpen(false)}
        onAdd={addBook}
      />

      <CategorySheet
        visible={!!categoryBook}
        selected={categoryBook ? getCategory(categoryBook.category).key : null}
        onSelect={changeCategory}
        onClose={() => setCategoryBook(null)}
      />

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

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  logo: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: C.accent,
    justifyContent: "center",
    alignItems: "center",
  },

  brandName: {
    color: C.ink,
    fontSize: 18,
    fontWeight: "800",
  },

  treeSlot: {
    flex: 1,
    alignItems: "center",
  },

  treeButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: C.accentSoft,
    borderWidth: 1.5,
    borderColor: C.gold,
    justifyContent: "center",
    alignItems: "center",
  },

  treePressed: {
    opacity: 0.75,
    transform: [{ scale: 0.95 }],
  },

  topButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.surface,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 2px 8px rgba(19, 41, 31, 0.06)",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  list: {
    paddingHorizontal: 20,
    flexGrow: 1,
  },

  filterBleed: {
    marginHorizontal: -20,
  },

  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },

  sectionTitle: {
    color: C.ink,
    fontSize: 20,
    fontWeight: "800",
  },

  sectionCount: {
    color: C.accent,
    backgroundColor: C.accentSoft,
    fontSize: 13,
    fontWeight: "700",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: "hidden",
  },

  empty: {
    backgroundColor: C.surface,
    borderRadius: 20,
    padding: 18,
    gap: 4,
  },

  emptyTitle: {
    color: C.ink,
    fontSize: 18,
    fontWeight: "800",
  },

  emptyText: {
    color: C.muted,
    fontSize: 14,
  },

  emptyGrid: {
    marginTop: 14,
  },

  fab: {
    position: "absolute",
    right: 22,
    width: 62,
    height: 62,
    borderRadius: 22,
    backgroundColor: C.accent,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 6px 14px rgba(15, 92, 67, 0.35)",
  },

  fabPressed: {
    transform: [{ scale: 0.95 }],
  },
});

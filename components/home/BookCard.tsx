import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Alert } from "../../lib/dialog";

import { getCategory, tint } from "../../constants/categories";
import { C } from "../../constants/theme";
import { Book } from "../../lib/api";
import { Stars } from "../Stars";

type Props = {
  book: Book;
  busy: boolean;
  onChangePage: (book: Book, page: number) => void;
  onCategory: (book: Book) => void;
  onNote: (book: Book) => void;
  onDelete: (book: Book) => void;
};

export function BookCard({
  book,
  busy,
  onChangePage,
  onCategory,
  onNote,
  onDelete,
}: Props) {
  const category = getCategory(book.category);
  const [pageText, setPageText] = useState(String(book.currentPage));

  // Server answer wins over what was typed
  useEffect(() => {
    setPageText(String(book.currentPage));
  }, [book.currentPage]);

  const percentage = Math.min(book.percentage ?? 0, 100);
  const hasNote = !!book.note?.trim();
  const pagesLeft = book.totalPages - book.currentPage;

  // Called when the typed page is submitted
  const commitPage = () => {
    const page = Number(pageText);

    if (
      pageText.trim() === "" ||
      !Number.isInteger(page) ||
      page < 0 ||
      page > book.totalPages
    ) {
      setPageText(String(book.currentPage));
      Alert.alert(`0 থেকে ${book.totalPages} এর মধ্যে page দিন।`);
      return;
    }

    if (page !== book.currentPage) {
      onChangePage(book, page);
    }
  };

  return (
    <View style={[s.card, busy && s.cardBusy]}>
      {/* TOP: icon, category, name, percent */}
      <View style={s.top}>
        <Pressable
          style={[s.tile, { backgroundColor: tint(category.color) }]}
          onPress={() => onCategory(book)}
          disabled={busy}
          accessibilityLabel={`Category: ${category.label}. Change`}
        >
          <Ionicons name={category.icon} size={22} color={category.color} />
        </Pressable>

        <View style={s.titleArea}>
          <Pressable
            onPress={() => onCategory(book)}
            disabled={busy}
            hitSlop={6}
          >
            <Text
              style={[s.categoryText, { color: category.color }]}
              numberOfLines={1}
            >
              {category.label}
            </Text>
          </Pressable>

          <Text style={s.name} numberOfLines={2}>
            {book.name}
          </Text>

          {book.timesRead > 0 && (
            <View style={s.reread}>
              <Stars count={book.timesRead} size={12} />
              <Text style={s.rereadText}>আবার পড়ছেন</Text>
            </View>
          )}
        </View>

        <Text style={[s.percent, { color: category.color }]}>
          {percentage}%
        </Text>
      </View>

      {/* PROGRESS */}
      <View style={[s.track, { backgroundColor: tint(category.color) }]}>
        <View
          style={[
            s.fill,
            { width: `${percentage}%`, backgroundColor: category.color },
          ]}
        />
      </View>
      <Text style={s.left}>
        {pagesLeft === 0 ? "শেষ!" : `আর ${pagesLeft} পাতা বাকি`}
      </Text>

      {/* CONTROLS */}
      <View style={s.bottom}>
        <View style={s.stepper}>
          <StepButton
            icon="remove"
            disabled={busy || book.currentPage === 0}
            onPress={() => onChangePage(book, book.currentPage - 1)}
          />

          {busy ? (
            <View style={s.pageInput}>
              <ActivityIndicator size="small" color={category.color} />
            </View>
          ) : (
            <TextInput
              style={s.pageInput}
              value={pageText}
              onChangeText={setPageText}
              onEndEditing={commitPage}
              keyboardType="number-pad"
              returnKeyType="done"
              selectTextOnFocus
              maxLength={6}
              accessibilityLabel="Current page"
            />
          )}

          <StepButton
            icon="add"
            disabled={busy || book.currentPage === book.totalPages}
            onPress={() => onChangePage(book, book.currentPage + 1)}
          />

          <Text style={s.total}>/ {book.totalPages}</Text>
        </View>

        <View style={s.actions}>
          <Pressable
            style={[s.iconButton, hasNote && { backgroundColor: tint(category.color) }]}
            onPress={() => onNote(book)}
            disabled={busy}
            hitSlop={4}
            accessibilityLabel={hasNote ? "View note" : "Add note"}
          >
            <Ionicons
              name={hasNote ? "document-text" : "document-text-outline"}
              size={18}
              color={hasNote ? category.color : C.muted}
            />
          </Pressable>

          <Pressable
            style={s.iconButton}
            onPress={() => onDelete(book)}
            disabled={busy}
            hitSlop={4}
            accessibilityLabel="Delete book"
          >
            <Ionicons name="trash-outline" size={18} color={C.muted} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function StepButton({
  icon,
  disabled,
  onPress,
}: {
  icon: "add" | "remove";
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={4}
      style={({ pressed }) => [
        s.step,
        disabled && s.stepDisabled,
        pressed && s.stepPressed,
      ]}
      accessibilityLabel={icon === "add" ? "Next page" : "Previous page"}
    >
      <Ionicons name={icon} size={18} color={C.ink} />
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: C.surface,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    boxShadow: "0px 4px 14px rgba(19, 41, 31, 0.07)",
  },

  cardBusy: {
    opacity: 0.7,
  },

  top: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  tile: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  titleArea: {
    flex: 1,
  },

  categoryText: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 2,
  },

  name: {
    color: C.ink,
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 21,
  },

  reread: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },

  rereadText: {
    color: C.gold,
    fontSize: 12,
    fontWeight: "600",
  },

  percent: {
    fontSize: 18,
    fontWeight: "800",
  },

  track: {
    height: 8,
    borderRadius: 4,
    marginTop: 16,
    overflow: "hidden",
  },

  fill: {
    height: "100%",
    borderRadius: 4,
  },

  left: {
    color: C.muted,
    fontSize: 12,
    marginTop: 6,
    marginBottom: 12,
  },

  bottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  step: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: C.bg,
    justifyContent: "center",
    alignItems: "center",
  },

  stepDisabled: {
    opacity: 0.35,
  },

  stepPressed: {
    backgroundColor: C.border,
  },

  pageInput: {
    minWidth: 52,
    height: 34,
    paddingHorizontal: 6,
    borderRadius: 10,
    backgroundColor: C.bg,
    color: C.ink,
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
    justifyContent: "center",
  },

  total: {
    color: C.muted,
    fontSize: 14,
    marginLeft: 2,
  },

  actions: {
    flexDirection: "row",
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
});

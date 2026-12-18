import AsyncStorage from "@react-native-async-storage/async-storage";

import { CATEGORIES, CategoryKey, DEFAULT_CATEGORY } from "../constants/categories";
import { Book } from "./api";

// Temporary: the deployed server is an older version that does not save
// categories. Until it is updated, categories are kept on this device,
// by book id. A category from the server always wins over this one.
const KEY = "local_categories";

type Store = Record<string, CategoryKey>;

const isCategory = (value: unknown): value is CategoryKey =>
  CATEGORIES.some((c) => c.key === value);

async function read(): Promise<Store> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

async function write(store: Store) {
  await AsyncStorage.setItem(KEY, JSON.stringify(store)).catch(() => {});
}

// True when the server kept a real category for this book
export const serverHasCategory = (book: Book) =>
  isCategory(book.category) && book.category !== DEFAULT_CATEGORY;

// Fill in categories the server did not keep
export async function applyLocalCategories(books: Book[]): Promise<Book[]> {
  const store = await read();

  return books.map((book) => {
    const local = store[book._id];
    return !serverHasCategory(book) && isCategory(local)
      ? { ...book, category: local }
      : book;
  });
}

export async function saveLocalCategory(id: string, category: CategoryKey) {
  const store = await read();
  store[id] = category;
  await write(store);
}

export async function removeLocalCategory(id: string) {
  const store = await read();
  if (id in store) {
    delete store[id];
    await write(store);
  }
}

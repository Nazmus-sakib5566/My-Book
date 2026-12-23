import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Alert } from "./dialog";

import { CategoryKey } from "../constants/categories";

// ========================================
// CONFIG
// ========================================

// Override with EXPO_PUBLIC_API_URL in a .env file (e.g. for a local backend)
export const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ??
  "https://my-book-backend-6bf4.onrender.com/api";

// Render free tier can take ~50s to wake up
const TIMEOUT_MS = 60000;

// Old device-only storage, now kept on the server
const LEGACY_KEYS = ["completed_books"];
export const LEGACY_NOTES_KEY = "book_notes";

// ========================================
// TYPES
// ========================================

export type Book = {
  _id: string;
  name: string;
  category: CategoryKey;
  totalPages: number;
  currentPage: number;
  percentage: number;
  note: string;
  completed: boolean;
  completedAt: string | null;
  // Times read to the last page: one star each
  timesRead: number;
  createdAt?: string;
  updatedAt?: string;
};

// Fills fields an older server version does not send, so every screen
// sees the same shape (finished = last page reached)
export function normalizeBook(book: Book): Book {
  const total = book.totalPages || 0;
  const current = book.currentPage || 0;
  const completed =
    typeof book.completed === "boolean"
      ? book.completed
      : total > 0 && current >= total;

  return {
    ...book,
    currentPage: current,
    note: book.note ?? "",
    percentage:
      typeof book.percentage === "number"
        ? book.percentage
        : total > 0
          ? Math.round((current / total) * 100)
          : 0,
    completed,
    completedAt: completed
      ? (book.completedAt ?? book.updatedAt ?? null)
      : null,
    // An older server does not count reads: a finished book is read once
    timesRead: completed
      ? Math.max(book.timesRead || 0, 1)
      : book.timesRead || 0,
  };
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

// Shows an error alert; skips 401, which already sent the user to login
export function showApiError(error: unknown, fallback: string) {
  if (error instanceof ApiError && error.status === 401) {
    return;
  }

  Alert.alert(
    "সমস্যা হয়েছে",
    error instanceof Error && error.message ? error.message : fallback
  );
}

// ========================================
// AUTH STORAGE
// ========================================

// Token for a "don't remember me" login: lives only while the app is open
let memoryToken: string | null = null;
let memoryUser: { id?: string; name?: string } | null = null;

async function getToken() {
  return memoryToken ?? (await AsyncStorage.getItem("token"));
}

// Id of the logged-in user, or null if it is not known
export async function getUserId(): Promise<string | null> {
  if (memoryUser?.id) {
    return memoryUser.id;
  }

  try {
    const saved = await AsyncStorage.getItem("user");
    return saved ? (JSON.parse(saved)?.id ?? null) : null;
  } catch {
    return null;
  }
}

// Logged-in user's name, for greetings
export async function getUserName(): Promise<string | null> {
  if (memoryUser?.name) {
    return memoryUser.name;
  }

  try {
    const saved = await AsyncStorage.getItem("user");
    return saved ? (JSON.parse(saved)?.name ?? null) : null;
  } catch {
    return null;
  }
}

export async function saveSession(
  token: string,
  user?: unknown,
  remember = true
) {
  // Keep LEGACY_NOTES_KEY: home screen moves those notes to the server
  await AsyncStorage.multiRemove(["token", "user", "userEmail"]);

  memoryToken = token;
  memoryUser = (user as { id?: string; name?: string }) ?? null;

  // Only a remembered login survives closing the app
  if (remember) {
    await AsyncStorage.setItem("token", token);
    if (user) {
      await AsyncStorage.setItem("user", JSON.stringify(user));
    }
  }

  await AsyncStorage.multiRemove(LEGACY_KEYS);
}

export async function clearSession() {
  memoryToken = null;
  memoryUser = null;
  await AsyncStorage.multiRemove([
    "token",
    "user",
    "userEmail",
    LEGACY_NOTES_KEY,
    ...LEGACY_KEYS,
  ]);
}

// ========================================
// FETCH WRAPPER
// ========================================

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  auth?: boolean;
};

export async function apiFetch<T = any>(
  path: string,
  { method = "GET", body, auth = true }: ApiOptions = {}
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = await getToken();

    if (!token) {
      router.replace("/login");
      throw new ApiError("আগে login করুন।", 401);
    }

    headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let response: Response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (error: any) {
    throw new ApiError(
      error?.name === "AbortError"
        ? "Server সাড়া দিচ্ছে না। একটু পরে আবার চেষ্টা করুন।"
        : "Internet connection check করুন।",
      0
    );
  } finally {
    clearTimeout(timer);
  }

  // Server may answer with HTML (e.g. while Render is waking up)
  const text = await response.text();
  let data: any = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (response.status === 401 && auth) {
    await clearSession();
    router.replace("/login");
    throw new ApiError(
      "Session শেষ হয়ে গেছে। আবার login করুন।",
      401
    );
  }

  if (!response.ok) {
    throw new ApiError(
      data?.message ||
        (response.status >= 500
          ? "Server এখন চালু হচ্ছে বা সমস্যা হচ্ছে। একটু পরে আবার চেষ্টা করুন।"
          : "কাজটি করা যায়নি। আবার চেষ্টা করুন।"),
      response.status
    );
  }

  return data as T;
}

import { create } from "zustand";
import type { UserBook } from "./types";

interface IUserBooksStore {
  userBooks: UserBook[];
  isLoading: boolean;
  setIsLoading: (bool: boolean) => void;
  setUserBooks: (books: UserBook[]) => void;
  addUserBook: (book: UserBook) => void;
  updateUserBook: (bookId: string, update: Partial<UserBook>) => void;
  removeUserBook: (bookId: string) => void;
  getUserBook: (bookId: string) => UserBook | undefined;
}

export const useUserBooksStore = create<IUserBooksStore>((set, get) => ({
  userBooks: [],

  isLoading: false,

  setIsLoading: (bool) => set({ isLoading: bool }),

  setUserBooks: (books) => set({ userBooks: books }),

  addUserBook: (book) =>
    set((state) => {
      const exists = state.userBooks.some((b) => b.bookId === book.bookId);
      if (exists) return state;

      return {
        userBooks: [...state.userBooks, book],
      };
    }),

  updateUserBook: (bookId, update) =>
    set((state) => ({
      userBooks: state.userBooks.map((book) =>
        book.bookId === bookId ? { ...book, ...update } : book,
      ),
    })),

  removeUserBook: (bookId) =>
    set((state) => ({
      userBooks: state.userBooks.filter((book) => book.bookId !== bookId),
    })),

  getUserBook: (bookId) =>
    get().userBooks.find((book) => book.bookId === bookId),
}));

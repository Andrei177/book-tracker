import { create } from "zustand";
import type { Book } from "./types";

interface IBooksStore {
  books: Book[];
  setBooks: (books: Book[]) => void;
}

export const useBooksStore = create<IBooksStore>((set) => ({
  books: [],
  setBooks: (books) => set({ books: books }),
}));

import { create } from "zustand";
import type { Book } from "./types";

interface IBooksStore {
  books: Book[];
  isLoading: boolean;
  setIsLoading: (bool: boolean) => void;
  setBooks: (books: Book[]) => void;
  updateBook: (bookId: string, updateData: Partial<Book>) => void;
}

export const useBooksStore = create<IBooksStore>((set, get) => ({
  books: [],
  isLoading: false,
  setIsLoading: (bool) => set({ isLoading: bool }),
  setBooks: (books) => set({ books: books }),
  updateBook: (bookId, updateData) => {
    const updatedBooks = get().books.map((book) => {
      if (bookId === book.bookId) {
        return {
          ...book,
          ...updateData,
        };
      }
      return book;
    });
    set({ books: updatedBooks });
  },
}));

import { create } from "zustand";
import type { UserBook } from "./types";

interface IUserBooksStore {
  userBooks: UserBook[];
  setUserBooks: (books: UserBook[]) => void;
}

export const useUserBooksStore = create<IUserBooksStore>((set) => ({
  userBooks: [],
  setUserBooks: (books) => set({ userBooks: books }),
}));

import { create } from "zustand";
import type { User } from "./types";

interface IUserStore extends User {
  isAuth: boolean;
  setIsAuth: (bool: boolean) => void;
  setEmail: (newEmail: string) => void;
}

export const useUserStore = create<IUserStore>((set) => ({
  email: "",
  isAuth: false,
  setIsAuth: (bool) => set({ isAuth: bool }),
  setEmail: (newEmail) => set({ email: newEmail }),
}));

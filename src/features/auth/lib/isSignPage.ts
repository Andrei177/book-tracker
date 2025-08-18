import { Routes } from "@/shared";

export const isSignPage = (pathname: string) => {
  if (pathname === Routes.SIGNIN || pathname === Routes.SIGNUP) {
    return true;
  }
  return false;
};

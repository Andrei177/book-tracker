import { auth } from "@/shared";
import { FirebaseError } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

export const signup = async (email: string, password: string) => {
  let response;
  try {
    response = await createUserWithEmailAndPassword(auth, email, password);
  } catch (err) {
    if (err instanceof FirebaseError) {
      if (err.code === "auth/email-already-in-use") {
        throw new Error("❌Пользователь с таким email уже зарегистрирован");
      }
    } else {
      throw new Error("❌Непредвиденная ошибка, попробуйте позже");
    }
  }

  return response;
};

export const signin = async (email: string, password: string) => {
  let response;
  try {
    response = await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    if (err instanceof FirebaseError) {
      if (err.code === "auth/invalid-credential") {
        throw new Error(
          "❌Неверные почта или пароль или пользователя не существует",
        );
      }
    } else {
      throw new Error("❌Непредвиденная ошибка, попробуйте позже");
    }
  }

  return response;
};

export const logout = async () => {
  let response;
  try {
    response = await signOut(auth);
  } catch {
    throw new Error("❌Произошла непредвиденная ошибка, попробуйте ещё раз");
  }

  return response;
};

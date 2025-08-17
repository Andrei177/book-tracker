import { createBrowserRouter, Navigate } from "react-router";
import { SignIn } from "@/pages/signin";
import { Routes } from "@/shared";
import { AuthWrapper } from "@/features/auth";
import { SignUp } from "@/pages/signup";

export const router = createBrowserRouter([
    {
        element: <AuthWrapper />,
        children: [
            {
                index: true,
                element: <Navigate to={Routes.PROFILE} replace />
            },
            {
                path: Routes.PROFILE,
                element: <h1>Профиль</h1>
            },
            {
                path: Routes.BOOKS,
                element: <h1>Книги</h1>
            },
            {
                path: Routes.SIGNIN,
                element: <SignIn />
            },
            {
                path: Routes.SIGNUP,
                element: <SignUp />
            },
            {
                path: Routes.BOOK,
                element: <h1>Книга</h1>
            },
        ],

    },
    {
        path: "*",
        element: <h1>Страница не найдена</h1>
    }
])
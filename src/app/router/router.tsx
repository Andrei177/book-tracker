import { createBrowserRouter, Navigate } from "react-router";
import { SignIn } from "@/pages/signin";
import { Routes } from "@/shared";
import { AuthWrapper } from "@/features/auth";
import { SignUp } from "@/pages/signup";
import { Books } from "@/pages/books";
import { Profile } from "@/pages/profile";
import { BookPage } from "@/pages/book";
import { NotFound } from "@/pages/not-found";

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
                element: <Profile />
            },
            {
                path: Routes.BOOKS,
                element: <Books />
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
                element: <BookPage />
            },
        ],

    },
    {
        path: "*",
        element: <NotFound />
    }
])
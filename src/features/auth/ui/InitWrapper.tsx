import { fetchBooks, fetchUserBooks, useBooksStore, useUserBooksStore } from "@/entities/book"
import { useUserStore } from "@/entities/user";
import { useEffect, type PropsWithChildren } from "react"
import { toast } from "sonner";

export const InitWrapper = ({ children }: PropsWithChildren) => {

    const { isAuth, email } = useUserStore();
    const { setBooks } = useBooksStore();
    const { setUserBooks } = useUserBooksStore();

    useEffect(() => {
        const getFirstBooks = async () => {
            if (isAuth) {
                try {
                    const response = await fetchBooks(6);
                    setBooks(response.books);
                }
                catch (err) {
                    if (err instanceof Error && err.message) {
                        toast(err.message);
                    }
                }
            }
        }
        const getFirstUserBooks = async () => {
            if (isAuth) {
                try {
                    const response = await fetchUserBooks(email);
                    setUserBooks(response);
                }
                catch (err) {
                    if (err instanceof Error && err.message) {
                        toast(err.message);
                    }
                }
            }
        }

        getFirstBooks();
        getFirstUserBooks();
    }, [isAuth, email, setBooks, setUserBooks])

    return (
        <>
            {children}
        </>
    )
}
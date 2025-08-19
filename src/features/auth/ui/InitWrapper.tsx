import { fetchBooks, fetchUserBooks, useBooksStore, useUserBooksStore } from "@/entities/book"
import { auth } from "@/shared"
import { useEffect, type PropsWithChildren } from "react"
import { toast } from "sonner";

export const InitWrapper = ({ children }: PropsWithChildren) => {

    const { setBooks } = useBooksStore();
    const { setUserBooks } = useUserBooksStore();

    useEffect(() => {
        const getFirstBooks = async () => {
            if (auth.currentUser) {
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
            if (auth.currentUser?.email) {
                try {
                    const response = await fetchUserBooks(auth.currentUser.email);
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
    }, [setBooks, setUserBooks])

    return (
        <>
            {children}
        </>
    )
}
import { fetchBooks, fetchUserBooks, useBooksStore, useUserBooksStore } from "@/entities/book"
import { useUserStore } from "@/entities/user";
import { useEffect, type PropsWithChildren } from "react"
import { toast } from "sonner";

export const InitWrapper = ({ children }: PropsWithChildren) => {

    const { isAuth, email } = useUserStore();
    const { setBooks, setIsLoading } = useBooksStore();
    const { setUserBooks, setIsLoading: setIsUserBooksLoading } = useUserBooksStore();

    useEffect(() => {
        setIsLoading(true);
        setIsUserBooksLoading(true);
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
                finally {
                    setIsLoading(false);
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
                finally {
                    setIsUserBooksLoading(false);
                }
            }
        }

        getFirstBooks();
        getFirstUserBooks();
    }, [isAuth, email, setBooks, setUserBooks, setIsLoading, setIsUserBooksLoading])

    return (
        <>
            {children}
        </>
    )
}
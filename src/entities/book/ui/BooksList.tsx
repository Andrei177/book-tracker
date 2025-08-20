import { BookCard } from "./BookCard";
import type { Book, UserBook } from "../model/types";
import { Search } from "lucide-react";

type BooksListProps = {
    books: Book[] | UserBook[]
}

export const BooksList = ({ books }: BooksListProps) => {
    return (
        <>
            {
                books.length > 0
                    ? <div className="grid justify-items-center gap-3.5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg: w-full">
                        {books.map(book => <BookCard key={book.bookId} bookData={book} />)}
                    </div>
                    : <div className="text-center py-12">
                        <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
                            <Search className="h-10 w-10 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-medium mb-2">Книги не найдены</h3>
                    </div>
            }
        </>
    )
}

export default BooksList

import { BookCard } from "./BookCard";
import type { Book, UserBook } from "../model/types";

type BooksListProps = {
    books: Book[] | UserBook[]
}

export const BooksList = ({ books }: BooksListProps) => {
    return (
        <div className="grid justify-items-center gap-3.5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg: w-full">
            {
                books.length > 0
                    ? books.map(book => <BookCard key={book.bookId} bookData={book} />)
                    : "Книг пока нет"
            }
        </div>
    )
}

export default BooksList

import { BooksList, useBooksStore } from "@/entities/book"

export const Books = () => {

    const { books } = useBooksStore();

    return (
        <div className="p-1 lg:px-7 md:px-3.5">
            Книги
            <BooksList books={books} />
        </div>
    )
}

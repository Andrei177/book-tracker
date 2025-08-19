import { BooksList, useUserBooksStore } from "@/entities/book"
import { auth } from "@/shared"

export const Profile = () => {

    const { userBooks } = useUserBooksStore();

    return (
        <div className="p-1 lg:px-7 md:px-3.5">
            <h1 className="text-xl font-semibold">
                Профиль {auth.currentUser?.email}
            </h1>
            <div>
                <h2 className="text-lg font-semibold">Мои книги</h2>
                <BooksList books={userBooks} />
            </div>
        </div>
    )
}
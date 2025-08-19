import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { useBooksStore, useUserBooksStore, type Book, type UserBook } from "@/entities/book";
import { Button, StarRating } from "@/shared";
import { useUserStore } from "@/entities/user";
import { updateBookStatus, addBookToUser } from "@/entities/book/api/bookApi";
import { toast } from "sonner";

export const BookPage = () => {
    const { bookId } = useParams<{ bookId: string }>();
    const { email } = useUserStore();
    const { userBooks, addUserBook, updateUserBook } = useUserBooksStore();
    const { books } = useBooksStore();

    const [book, setBook] = useState<Book | null>(null);
    const [userBookInfo, setUserBookInfo] = useState<UserBook | null>(null);
    const [loading, setLoading] = useState(true);
    const [showRatingModal, setShowRatingModal] = useState(false);
    const [tempRating, setTempRating] = useState(0);

    useEffect(() => {
        if (!bookId) return;

        setLoading(true);

        const userBook = userBooks.find(ub => ub.bookId === bookId);
        if (userBook) {
            setBook(userBook.bookDetails);
            setUserBookInfo(userBook);
            setLoading(false);
            return;
        }

        const generalBook = books.find(b => b.bookId === bookId);
        if (generalBook) {
            setBook(generalBook);
            setUserBookInfo(null);
            setLoading(false);
            return;
        }

        setBook(null);
        setUserBookInfo(null);
        setLoading(false);
    }, [bookId, books, userBooks]);

    const handleAddToCollection = async () => {
        if (!bookId || !email) return;

        try {
            await addBookToUser(email, bookId);

            const newUserBook: UserBook = {
                bookId: bookId,
                bookDetails: book!,
                status: "reading",
                userRating: 0,
                userEmail: email
            };

            addUserBook(newUserBook);
            setUserBookInfo(newUserBook);
            toast("✅Книга успешно добавлена в Вашу коллекцию");
        } catch (error) {
            console.error("Ошибка при добавлении книги:", error);
            toast("❌Не удалось добавить книгу в коллекцию");
        }
    };

    const handleChangeStatus = async () => {
        if (!userBookInfo || !email) return;

        const currentStatus = userBookInfo.status;
        const newStatus = currentStatus === "reading" ? "completed" : "reading";

        if (newStatus === "completed") {
            setTempRating(userBookInfo.userRating || 0);
            setShowRatingModal(true);
            return;
        }

        try {
            await updateBookStatus(userBookInfo.id!, newStatus, email);

            updateUserBook(bookId!, {
                ...userBookInfo,
                status: newStatus
            });

            setUserBookInfo(prev => ({
                ...prev!,
                status: newStatus
            }));
            toast("✅Статус чтения книги успешно изменён")
        } catch (error) {
            console.error("Ошибка при изменении статуса:", error);
            toast("❌Не удалось изменить статус книги, попробуйте ещё раз");
        }
    };

    const handleConfirmRating = async () => {
        if (!userBookInfo || !email) return;

        try {
            await updateBookStatus(
                userBookInfo.id!,
                "completed",
                email,
                tempRating
            );
            updateUserBook(bookId!, {
                ...userBookInfo,
                status: "completed",
                userRating: tempRating
            });

            setUserBookInfo(prev => ({
                ...prev!,
                status: "completed",
                userRating: tempRating
            }));

            setShowRatingModal(false);
            toast("✅Оценка книги прошла успешно")
        } catch (error) {
            console.error("Ошибка при оценке книги:", error);
            toast("❌Не удалось оценить книгу");
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!book) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-8 text-center">
                <h1 className="text-2xl font-bold text-red-600">Книга не найдена</h1>
                <p className="mt-4 text-gray-600">
                    К сожалению, запрошенная книга не найдена в нашей библиотеке.
                </p>
            </div>
        );
    }

    return (
        <>
            {showRatingModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
                        <h3 className="text-xl font-bold mb-4">Оцените книгу</h3>
                        <p className="mb-4">Как вам книга "{book.title}"?</p>

                        <div className="flex justify-center mb-6">
                            <StarRating
                                rating={tempRating}
                                onRatingChange={setTempRating}
                                size="large"
                            />
                        </div>

                        <div className="flex justify-end space-x-3">
                            <Button
                                onClick={() => setShowRatingModal(false)}
                                className="bg-gray-200 hover:bg-gray-300 text-gray-800"
                            >
                                Отмена
                            </Button>
                            <Button
                                onClick={handleConfirmRating}
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                                disabled={tempRating === 0}
                            >
                                Подтвердить
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/3 lg:w-1/4 flex flex-col items-center">
                        <div className="w-full max-w-xs shadow-2xl rounded-xl overflow-hidden transform transition-all hover:scale-[1.02] duration-300">
                            <img
                                src={book.imgUrl || "/book-placeholder.jpg"}
                                alt={book.title}
                                className="w-full h-auto object-cover aspect-[2/3]"
                                onError={(e) => {
                                    e.currentTarget.src = "/book-placeholder.jpg";
                                }}
                            />
                        </div>

                        <div className="mt-6 w-full space-y-4">
                            {!userBookInfo ? (
                                <Button
                                    onClick={handleAddToCollection}
                                    className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg"
                                >
                                    Добавить в мои книги
                                </Button>
                            ) : (
                                <>
                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                                        <p className="font-semibold text-blue-800">
                                            {userBookInfo.status === "reading"
                                                ? "Вы читаете эту книгу"
                                                : "Вы прочитали эту книгу"}
                                        </p>

                                        {userBookInfo.status === "completed" && userBookInfo.userRating > 0 && (
                                            <div className="mt-2 flex items-center justify-center">
                                                <span className="mr-2">Ваша оценка:</span>
                                                <StarRating rating={userBookInfo.userRating} />
                                            </div>
                                        )}
                                    </div>

                                    <Button
                                        onClick={handleChangeStatus}
                                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg"
                                    >
                                        {userBookInfo.status === "reading"
                                            ? "Отметить как прочитанную"
                                            : "Вернуть в чтение"}
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="md:w-2/3 lg:w-3/4">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8">
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{book.title}</h1>
                            <p className="text-xl text-gray-700 mb-6">Автор: {book.authorName}</p>

                            <div className="flex flex-wrap items-center gap-4 mb-6">
                                <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
                                    <StarRating rating={book.avgRating || 0} />
                                    <span className="ml-2 text-gray-600">
                                        {book.avgRating?.toFixed(1) || "Нет оценок"}
                                        <span className="text-sm"> ({book.totalRatings})</span>
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                            <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">Описание</h2>
                            <p className="text-gray-700 leading-relaxed text-justify">
                                {book.description || "Описание книги отсутствует."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
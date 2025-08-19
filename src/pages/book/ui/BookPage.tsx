import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { useBooksStore, useUserBooksStore, type Book } from "@/entities/book";

export const BookPage = () => {
    const { bookId } = useParams<{ bookId: string }>();

    const { userBooks } = useUserBooksStore();
    const { books } = useBooksStore();

    const [book, setBook] = useState<Book | null>(null);
    const [isUserBook, setIsUserBook] = useState(false);

    useEffect(() => {
        if (!bookId) return;

        for (let i = 0; i < userBooks.length; i++) {
            if (userBooks[i].bookId === bookId) {
                setBook(userBooks[i].bookDetails);
                setIsUserBook(true);
                return;
            }
        }
        for (let i = 0; i < books.length; i++) {
            if (books[i].bookId === bookId) {
                setBook(books[i]);
                setIsUserBook(false);
                return;
            }
        }
    }, [bookId, books, userBooks]);

    // if (loading) {
    //     return (
    //         <div className="flex justify-center items-center h-screen">
    //             <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
    //         </div>
    //     );
    // }


    return (
        <>
            {
                book
                    ? <div className="max-w-6xl mx-auto px-4 py-8">
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="md:w-1/3 lg:w-1/4 flex flex-col items-center">
                                <div className="w-full max-w-xs shadow-2xl rounded-xl overflow-hidden transform transition-all hover:scale-105">
                                    <img
                                        src={book.imgUrl || "https://via.placeholder.com/300x450?text=No+Cover"}
                                        alt={book.title}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="md:w-2/3 lg:w-3/4">
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{book.title}</h1>
                            <p className="text-xl text-gray-700 mb-6">Автор: {book.authorName}</p>
                            {isUserBook && <p className="text-xl text-gray-700 mb-6">МОЯ КНИГА</p>}
                            <div className="flex items-center mb-6">
                                <div className="mr-4 flex items-center">
                                    {/* <RatingStars rating={book.avgRating || 0} /> */}
                                    <span className="ml-2 text-gray-600">({book.totalRatings} оценок)</span>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                                <h2 className="text-xl font-semibold mb-4 text-gray-800">Описание</h2>
                                <p className="text-gray-700 leading-relaxed">{book.description}</p>
                            </div>
                        </div>
                    </div>
                    : <h1>Книга не найдена</h1>
            }
        </>

    );
};

// interface RatingStarsProps {
//     rating: number;
//     className?: string;
// }

// export const RatingStars = ({ rating, className = "" }: RatingStarsProps) => {
//     const fullStars = Math.floor(rating);
//     const hasHalfStar = rating % 1 >= 0.5;
//     const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

//     return (
//         <div className={`flex items-center ${className}`}>
//             {[...Array(fullStars)].map((_, i) => (
//                 <span key={`full-${i}`} className="text-yellow-400 text-xl">★</span>
//             ))}
//             {hasHalfStar && (
//                 <span className="text-yellow-400 text-xl">★</span>
//             )}
//             {[...Array(emptyStars)].map((_, i) => (
//                 <span key={`empty-${i}`} className="text-gray-300 text-xl">★</span>
//             ))}
//             <span className="ml-2 text-gray-600 font-medium">{rating.toFixed(1)}</span>
//         </div>
//     );
// };
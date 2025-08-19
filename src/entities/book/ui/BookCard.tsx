import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
    Routes
} from "@/shared"
import { StarIcon } from "lucide-react"
import type { Book, UserBook } from "../model/types"
import { useNavigate } from "react-router"

type BookCardProps = {
    bookData: Book | UserBook
}

export const BookCard = ({ bookData }: BookCardProps) => {

    const navigate = useNavigate();

    let book;

    if ("bookDetails" in bookData) {
        book = bookData.bookDetails;
    }
    else {
        book = bookData;
    }

    const shortDescription = book.description.length > 150
        ? `${book.description.substring(0, 150)}...`
        : book.description

    return (
        <Card
            className="w-full max-w-[320px] h-full flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer"
            onClick={() => navigate(`${Routes.BOOKS}/${book.bookId}`)}
        >
            <div className="relative aspect-[2/3] bg-gray-100 overflow-hidden">
                {book.imgUrl ? (
                    <img
                        src={book.imgUrl}
                        alt={book.title}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                        <div className="text-center p-4">
                            <span className="text-4xl">📚</span>
                            <p className="mt-2 text-sm text-gray-500 font-medium">{book.title}</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex flex-col flex-grow p-4">
                <CardHeader className="p-0 mb-2">
                    <CardTitle className="text-lg font-bold line-clamp-2 leading-tight">
                        {book.title}
                    </CardTitle>
                    <CardDescription className="text-sm mt-1 text-gray-600">
                        {book.authorName}
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-0 mb-3 flex-grow">
                    <p className="text-sm text-gray-700 line-clamp-3">
                        {shortDescription}
                    </p>
                </CardContent>
                <CardFooter className="p-0 mt-auto">
                    <div className="flex items-center w-full justify-between">
                        <div className="flex items-center">
                            <div className="flex text-amber-500">
                                {book.avgRating ? (
                                    [...Array(5)].map((_, i) => (
                                        <StarIcon
                                            key={i}
                                            className={`w-4 h-4 ${i < Math.round(book.avgRating!)
                                                ? 'fill-current'
                                                : 'text-gray-300'
                                                }`}
                                        />
                                    ))
                                ) : (
                                    <span className="text-xs text-gray-500">Ещё нет оценок</span>
                                )}
                            </div>
                            {!!book.avgRating && (
                                <span className="ml-2 text-sm font-medium text-gray-900">
                                    {book.avgRating.toFixed(1)}
                                </span>
                            )}
                        </div>
                        <span className="text-xs text-gray-500">
                            {book.totalRatings} оценок
                        </span>
                    </div>
                </CardFooter>
            </div>
        </Card>
    )
}
import { BooksList, fetchBooks, useBooksStore } from "@/entities/book";
import { Card, CardContent, Input, Loader } from "@/shared";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

export const Books = () => {
    const { books, isLoading, setBooks } = useBooksStore();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredBooks = useMemo(() => books.filter(book =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.authorName.toLowerCase().includes(searchQuery.toLowerCase())
    ), [searchQuery, books]);

    const observableRef = useRef(null);
    const [isAllBooks, setIsAllBooks] = useState(false);
    const [isLoadingNewBooks, setIsLoadingNewBooks] = useState(false);

    const limit = 6;

    useEffect(() => {
        const observableElement = observableRef.current;
        if (!observableElement) return;

        const options = {
            root: null,
            rootMargin: "0px",
            scrollMargin: "0px",
            threshold: 1.0,
        };

        const callback: IntersectionObserverCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !isAllBooks) {
                    if (books[books.length - 1]) {
                        setIsLoadingNewBooks(true);
                        fetchBooks(limit, books[books.length - 1].bookId)
                            .then(res => {
                                setBooks([...books, ...res.books]);
                                setIsAllBooks(res.isAll);
                            })
                            .catch(err => toast(err.message))
                            .finally(() => setIsLoadingNewBooks(false))
                    }
                }
            });
        };

        const observer = new IntersectionObserver(callback, options);
        observer.observe(observableElement);

        return () => {
            observer.unobserve(observableElement);
        }

    }, [books, setBooks, isAllBooks])

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Библиотека книг</h1>
                        <p className="text-muted-foreground mt-2">
                            Откройте для себя нашу коллекцию книг
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Поиск книг или авторов..."
                                className="pl-9 w-full"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
                <Card>
                    <CardContent className="p-6 pb-0">
                        {
                            isLoading
                                ? <Loader />
                                : <BooksList books={filteredBooks} />
                        }
                        <div ref={observableRef} className="h-3 w-full" />
                        {isLoadingNewBooks && <Loader />}
                        {isAllBooks && (
                            <p className="text-muted-foreground text-center">
                                Вы долистали до конца
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
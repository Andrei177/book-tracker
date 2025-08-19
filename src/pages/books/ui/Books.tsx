import { BooksList, useBooksStore } from "@/entities/book";
import { Card, CardContent, Input } from "@/shared";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

export const Books = () => {
    const { books } = useBooksStore();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredBooks = useMemo(() => books.filter(book =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.authorName.toLowerCase().includes(searchQuery.toLowerCase())
    ), [searchQuery, books]);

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
                    <CardContent className="p-6">
                        {filteredBooks.length > 0
                            ? <BooksList books={filteredBooks} />
                            : (
                                <div className="text-center py-12">
                                    <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
                                        <Search className="h-10 w-10 text-muted-foreground" />
                                    </div>
                                    <h3 className="text-lg font-medium mb-2">Книги не найдены</h3>
                                    <p className="text-muted-foreground">
                                        Попробуйте изменить поисковый запрос или фильтры
                                    </p>
                                </div>
                            )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
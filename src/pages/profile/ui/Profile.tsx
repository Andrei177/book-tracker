import { BooksList, useUserBooksStore } from "@/entities/book";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, auth, Avatar, AvatarFallback, AvatarImage, Loader } from "@/shared";
import { BookOpen } from "lucide-react";

export const Profile = () => {
    const { userBooks, isLoading } = useUserBooksStore();

    const avatarFallback = auth.currentUser?.email
        ? auth.currentUser.email[0].toUpperCase()
        : "U";

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Мой профиль</h1>
                        <p className="text-muted-foreground mt-2">
                            Управляйте своей коллекцией книг
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1">
                        <Card className="h-fit">
                            <CardHeader className="items-center text-center">
                                <Avatar className="w-24 h-24 mb-4 mx-auto">
                                    <AvatarImage src={auth.currentUser?.photoURL || undefined} />
                                    <AvatarFallback className="text-2xl bg-primary/10">
                                        {avatarFallback}
                                    </AvatarFallback>
                                </Avatar>
                                <CardTitle>{auth.currentUser?.email}</CardTitle>
                                <CardDescription>
                                    Зарегистрирован с {auth.currentUser?.metadata.creationTime}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-2xl flex items-center gap-2">
                                    <BookOpen className="h-6 w-6" />
                                    Мои книги
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {
                                    isLoading
                                        ? <Loader />
                                        : <BooksList books={userBooks} />
                                }
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};
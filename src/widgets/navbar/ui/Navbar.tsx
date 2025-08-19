import { useBooksStore, useUserBooksStore } from "@/entities/book"
import { useUserStore } from "@/entities/user"
import { logout } from "@/features/auth"
import { Button, Routes } from "@/shared"
import { LogOut } from "lucide-react"
import { NavLink } from "react-router"
import { toast } from "sonner"

export const Navbar = () => {

    const { setIsAuth, setEmail } = useUserStore();
    const setBooks = useBooksStore(state => state.setBooks);
    const setUserBooks = useUserBooksStore(state => state.setUserBooks);

    const handleLogout = () => {
        logout()
            .then(() => {
                setIsAuth(false);
                setEmail("");
                setBooks([]);
                setUserBooks([]);
                toast("✅ Успешно вышли из аккаунта")
            })
            .catch(err => {
                if (err.message) {
                    toast(err.message);
                }
            })
    }

    return (
        <nav className='sticky w-full p-2.5 border-b-3 border-b-gray'>
            <ul className="list-none flex items-center justify-evenly w-full">
                <li>
                    <Button variant={'link'} className="text-lg">
                        <NavLink to={Routes.PROFILE}>
                            Профиль
                        </NavLink>
                    </Button>
                </li>
                <li>
                    <Button variant={'link'} className="text-lg">
                        <NavLink to={Routes.BOOKS}>
                            Книги
                        </NavLink>
                    </Button>
                </li>
                <li>
                    <Button onClick={handleLogout} className="cursor-pointer text-lg">
                        <LogOut className="mr-2 h-4 w-4" />
                        Выйти
                    </Button>
                </li>
            </ul>
        </nav>
    )
}
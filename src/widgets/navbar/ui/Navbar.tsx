import { logout } from "@/features/auth"
import { Button, Routes } from "@/shared"
import { Link } from "react-router"
import { toast } from "sonner"

export const Navbar = () => {

    const handleLogout = () => {
        logout()
            .then(() => toast("✅ Успешно вышли из аккаунта"))
            .catch(err => {
                if (err.message) {
                    toast(err.message);
                }
            })
    }

    return (
        <nav className='sticky w-screen p-2.5 border-b-3 border-b-gray'>
            <ul className="list-none flex items-center justify-evenly w-full">
                <li>
                    <Button variant={'link'} className="text-lg">
                        <Link to={Routes.PROFILE}>
                            Профиль
                        </Link>
                    </Button>
                </li>
                <li>
                    <Button variant={'link'} className="text-lg">
                        <Link to={Routes.BOOKS}>
                            Книги
                        </Link>
                    </Button>
                </li>
                <li>
                    <Button onClick={handleLogout} className="cursor-pointer text-lg">
                        Выйти
                    </Button>
                </li>
            </ul>
        </nav>
    )
}
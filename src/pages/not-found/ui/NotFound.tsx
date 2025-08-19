import { Button, Routes } from "@/shared"
import { Link } from "react-router"

export const NotFound = () => {
    return (
        <div className='h-screen flex flex-col justify-center items-center'>
            <h1 className='text-center text-4xl font-bold'>
                404 <br />
                Страница не найдена
            </h1>
            <Button variant="link">
                <Link to={Routes.PROFILE} className="text-lg">
                    Перейти в профиль
                </Link>
            </Button>
        </div>
    )
}

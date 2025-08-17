import { Button, Card, CardContent, CardHeader, CardTitle, Input, Routes } from "@/shared"
import { useState, type ChangeEventHandler } from "react"
import { Link } from "react-router"

type SignFormProps = {
    location: "signin" | "signup"
}

export const SignForm = ({ location }: SignFormProps) => {

    const [formFields, setFormFields] = useState({
        email: "",
        password: ""
    })

    const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
        setFormFields({
            ...formFields,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = () => {

    }

    return (
        <Card className="sm:w-1/2 lg:w-1/3">
            <CardHeader>
                <CardTitle className="text-center">
                    {location === "signin" && "Вход"}
                    {location === "signup" && "Регистрация"}
                </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <Input
                        type="email"
                        name="email"
                        onChange={handleChange}
                        placeholder="Введите email"
                    />
                    <Input
                        type="password"
                        name="password"
                        onChange={handleChange}
                        placeholder="Введите пароль"
                    />
                    <Button type="submit" className="w-full cursor-pointer">
                        {location === "signin" && "Войти"}
                        {location === "signup" && "Зарегистрироваться"}
                    </Button>
                </form>
                {
                    location === "signin" && (
                        <Button variant={"link"}>
                            <Link to={Routes.SIGNUP}>Нет аккаунта? Зарегистрируйтесь!</Link>
                        </Button>
                    )
                }
                {
                    location === "signup" && (
                        <Button variant={"link"}>
                            <Link to={Routes.SIGNIN}>Есть аккаунт? Войдите!</Link>
                        </Button>
                    )
                }
            </CardContent>
        </Card>
    )
}

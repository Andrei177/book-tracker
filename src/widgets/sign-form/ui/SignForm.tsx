import { signin, signup } from "@/features/auth"
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Routes } from "@/shared"
import { useState, type ChangeEventHandler, type FormEventHandler } from "react"
import { Link } from "react-router"
import { toast } from "sonner"

type SignFormProps = {
    location: "signin" | "signup"
}

export const SignForm = ({ location }: SignFormProps) => {

    const [formFields, setFormFields] = useState({
        email: "",
        password: ""
    })
    const [isLoading, setIsLoading] = useState(false);

    const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
        setFormFields({
            ...formFields,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (formFields.password.length < 6) {
            toast("❌Пароль должен содержать не менее 6 символов!");
            return;
        }
        setIsLoading(true);
        if (location === "signup") {
            signup(formFields.email, formFields.password)
                .then(() => {
                    toast("✅ Регистрация прошла успешно!");
                })
                .catch(err => {
                    if (err.message) {
                        toast(err.message);
                    }
                })
                .finally(() => setIsLoading(false))
        }
        else if (location === "signin") {
            signin(formFields.email, formFields.password)
                .then(() => {
                    toast("✅ Аутентификация прошла успешно!");
                })
                .catch(err => {
                    if (err.message) {
                        toast(err.message);
                    }
                })
                .finally(() => setIsLoading(false))
        }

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
                        required
                    />
                    <Input
                        type="password"
                        name="password"
                        onChange={handleChange}
                        placeholder="Введите пароль"
                        required
                    />
                    <Button type="submit" className="w-full cursor-pointer">
                        {
                            isLoading
                                ? "Обработка..."
                                : <>
                                    {location === "signin" && "Войти"}
                                    {location === "signup" && "Зарегистрироваться"}
                                </>
                        }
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

import { useUserStore } from '@/entities/user'
import { auth, Routes, Toaster } from '@/shared'
import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router'
import { isSignPage } from '../lib/isSignPage'
import { Navbar } from '@/widgets/navbar'

export const AuthWrapper = () => {

    const { setEmail, setIsAuth } = useUserStore();

    const [isLoading, setIsLoading] = useState(true);

    const { pathname } = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user?.email) {
                console.log(user.email, "АВТОРИЗОВАН ЗНАЧИТ") // убрать потом
                setEmail(user.email);
                setIsAuth(true);
                if (isSignPage(pathname)) {
                    navigate(Routes.PROFILE);
                }
            } else {
                console.log("НЕ АВТОРИЗОВАН") // убрать потом
                setEmail("");
                setIsAuth(false);
                if (!isSignPage(pathname)) {
                    navigate(Routes.SIGNIN);
                }
            }
            setIsLoading(false);
        });

        return () => {
            unsubscribe()
        };
    }, [setEmail, setIsAuth, navigate, pathname])

    if (isLoading) {
        return (
            <div className='h-screen flex justify-center items-center'>
                <h1 className='text-center text-4xl font-bold'>Идёт загрузка...</h1>
            </div>
        )
    }
    return (
        <>
            <Toaster position='top-center' />
            {auth.currentUser?.email && <Navbar />}
            <Outlet />
        </>
    )
}
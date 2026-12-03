import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router"
import Header from "../components/UI/Header"
import { useAuthStore } from "../stores/authStore"

export default function MainLayout() {
    const checkAuth = useAuthStore((state) => state.checkAuth)
    const navigate = useNavigate()

    useEffect(() => {
        void checkAuth().then(() => {
            // если токен при старте оказался просрочен то снимаем защищённый экран
            if (!localStorage.getItem('token') && window.location.pathname !== '/login') {
                navigate('/login', { replace: true })
            }
        })
    }, [checkAuth, navigate])

    return (
        <div className="min-h-screen">
            <Header />
            <main><Outlet /></main>
        </div>
    )
}

import { Navigate, Outlet, useLocation } from "react-router"
import { getToken } from "../api"
import { useAuthStore } from "../stores/authStore"

// Защита маршрута: без токена прямой переход по адресу ведёт на /login
export default function PrivateRoute() {
    const location = useLocation()

    // подписка на user, чтобы после выхода страница перерисовалась и редирект сработал
    useAuthStore((state) => state.user)

    if (!getToken()) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />
    }

    return <Outlet />
}

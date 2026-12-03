import { createBrowserRouter } from 'react-router'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import MainLayout from './pages/MainLayout'
import ProductPage from './pages/ProductPage'
import ProfilePage from './pages/ProfilePage'
import CartPage from './pages/CartPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import PrivateRoute from './components/PrivateRoute'

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            { index: true, Component: HomePage },
            { path: 'products', Component: ProductsPage },
            { path: 'product/:id', Component: ProductPage },
            { path: 'login', Component: LoginPage },
            {
                // защищённые маршруты: без токена PrivateRoute перенаправляет на /login
                Component: PrivateRoute,
                children: [
                    { path: 'profile', Component: ProfilePage },
                    { path: 'cart', Component: CartPage },
                ],
            },
            { path: '*', Component: NotFoundPage },
        ],
    },
])

import { Link, NavLink } from "react-router";
import UserInfo from "./UserInfo";
import { useCartStore } from "../../stores/cartStore";

export default function Header() {
    const count = useCartStore((s) => s.items.reduce((sum, item) => sum + item.quantity, 0))

    return (
        <header className="flex items-center justify-between p-4">

            <Link className="text-3xl font-bold" to="/">
                SHOP
            </Link>

            <div className="flex gap-x-3">
                <NavLink to="/">Главная</NavLink>
                <NavLink to="/products">Товары</NavLink>
                <NavLink to="/cart">Корзина ({count})</NavLink>
            </div>

            <UserInfo />

        </header>
    )
}

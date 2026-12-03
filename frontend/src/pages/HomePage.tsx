import { Link } from "react-router"

export default function HomePage() {
    return (
        <div className="mx-auto max-w-3xl p-6">
            <h1 className="mb-4 text-3xl font-bold">Магазин</h1>
            <p className="mb-4">
                Тут можно перейти в каталог товаров
            </p>
            <Link to="/products" className="text-blue-700 underline">
                Смотреть товары
            </Link>
        </div>
    )
}

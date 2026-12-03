import { Link } from "react-router"

export default function NotFoundPage() {
    return (
        <div className="flex flex-col items-center gap-4 p-10">
            <h1 className="text-6xl font-bold">404</h1>
            <p className="text-xl">Такой страницы не существует</p>
            <Link to="/" className="rounded bg-blue-600 px-4 py-2 text-white">
                На главную
            </Link>
        </div>
    )
}

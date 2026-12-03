import { Link, useParams } from "react-router"
import { useFetch } from "../hooks/useFetch"
import { useCartStore } from "../stores/cartStore"
import type { Product } from "../types"

export default function ProductPage() {
    const { id } = useParams<{ id: string }>()
    const addToCart = useCartStore((s) => s.add)

    const state = useFetch<Product>(`/products/${id}`)

    return (
        <div className="mx-auto max-w-2xl p-6">
            <Link to="/products" className="text-blue-700">← К каталогу</Link>

            {state.status === 'loading' && <p className="mt-4">Загрузка...</p>}

            {state.status === 'error' && (
                <p className="mt-4 rounded bg-red-100 p-3 text-red-700">Ошибка: {state.error}</p>
            )}

            {state.status === 'success' && (
                <div className="mt-4 flex flex-col gap-2">
                    <h1 className="text-3xl font-bold">{state.data.name}</h1>
                    <p className="text-gray-700">{state.data.description}</p>
                    <p className="text-xl font-bold">{state.data.price} ₽</p>
                    <p className="text-gray-500">В наличии: {state.data.stock}</p>
                    <button
                        onClick={() => addToCart(state.data)}
                        disabled={state.data.stock === 0}
                        className="w-fit border border-gray-400 bg-white px-4 py-2 disabled:opacity-50"
                    >
                        В корзину
                    </button>
                </div>
            )}
        </div>
    )
}

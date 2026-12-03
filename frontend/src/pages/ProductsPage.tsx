import { useState } from "react"
import { Link } from "react-router"
import { useFetch } from "../hooks/useFetch"
import { useCartStore } from "../stores/cartStore"
import type { Product } from "../types"

export default function ProductsPage() {
    const [search, setSearch] = useState('')
    const state = useFetch<Product[]>(`/products?search=${encodeURIComponent(search)}`)
    const addToCart = useCartStore((s) => s.add)

    return (
        <div className="mx-auto max-w-3xl p-6">
            <h1 className="mb-4 text-3xl font-bold">Товары</h1>

            <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск"
                className="mb-4 w-full border border-gray-400 px-2 py-1"
            />

            {state.status === 'loading' && <p>Загрузка...</p>}

            {state.status === 'error' && (
                <p className="text-red-700">Ошибка: {state.error}</p>
            )}

            {state.status === 'success' && state.data.length === 0 && <p>Ничего не найдено</p>}

            {state.status === 'success' && (
                <ul>
                    {state.data.map((product) => (
                        <li key={product.id} className="flex items-center justify-between border-b border-gray-300 py-2">
                            <div>
                                <Link to={`/product/${product.id}`} className="text-blue-700 underline">
                                    {product.name}
                                </Link>
                                <span className="ml-3">{product.price} ₽</span>
                                <span className="ml-3 text-sm text-gray-500">осталось {product.stock}</span>
                            </div>
                            <button
                                onClick={() => addToCart(product)}
                                disabled={product.stock === 0}
                                className="border border-gray-400 bg-white px-2 py-1 disabled:opacity-50"
                            >
                                В корзину
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

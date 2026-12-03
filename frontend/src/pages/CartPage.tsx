import { useState } from "react"
import { api, getErrorMessage } from "../api"
import { useCartStore } from "../stores/cartStore"
import type { Order, OrderCreate } from "../types"

type OrderState =
    | { status: 'idle' }
    | { status: 'loading' }
    | { status: 'error'; error: string }
    | { status: 'success'; data: Order }

export default function CartPage() {
    const items = useCartStore((s) => s.items)
    const remove = useCartStore((s) => s.remove)
    const clear = useCartStore((s) => s.clear)
    const [order, setOrder] = useState<OrderState>({ status: 'idle' })

    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

    async function makeOrder() {
        const body: OrderCreate = {
            items: items.map((item) => ({ product_id: item.product.id, quantity: item.quantity })),
        }

        setOrder({ status: 'loading' })

        try {
            const { data } = await api.post<Order>('/orders', body)
            clear()
            setOrder({ status: 'success', data })
        } catch (error) {
            setOrder({ status: 'error', error: getErrorMessage(error) })
        }
    }

    return (
        <div className="mx-auto max-w-3xl p-6">
            <h1 className="mb-4 text-3xl font-bold">Корзина</h1>

            {order.status === 'success' && (
                <p className="mb-4 rounded bg-green-100 p-3 text-green-800">
                    Заказ №{order.data.id} оформлен на сумму {order.data.total} ₽
                </p>
            )}

            {order.status === 'error' && (
                <p className="mb-4 rounded bg-red-100 p-3 text-red-700">Ошибка: {order.error}</p>
            )}

            {items.length === 0 ? (
                <p>Корзина пуста</p>
            ) : (
                <>
                    <ul className="mb-4 flex flex-col gap-2">
                        {items.map((item) => (
                            <li key={item.product.id} className="flex items-center justify-between rounded border border-gray-300 p-3">
                                <span>{item.product.name} × {item.quantity}</span>
                                <span className="flex items-center gap-4">
                                    {item.product.price * item.quantity} ₽
                                    <button onClick={() => remove(item.product.id)} className="text-red-600">Удалить</button>
                                </span>
                            </li>
                        ))}
                    </ul>

                    <p className="mb-4 text-xl font-bold">Итого: {total} ₽</p>

                    <div className="flex gap-3">
                        <button
                            onClick={makeOrder}
                            disabled={order.status === 'loading'}
                            className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
                        >
                            {order.status === 'loading' ? 'Оформление...' : 'Оформить заказ'}
                        </button>
                        <button onClick={clear} className="rounded border border-gray-300 px-4 py-2">Очистить</button>
                    </div>
                </>
            )}
        </div>
    )
}

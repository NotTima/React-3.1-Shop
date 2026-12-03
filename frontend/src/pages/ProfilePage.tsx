import { useEffect, useState } from "react"
import { api, getErrorMessage } from "../api"
import type { AsyncState, Order } from "../types"

export default function ProfilePage() {
    const [orders, setOrders] = useState<AsyncState<Order[]>>({ status: 'loading' })

    useEffect(() => {
        let cancelled = false

        api.get<Order[]>('/orders')
            .then(({ data }) => {
                if (!cancelled) setOrders({ status: 'success', data })
            })
            .catch((error: unknown) => {
                if (!cancelled) setOrders({ status: 'error', error: getErrorMessage(error) })
            })

        return () => { cancelled = true }
    }, [])

    return (
        <div className="mx-auto max-w-3xl p-6">
            <h1 className="mb-4 text-3xl font-bold">Мои заказы</h1>

            {orders.status === 'loading' && <p>Загрузка...</p>}
            {orders.status === 'error' && <p className="rounded bg-red-100 p-3 text-red-700">Ошибка: {orders.error}</p>}
            {orders.status === 'success' && orders.data.length === 0 && <p>Заказов пока нет</p>}
            {orders.status === 'success' && (
                <ul className="flex flex-col gap-2">
                    {orders.data.map((order) => (
                        <li key={order.id} className="rounded border border-gray-300 p-3">
                            Заказ №{order.id} от {new Date(order.created_at).toLocaleString('ru-RU')}: {order.items.length} поз., {order.total} ₽
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

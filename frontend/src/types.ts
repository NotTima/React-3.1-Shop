// ---- Типы ниже соответствуют Pydantic-схемам бэкенда (schemas.py) ----

// UserOut
export interface User {
    id: number
    username: string
    is_admin: boolean
}

// Token
export interface LoginResponse {
    access_token: string
    token_type: string
}

// ProductOut
export interface Product {
    id: number
    name: string
    description: string
    price: number
    stock: number
}

// OrderItemOut
export interface OrderItem {
    product_id: number
    quantity: number
    price: number
}

// OrderOut
export interface Order {
    id: number
    created_at: string
    items: OrderItem[]
    total: number
}

// OrderCreate
export interface OrderCreate {
    items: { product_id: number; quantity: number }[]
}

// Паттерн loading / error / data (дискриминированный union)
export type AsyncState<T> =
    | { status: 'loading' }
    | { status: 'error'; error: string }
    | { status: 'success'; data: T }

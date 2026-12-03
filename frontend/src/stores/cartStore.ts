import { create } from "zustand";
import type { Product } from "../types";

export interface CartItem {
    product: Product
    quantity: number
}

interface CartStore {
    items: CartItem[]
    add: (product: Product) => void
    remove: (productId: number) => void
    clear: () => void
}

export const useCartStore = create<CartStore>((set) => ({
    items: [],

    add: (product) => set((state) => {
        const existing = state.items.find((item) => item.product.id === product.id)

        if (!existing) {
            return { items: [...state.items, { product, quantity: 1 }] }
        }

        // нельзя положить больше, чем есть на складе
        if (existing.quantity >= product.stock) {
            return state
        }

        return {
            items: state.items.map((item) =>
                item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
            ),
        }
    }),

    remove: (productId) => set((state) => ({
        items: state.items.filter((item) => item.product.id !== productId),
    })),

    clear: () => set({ items: [] }),
}))

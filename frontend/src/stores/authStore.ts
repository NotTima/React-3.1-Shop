import { create } from "zustand";
import type { LoginResponse, User } from "../types";
import { api, getToken, removeToken, setToken } from "../api";

interface AuthStoreType {
    user: User | null,
    login: (username: string, password: string) => Promise<void>,
    logout: () => void,
    checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthStoreType>((set, get) => ({
    user: null,

    checkAuth: async () => {
        if (!getToken()) {
            set({ user: null })
            return
        }

        try {
            const { data } = await api.get<User>('/auth/me')
            set({ user: data })
        } catch {
            set({ user: null })
        }
    },

    login: async (username, password) => {
        const { data } = await api.post<LoginResponse>('/auth/login', { username, password })
        setToken(data.access_token)
        await get().checkAuth()
    },

    logout: () => {
        removeToken()
        set({ user: null })
    }
}))

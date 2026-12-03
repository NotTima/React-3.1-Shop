import axios, { isAxiosError } from 'axios'

const TOKEN_KEY = 'token'

export function getToken() {
    return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken() {
    localStorage.removeItem(TOKEN_KEY)
}

export const api = axios.create({
    baseURL: 'http://127.0.0.1:8000',
})

// request-interceptor: подставляем JWT в каждый запрос
api.interceptors.request.use((config) => {
    const token = getToken()

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

// response-interceptor: токен протух или неверный -> чистим и отправляем на вход
api.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if (isAxiosError(error) && error.response?.status === 401 && getToken()) {
            removeToken()

            if (window.location.pathname !== '/login') {
                window.location.assign('/login')
            }
        }

        return Promise.reject(error)
    },
)

// Человекочитаемый текст ошибки из ответа FastAPI ({ detail: ... })
export function getErrorMessage(error: unknown): string {
    if (isAxiosError(error)) {
        if (!error.response) {
            return 'Сервер недоступен. Проверьте, что бэкенд запущен на http://127.0.0.1:8000'
        }

        const detail = (error.response.data as { detail?: unknown } | undefined)?.detail

        if (typeof detail === 'string') {
            return detail
        }

        if (Array.isArray(detail)) {
            return 'Проверьте правильность введённых данных'
        }

        return error.message
    }

    return 'Неизвестная ошибка'
}

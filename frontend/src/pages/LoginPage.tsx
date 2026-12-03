import { useState } from "react"
import { useLocation, useNavigate } from "react-router"
import { useAuthStore } from "../stores/authStore"
import { getErrorMessage } from "../api"

// Правила совпадают со схемой UserCreate на бэкенде
function validate(username: string, password: string): string | null {
    if (username.trim().length < 3) {
        return 'Имя пользователя: минимум 3 символа'
    }
    if (password.length < 6) {
        return 'Пароль: минимум 6 символов'
    }
    return null
}

export default function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [pending, setPending] = useState(false)

    const login = useAuthStore((state) => state.login)
    const navigate = useNavigate()
    const location = useLocation()
    const from = (location.state as { from?: string } | null)?.from ?? '/'

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const validationError = validate(username, password)
        if (validationError) {
            setError(validationError)
            return
        }

        setError(null)
        setPending(true)

        try {
            await login(username.trim(), password)
            navigate(from, { replace: true })
        } catch (err) {
            setError(getErrorMessage(err))
        } finally {
            setPending(false)
        }
    }

    return (
        <div className="mx-auto max-w-sm p-6">
            <h1 className="mb-4 text-3xl font-bold">Вход</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    type="text"
                    placeholder="Имя пользователя"
                    className="rounded border border-gray-300 bg-white px-3 py-2 autofill:shadow-[inset_0_0_0_1000px_white]"
                />
                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Пароль"
                    className="rounded border border-gray-300 bg-white px-3 py-2 autofill:shadow-[inset_0_0_0_1000px_white]"
                />

                {error && <p className="rounded bg-red-100 p-2 text-red-700">{error}</p>}

                <button disabled={pending} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
                    {pending ? 'Входим...' : 'Войти'}
                </button>
            </form>
        </div>
    )
}

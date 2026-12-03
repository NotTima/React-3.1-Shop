import { useEffect, useState } from 'react'
import { api, getErrorMessage } from '../api'
import type { AsyncState } from '../types'

type Settled<T> = Exclude<AsyncState<T>, { status: 'loading' }>

// GET-запрос к бэкенду с состоянием loading / error / success
export function useFetch<T>(url: string): AsyncState<T> {
    const [result, setResult] = useState<{ url: string; state: Settled<T> } | null>(null)

    useEffect(() => {
        let cancelled = false

        api.get<T>(url)
            .then((response) => {
                if (!cancelled) {
                    setResult({ url, state: { status: 'success', data: response.data } })
                }
            })
            .catch((error: unknown) => {
                if (!cancelled) {
                    setResult({ url, state: { status: 'error', error: getErrorMessage(error) } })
                }
            })

        return () => {
            cancelled = true
        }
    }, [url])

    // пока ответ относится к другому url (или его ещё нет) - идёт загрузка
    if (!result || result.url !== url) {
        return { status: 'loading' }
    }

    return result.state
}

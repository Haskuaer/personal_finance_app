import { useState, useEffect, useCallback } from 'react'

export function useFetch(fetchFn) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [revision, setRevision] = useState(0)

    const refetch = useCallback(() => {
        setRevision(prev => prev + 1)
    }, [])

    useEffect(() => {
        let ignore = false

        async function load() {
            setLoading(true)
            setError(null)

            try {
                const result = await fetchFn()

                if (!ignore) setData(result)
            } catch (error) {
                if (!ignore) setError(error)
            } finally {
                if (!ignore) setLoading(false)
            }
        }

        load()

        return () => {
            ignore = true
        }
    }, [fetchFn, revision])

    return { data, loading, error, refetch }
}
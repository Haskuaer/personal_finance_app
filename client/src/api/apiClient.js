const API_URL = import.meta.env.VITE_API_URL

export async function apiClient(endpoint, options = {}) {

    const { body, ...rest } = options

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...rest,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        body: body !== undefined
            ? JSON.stringify(body)
            : undefined
    })

    const data = response.status === 204
        ? null
        : await response.json()

    if (!response.ok) {
        throw new Error(data?.message || `HTTP ${response.status}`)
    }

    return data
}
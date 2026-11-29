const API_URL = import.meta.env.VITE_API_URL

export async function getTransactions() {
    const response = await fetch(`${API_URL}/transactions`)

    if (!response.ok) {
        throw new Error('Failed to fetch transactions')
    }

    return await response.json()
}
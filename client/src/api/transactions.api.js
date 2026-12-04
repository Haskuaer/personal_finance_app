import { apiClient } from './apiClient.js'

export async function getTransactions() {
    return apiClient('/transactions')
}

export function getTransaction(id) {
    return apiClient(`/transactions/${id}`)
}

export function createTransaction(data) {
    return apiClient('/transactions', {
        method: 'POST',
        body: data
    })
}

export function updateTransaction(id, data) {
    return apiClient(`/transactions/${id}`, {
        method: 'PATCH',
        body: data
    })
}

export function deleteTransaction(id) {
    return apiClient(`/transactions/${id}`, {
        method: 'DELETE'
    })
}

export function getCategories() {
    return apiClient('/categories')
}

export function getSubjects() {
    return apiClient('/subjects')
}
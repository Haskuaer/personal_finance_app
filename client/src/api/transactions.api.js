import { apiClient } from './apiClient.js'

export async function getTransactions() {
    return apiClient('/transactions')
}
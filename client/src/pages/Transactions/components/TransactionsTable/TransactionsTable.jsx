import { useState, useEffect } from 'react'
import { getTransactions } from '@api/transactions.api.js'

import styles from './TransactionsTable.module.css'

import TransactionsHeader from './TransactionsHeader.jsx'
import TransactionsRow from './TransactionsRow.jsx'

export default function TransactionsTable() {

    const [transactions, setTransactions] = useState([])

    useEffect(() => {
        async function loadTransactions() {
            try {
                const data = await getTransactions()
                setTransactions(data)
            } catch (error) {
                console.error(error)
            }
        }

        loadTransactions()
    }, [])

    return(
        <table className={styles.transactionsTable}>
            <TransactionsHeader />
            {transactions.map(transaction => (
                <TransactionsRow 
                    key={transaction.id} 
                    date={transaction.date}
                    subject={transaction.subject}
                    amount={transaction.amount}
                    category={transaction.category}
                    subcategory={transaction.subcategory}
                    share={transaction.share}
                    sharePercent={transaction.sharePercent}
                    debt={transaction.debt}
                    save={transaction.save}
                />
            ))}
        </table>
    )
}
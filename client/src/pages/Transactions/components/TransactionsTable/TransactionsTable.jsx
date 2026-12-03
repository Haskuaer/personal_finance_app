import { useFetch } from '@hooks/useFetch.js'
import { getTransactions } from '@api/transactions.api.js'

import styles from './TransactionsTable.module.css'

import TransactionsHeader from './TransactionsHeader.jsx'
import TransactionsRow from './TransactionsRow.jsx'

export default function TransactionsTable() {

    const { data, loading, error } = useFetch(getTransactions)

    console.log('Data: ', data)
    console.log('Loading', loading)
    console.log('Error', error)

    if (loading) return <p>Loading transactions...</p>

    if (error) return <p>{error.message}</p>

    if (!data || data.length === 0) {
        return <p>No transactions found</p>
    }

    return(
        <table className={styles.transactionsTable}>
            <TransactionsHeader />
            <tbody>
                {data.map(transaction => (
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
            </tbody>
        </table>
    )
}
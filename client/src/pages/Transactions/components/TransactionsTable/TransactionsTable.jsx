import styles from './TransactionsTable.module.css'

import TableHeader from './components/TableHeader.jsx'
import TableRow from './components/TableRow.jsx'

export default function TransactionsTable({ data, loading, error, onAction }) {

    if (loading) return <p>Loading transactions...</p>

    if (error) return <p>{error.message}</p>

    if (!data || data.length === 0) {
        return <p>No transactions found</p>
    }

    return(
        <table className={styles.transactionsTable}>
            <TableHeader />
            <tbody>
                {data.map(transaction => (
                    <TableRow 
                        key={transaction.id} 
                        transaction={transaction}
                        onAction={onAction}
                    />
                ))}
            </tbody>
        </table>
    )
}
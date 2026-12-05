import styles from './TransactionsTable.module.css'

import TransactionsHeader from './TransactionsHeader.jsx'
import TransactionsRow from './TransactionsRow.jsx'

export default function TransactionsTable({ data, loading, error }) {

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
                        amount={transaction.amountCents}
                        category={transaction.category}
                        subcategory={transaction.subcategory}
                        share={transaction.share}
                        sharePercent={transaction.shareBps}
                        debt={transaction.debt}
                        save={transaction.save}
                    />
                ))}
            </tbody>
        </table>
    )
}
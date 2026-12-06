import styles from './TransactionsTable.module.css'

import TableHeader from './TableHeader.jsx'
import TableRow from './TableRow.jsx'

export default function TransactionsTable({ data, loading, error }) {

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
                        date={transaction.date}
                        subject={transaction.subject}
                        category={transaction.category}
                        subcategory={transaction.subcategory}
                        amount={transaction.amountCents}
                        paidBy={transaction.paidBy}
                        paidFor={transaction.paidFor}
                        shareBps={transaction.shareBps}
                        share={transaction.share}
                        debt={transaction.debt}
                        save={transaction.save}
                    />
                ))}
            </tbody>
        </table>
    )
}
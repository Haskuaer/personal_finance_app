import styles from './TransactionsTable.module.css'

export default function TableHeader() {
    return(
        <thead>
            <tr>
                <td>Date</td>
                <td>Subject</td>
                <td>Category</td>
                <td>Amount</td>
                <td>Paid By/For</td>
                <td>Description</td>
                <td>Flags</td>
                <td>Actions</td>
            </tr>
        </thead>
    )
}
import styles from '../TransactionsTable.module.css'

export default function TableHeader() {
    return(
        <thead>
            <tr>
                <th>Date</th>
                <th>Subject</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Paid By/For</th>
                <th>Description</th>
                <th>Flags</th>
                <th>Actions</th>
            </tr>
        </thead>
    )
}
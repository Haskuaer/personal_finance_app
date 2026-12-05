import { formatDate } from '@utils/formatDate.js'
import { formatAmount } from '@utils/formatAmount.js'
import { formatPercent } from '@utils/formatPercent.js'
import styles from './TransactionsTable.module.css'

export default function TransactionsRow(props) {

    const { date, subject, amount, category, subcategory, description, share, sharePercent, debt, save } = props;

    return(
        <tr>
            <td id="date" className={styles.date}>{formatDate(date, 'medium')}</td>
            <td id="subject">{subject?.name}</td>
            <td id="amount">{formatAmount(amount)}</td>
            <td id="category" className={styles.category} style={{ '--category-color': category?.color }}>{category?.name}</td>
            <td id="subcategory">{subcategory?.name}</td>
            <td id="description"></td>
            <td id="share">{share ? 'show' : '-'}</td>
            <td id="sharePercent">{formatPercent(sharePercent)}</td>
            <td id="debt">{debt ? 'show' : '-'}</td>
            <td id="save">{save ? 'show' : '-'}</td>
        </tr>
    )
}
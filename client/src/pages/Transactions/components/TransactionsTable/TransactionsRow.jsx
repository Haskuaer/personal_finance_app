import { formatDate } from '@utils/formatDate.js'
import styles from './TransactionsTable.module.css'

export default function TransactionsRow(props) {

    const { date, subject, amount, category, subcategory, description, share, sharePercent, debt, save } = props;

    return(
        <tr>
            <td id="date" className={styles.date}>{formatDate(date, 'medium')}</td>
            <td id="subject">{subject}</td>
            <td id="amount">{amount}</td>
            <td id="category">{category}</td>
            <td id="subcategory">{subcategory}</td>
            <td id="description"></td>
            <td id="share">{share}</td>
            <td id="sharePercent">{sharePercent}</td>
            <td id="debt">{debt}</td>
            <td id="save">{save}</td>
        </tr>
    )
}
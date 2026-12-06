import { formatDate } from '@utils/formatDate.js'
import { formatAmount } from '@utils/formatAmount.js'
import { formatPercent } from '@utils/formatPercent.js'
import { effectiveAmount } from '@utils/effectiveAmount.js'
import FlagsCell from './FlagsCell.jsx'
import DoubleCell from './DoubleCell.jsx'
import ActionsCell from './ActionsCell.jsx'
import Button from '@components/Buttons/Button.jsx'
import styles from './TransactionsTable.module.css'

export default function TableRow(props) {

    const { date, subject, amount, category, subcategory, paidBy, paidFor, description, share, shareBps, debt, save } = props;

    const showButton = (
        <Button 
            text="show"
            variant="outline"
            shape="pill"
            size="small"
        />
    )

    return(
        <tr>
            <td id="date" className={styles.date}>{formatDate(date, 'medium')}</td>

            <td id="subject">{subject?.name}</td>

            <td 
                id="category" 
                className={styles.category} 
                style={{ '--category-color': category?.color }}>

                <DoubleCell topIndex={category.name} bottomIndex={subcategory?.name} />
            </td>

            <td id="amount">
                <DoubleCell
                    topIndex={formatAmount(amount)}
                    bottomIndex={formatAmount(effectiveAmount(amount, shareBps))}
                />
            </td>

            <td id="transactionParties">
                {
                    share
                        ? <DoubleCell 
                            topIndex={`${paidBy?.name} - ${paidFor?.name}`} 
                            bottomIndex={formatPercent(shareBps)} 
                        />
                        : '—'
                }
            </td>

            <td id="description">{description ? showButton : '—'}</td>

            <td id="flags">
                <FlagsCell share={share} debt={debt} save={save} />
            </td>

            <td id="actions">
                <ActionsCell />
            </td>
        </tr>
    )
}
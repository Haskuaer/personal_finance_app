import styles from './TransactionsTable.module.css'
import classNames from 'classnames/bind'

const cx = classNames.bind(styles)

export default function DoubleCell ({ topIndex, bottomIndex }) {
    return(

        <div className={styles.doubleCell}>
            <span className={styles.topIndex}>{topIndex}</span>
            <span className={styles.bottomIndex}>{bottomIndex}</span>
        </div>
    )
}
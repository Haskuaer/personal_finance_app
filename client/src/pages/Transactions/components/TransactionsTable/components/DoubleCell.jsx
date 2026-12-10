import styles from '../TransactionsTable.module.css'

export default function DoubleCell ({ topIndex, bottomIndex }) {
    return(

        <div className={styles.doubleCell}>
            <span className={styles.topIndex}>{topIndex}</span>

            {bottomIndex != null && bottomIndex !== '' && (
                <span className={styles.bottomIndex}>{bottomIndex}</span>
            )}
        </div>
    )
}
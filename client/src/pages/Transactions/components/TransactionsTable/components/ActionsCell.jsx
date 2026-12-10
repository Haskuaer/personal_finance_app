import styles from '../TransactionsTable.module.css'
import icons from '@assets/icons/index.js'
import Button from '@components/Buttons/Button.jsx'

export default function ActionsCell ({ id, onAction }) {

    return (
        <div className={styles.flexCell}>
            <Button 
                icon={icons.details}
                alt="details icon"
                variant="primary"
                shape="circle"
                size="small"
                onClick={() => onAction('details', id)}
            />

            <Button 
                icon={icons.edit}
                alt="edit icon"
                variant="primary"
                shape="circle"
                size="small"
                onClick={() => onAction('edit', id)}
            />

            <Button 
                icon={icons.cross}
                alt="delete icon"
                variant="danger"
                shape="circle"
                size="small"
                onClick={() => onAction('delete', id)}
            />
        </div>
    )
}
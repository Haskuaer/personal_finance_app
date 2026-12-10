import Modal from '@components/Modal/Modal.jsx'
import icons from '@assets/icons/index.js'
import { updateTransaction } from '@api/transactions.api.js'
import TransactionForm from '../TransactionForm/TransactionForm.jsx'

export default function EditModal({isOpen, onClose, onSuccess, transaction}) {

    function actionWrapper(payload) {
        return updateTransaction(transaction.id, payload)
    }

    return (
        <Modal 
            isOpen={isOpen} 
            onClose={onClose}
            icon={icons.edit}
            alt="edit icon"
            header="Edit transaction"
            text="Make changes"
        >

            {transaction 
                && <TransactionForm 
                    onSuccess={onSuccess} 
                    action={actionWrapper} 
                    purpose="update" 
                    onClose={onClose}
            />}
        </Modal>
    )
}
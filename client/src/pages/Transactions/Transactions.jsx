import { useState } from 'react'
import styles from './Transactions.module.css'
import images from '@assets/icons/index.js'
import { useFetch } from '@hooks/useFetch.js'
import { getTransactions, deleteTransaction } from '@api/transactions.api.js'
import Button from '@components/Buttons/Button.jsx'
import Modal from '@components/Modal/Modal.jsx'
import TransactionsTable from './components/TransactionsTable/TransactionsTable.jsx'
import AddModal from './components/Modals/AddModal.jsx'
import EditModal from './components/Modals/EditModal.jsx'


export default function Transactions() {

    const [modal, setModal] = useState(null)

    const [isDeleting, setIsDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState(null)

    const { data, loading, error, refetch } = useFetch(getTransactions)

    const selectedTransaction = (data == null || modal?.type !=='edit' || modal?.id == null)
            ? null
            : data.find(
                transaction => transaction.id === modal.id
            )

    const openModal = (type, id = null) => {
        setModal({ type, id })
    }

    const closeModal = () => {
        setModal(null)
    }

    const handleSuccess = () => {
        refetch()
        closeModal()
    }

    const handleDelete = async () => {

        if (modal?.type !== 'delete' || modal.id == null || isDeleting) {
            return
        }

        try {
            setIsDeleting(true)
            setDeleteError(null)

            await deleteTransaction(modal.id)

            handleSuccess()

        } catch (error) {
            setDeleteError(error.message)
        } finally {
            setIsDeleting(false)
        }
    }

    return (
        <>
            <section className={styles.actionSection}>
                <Button 
                    icon={images.sort} 
                    alt="sort icon" 
                    size="small"
                    shape="circle"
                />
                <Button 
                    icon={images.filter} 
                    alt="filter icon"
                    size="small"
                    shape="circle"
                />
                <Button 
                    icon={images.searchSm} 
                    alt="search icon" 
                    size="small"
                    shape="circle"
                />
                <Button 
                    icon={images.importIcon} 
                    alt="import icon"
                    size="small" 
                    shape="circle"
                />
                <Button 
                    icon={images.plus} 
                    alt="plus icon" 
                    size="small"
                    shape="circle"
                    onClick={() => openModal('add')}
                />
            </section>

            <TransactionsTable 
                data={data} 
                loading={loading} 
                error={error} 
                onAction={openModal}
            />

            <AddModal 
                isOpen={modal?.type === 'add'} 
                onClose={closeModal} 
                onSuccess={handleSuccess}
            />

            <EditModal 
                isOpen={modal?.type === 'edit'} 
                onClose={closeModal} 
                onSuccess={handleSuccess} 
                transaction={selectedTransaction} 
            />

            <Modal
                isOpen={modal?.type === 'delete'}
                onClose={() => {
                    if (!isDeleting) closeModal()
                }}
                icon={images.cross}
                alt="delete icon"
                header="Delete transaction"
                text="Are you sure you want to delete this transaction?"
            >

                {deleteError && <p role="alert">{deleteError}</p>}

                <section>
                    <Button
                        text="Cancel"
                        variant="outline"
                        onClick={closeModal}
                    />

                    <Button
                        text={isDeleting ? 'Deleting...' : 'Delete'}
                        variant="danger"
                        onClick={handleDelete}
                    />
                </section>
            </Modal>
        </>
    )
}
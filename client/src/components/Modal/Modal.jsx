import { createPortal } from 'react-dom'
import styles from './Modal.module.css'

export default function Modal({ isOpen, onClose, children, icon, alt, header, text }) {

    if (!isOpen) return null

    return createPortal(
        <div className={styles.backdrop} onClick={onClose}>

            <div className={styles.modal} onClick={e => e.stopPropagation()}>

                <section className={styles.titleSection}>
                    <div className={styles.iconSection}>
                        <img src={icon} alt={alt}/>
                    </div>
                    <div className={styles.textSection}>
                        <h2>{header}</h2>
                        <p>{text}</p>
                    </div>
                </section>

                {children}

            </div>
        </div>,
        document.getElementById('modal-root')
    )
}
import styles from './ActionButton.module.css'
import images from '@assets/icons/index.js'

export default function ActionButton(props) {

    const { href, image, alt, onClick } = props;

    return (
        <a className={styles.actionButton} href={href} onClick={onClick}>
            <img src={image} alt={alt}></img>
        </a>
    )
}
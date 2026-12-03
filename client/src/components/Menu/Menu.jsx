import classNames from 'classnames/bind'
import styles from './Menu.module.css'
import images from '@assets/icons/index.js'
import { useContext } from 'react'
import { MenuContext } from '@contexts/MenuContext.js'
import Expanded from './Expanded.jsx'
import Collapsed from './Collapsed.jsx'
import Button from '@components/Buttons/Button.jsx'

const cx = classNames.bind(styles);

export default function MenuOpen() {

    const { isMenuOpen, setIsMenuOpen } = useContext(MenuContext);

    return(
        <nav className={cx('menu', {
            expanded: isMenuOpen,
            collapsed: !isMenuOpen
        })}>
            <section className={styles.sidebarSection}>
                <Button 
                    icon={images.sidebar}
                    alt="sidebar icon"
                    variant="ghost"
                    size="medium"
                    shape="square"
                    onClick={() => setIsMenuOpen(prev => !prev)}
                />
            </section>
            
            {isMenuOpen ? <Expanded /> : <Collapsed />}
        </nav>
    )
}


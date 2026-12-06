import { NavLink } from 'react-router-dom'
import classNames from 'classnames/bind'

import styles from './Button.module.css'

const cx = classNames.bind(styles);

export default function Button({
    path,
    text,
    icon,
    alt = 'icon',
    variant = 'primary',
    shape,
    size = 'medium',
    type,
    disabled,
    onClick
}) {

    const content = (
        <>
            {icon && <img src={icon} alt={alt} />}
            {text}
        </>
    )

    if (path) {
        return (
            <NavLink
                to={path}
                onClick={onClick}
                className={({ isActive }) => cx('button', variant, shape, size, {
                    active: isActive
                })}

                disabled={disabled}
            >
                {content}
            </NavLink>
        )
    }

    return (
        <button
            type={type}
            className={cx('button', variant, size, shape)}
            onClick={onClick}
            disabled={disabled}
        >

            {content}
        </button>
    )
}
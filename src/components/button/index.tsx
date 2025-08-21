import clsx from 'clsx'
import type { ComponentProps } from 'react'
import styles from './button.module.scss'

export interface ButtonProps extends ComponentProps<'button'> {
	text?: string
}

const Button = ({ className, children, text, ...rest }: ButtonProps) => {
	return (
		<button className={clsx(styles['button'], className)} {...rest}>
			{text ?? children}
		</button>
	)
}

export default Button

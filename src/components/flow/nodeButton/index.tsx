import clsx from 'clsx'
import type { ButtonProps } from '../../button'
import Button from '../../button'
import styles from './nodeButton.module.scss'
import { handleNodeDataTransfer } from './config'
import { NODES_MAP } from '../nodes/config'

const onDragStart = handleNodeDataTransfer(NODES_MAP['text-node'])

const NodeButton = ({ className, ...rest }: ButtonProps) => {
	return (
		<Button
			className={clsx(styles['node-button'], className)}
			{...rest}
			draggable
			onDragStart={onDragStart}
		/>
	)
}

export default NodeButton

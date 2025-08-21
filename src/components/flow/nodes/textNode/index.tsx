import { Handle, Position ,type NodeProps} from '@xyflow/react'
import styles from './textNode.module.scss'

export function TextNode({data}:NodeProps<any>) {
	return (
		<>
			<Handle type="target" position={Position.Left} />
			<div className={styles['text-node']}>
				<div className={styles['text-node-header']}>
					<span>Send Message</span>
				</div>
				<div className={styles['text-node-body']}>{data?.text??'Message'}</div>
			</div>
			<Handle type="source" position={Position.Right} />
		</>
	)
}

import type { DragEvent } from 'react'

export const REACT_FLOW_NODE_DROP_KEY='application/reactflow'

export const handleNodeDataTransfer =
	(data: string) => (event: DragEvent<HTMLButtonElement>) =>
		event.dataTransfer.setData(REACT_FLOW_NODE_DROP_KEY, data)

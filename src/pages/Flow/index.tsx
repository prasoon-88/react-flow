import { useState, useCallback, type DragEvent, type ChangeEvent } from 'react'
import {
	ReactFlow,
	applyNodeChanges,
	applyEdgeChanges,
	addEdge,
	type NodeChange,
	type EdgeChange,
	type Node,
	type Edge,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { TextNode } from '../../components/flow/nodes/textNode'
import { INITIAL_EDGES, INITIAL_NODES } from './mock'
import styles from './flow.module.scss'
import TextButtonNode from '../../components/flow/nodes/textNode/nodeButton'
import Button from '../../components/button'
import { REACT_FLOW_NODE_DROP_KEY } from '../../components/flow/nodeButton/config'
import { NODES_MAP } from '../../components/flow/nodes/config'
import { ArrowLeft } from 'lucide-react'
import { validateAllNodesConnected } from './config'

const nodeTypes: any = {
	[NODES_MAP['text-node']]: TextNode,
}

const ActionBar = ({onSaveFlow}:{onSaveFlow:()=>void}) => {
	return (
		<div className={styles['actions-bar']}>
			<Button text="Save Changes" onClick={onSaveFlow}/>
		</div>
	)
}

interface NodeEditorProps {
	activeNode: Node
	setNodes: React.Dispatch<React.SetStateAction<Node[]>>
	setActiveNode: React.Dispatch<React.SetStateAction<Node | null>>
}

const NodeEditor = ({
	activeNode,
	setNodes,
	setActiveNode,
}: NodeEditorProps) => {
	const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
		const newValue = e.target.value

		setNodes((nds) =>
			nds.map((n) =>
				n.id === activeNode.id
					? { ...n, data: { ...n.data, text: newValue } }
					: n
			)
		)

		setActiveNode((prev) =>
			prev ? { ...prev, data: { ...prev.data, text: newValue } } : prev
		)
	}

	return (
		<div className={styles['node-editor']}>
			<div className={styles['header']}>
				<Button
					className={styles['back-btn']}
					onClick={() => setActiveNode(null)}>
					<ArrowLeft size={16} />
				</Button>
				Message
			</div>
			<div className={styles['content']}>
				<div className={styles['label']}>Text</div>
				<textarea
					style={{ borderRadius: 8, padding: 8 }}
					rows={5}
					placeholder="Message...."
					value={String(activeNode.data.text) || ''}
					onChange={handleChange}
				/>
			</div>
		</div>
	)
}

const NodesButtonContainer = () => (
	<div className={styles['nodes']}>
		<TextButtonNode />
	</div>
)

interface NodesPanelProps {
	activeNode: Node | null
	setNodes: React.Dispatch<React.SetStateAction<Node[]>>
	setActiveNode: React.Dispatch<React.SetStateAction<Node | null>>
}

const NodesPanel = ({
	activeNode,
	setNodes,
	setActiveNode,
}: NodesPanelProps) => {
	return (
		<div className={styles['nodes-panel']}>
			{activeNode?.type == NODES_MAP['text-node'] ? (
				<NodeEditor
					activeNode={activeNode}
					setNodes={setNodes}
					setActiveNode={setActiveNode}
				/>
			) : (
				<NodesButtonContainer />
			)}
		</div>
	)
}

const onDragOver = (event: DragEvent) => {
	event.preventDefault()
	event.dataTransfer.dropEffect = 'move'
}

const FlowPage = () => {
	const [nodes, setNodes] = useState(INITIAL_NODES)
	const [edges, setEdges] = useState(INITIAL_EDGES)
	const [activeNode, setActiveNode] = useState<Node | null>(null)

	const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
		setActiveNode(node)
	}, [])

	const onPaneClick = useCallback(() => {
		setActiveNode(null)
	}, [])

	const onNodesChange = useCallback(
		(changes: NodeChange<Node>[]) =>
			setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
		[]
	)

	const onEdgesChange = useCallback(
		(changes: EdgeChange<Edge>[]) =>
			setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
		[]
	)

	const onConnect = useCallback(
		(params: any) =>
			setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
		[]
	)

	const onDrop = useCallback((event: React.DragEvent) => {
		event.preventDefault()
		const type = event.dataTransfer.getData(REACT_FLOW_NODE_DROP_KEY)
		if (!type) return

		const position = { x: Math.random() * 250, y: Math.random() * 250 }
		const newNode: Node = {
			id: `${Date.now()}`,
			type,
			position,
			data: { text: 'message' },
		}
		setNodes((nds) => nds.concat(newNode))
	}, [])

	const onSaveFlow = useCallback(() => {
		const { isValid, unconnectedNodes } = validateAllNodesConnected(
			nodes,
			edges
		)
		if (!isValid) {
			alert(
				`Cannot Save Flow \n${unconnectedNodes?.length} unconnected nodes found`
			)
			return
		}
		alert('Flow Saved!')
	}, [nodes, edges])

	return (
		<>
			<ActionBar onSaveFlow={onSaveFlow}/>
			<div className={styles['flow-container']}>
				<ReactFlow
					nodes={nodes}
					edges={edges}
					onNodesChange={onNodesChange}
					onEdgesChange={onEdgesChange}
					onConnect={onConnect}
					nodeTypes={nodeTypes}
					onNodeClick={onNodeClick}
					onPaneClick={onPaneClick}
					onDragOver={onDragOver}
					onDrop={onDrop}
					fitView
				/>
				<NodesPanel
					activeNode={activeNode}
					setNodes={setNodes}
					setActiveNode={setActiveNode}
				/>
			</div>
		</>
	)
}

export default FlowPage

import type { Edge, Node } from "@xyflow/react"
import { NODES_MAP } from "../../components/flow/nodes/config"

export const INITIAL_NODES: Array<Node> = [
    {
        id: 'n1',
        type: NODES_MAP['text-node'],
        position: { x: 0, y: 0 },
        data: { text: 'Node 1' },
    },
    {
        id: 'n2',
        type: NODES_MAP['text-node'],
        position: { x: 400, y: 0 },
        data: { text: 'Node 2' },
    },
]

export const INITIAL_EDGES: Array<Edge> = [{ id: 'n1-n2', source: 'n1', target: 'n2' }]

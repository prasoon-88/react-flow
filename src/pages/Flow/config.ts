import type { Edge, Node } from "@xyflow/react"

export function validateAllNodesConnected(nodes: Node[], edges: Edge[]) {
    const connectedNodeIds = new Set<string>()
  
    edges.forEach((edge) => {
      connectedNodeIds.add(edge.source)
      connectedNodeIds.add(edge.target)
    })
  
    const unconnectedNodes = nodes.filter((node) => !connectedNodeIds.has(node.id))
  
    return {
      isValid: unconnectedNodes.length === 0,
      unconnectedNodes,
    }
  }
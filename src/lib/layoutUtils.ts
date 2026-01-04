import dagre from 'dagre';
import { type Node, type Edge } from 'reactflow';
import { NodeData } from '@/types/hierarchy';

const nodeWidth = 180;
const nodeHeight = 60;
const homeNodeHeight = 280;

export const getLayoutedElements = (
    nodes: Node<NodeData>[],
    edges: Edge[],
    direction: 'TB' | 'LR' = 'TB'
): { nodes: Node<NodeData>[]; edges: Edge[] } => {
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));

    const isHorizontal = direction === 'LR';
    dagreGraph.setGraph({
        rankdir: direction,
        ranksep: 80,
        nodesep: 40,
        edgesep: 20,
    });

    nodes.forEach((node) => {
        const height = node.id === 'home' ? homeNodeHeight : nodeHeight;
        dagreGraph.setNode(node.id, { width: nodeWidth, height });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    const layoutedNodes = nodes.map((node) => {
        const nodeWithPosition = dagreGraph.node(node.id);
        const height = node.id === 'home' ? homeNodeHeight : nodeHeight;

        return {
            ...node,
            position: {
                x: nodeWithPosition.x - nodeWidth / 2,
                y: nodeWithPosition.y - height / 2,
            },
        };
    });

    return { nodes: layoutedNodes, edges };
};

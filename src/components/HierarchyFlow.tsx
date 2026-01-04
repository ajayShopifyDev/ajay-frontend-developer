'use client';

import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    type NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useHierarchy } from '@/hooks/useHierarchy';
import CustomNode from './CustomNode';
import HomeNode from './HomeNode';
import ControlPanel from './ControlPanel';

const nodeTypes: NodeTypes = {
    customNode: CustomNode,
    homeNode: HomeNode,
};

const HierarchyFlow = () => {
    const {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        saveStatus,
        loadStatus,
        handleSave,
        handleLoad,
        handleExport,
    } = useHierarchy();

    return (
        <div className="w-full h-screen bg-[#f8fafc] relative font-sans">
            {/* Main Header */}
            <div className="absolute top-6 left-10 z-50 pointer-events-none">
                <h1 className="text-2xl font-bold text-black tracking-tight pointer-events-auto">Defined Page Hierarchy</h1>
            </div>

            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.2 }}
                minZoom={0.2}
                maxZoom={2}
                defaultEdgeOptions={{
                    type: 'smoothstep',
                    style: { stroke: '#cbd5e1', strokeWidth: 1 },
                }}
            >
                <Background
                    color="#e2e8f0"
                    gap={24}
                    size={2}
                />

                <Controls position="bottom-left" />
                <MiniMap style={{ height: 120 }} zoomable pannable position="bottom-right" />

            </ReactFlow>

            {/* Bottom Controls */}
            <ControlPanel
                onSave={handleSave}
                onLoad={handleLoad}
                onExport={handleExport}
                saveStatus={saveStatus}
                loadStatus={loadStatus}
            />
        </div>
    );
};

export default HierarchyFlow;

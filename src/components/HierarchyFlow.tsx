'use client';

import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    NodeTypes,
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
        saveStatus,
        loadStatus,
        handleSave,
        handleLoad,
        handleExport,
    } = useHierarchy();

    return (
        <div className="w-full h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.3 }}
                minZoom={0.3}
                maxZoom={2}
                defaultEdgeOptions={{
                    type: 'smoothstep',
                    style: { stroke: 'rgba(255, 255, 255, 0.3)', strokeWidth: 2 },
                }}
            >
                <Background
                    color="rgba(255, 255, 255, 0.05)"
                    gap={20}
                    size={1}
                />
                <Controls
                    className="!bg-slate-800/80 !border-slate-700 !rounded-xl !shadow-xl"
                />
                <MiniMap
                    nodeStrokeColor={(n) => {
                        const level = n.data?.level;
                        if (level === 1) return '#8b5cf6';
                        if (level === 2) return '#3b82f6';
                        if (level === 3) return '#14b8a6';
                        return '#64748b';
                    }}
                    nodeColor={(n) => {
                        const level = n.data?.level;
                        if (level === 1) return '#8b5cf680';
                        if (level === 2) return '#3b82f680';
                        if (level === 3) return '#14b8a680';
                        return '#64748b80';
                    }}
                    nodeBorderRadius={8}
                    className="!bg-slate-800/80 !border-slate-700 !rounded-xl"
                />
            </ReactFlow>

            {/* Header */}
            <div className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
                <div className="flex items-center justify-center pt-6">
                    <div className="px-6 py-3 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl pointer-events-auto">
                        <h1 className="text-xl font-bold bg-gradient-to-r from-violet-400 via-blue-400 to-teal-400 bg-clip-text text-transparent">
                            Visual Page Hierarchy Editor
                        </h1>
                        <p className="text-xs text-slate-400 text-center mt-1">
                            Drag sections in the Home node to reorder • Use controls below to save/load
                        </p>
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="fixed top-24 right-6 z-40">
                <div className="px-4 py-3 rounded-xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-xl">
                    <div className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Legend</div>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-violet-500 to-violet-400" />
                            <span className="text-xs text-slate-300">Level 1 - Root</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-400" />
                            <span className="text-xs text-slate-300">Level 2 - Main Pages</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-teal-500 to-teal-400" />
                            <span className="text-xs text-slate-300">Level 3 - Subpages</span>
                        </div>
                    </div>
                </div>
            </div>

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

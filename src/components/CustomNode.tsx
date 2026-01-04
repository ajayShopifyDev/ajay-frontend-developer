'use client';

import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { NodeData } from '@/types/hierarchy';

interface CustomNodeProps {
    data: NodeData;
}

const CustomNode = memo(({ data }: CustomNodeProps) => {
    const isLevel2 = data.level === 2;

    return (
        <div className="rounded-lg shadow-md border border-[#1e3a5f] bg-white w-[220px] overflow-hidden">
            <Handle
                type="target"
                position={Position.Top}
                className="w-2.5! h-2.5! bg-[#1e3a5f]! border-2 border-white!"
            />

            {/* Header */}
            <div className="bg-[#1e3a5f] p-1.5 text-center text-white">
                <div className="font-medium text-[10px]">{data.label}</div>
            </div>

            {/* Buttons for Level 2 */}
            {isLevel2 && (
                <div className="p-2 space-y-1.5">
                    <button className="w-full text-[10px] py-1 bg-white border border-slate-300 text-slate-700 rounded hover:bg-slate-50 transition-colors font-medium">
                        Add Section
                    </button>
                    <button className="w-full text-[10px] py-1 bg-white border border-slate-300 text-slate-700 rounded hover:bg-slate-50 transition-colors font-medium">
                        Generate page
                    </button>
                </div>
            )}

            <Handle
                type="source"
                position={Position.Bottom}
                className="w-2.5! h-2.5! bg-[#1e3a5f]! border-2 border-white!"
            />
        </div>
    );
});

CustomNode.displayName = 'CustomNode';

export default CustomNode;

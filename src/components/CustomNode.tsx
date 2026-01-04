'use client';

import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { NodeData } from '@/types/hierarchy';

interface CustomNodeProps {
    data: NodeData;
}

const levelStyles = {
    1: {
        background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
        border: '2px solid rgba(139, 92, 246, 0.5)',
        shadow: '0 8px 32px rgba(139, 92, 246, 0.3)',
        levelBadge: 'bg-violet-900/50',
    },
    2: {
        background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
        border: '2px solid rgba(59, 130, 246, 0.5)',
        shadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
        levelBadge: 'bg-blue-900/50',
    },
    3: {
        background: 'linear-gradient(135deg, #14b8a6 0%, #2dd4bf 100%)',
        border: '2px solid rgba(20, 184, 166, 0.5)',
        shadow: '0 8px 32px rgba(20, 184, 166, 0.3)',
        levelBadge: 'bg-teal-900/50',
    },
};

const CustomNode = memo(({ data }: CustomNodeProps) => {
    const style = levelStyles[data.level];

    return (
        <div
            className="px-4 py-3 rounded-xl min-w-[160px] backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
                background: style.background,
                border: style.border,
                boxShadow: style.shadow,
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                className="!bg-white/50 !border-white/80 !w-3 !h-3"
            />

            <div className="flex flex-col items-center gap-1">
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full text-white/80 ${style.levelBadge}`}>
                    Level {data.level}
                </span>
                <span className="text-white font-semibold text-sm text-center">
                    {data.label}
                </span>
            </div>

            <Handle
                type="source"
                position={Position.Bottom}
                className="!bg-white/50 !border-white/80 !w-3 !h-3"
            />
        </div>
    );
});

CustomNode.displayName = 'CustomNode';

export default CustomNode;

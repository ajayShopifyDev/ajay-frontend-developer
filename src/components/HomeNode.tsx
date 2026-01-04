'use client';

import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { NodeData } from '@/types/hierarchy';
import SortableSection from './SortableSection';

interface HomeNodeProps {
    data: NodeData;
}

const HomeNode = memo(({ data }: HomeNodeProps) => {
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id && data.homeSections && data.onSectionsReorder) {
            const oldIndex = data.homeSections.findIndex((s) => s.id === active.id);
            const newIndex = data.homeSections.findIndex((s) => s.id === over.id);
            const newSections = arrayMove(data.homeSections, oldIndex, newIndex);
            data.onSectionsReorder(newSections);
        }
    };

    return (
        <div
            className="px-4 py-3 rounded-2xl min-w-[200px] backdrop-blur-md transition-all duration-300"
            style={{
                background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
                border: '2px solid rgba(139, 92, 246, 0.5)',
                boxShadow: '0 12px 40px rgba(139, 92, 246, 0.4)',
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                className="!bg-white/50 !border-white/80 !w-3 !h-3"
            />

            <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full text-white/80 bg-violet-900/50">
                    Level 1 - Root
                </span>
                <span className="text-white font-bold text-base">{data.label}</span>

                <div className="w-full h-[1px] bg-white/20 my-1" />

                <div className="text-[10px] text-white/70 font-medium uppercase tracking-wider">
                    Page Sections
                </div>

                {data.homeSections && (
                    <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                    >
                        <SortableContext
                            items={data.homeSections.map((s) => s.id)}
                            strategy={verticalListSortingStrategy}
                        >
                            <div className="flex flex-col gap-1.5 w-full">
                                {data.homeSections.map((section) => (
                                    <SortableSection key={section.id} section={section} />
                                ))}
                            </div>
                        </SortableContext>
                    </DndContext>
                )}
            </div>

            <Handle
                type="source"
                position={Position.Bottom}
                className="!bg-white/50 !border-white/80 !w-3 !h-3"
            />
        </div>
    );
});

HomeNode.displayName = 'HomeNode';

export default HomeNode;

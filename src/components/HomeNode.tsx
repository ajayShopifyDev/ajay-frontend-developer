'use client';

import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { HomeSection, NodeData } from '@/types/hierarchy';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';

const SortableItem = memo(({ section }: { section: HomeSection }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: section.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="bg-white border-b border-gray-200 last:border-b-0 p-2 cursor-grab active:cursor-grabbing hover:bg-slate-50 transition-colors"
        >
            <div className="font-semibold text-[10px] text-[#1e3a5f]">{section.name}</div>
            {section.description && (
                <div className="text-[8px] text-slate-500 leading-tight mt-0.5 line-clamp-3">
                    {section.description}
                </div>
            )}
        </div>
    );
});

SortableItem.displayName = 'SortableItem';

interface HomeNodeProps {
    data: NodeData;
}

const HomeNode = memo(({ data }: HomeNodeProps) => {
    const { homeSections = [], onSectionsReorder } = data;

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id && onSectionsReorder) {
            const oldIndex = homeSections.findIndex((s) => s.id === active.id);
            const newIndex = homeSections.findIndex((s) => s.id === over.id);
            onSectionsReorder(arrayMove(homeSections, oldIndex, newIndex));
        }
    };

    return (
        <div className="rounded-lg shadow-xl border-2 border-yellow-400 overflow-hidden bg-white min-w-[280px]">
            {/* Header */}
            <div className="bg-[#1e3a5f] p-2 text-center text-white relative">
                <div className="font-bold text-xs">{data.label}</div>
            </div>

            {/* Sections Container */}
            <div className="bg-yellow-50/30">
                {/* Added subtle yellow tint background to hint at the "yellow group" nature from screenshot if desired, or keep white */}
                <DndContext
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={homeSections.map((s) => s.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <div className="flex flex-col">
                            {homeSections.map((section) => (
                                <SortableItem key={section.id} section={section} />
                            ))}
                        </div>
                    </SortableContext>
                </DndContext>
            </div>

            <Handle
                type="source"
                position={Position.Bottom}
                className="w-2.5! h-2.5! bg-[#1e3a5f]! border-2 border-white!"
            />
        </div>
    );
});

HomeNode.displayName = 'HomeNode';

export default HomeNode;

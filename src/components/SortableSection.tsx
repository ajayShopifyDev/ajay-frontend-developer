'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { HomeSection } from '@/types/hierarchy';

interface SortableSectionProps {
    section: HomeSection;
}

const SortableSection = ({ section }: SortableSectionProps) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: section.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className={`
        flex items-center gap-2 px-3 py-2 rounded-lg cursor-grab active:cursor-grabbing
        bg-white/10 backdrop-blur-sm border border-white/20
        hover:bg-white/20 hover:border-white/30 transition-all duration-200
        ${isDragging ? 'shadow-lg shadow-violet-500/30 ring-2 ring-violet-400' : ''}
      `}
        >
            <span className="text-sm select-none">{section.icon}</span>
            <span className="text-xs font-medium text-white/90 select-none">{section.name}</span>
            <svg
                className="w-3 h-3 ml-auto text-white/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8h16M4 16h16"
                />
            </svg>
        </div>
    );
};

export default SortableSection;

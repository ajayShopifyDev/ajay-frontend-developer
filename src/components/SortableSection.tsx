'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { HomeSection } from '@/types/hierarchy';

interface SortableSectionProps {
    section: HomeSection;
    isExpanded?: boolean;
    onToggle?: () => void;
}

// Sample content for each section matching the reference image exactly
const sectionContent: Record<string, string> = {
    navbar: "Horizontal menu bar with links to main pages and a logo.",
    hero: "Welcome to Code with Sandesh, your entry point to mastering coding! Explore our mission of making coding accessible and engage in a community that fosters support and growth.",
    services: "Discover our comprehensive coding courses, available for beginners to advanced learners, designed to empower you with essential programming skills.",
    features: "Explore the interactive curriculum of Code with Sandesh, encouraging practical learning through real-world projects that solidify your coding confidence.",
    cta: "Start your coding journey with us at Code with Sandesh! Enroll today and unlock your potential in the ever-evolving tech landscape.",
    footer: "Footer content with links and copyright information.",
};

const SortableSection = ({ section, isExpanded = true, onToggle }: SortableSectionProps) => {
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
        opacity: isDragging ? 0.7 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`
        rounded border border-slate-200 bg-white
        ${isDragging ? 'shadow-lg ring-2 ring-blue-400 z-50' : 'shadow-sm'}
        transition-shadow duration-200
      `}
        >
            {/* Section Header - Draggable */}
            <div
                {...attributes}
                {...listeners}
                onClick={onToggle}
                className="flex items-center gap-2 px-3 py-1.5 cursor-grab active:cursor-grabbing bg-white hover:bg-slate-50 transition-colors rounded-t border-b border-slate-100"
            >
                <svg
                    className="w-3 h-3 text-slate-300 flex-shrink-0"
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
                <span className="text-[10px] font-semibold text-slate-600 flex-grow select-none">
                    {section.name}
                </span>
                <svg
                    className={`w-2.5 h-2.5 text-slate-300 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </div>

            {/* Section Content - Visible by default if isExpanded is true */}
            {isExpanded && (
                <div className="px-3 py-1.5 text-[9px] text-slate-500 leading-tight bg-white rounded-b">
                    {sectionContent[section.id] || "Section content goes here..."}
                </div>
            )}
        </div>
    );
};

export default SortableSection;

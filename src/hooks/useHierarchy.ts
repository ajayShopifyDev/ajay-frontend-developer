'use client';

import { useState, useCallback, useEffect } from 'react';
import { Node, Edge } from 'reactflow';
import { HomeSection, HierarchyState, NodeData } from '@/types/hierarchy';
import { initialPages, initialHomeSections } from '@/constants/initialData';
import { getLayoutedElements } from '@/lib/layoutUtils';
import { saveToLocalStorage, loadFromLocalStorage, exportAsJSON } from '@/lib/storageUtils';

export const useHierarchy = () => {
    const [homeSections, setHomeSections] = useState<HomeSection[]>(initialHomeSections);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [loadStatus, setLoadStatus] = useState<'idle' | 'loading' | 'loaded' | 'not-found'>('idle');
    const [isInitialized, setIsInitialized] = useState(false);

    // Create nodes and edges from page data
    const createNodesAndEdges = useCallback((sections: HomeSection[]) => {
        const nodes: Node<NodeData>[] = initialPages.map((page) => ({
            id: page.id,
            type: page.id === 'home' ? 'homeNode' : 'customNode',
            position: { x: 0, y: 0 },
            data: {
                label: page.name,
                level: page.level,
                ...(page.id === 'home' && {
                    homeSections: sections,
                    onSectionsReorder: (newSections: HomeSection[]) => {
                        setHomeSections(newSections);
                    },
                }),
            },
        }));

        const edges: Edge[] = initialPages
            .filter((page) => page.parentId)
            .map((page) => ({
                id: `${page.parentId}-${page.id}`,
                source: page.parentId!,
                target: page.id,
                type: 'smoothstep',
                animated: false,
                style: { stroke: 'rgba(255, 255, 255, 0.3)', strokeWidth: 2 },
            }));

        return getLayoutedElements(nodes, edges, 'TB');
    }, []);

    const [{ nodes, edges }, setElements] = useState(() => createNodesAndEdges(initialHomeSections));

    // Update nodes when homeSections changes
    useEffect(() => {
        setElements(createNodesAndEdges(homeSections));
    }, [homeSections, createNodesAndEdges]);

    // Handle save
    const handleSave = useCallback(() => {
        setSaveStatus('saving');
        const state: HierarchyState = {
            pages: initialPages,
            homeSections,
        };

        setTimeout(() => {
            const success = saveToLocalStorage(state);
            setSaveStatus(success ? 'saved' : 'idle');

            if (success) {
                setTimeout(() => setSaveStatus('idle'), 2000);
            }
        }, 300);
    }, [homeSections]);

    // Handle load
    const handleLoad = useCallback(() => {
        setLoadStatus('loading');

        setTimeout(() => {
            const state = loadFromLocalStorage();
            if (state) {
                setHomeSections(state.homeSections);
                setLoadStatus('loaded');
                setTimeout(() => setLoadStatus('idle'), 2000);
            } else {
                setLoadStatus('not-found');
                setTimeout(() => setLoadStatus('idle'), 2000);
            }
        }, 300);
    }, []);

    // Handle export
    const handleExport = useCallback(() => {
        const state: HierarchyState = {
            pages: initialPages,
            homeSections,
        };
        exportAsJSON(state);
    }, [homeSections]);

    // Initialize from localStorage on mount
    useEffect(() => {
        if (!isInitialized) {
            const state = loadFromLocalStorage();
            if (state) {
                setHomeSections(state.homeSections);
            }
            setIsInitialized(true);
        }
    }, [isInitialized]);

    return {
        nodes,
        edges,
        homeSections,
        saveStatus,
        loadStatus,
        handleSave,
        handleLoad,
        handleExport,
    };
};

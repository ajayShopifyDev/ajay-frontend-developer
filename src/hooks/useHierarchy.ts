'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import {
    type Node,
    type Edge,
    applyNodeChanges,
    applyEdgeChanges,
    type OnNodesChange,
    type OnEdgesChange
} from 'reactflow';
import { HomeSection, HierarchyState, NodeData } from '@/types/hierarchy';
import { initialPages, initialHomeSections } from '@/constants/initialData';
import { saveToLocalStorage, loadFromLocalStorage, exportAsJSON } from '@/lib/storageUtils';

export const useHierarchy = () => {
    const [homeSections, setHomeSections] = useState<HomeSection[]>(initialHomeSections);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [loadStatus, setLoadStatus] = useState<'idle' | 'loading' | 'loaded' | 'not-found'>('idle');

    const [nodes, setNodes] = useState<Node<NodeData>[]>([]);
    const [edges, setEdges] = useState<Edge[]>([]);

    // Create the callback for reordering sections - stable reference
    const handleSectionsReorder = useCallback((newSections: HomeSection[]) => {
        setHomeSections(newSections);
    }, []);

    // Memoize the node creation to prevent unnecessary recalculations
    const { nodesData, edgesData } = useMemo(() => {
        const nodeWidth = 220;
        const levelHeight = 350;

        const nodesArray: Node<NodeData>[] = initialPages.map((page) => {
            const levelNodes = initialPages.filter(p => p.level === page.level);
            const levelIndex = levelNodes.findIndex(p => p.id === page.id);
            const totalInLevel = levelNodes.length;

            const startX = -(totalInLevel * (nodeWidth + 60)) / 2;
            const x = startX + levelIndex * (nodeWidth + 60) + (nodeWidth / 2);

            return {
                id: page.id,
                type: page.id === 'home' ? 'homeNode' : 'customNode',
                position: {
                    x: x,
                    y: (page.level - 1) * levelHeight
                },
                data: {
                    label: page.name,
                    level: page.level,
                    ...(page.id === 'home' && {
                        homeSections: homeSections,
                        onSectionsReorder: handleSectionsReorder,
                    }),
                } as NodeData,
            };
        });

        const edgesArray: Edge[] = initialPages
            .filter((page) => page.parentId)
            .map((page) => ({
                id: `${page.parentId}-${page.id}`,
                source: page.parentId!,
                target: page.id,
                type: 'smoothstep',
                animated: false,
                style: { stroke: '#cbd5e1', strokeWidth: 2 },
            }));

        return { nodesData: nodesArray, edgesData: edgesArray };
    }, [homeSections, handleSectionsReorder]);

    // Update nodes and edges when layout data changes
    useEffect(() => {
        setNodes(nodesData);
        setEdges(edgesData);
    }, [nodesData, edgesData]);

    const onNodesChange: OnNodesChange<Node<NodeData>> = useCallback(
        (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
        []
    );
    const onEdgesChange: OnEdgesChange = useCallback(
        (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
        []
    );

    const handleSave = () => {
        setSaveStatus('saving');
        if (typeof window !== 'undefined') {
            const state: HierarchyState = {
                pages: initialPages,
                homeSections,
            };
            const success = saveToLocalStorage(state);
            setSaveStatus(success ? 'saved' : 'idle');
            if (success) setTimeout(() => setSaveStatus('idle'), 2000);
        }
    };

    const handleLoad = () => {
        setLoadStatus('loading');
        if (typeof window !== 'undefined') {
            const state = loadFromLocalStorage();
            if (state) {
                setHomeSections(state.homeSections);
                setLoadStatus('loaded');
                setTimeout(() => setLoadStatus('idle'), 2000);
            } else {
                setLoadStatus('not-found');
                setTimeout(() => setLoadStatus('idle'), 2000);
            }
        }
    };

    const handleExport = () => {
        const state: HierarchyState = {
            pages: initialPages,
            homeSections,
        };
        exportAsJSON(state);
    };

    return {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        homeSections,
        saveStatus,
        loadStatus,
        handleSave,
        handleLoad,
        handleExport,
    };
};

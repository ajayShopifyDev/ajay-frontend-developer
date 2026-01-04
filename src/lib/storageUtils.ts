import { HierarchyState } from '@/types/hierarchy';
import { initialHierarchyState } from '@/constants/initialData';

const STORAGE_KEY = 'page-hierarchy-editor-state';

export const saveToLocalStorage = (state: HierarchyState): boolean => {
    try {
        const serialized = JSON.stringify(state);
        localStorage.setItem(STORAGE_KEY, serialized);
        return true;
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
        return false;
    }
};

export const loadFromLocalStorage = (): HierarchyState | null => {
    try {
        const serialized = localStorage.getItem(STORAGE_KEY);
        if (!serialized) return null;
        return JSON.parse(serialized) as HierarchyState;
    } catch (error) {
        console.error('Failed to load from localStorage:', error);
        return null;
    }
};

export const clearLocalStorage = (): void => {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear localStorage:', error);
    }
};

export const exportAsJSON = (state: HierarchyState): void => {
    try {
        const json = JSON.stringify(state, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = 'page-hierarchy.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Failed to export JSON:', error);
    }
};

export const getInitialState = (): HierarchyState => {
    const saved = loadFromLocalStorage();
    return saved || initialHierarchyState;
};

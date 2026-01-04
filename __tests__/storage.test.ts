import {
    saveToLocalStorage,
    loadFromLocalStorage,
    clearLocalStorage,
    exportAsJSON,
} from '@/lib/storageUtils';
import { HierarchyState } from '@/types/hierarchy';
import { initialHomeSections, initialPages } from '@/constants/initialData';

describe('Storage Utils', () => {
    beforeEach(() => {
        localStorage.clear();
        jest.clearAllMocks();
    });

    const mockState: HierarchyState = {
        pages: initialPages,
        homeSections: initialHomeSections,
    };

    describe('saveToLocalStorage', () => {
        it('should save state to localStorage', () => {
            const result = saveToLocalStorage(mockState);

            expect(result).toBe(true);
            expect(localStorage.setItem).toHaveBeenCalled();
        });

        it('should serialize state as JSON', () => {
            saveToLocalStorage(mockState);

            expect(localStorage.setItem).toHaveBeenCalledWith(
                'page-hierarchy-editor-state',
                JSON.stringify(mockState)
            );
        });
    });

    describe('loadFromLocalStorage', () => {
        it('should return null when no data exists', () => {
            const result = loadFromLocalStorage();
            expect(result).toBeNull();
        });

        it('should load and parse stored state', () => {
            // Pre-populate localStorage
            (localStorage.getItem as jest.Mock).mockReturnValueOnce(JSON.stringify(mockState));

            const result = loadFromLocalStorage();

            expect(result).toEqual(mockState);
        });

        it('should return null for invalid JSON', () => {
            (localStorage.getItem as jest.Mock).mockReturnValueOnce('invalid-json');

            const result = loadFromLocalStorage();

            expect(result).toBeNull();
        });
    });

    describe('clearLocalStorage', () => {
        it('should remove the storage key', () => {
            clearLocalStorage();

            expect(localStorage.removeItem).toHaveBeenCalledWith('page-hierarchy-editor-state');
        });
    });

    describe('exportAsJSON', () => {
        it('should create a download link', () => {
            const createElementSpy = jest.spyOn(document, 'createElement');
            const appendChildSpy = jest.spyOn(document.body, 'appendChild').mockImplementation((node) => node);
            const removeChildSpy = jest.spyOn(document.body, 'removeChild').mockImplementation((node) => node);

            exportAsJSON(mockState);

            expect(createElementSpy).toHaveBeenCalledWith('a');
            expect(URL.createObjectURL).toHaveBeenCalled();
            expect(URL.revokeObjectURL).toHaveBeenCalled();

            createElementSpy.mockRestore();
            appendChildSpy.mockRestore();
            removeChildSpy.mockRestore();
        });
    });
});

describe('Round-trip persistence', () => {
    beforeEach(() => {
        localStorage.clear();
        // Use a real storage mock for round-trip test
        const store: Record<string, string> = {};
        (localStorage.getItem as jest.Mock).mockImplementation((key) => store[key] || null);
        (localStorage.setItem as jest.Mock).mockImplementation((key, value) => {
            store[key] = value;
        });
    });

    it('should preserve state through save/load cycle', () => {
        const originalState: HierarchyState = {
            pages: initialPages,
            homeSections: [
                { id: 'footer', name: 'Footer', icon: '📋' },
                { id: 'hero', name: 'Hero', icon: '🚀' },
                { id: 'features', name: 'Features', icon: '✨' },
            ],
        };

        saveToLocalStorage(originalState);
        const loadedState = loadFromLocalStorage();

        expect(loadedState).toEqual(originalState);
        expect(loadedState?.homeSections[0].name).toBe('Footer');
    });
});

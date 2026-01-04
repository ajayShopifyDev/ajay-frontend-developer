import { initialPages, initialHomeSections } from '@/constants/initialData';
import { getLayoutedElements } from '@/lib/layoutUtils';
import { Node, Edge } from 'reactflow';
import { NodeData } from '@/types/hierarchy';

describe('Page Hierarchy Data', () => {
    describe('Initial Pages', () => {
        it('should have correct number of pages', () => {
            expect(initialPages).toHaveLength(9);
        });

        it('should have exactly one root page (Level 1)', () => {
            const rootPages = initialPages.filter((p) => p.level === 1);
            expect(rootPages).toHaveLength(1);
            expect(rootPages[0].name).toBe('HomePage');
        });

        it('should have five Level 2 pages', () => {
            const level2Pages = initialPages.filter((p) => p.level === 2);
            expect(level2Pages).toHaveLength(5);
            expect(level2Pages.map((p) => p.name)).toEqual([
                'About Us',
                'Courses',
                'Community Forum',
                'Blog',
                'Contact Us',
            ]);
        });

        it('should have three Level 3 pages', () => {
            const level3Pages = initialPages.filter((p) => p.level === 3);
            expect(level3Pages).toHaveLength(3);
        });

        it('should have correct parent-child relationships', () => {
            // All Level 2 pages should have Home as parent
            const level2Pages = initialPages.filter((p) => p.level === 2);
            level2Pages.forEach((page) => {
                expect(page.parentId).toBe('home');
            });

            // Courses subpages
            const coursesSubpages = initialPages.filter((p) => p.parentId === 'courses');
            expect(coursesSubpages).toHaveLength(2);

            // Community subpages
            const communitySubpages = initialPages.filter((p) => p.parentId === 'community');
            expect(communitySubpages).toHaveLength(1);
        });

        it('should not have any orphan pages (except root)', () => {
            const nonRootPages = initialPages.filter((p) => p.level !== 1);
            nonRootPages.forEach((page) => {
                expect(page.parentId).not.toBeNull();
                const parent = initialPages.find((p) => p.id === page.parentId);
                expect(parent).toBeDefined();
            });
        });
    });

    describe('Initial Home Sections', () => {
        it('should have 6 sections', () => {
            expect(initialHomeSections).toHaveLength(6);
        });

        it('should have correct section names', () => {
            expect(initialHomeSections.map((s) => s.name)).toEqual([
                'Header Navbar',
                'Hero',
                'Services',
                'Features',
                'Call To Action',
                'Footer',
            ]);
        });

        it('should have unique ids', () => {
            const ids = initialHomeSections.map((s) => s.id);
            const uniqueIds = new Set(ids);
            expect(uniqueIds.size).toBe(ids.length);
        });
    });
});

describe('Layout Utils', () => {
    describe('getLayoutedElements', () => {
        it('should position nodes correctly', () => {
            const nodes: Node<NodeData>[] = [
                { id: 'home', type: 'homeNode', position: { x: 0, y: 0 }, data: { label: 'Home', level: 1 } },
                { id: 'about', type: 'customNode', position: { x: 0, y: 0 }, data: { label: 'About', level: 2 } },
            ];
            const edges: Edge[] = [
                { id: 'home-about', source: 'home', target: 'about' },
            ];

            const result = getLayoutedElements(nodes, edges, 'TB');

            expect(result.nodes).toHaveLength(2);
            expect(result.edges).toHaveLength(1);

            // Nodes should have valid positions
            result.nodes.forEach((node) => {
                expect(typeof node.position.x).toBe('number');
                expect(typeof node.position.y).toBe('number');
                expect(isNaN(node.position.x)).toBe(false);
                expect(isNaN(node.position.y)).toBe(false);
            });
        });

        it('should maintain parent-child vertical ordering in TB layout', () => {
            const nodes: Node<NodeData>[] = [
                { id: 'home', type: 'homeNode', position: { x: 0, y: 0 }, data: { label: 'Home', level: 1 } },
                { id: 'about', type: 'customNode', position: { x: 0, y: 0 }, data: { label: 'About', level: 2 } },
            ];
            const edges: Edge[] = [
                { id: 'home-about', source: 'home', target: 'about' },
            ];

            const result = getLayoutedElements(nodes, edges, 'TB');

            const homeNode = result.nodes.find((n) => n.id === 'home')!;
            const aboutNode = result.nodes.find((n) => n.id === 'about')!;

            // Parent should be above child in TB layout
            expect(homeNode.position.y).toBeLessThan(aboutNode.position.y);
        });
    });
});

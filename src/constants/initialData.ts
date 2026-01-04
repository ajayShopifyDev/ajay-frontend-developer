import { PageNode, HomeSection, HierarchyState } from '@/types/hierarchy';

// Initial page hierarchy data
export const initialPages: PageNode[] = [
    // Level 1 - Root
    { id: 'home', name: 'Home', level: 1, parentId: null },

    // Level 2 - Main Pages
    { id: 'about', name: 'About', level: 2, parentId: 'home' },
    { id: 'services', name: 'Services', level: 2, parentId: 'home' },
    { id: 'blog', name: 'Blog', level: 2, parentId: 'home' },
    { id: 'contact', name: 'Contact', level: 2, parentId: 'home' },

    // Level 3 - Subpages
    { id: 'service-detail-1', name: 'Service Detail 1', level: 3, parentId: 'services' },
    { id: 'service-detail-2', name: 'Service Detail 2', level: 3, parentId: 'services' },
    { id: 'blog-post-1', name: 'Blog Post 1', level: 3, parentId: 'blog' },
    { id: 'blog-post-2', name: 'Blog Post 2', level: 3, parentId: 'blog' },
    { id: 'author-page', name: 'Author Page', level: 3, parentId: 'blog' },
    { id: 'location-info', name: 'Location Info', level: 3, parentId: 'contact' },
    { id: 'support-page', name: 'Support Page', level: 3, parentId: 'contact' },
];

// Initial home page sections
export const initialHomeSections: HomeSection[] = [
    { id: 'hero', name: 'Hero', icon: '🚀' },
    { id: 'features', name: 'Features', icon: '✨' },
    { id: 'testimonials', name: 'Testimonials', icon: '💬' },
    { id: 'cta', name: 'CTA', icon: '🎯' },
    { id: 'footer', name: 'Footer', icon: '📋' },
];

// Initial hierarchy state
export const initialHierarchyState: HierarchyState = {
    pages: initialPages,
    homeSections: initialHomeSections,
};

import { PageNode, HomeSection, HierarchyState } from '@/types/hierarchy';

// Initial page hierarchy data matching reference screenshot
export const initialPages: PageNode[] = [
    // Level 1 - Root
    { id: 'home', name: 'HomePage', level: 1, parentId: null },

    // Level 2 - Main Pages
    { id: 'about', name: 'About Us', level: 2, parentId: 'home' },
    { id: 'courses', name: 'Courses', level: 2, parentId: 'home' },
    { id: 'community', name: 'Community Forum', level: 2, parentId: 'home' },
    { id: 'blog', name: 'Blog', level: 2, parentId: 'home' },
    { id: 'contact', name: 'Contact Us', level: 2, parentId: 'home' },

    // Level 3 - Subpages (Children of Level 2)
    { id: 'course-detail', name: 'Course Detail Page', level: 3, parentId: 'courses' },
    { id: 'live-classes', name: 'Live Classes', level: 3, parentId: 'courses' },
    { id: 'mentorship', name: 'Mentorship Program', level: 3, parentId: 'community' },
];

// Initial home page sections matching reference screenshot
export const initialHomeSections: HomeSection[] = [
    {
        id: 'navbar',
        name: 'Header Navbar',
        icon: ''
    },
    {
        id: 'hero',
        name: 'Hero',
        icon: '',
        description: 'Welcome to Code with Sandesh, your entry point to mastering coding! Explore our mission of making coding accessible and engage in a community that fosters support and growth.'
    },
    {
        id: 'services',
        name: 'Services',
        icon: '',
        description: 'Discover our comprehensive coding courses, available for beginners to advanced learners, designed to empower you with essential programming skills.'
    },
    {
        id: 'features',
        name: 'Features',
        icon: '',
        description: 'Explore the interactive curriculum of Code with Sandesh, encouraging practical learning through real-world projects that solidify your coding confidence.'
    },
    {
        id: 'cta',
        name: 'Call To Action',
        icon: '',
        description: 'Start your coding journey with us at Code with Sandesh! Enroll today and unlock your potential in the ever-evolving tech landscape.'
    },
    {
        id: 'footer',
        name: 'Footer',
        icon: ''
    },
];

// Initial hierarchy state
export const initialHierarchyState: HierarchyState = {
    pages: initialPages,
    homeSections: initialHomeSections,
};

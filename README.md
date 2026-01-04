# Visual Page Hierarchy Editor

A visual tool for displaying and editing a 3-level page hierarchy for a website. Built with Next.js, React Flow, Dagre, and DndKit.

![Visual Page Hierarchy Editor](screenshot.png)

## Features

- **📊 Visual Hierarchy Display**: View your website structure as an interactive tree using React Flow
- **🔄 Auto Layout**: Automatic vertical tree layout powered by Dagre
- **🎨 Level Differentiation**: Color-coded nodes (violet → blue → teal) for easy level identification
- **✋ Drag & Drop**: Reorder Home page sections using intuitive drag-and-drop (DndKit)
- **💾 Persistence**: Save and load your hierarchy from localStorage
- **📤 Export**: Export your structure as a JSON file

## Page Hierarchy Structure

```
Level 1 – Root
└── Home (with draggable sections: Hero, Features, Testimonials, CTA, Footer)

Level 2 – Main Pages (children of Home)
├── About
├── Services
├── Blog
└── Contact

Level 3 – Subpages
├── Services
│   ├── Service Detail 1
│   └── Service Detail 2
├── Blog
│   ├── Blog Post 1
│   ├── Blog Post 2
│   └── Author Page
└── Contact
    ├── Location Info
    └── Support Page
```

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 16
- **Visualization**: [React Flow](https://reactflow.dev/)
- **Layout**: [Dagre](https://github.com/dagrejs/dagre)
- **Drag & Drop**: [DndKit](https://dndkit.com/)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
- **Testing**: [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_NAME-Frontend-Developer.git
cd YOUR_NAME-Frontend-Developer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run Jest tests |
| `npm run test:watch` | Run tests in watch mode |

## Usage Guide

### Viewing the Hierarchy
- The page hierarchy is automatically displayed with React Flow
- Pan and zoom using your mouse or trackpad
- Use the mini-map (bottom right) for navigation
- Controls (bottom left) provide zoom controls and fit-to-view

### Reordering Home Sections
1. Locate the **Home** node (purple, Level 1)
2. Drag any section card to reorder
3. Drop to confirm the new position
4. Sections: Hero, Features, Testimonials, CTA, Footer

### Saving Your Work
1. Make your changes (reorder sections)
2. Click the **Save** button (green)
3. Your structure is saved to localStorage

### Loading Saved Data
1. Click the **Load** button (blue)
2. If data exists, it will restore your saved structure
3. If no saved data, you'll see "No Data" message

### Exporting as JSON
1. Click **Export JSON** (orange)
2. A JSON file will download with your complete structure
3. Use this for backup, migration, or integration

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main page
│   └── globals.css      # Global styles
├── components/
│   ├── HierarchyFlow.tsx    # Main React Flow component
│   ├── CustomNode.tsx       # Level 2/3 node component
│   ├── HomeNode.tsx         # Home node with DndKit sections
│   ├── SortableSection.tsx  # Draggable section card
│   └── ControlPanel.tsx     # Save/Load/Export buttons
├── hooks/
│   └── useHierarchy.ts      # State management hook
├── lib/
│   ├── layoutUtils.ts       # Dagre layout functions
│   └── storageUtils.ts      # localStorage operations
├── types/
│   └── hierarchy.ts         # TypeScript interfaces
└── constants/
    └── initialData.ts       # Initial hierarchy data
```

## Testing

The project includes comprehensive Jest tests:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Test Coverage
- **Hierarchy Tests**: Data structure validation, parent-child relationships
- **Storage Tests**: localStorage save/load, round-trip persistence
- **Component Tests**: ControlPanel rendering and interactions

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/YOUR_NAME-Frontend-Developer)

1. Push your code to GitHub
2. Import the repository on Vercel
3. Deploy automatically

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository on Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`

## Live Demo

🌐 **Deployed URL**: [Add your deployment URL here]

## Video Demonstration

📹 **Demo Video**: [Add your video URL here]

## License

This project is created as part of a technical assignment for Brainstorm Force.

## Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

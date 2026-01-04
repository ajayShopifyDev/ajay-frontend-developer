// Types for the page hierarchy editor

export interface PageNode {
  id: string;
  name: string;
  level: 1 | 2 | 3;
  parentId: string | null;
}

export interface HomeSection {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

export interface HierarchyState {
  pages: PageNode[];
  homeSections: HomeSection[];
}

export interface NodeData {
  label: string;
  level: 1 | 2 | 3;
  homeSections?: HomeSection[];
  onSectionsReorder?: (sections: HomeSection[]) => void;
  [key: string]: any; // XYFlow indexing
}

export interface NodeDetail {
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  highlights: string[];
}

export interface MindMapNodeData {
  id: string;
  type: 'root' | 'branch' | 'child';
  label: string;
  subtitle?: string;
  detail?: NodeDetail;
  color: string;
  glowColor: string;
  branchId: number; // 0=root, 1-4=branches
  depth: number;
  staggerIndex: number;
  hoveredNodeId?: string | null;
  selected?: boolean;
}

export interface DetailPanelProps {
  node: MindMapNodeData | null;
  onClose: () => void;
}

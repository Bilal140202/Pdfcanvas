export interface Point {
  x: number;
  y: number;
  pressure: number;
  timestamp: number;
}

export interface Stroke {
  points: Point[];
  color: string;
  size: number;
  tool: Tool;
  penType: string;
  timestamp: number;
}

export type Tool = 
  | 'pen'
  | 'eraser'
  | 'highlighter'
  | 'lasso'
  | 'shape'
  | 'text'
  | 'ruler'
  | 'tape';

export type PenType = 
  | 'ballpoint'
  | 'fountain'
  | 'marker'
  | 'pencil'
  | 'brush'
  | 'calligraphy';

export interface Note {
  id: string;
  title: string;
  strokes: Stroke[];
  createdAt: number;
  updatedAt: number;
  tags: string[];
  folderId?: string;
}

export interface Folder {
  id: string;
  name: string;
  parentId?: string;
  createdAt: number;
}
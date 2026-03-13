import { create } from 'zustand';
import { Tool, PenType } from '@/types/canvas';

interface CanvasStore {
  currentTool: Tool;
  currentColor: string;
  penSize: number;
  penType: PenType;
  zoom: number;
  panX: number;
  panY: number;
  
  setCurrentTool: (tool: Tool) => void;
  setCurrentColor: (color: string) => void;
  setPenSize: (size: number) => void;
  setPenType: (type: PenType) => void;
  setZoom: (zoom: number) => void;
  setPan: (x: number, y: number) => void;
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  currentTool: 'pen',
  currentColor: '#000000',
  penSize: 2,
  penType: 'ballpoint',
  zoom: 1,
  panX: 0,
  panY: 0,
  
  setCurrentTool: (tool) => set({ currentTool: tool }),
  setCurrentColor: (color) => set({ currentColor: color }),
  setPenSize: (size) => set({ penSize: size }),
  setPenType: (type) => set({ penType: type }),
  setZoom: (zoom) => set({ zoom }),
  setPan: (x, y) => set({ panX: x, panY: y }),
}));
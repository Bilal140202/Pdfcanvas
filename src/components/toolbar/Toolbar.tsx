"use client";

import { useCanvasStore } from "@/store/canvasStore";
import { 
  Pen, 
  Eraser, 
  Highlighter, 
  Lasso, 
  Square, 
  Type, 
  Ruler,
  Menu,
  Undo,
  Redo,
  Download,
  Settings,
} from "lucide-react";

interface ToolbarProps {
  onMenuClick: () => void;
}

export function Toolbar({ onMenuClick }: ToolbarProps) {
  const { currentTool, setCurrentTool, currentColor, setCurrentColor, penSize, setPenSize, penType, setPenType } = useCanvasStore();

  const tools = [
    { id: 'pen' as const, icon: Pen, label: 'Pen' },
    { id: 'eraser' as const, icon: Eraser, label: 'Eraser' },
    { id: 'highlighter' as const, icon: Highlighter, label: 'Highlighter' },
    { id: 'lasso' as const, icon: Lasso, label: 'Select' },
    { id: 'shape' as const, icon: Square, label: 'Shape' },
    { id: 'text' as const, icon: Type, label: 'Text' },
    { id: 'ruler' as const, icon: Ruler, label: 'Ruler' },
  ];

  const penTypes = [
    { id: 'ballpoint', label: 'Ballpoint' },
    { id: 'fountain', label: 'Fountain' },
    { id: 'marker', label: 'Marker' },
    { id: 'pencil', label: 'Pencil' },
    { id: 'brush', label: 'Brush' },
    { id: 'calligraphy', label: 'Calligraphy' },
  ];

  const colors = [
    '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', 
    '#FF00FF', '#00FFFF', '#FFA500', '#800080', '#808080'
  ];

  return (
    <div className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center px-4 gap-4 shadow-sm">
      {/* Menu Button */}
      <button
        onClick={onMenuClick}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        aria-label="Menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Divider */}
      <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />

      {/* Tools */}
      <div className="flex items-center gap-2">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setCurrentTool(tool.id)}
            className={`p-2 rounded-lg transition-colors ${
              currentTool === tool.id
                ? 'bg-blue-500 text-white'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
            aria-label={tool.label}
            title={tool.label}
          >
            <tool.icon className="w-5 h-5" />
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />

      {/* Pen Type (only shown when pen tool is active) */}
      {currentTool === 'pen' && (
        <>
          <select
            value={penType}
            onChange={(e) => setPenType(e.target.value as any)}
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
          >
            {penTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.label}
              </option>
            ))}
          </select>

          <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />
        </>
      )}

      {/* Pen Size */}
      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-600 dark:text-gray-400">Size:</label>
        <input
          type="range"
          min="0.5"
          max="20"
          step="0.5"
          value={penSize}
          onChange={(e) => setPenSize(parseFloat(e.target.value))}
          className="w-24"
        />
        <span className="text-sm text-gray-600 dark:text-gray-400 w-8">{penSize}</span>
      </div>

      {/* Divider */}
      <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />

      {/* Colors */}
      <div className="flex items-center gap-2">
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => setCurrentColor(color)}
            className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
              currentColor === color ? 'border-blue-500 scale-110' : 'border-gray-300'
            }`}
            style={{ backgroundColor: color }}
            aria-label={`Color ${color}`}
          />
        ))}
        <input
          type="color"
          value={currentColor}
          onChange={(e) => setCurrentColor(e.target.value)}
          className="w-8 h-8 rounded-full cursor-pointer"
          aria-label="Custom color"
        />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Undo"
          title="Undo"
        >
          <Undo className="w-5 h-5" />
        </button>
        <button
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Redo"
          title="Redo"
        >
          <Redo className="w-5 h-5" />
        </button>
        <button
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Download"
          title="Download"
        >
          <Download className="w-5 h-5" />
        </button>
        <button
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Settings"
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
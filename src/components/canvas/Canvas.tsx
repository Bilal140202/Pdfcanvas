"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useCanvasStore } from "@/store/canvasStore";
import { DrawingEngine } from "@/lib/drawing/DrawingEngine";
import { PenEngine } from "@/lib/drawing/PenEngine";

export function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const [drawingEngine, setDrawingEngine] = useState<DrawingEngine | null>(null);
  const { currentTool, currentColor, penSize, penType } = useCanvasStore();

  // Initialize drawing engine
  useEffect(() => {
    if (!canvasRef.current || !overlayCanvasRef.current) return;

    const engine = new DrawingEngine(canvasRef.current, overlayCanvasRef.current);
    setDrawingEngine(engine);

    return () => {
      engine.cleanup();
    };
  }, []);

  // Update tool settings
  useEffect(() => {
    if (!drawingEngine) return;
    
    drawingEngine.setTool(currentTool);
    drawingEngine.setColor(currentColor);
    drawingEngine.setPenSize(penSize);
    drawingEngine.setPenType(penType);
  }, [drawingEngine, currentTool, currentColor, penSize, penType]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current || !overlayCanvasRef.current) return;
      
      const dpr = window.devicePixelRatio || 1;
      const rect = canvasRef.current.getBoundingClientRect();
      
      canvasRef.current.width = rect.width * dpr;
      canvasRef.current.height = rect.height * dpr;
      overlayCanvasRef.current.width = rect.width * dpr;
      overlayCanvasRef.current.height = rect.height * dpr;
      
      const ctx = canvasRef.current.getContext('2d');
      const overlayCtx = overlayCanvasRef.current.getContext('2d');
      
      if (ctx) {
        ctx.scale(dpr, dpr);
      }
      if (overlayCtx) {
        overlayCtx.scale(dpr, dpr);
      }
      
      drawingEngine?.redraw();
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawingEngine]);

  return (
    <div className="relative flex-1 overflow-hidden bg-white dark:bg-gray-900">
      {/* Main canvas for final strokes */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full drawing-canvas cursor-crosshair"
        style={{ touchAction: 'none' }}
      />
      
      {/* Overlay canvas for current stroke */}
      <canvas
        ref={overlayCanvasRef}
        className="absolute inset-0 w-full h-full drawing-canvas pointer-events-none"
        style={{ touchAction: 'none' }}
      />

      {/* Grid overlay (optional) */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </div>
  );
}
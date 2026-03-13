import { PenEngine } from './PenEngine';
import { Point, Stroke, Tool } from '@/types/canvas';

export class DrawingEngine {
  private canvas: HTMLCanvasElement;
  private overlayCanvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private overlayCtx: CanvasRenderingContext2D;
  private penEngine: PenEngine;
  
  private isDrawing = false;
  private currentStroke: Point[] = [];
  private strokes: Stroke[] = [];
  private redoStack: Stroke[] = [];
  
  private currentTool: Tool = 'pen';
  private currentColor = '#000000';
  private penSize = 2;
  private penType = 'ballpoint';
  
  // Performance optimizations
  private lastRenderTime = 0;
  private animationFrameId: number | null = null;
  private pointBuffer: Point[] = [];
  
  // Palm rejection
  private lastTouchTime = 0;
  private touchTimeout: NodeJS.Timeout | null = null;
  private isPalmRejectionActive = false;

  constructor(canvas: HTMLCanvasElement, overlayCanvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.overlayCanvas = overlayCanvas;
    
    const ctx = canvas.getContext('2d', { 
      alpha: false,
      desynchronized: true, // Better performance
      willReadFrequently: false
    });
    const overlayCtx = overlayCanvas.getContext('2d', {
      alpha: true,
      desynchronized: true,
      willReadFrequently: false
    });
    
    if (!ctx || !overlayCtx) {
      throw new Error('Could not get canvas context');
    }
    
    this.ctx = ctx;
    this.overlayCtx = overlayCtx;
    this.penEngine = new PenEngine();
    
    this.setupEventListeners();
    this.setupCanvas();
  }

  private setupCanvas() {
    // Set canvas to white background
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Enable smoothing for better rendering
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
  }

  private setupEventListeners() {
    // Pointer events (works for mouse, touch, and stylus)
    this.overlayCanvas.addEventListener('pointerdown', this.handlePointerDown);
    this.overlayCanvas.addEventListener('pointermove', this.handlePointerMove);
    this.overlayCanvas.addEventListener('pointerup', this.handlePointerUp);
    this.overlayCanvas.addEventListener('pointercancel', this.handlePointerUp);
    
    // Prevent context menu on long press
    this.overlayCanvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  private handlePointerDown = (e: PointerEvent) => {
    e.preventDefault();
    
    // Palm rejection - ignore touches if stylus was used recently
    if (e.pointerType === 'touch' && this.isPalmRejectionActive) {
      return;
    }
    
    // Activate palm rejection for stylus
    if (e.pointerType === 'pen') {
      this.isPalmRejectionActive = true;
      this.lastTouchTime = Date.now();
      
      // Deactivate after 500ms
      if (this.touchTimeout) clearTimeout(this.touchTimeout);
      this.touchTimeout = setTimeout(() => {
        this.isPalmRejectionActive = false;
      }, 500);
    }
    
    this.isDrawing = true;
    this.currentStroke = [];
    
    const point = this.getPoint(e);
    this.currentStroke.push(point);
    this.pointBuffer = [point];
    
    // Start rendering loop
    this.renderLoop();
  };

  private handlePointerMove = (e: PointerEvent) => {
    e.preventDefault();
    
    if (!this.isDrawing) return;
    
    const point = this.getPoint(e);
    this.currentStroke.push(point);
    this.pointBuffer.push(point);
  };

  private handlePointerUp = (e: PointerEvent) => {
    e.preventDefault();
    
    if (!this.isDrawing) return;
    
    this.isDrawing = false;
    
    // Cancel animation frame
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    
    // Final render
    this.renderCurrentStroke();
    
    // Save stroke
    if (this.currentStroke.length > 0) {
      const stroke: Stroke = {
        points: this.currentStroke,
        color: this.currentColor,
        size: this.penSize,
        tool: this.currentTool,
        penType: this.penType,
        timestamp: Date.now(),
      };
      
      this.strokes.push(stroke);
      this.redoStack = []; // Clear redo stack on new stroke
      
      // Draw to main canvas
      this.drawStroke(this.ctx, stroke);
    }
    
    // Clear overlay
    this.overlayCtx.clearRect(0, 0, this.overlayCanvas.width, this.overlayCanvas.height);
    this.currentStroke = [];
    this.pointBuffer = [];
  };

  private getPoint(e: PointerEvent): Point {
    const rect = this.overlayCanvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      pressure: e.pressure || 0.5,
      timestamp: Date.now(),
    };
  }

  private renderLoop = () => {
    const now = performance.now();
    
    // Throttle to ~240fps max (4.16ms per frame)
    if (now - this.lastRenderTime < 4.16) {
      this.animationFrameId = requestAnimationFrame(this.renderLoop);
      return;
    }
    
    this.lastRenderTime = now;
    
    if (this.pointBuffer.length > 0) {
      this.renderCurrentStroke();
      this.pointBuffer = [];
    }
    
    if (this.isDrawing) {
      this.animationFrameId = requestAnimationFrame(this.renderLoop);
    }
  };

  private renderCurrentStroke() {
    if (this.currentStroke.length === 0) return;
    
    // Clear overlay
    this.overlayCtx.clearRect(0, 0, this.overlayCanvas.width, this.overlayCanvas.height);
    
    // Draw current stroke on overlay
    const tempStroke: Stroke = {
      points: this.currentStroke,
      color: this.currentColor,
      size: this.penSize,
      tool: this.currentTool,
      penType: this.penType,
      timestamp: Date.now(),
    };
    
    this.drawStroke(this.overlayCtx, tempStroke);
  }

  private drawStroke(ctx: CanvasRenderingContext2D, stroke: Stroke) {
    if (stroke.points.length === 0) return;
    
    // Use pen engine for realistic stroke rendering
    this.penEngine.drawStroke(ctx, stroke);
  }

  public setTool(tool: Tool) {
    this.currentTool = tool;
  }

  public setColor(color: string) {
    this.currentColor = color;
  }

  public setPenSize(size: number) {
    this.penSize = size;
  }

  public setPenType(type: string) {
    this.penType = type;
  }

  public undo() {
    const stroke = this.strokes.pop();
    if (stroke) {
      this.redoStack.push(stroke);
      this.redraw();
    }
  }

  public redo() {
    const stroke = this.redoStack.pop();
    if (stroke) {
      this.strokes.push(stroke);
      this.redraw();
    }
  }

  public clear() {
    this.strokes = [];
    this.redoStack = [];
    this.redraw();
  }

  public redraw() {
    // Clear main canvas
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Redraw all strokes
    for (const stroke of this.strokes) {
      this.drawStroke(this.ctx, stroke);
    }
  }

  public cleanup() {
    this.overlayCanvas.removeEventListener('pointerdown', this.handlePointerDown);
    this.overlayCanvas.removeEventListener('pointermove', this.handlePointerMove);
    this.overlayCanvas.removeEventListener('pointerup', this.handlePointerUp);
    this.overlayCanvas.removeEventListener('pointercancel', this.handlePointerUp);
    
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    
    if (this.touchTimeout) {
      clearTimeout(this.touchTimeout);
    }
  }
}
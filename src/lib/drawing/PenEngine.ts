import { Point, Stroke } from '@/types/canvas';
import getStroke from 'perfect-freehand';

export class PenEngine {
  // Different pen types with unique characteristics
  private penConfigs = {
    ballpoint: {
      size: 1,
      thinning: 0.6,
      smoothing: 0.5,
      streamline: 0.5,
      simulatePressure: true,
      easing: (t: number) => t,
      start: { taper: 0, cap: true },
      end: { taper: 0, cap: true },
    },
    fountain: {
      size: 1.5,
      thinning: 0.7,
      smoothing: 0.4,
      streamline: 0.4,
      simulatePressure: true,
      easing: (t: number) => Math.sin((t * Math.PI) / 2),
      start: { taper: 20, cap: true },
      end: { taper: 20, cap: true },
    },
    marker: {
      size: 2,
      thinning: 0.2,
      smoothing: 0.6,
      streamline: 0.6,
      simulatePressure: false,
      easing: (t: number) => t,
      start: { taper: 0, cap: true },
      end: { taper: 0, cap: true },
    },
    pencil: {
      size: 0.8,
      thinning: 0.8,
      smoothing: 0.3,
      streamline: 0.3,
      simulatePressure: true,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      start: { taper: 5, cap: false },
      end: { taper: 5, cap: false },
    },
    brush: {
      size: 3,
      thinning: 0.9,
      smoothing: 0.5,
      streamline: 0.5,
      simulatePressure: true,
      easing: (t: number) => Math.pow(t, 0.5),
      start: { taper: 50, cap: true },
      end: { taper: 50, cap: true },
    },
    calligraphy: {
      size: 2,
      thinning: 0.95,
      smoothing: 0.4,
      streamline: 0.4,
      simulatePressure: true,
      easing: (t: number) => t * t,
      start: { taper: 30, cap: false },
      end: { taper: 30, cap: false },
    },
  };

  public drawStroke(ctx: CanvasRenderingContext2D, stroke: Stroke) {
    const { points, color, size, penType = 'ballpoint' } = stroke;
    
    if (points.length === 0) return;
    
    // Get pen configuration
    const config = this.penConfigs[penType as keyof typeof this.penConfigs] || this.penConfigs.ballpoint;
    
    // Convert points to perfect-freehand format
    const freehandPoints = points.map((p) => [p.x, p.y, p.pressure]);
    
    // Generate stroke outline
    const outlinePoints = getStroke(freehandPoints, {
      size: size * config.size * 10,
      thinning: config.thinning,
      smoothing: config.smoothing,
      streamline: config.streamline,
      simulatePressure: config.simulatePressure,
      easing: config.easing,
      start: config.start,
      end: config.end,
    });
    
    // Draw the stroke
    if (outlinePoints.length === 0) return;
    
    ctx.save();
    ctx.fillStyle = color;
    ctx.globalCompositeOperation = 'source-over';
    
    // Add texture for pencil/brush
    if (penType === 'pencil' || penType === 'brush') {
      ctx.globalAlpha = 0.7;
    }
    
    ctx.beginPath();
    ctx.moveTo(outlinePoints[0][0], outlinePoints[0][1]);
    
    for (let i = 1; i < outlinePoints.length; i++) {
      ctx.lineTo(outlinePoints[i][0], outlinePoints[i][1]);
    }
    
    ctx.closePath();
    ctx.fill();
    
    ctx.restore();
    
    // Add additional texture for specific pen types
    if (penType === 'pencil') {
      this.addPencilTexture(ctx, outlinePoints, color);
    } else if (penType === 'brush') {
      this.addBrushTexture(ctx, outlinePoints, color);
    }
  }

  private addPencilTexture(ctx: CanvasRenderingContext2D, points: number[][], color: string) {
    ctx.save();
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = color;
    
    // Add random noise for pencil texture
    for (let i = 0; i < points.length; i += 5) {
      const [x, y] = points[i];
      const noise = Math.random() * 2 - 1;
      ctx.fillRect(x + noise, y + noise, 1, 1);
    }
    
    ctx.restore();
  }

  private addBrushTexture(ctx: CanvasRenderingContext2D, points: number[][], color: string) {
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.5;
    
    // Add bristle lines for brush texture
    for (let i = 0; i < points.length - 1; i += 3) {
      const [x1, y1] = points[i];
      const [x2, y2] = points[i + 1];
      const offset = Math.random() * 2 - 1;
      
      ctx.beginPath();
      ctx.moveTo(x1 + offset, y1 + offset);
      ctx.lineTo(x2 + offset, y2 + offset);
      ctx.stroke();
    }
    
    ctx.restore();
  }
}
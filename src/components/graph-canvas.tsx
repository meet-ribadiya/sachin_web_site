"use client";

import { useEffect, useRef } from "react";

interface GraphPoint {
  x: number;
  depth: number;
  amplitude: number;
  phase: number;
  speed: number;
}

interface GraphLayer {
  color: string;
  glow: string;
  lineWidth: number;
  points: GraphPoint[];
}

const GOLD = "212, 175, 55";
const TEAL = "100, 255, 218";
const LAYER_CONFIG = [
  { color: GOLD, glow: "rgba(212, 175, 55, 0.08)", lineWidth: 1.7, depth: 0.22, amplitude: 44 },
  { color: TEAL, glow: "rgba(100, 255, 218, 0.07)", lineWidth: 1.9, depth: 0.5, amplitude: 34 },
  { color: GOLD, glow: "rgba(212, 175, 55, 0.05)", lineWidth: 1.5, depth: 0.74, amplitude: 26 },
] as const;
const DESKTOP_POINT_COUNT = 20;
const MOBILE_POINT_COUNT = 12;

function createLayers(width: number): GraphLayer[] {
  const isMobile = width < 768;
  const pointCount = isMobile ? MOBILE_POINT_COUNT : DESKTOP_POINT_COUNT;

  return LAYER_CONFIG.map((layerConfig) => {
    const points: GraphPoint[] = Array.from({ length: pointCount }, (_, index) => {
      const xRatio = index / (pointCount - 1);
      const amplitude = isMobile ? layerConfig.amplitude * 0.68 : layerConfig.amplitude;

      return {
        x: width * (0.08 + xRatio * 0.84),
        depth: layerConfig.depth,
        amplitude: amplitude + Math.random() * (isMobile ? 6 : 10),
        phase: Math.random() * Math.PI * 2,
        speed: 0.22 + Math.random() * 0.12,
      };
    });

    return {
      color: layerConfig.color,
      glow: layerConfig.glow,
      lineWidth: layerConfig.lineWidth,
      points,
    };
  });
}

function projectPoint(width: number, height: number, x: number, y: number, depth: number) {
  const centerX = width / 2;
  const horizon = height * 0.34;
  const scale = 1 - depth * 0.28;
  const projectedX = centerX + (x - centerX) * scale;
  const projectedY = horizon + (y - horizon) * scale - depth * height * 0.1;

  return { x: projectedX, y: projectedY, scale };
}

export default function GraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isMobileViewport = false;
    let layers: GraphLayer[] = [];

    const resizeCanvas = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      dpr = window.devicePixelRatio || 1;
      isMobileViewport = width < 768;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      layers = createLayers(width);
    };

    const drawBackgroundGrid = (time: number) => {
      const rowCount = 8;
      const columnCount = isMobileViewport ? 6 : 9;
      const baseLineY = isMobileViewport ? height * 0.76 : height * 0.72;
      const perspectiveLift = isMobileViewport ? height * 0.2 : height * 0.28;

      context.save();
      context.lineWidth = 1;
      context.strokeStyle = "rgba(255, 255, 255, 0.02)";

      for (let row = 0; row <= rowCount; row += 1) {
        const ratio = row / rowCount;
        const depth = ratio * 0.9;
        const wave = Math.sin(time * 0.18 + ratio * Math.PI) * 2.5;
        const left = projectPoint(width, height, width * 0.04, baseLineY + wave, depth);
        const right = projectPoint(width, height, width * 0.96, baseLineY + wave, depth);

        context.beginPath();
        context.moveTo(left.x, left.y - ratio * perspectiveLift);
        context.lineTo(right.x, right.y - ratio * perspectiveLift);
        context.stroke();
      }

      for (let column = 0; column <= columnCount; column += 1) {
        const ratio = column / columnCount;
        const start = projectPoint(width, height, width * (0.08 + ratio * 0.84), baseLineY, 0.05);
        const end = projectPoint(width, height, width * (0.08 + ratio * 0.84), height * 0.3, 0.92);

        context.beginPath();
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.stroke();
      }

      context.restore();
    };

    const drawGraphLayer = (layer: GraphLayer, time: number) => {
      const baseline = height * ((isMobileViewport ? 0.7 : 0.66) - layer.points[0].depth * 0.2);
      const stems: Array<{
        baseX: number;
        baseY: number;
        pointX: number;
        pointY: number;
        radius: number;
      }> = [];

      context.save();
      context.shadowBlur = 12;
      context.shadowColor = layer.glow;
      context.strokeStyle = `rgba(${layer.color}, 0.44)`;
      context.lineWidth = layer.lineWidth;
      context.beginPath();

      layer.points.forEach((point, index) => {
        const waveA = Math.sin(time * point.speed + point.phase);
        const waveB = Math.sin(time * (point.speed * 0.58) + point.phase * 1.4);
        const graphY = baseline - waveA * point.amplitude - waveB * (point.amplitude * 0.25);
        const projectedPoint = projectPoint(width, height, point.x, graphY, point.depth);
        const projectedBase = projectPoint(width, height, point.x, baseline + 42, point.depth);

        if (index === 0) {
          context.moveTo(projectedPoint.x, projectedPoint.y);
        } else {
          context.lineTo(projectedPoint.x, projectedPoint.y);
        }

        stems.push({
          baseX: projectedBase.x,
          baseY: projectedBase.y,
          pointX: projectedPoint.x,
          pointY: projectedPoint.y,
          radius: (isMobileViewport ? 2.1 : 2.6) * projectedPoint.scale + 1,
        });
      });

      context.stroke();
      context.restore();

      stems.forEach((stem) => {
        const stemGradient = context.createLinearGradient(
          stem.baseX,
          stem.baseY,
          stem.pointX,
          stem.pointY
        );
        stemGradient.addColorStop(0, `rgba(${layer.color}, 0)`);
        stemGradient.addColorStop(1, `rgba(${layer.color}, 0.16)`);

        context.beginPath();
        context.moveTo(stem.baseX, stem.baseY);
        context.lineTo(stem.pointX, stem.pointY);
        context.strokeStyle = stemGradient;
        context.lineWidth = 1;
        context.stroke();

        const glow = context.createRadialGradient(
          stem.pointX,
          stem.pointY,
          0,
          stem.pointX,
          stem.pointY,
          stem.radius * 4.1
        );
        glow.addColorStop(0, `rgba(${layer.color}, 0.22)`);
        glow.addColorStop(1, `rgba(${layer.color}, 0)`);

        context.beginPath();
        context.arc(stem.pointX, stem.pointY, stem.radius * 4.1, 0, Math.PI * 2);
        context.fillStyle = glow;
        context.fill();

        context.beginPath();
        context.arc(stem.pointX, stem.pointY, stem.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${layer.color}, 0.5)`;
        context.fill();
      });
    };

    const drawFrame = (frameTime: number) => {
      const time = frameTime * 0.00036;
      context.clearRect(0, 0, width, height);

      const overlay = context.createLinearGradient(0, 0, 0, height);
      overlay.addColorStop(0, "rgba(10, 25, 47, 0.08)");
      overlay.addColorStop(0.6, "rgba(10, 25, 47, 0)");
      overlay.addColorStop(1, "rgba(10, 25, 47, 0.18)");
      context.fillStyle = overlay;
      context.fillRect(0, 0, width, height);

      drawBackgroundGrid(time);
      layers.forEach((layer) => {
        drawGraphLayer(layer, time);
      });

      animationId = window.requestAnimationFrame(drawFrame);
    };

    resizeCanvas();
    animationId = window.requestAnimationFrame(drawFrame);
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

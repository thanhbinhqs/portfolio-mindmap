import React, { useRef, useEffect, useCallback } from 'react';

/* =============================================
   StarConfig
   ============================================= */
interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  layer: number; // 0=far, 1=mid, 2=near
  driftX: number;
  driftY: number;
}

interface StarFieldProps {
  /** Mouse position for parallax (0..1 normalized) */
  mouseX?: number;
  mouseY?: number;
}

/* =============================================
   Layer Config
   ============================================= */
const LAYERS = [
  { count: 120, sizeMin: 0.3, sizeMax: 0.8, opacityMin: 0.15, opacityMax: 0.35, parallaxFactor: 0.02 },  // far
  { count: 60, sizeMin: 0.8, sizeMax: 1.8, opacityMin: 0.3, opacityMax: 0.6, parallaxFactor: 0.05 },    // mid
  { count: 25, sizeMin: 1.8, sizeMax: 3.5, opacityMin: 0.5, opacityMax: 0.9, parallaxFactor: 0.1 },     // near
];

/* =============================================
   Shooting star
   ============================================= */
interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  trailLen: number;
}

/* =============================================
   StarField Component
   ============================================= */
const StarField: React.FC<StarFieldProps> = ({ mouseX = 0.5, mouseY = 0.5 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef(0);
  const prevMouseRef = useRef({ x: 0.5, y: 0.5 });

  const spawnShootingStar = useCallback((canvasW: number, canvasH: number) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 8;
    const distFromEdge = 50;
    const edge = Math.floor(Math.random() * 4);
    let x: number, y: number;
    switch (edge) {
      case 0: x = Math.random() * canvasW; y = -distFromEdge; break; // top
      case 1: x = canvasW + distFromEdge; y = Math.random() * canvasH; break; // right
      case 2: x = Math.random() * canvasW; y = canvasH + distFromEdge; break; // bottom
      default: x = -distFromEdge; y = Math.random() * canvasH; break; // left
    }
    return {
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: 40 + Math.random() * 60,
      trailLen: 12 + Math.random() * 20,
    };
  }, []);

  /* ─── Initialize stars ─── */
  useEffect(() => {
    const stars: Star[] = [];
    LAYERS.forEach((layer, layerIdx) => {
      for (let i = 0; i < layer.count; i++) {
        stars.push({
          x: Math.random() * 2000 - 500, // spread beyond viewport for pan
          y: Math.random() * 2000 - 500,
          size: layer.sizeMin + Math.random() * (layer.sizeMax - layer.sizeMin),
          opacity: layer.opacityMin + Math.random() * (layer.opacityMax - layer.opacityMin),
          twinkleSpeed: 0.5 + Math.random() * 2.0,
          twinkleOffset: Math.random() * Math.PI * 2,
          layer: layerIdx,
          driftX: (Math.random() - 0.5) * 0.15,
          driftY: (Math.random() - 0.5) * 0.15,
        });
      }
    });
    starsRef.current = stars;
  }, []);

  /* ─── Animation loop ─── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let shootingStarTimer = 0;

    const animate = (timestamp: number) => {
      timeRef.current = timestamp;
      const w = canvas.width;
      const h = canvas.height;

      // Clear
      ctx.clearRect(0, 0, w, h);

      // Parallax offset from mouse (smooth interpolation)
      const mx = prevMouseRef.current.x + (mouseX - prevMouseRef.current.x) * 0.08;
      const my = prevMouseRef.current.y + (mouseY - prevMouseRef.current.y) * 0.08;
      prevMouseRef.current = { x: mx, y: my };
      const offsetX = (mx - 0.5) * 2;
      const offsetY = (my - 0.5) * 2;

      // Draw stars by layer (far first)
      for (let layer = 0; layer < 3; layer++) {
        const layerCfg = LAYERS[layer];
        starsRef.current.forEach((star) => {
          if (star.layer !== layer) return;

          const sx = star.x + offsetX * layerCfg.parallaxFactor * w;
          const sy = star.y + offsetY * layerCfg.parallaxFactor * h;

          // Twinkle
          const twinkle =
            0.5 +
            0.5 * Math.sin(timestamp * 0.001 * star.twinkleSpeed + star.twinkleOffset);
          const alpha = star.opacity * Math.max(0.15, twinkle);

          // Drift
          const driftedX = sx + Math.sin(timestamp * 0.0003 + star.twinkleOffset) * star.driftX * 20;
          const driftedY = sy + Math.cos(timestamp * 0.0004 + star.twinkleOffset) * star.driftY * 20;

          // Check if visible
          if (
            driftedX < -20 || driftedX > w + 20 ||
            driftedY < -20 || driftedY > h + 20
          ) return;

          ctx.beginPath();
          if (star.size < 1.2) {
            // Far stars: simple dot with glow
            ctx.fillStyle = `rgba(200, 220, 255, ${alpha})`;
            ctx.arc(driftedX, driftedY, star.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Mid/Near stars: glow + core
            // Outer glow
            const gradient = ctx.createRadialGradient(
              driftedX, driftedY, 0,
              driftedX, driftedY, star.size * 4,
            );
            gradient.addColorStop(0, `rgba(180, 220, 255, ${alpha * 0.3})`);
            gradient.addColorStop(0.3, `rgba(150, 200, 255, ${alpha * 0.1})`);
            gradient.addColorStop(1, 'rgba(150, 200, 255, 0)');
            ctx.fillStyle = gradient;
            ctx.arc(driftedX, driftedY, star.size * 4, 0, Math.PI * 2);
            ctx.fill();

            // Star core with cross glow for near stars
            ctx.beginPath();
            const coreColor = star.layer === 2
              ? `rgba(255, 255, 255, ${alpha})`
              : `rgba(200, 220, 255, ${alpha})`;
            ctx.fillStyle = coreColor;
            ctx.arc(driftedX, driftedY, star.size, 0, Math.PI * 2);
            ctx.fill();

            // Cross spike for near stars
            if (star.layer === 2 && alpha > 0.4) {
              ctx.strokeStyle = `rgba(200, 230, 255, ${alpha * 0.2})`;
              ctx.lineWidth = 0.5;
              const spikeLen = star.size * 4;
              ctx.beginPath();
              ctx.moveTo(driftedX - spikeLen, driftedY);
              ctx.lineTo(driftedX + spikeLen, driftedY);
              ctx.moveTo(driftedX, driftedY - spikeLen);
              ctx.lineTo(driftedX, driftedY + spikeLen);
              ctx.stroke();
            }
          }
        });
      }

      // Shooting stars
      shootingStarTimer--;
      if (shootingStarTimer <= 0 && Math.random() < 0.005) {
        shootingStarsRef.current.push(spawnShootingStar(w, h));
        shootingStarTimer = 60 + Math.random() * 120;
      }

      shootingStarsRef.current = shootingStarsRef.current.filter((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.life++;
        const progress = s.life / s.maxLife;
        if (progress >= 1) return false;

        const alpha = (1 - progress) * 0.8;
        ctx.strokeStyle = `rgba(180, 220, 255, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(
          s.x - s.vx * s.trailLen * (1 - progress),
          s.y - s.vy * s.trailLen * (1 - progress),
        );
        ctx.stroke();

        // Head glow
        ctx.beginPath();
        ctx.fillStyle = `rgba(220, 240, 255, ${alpha * 0.6})`;
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [mouseX, mouseY, spawnShootingStar]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default StarField;

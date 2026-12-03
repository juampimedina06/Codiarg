import React, { useEffect, useRef } from 'react';

/**
 * Animated Codiarg background with cerulean, deep navy, and leaf-green aurora waves
 * plus subtle floating code glyphs.
 */
export const AuroraWavesBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const glyphChars = ['A', 'o', 'd', '+', 'E', 'r', 't', 'y', 'J', 'q', '·'];
    const glyphs = Array.from({ length: 20 }, (_, i) => ({
      char: glyphChars[i % glyphChars.length],
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -0.22 - Math.random() * 0.3,
      alpha: 0.09 + Math.random() * 0.16,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      time += 0.007;

      const baseGrad = ctx.createRadialGradient(
        width * 0.5,
        0,
        width * 0.04,
        width * 0.5,
        height * 0.45,
        width * 0.95
      );
      baseGrad.addColorStop(0, '#006FC4');
      baseGrad.addColorStop(0.45, '#03366B');
      baseGrad.addColorStop(1, '#041428');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      const waveConfigs = [
        {
          colorStart: 'rgba(0, 150, 246, 0.28)',
          colorEnd: 'rgba(4, 20, 40, 0.0)',
          yOffset: height * 0.32,
          amplitude: 60,
          freq: 0.0018,
          speed: 0.95,
        },
        {
          colorStart: 'rgba(88, 204, 2, 0.14)',
          colorEnd: 'rgba(4, 20, 40, 0.0)',
          yOffset: height * 0.58,
          amplitude: 70,
          freq: 0.0014,
          speed: -0.8,
        },
        {
          colorStart: 'rgba(186, 230, 253, 0.14)',
          colorEnd: 'rgba(0, 116, 217, 0.0)',
          yOffset: height * 0.8,
          amplitude: 48,
          freq: 0.0021,
          speed: 1.15,
        },
      ];

      waveConfigs.forEach((w) => {
        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 24) {
          const y =
            w.yOffset +
            Math.sin(x * w.freq + time * w.speed) * w.amplitude +
            Math.cos(x * w.freq * 0.6 - time * 0.7) * (w.amplitude * 0.5);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, w.yOffset - 120, 0, height);
        grad.addColorStop(0, w.colorStart);
        grad.addColorStop(1, w.colorEnd);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      ctx.font = '600 13px "JetBrains Mono", monospace';
      glyphs.forEach((g) => {
        g.y += g.vy;
        if (g.y < -20) {
          g.y = height + 20;
          g.x = Math.random() * width;
        }
        ctx.fillStyle = `rgba(224, 242, 254, ${g.alpha})`;
        ctx.fillText(g.char, g.x, g.y);
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};

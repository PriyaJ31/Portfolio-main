import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./motion";

const COLOURS = ["#ff8fb1", "#b983ff", "#ffc857", "#ffffff", "#5fd0e0"];
const MAX_SPARKLES = 150;

const drawStar = (context, size) => {
  context.beginPath();
  context.moveTo(0, -size);
  context.quadraticCurveTo(0, 0, size, 0);
  context.quadraticCurveTo(0, 0, 0, size);
  context.quadraticCurveTo(0, 0, -size, 0);
  context.quadraticCurveTo(0, 0, 0, -size);
  context.fill();
};

// Sparkles that trail the mouse.
// The animation only runs while there are sparkles on screen.
export const FairyDust = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let sparkles = [];
    let frame = null;
    let last = { x: 0, y: 0 };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      sparkles = sparkles.filter((s) => s.life > 0);
      sparkles.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.03;
        s.life -= s.fade;
        s.angle += s.spin;
        context.save();
        context.translate(s.x, s.y);
        context.rotate(s.angle);
        context.globalAlpha = Math.max(s.life, 0);
        context.fillStyle = s.colour;
        context.shadowColor = s.colour;
        context.shadowBlur = 8;
        drawStar(context, s.size * (0.4 + s.life * 0.6));
        context.restore();
      });
      frame = sparkles.length ? requestAnimationFrame(draw) : null;
    };

    const add = (x, y) => {
      const direction = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 0.8;
      sparkles.push({
        x,
        y,
        vx: Math.cos(direction) * velocity,
        vy: Math.sin(direction) * velocity,
        size: 3 + Math.random() * 5,
        life: 1,
        fade: 0.015 + Math.random() * 0.02,
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.1,
        colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
      });
      sparkles = sparkles.slice(-MAX_SPARKLES);
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      if (Math.hypot(event.clientX - last.x, event.clientY - last.y) < 14) return;
      last = { x: event.clientX, y: event.clientY };
      add(event.clientX, event.clientY);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="fairy-dust" aria-hidden="true" />;
};

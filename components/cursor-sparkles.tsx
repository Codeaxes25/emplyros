"use client";

import { useEffect, useRef } from "react";

type Sparkle = {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  size: number;
  rotation: number;
  spin: number;
  age: number;
  lifetime: number;
  color: string;
};

const colors = ["#b8aaff", "#79e4d8", "#ffffff"];
const maxSparkles = 72;

export function CursorSparkles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || motionPreference.matches || !finePointer.matches) return;

    let frame = 0;
    let lastFrameTime = 0;
    let previousPointer: { x: number; y: number } | undefined;
    const sparkles: Sparkle[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const drawSparkle = (sparkle: Sparkle, opacity: number) => {
      context.save();
      context.translate(sparkle.x, sparkle.y);
      context.rotate(sparkle.rotation);
      context.globalAlpha = opacity;
      context.fillStyle = sparkle.color;
      context.shadowColor = sparkle.color;
      context.shadowBlur = sparkle.size * 3;
      context.beginPath();
      context.moveTo(0, -sparkle.size);
      context.lineTo(sparkle.size * 0.32, -sparkle.size * 0.32);
      context.lineTo(sparkle.size, 0);
      context.lineTo(sparkle.size * 0.32, sparkle.size * 0.32);
      context.lineTo(0, sparkle.size);
      context.lineTo(-sparkle.size * 0.32, sparkle.size * 0.32);
      context.lineTo(-sparkle.size, 0);
      context.lineTo(-sparkle.size * 0.32, -sparkle.size * 0.32);
      context.closePath();
      context.fill();
      context.restore();
    };

    const animate = (time: number) => {
      const delta = lastFrameTime ? Math.min((time - lastFrameTime) / 16.67, 2) : 1;
      lastFrameTime = time;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let index = sparkles.length - 1; index >= 0; index -= 1) {
        const sparkle = sparkles[index];
        sparkle.age += delta * 16.67;
        if (sparkle.age >= sparkle.lifetime) {
          sparkles.splice(index, 1);
          continue;
        }

        sparkle.x += sparkle.velocityX * delta;
        sparkle.y += sparkle.velocityY * delta;
        sparkle.velocityX *= 0.985;
        sparkle.velocityY = sparkle.velocityY * 0.985 - 0.008 * delta;
        sparkle.rotation += sparkle.spin * delta;
        drawSparkle(sparkle, 1 - sparkle.age / sparkle.lifetime);
      }

      if (sparkles.length) {
        frame = window.requestAnimationFrame(animate);
      } else {
        frame = 0;
        lastFrameTime = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const current = { x: event.clientX, y: event.clientY };
      const distance = previousPointer
        ? Math.hypot(current.x - previousPointer.x, current.y - previousPointer.y)
        : 10;
      previousPointer = current;
      if (distance < 3) return;

      const count = Math.min(3, Math.max(1, Math.floor(distance / 12)));
      for (let index = 0; index < count; index += 1) {
        if (sparkles.length >= maxSparkles) sparkles.shift();
        sparkles.push({
          x: current.x + (Math.random() - 0.5) * 8,
          y: current.y + (Math.random() - 0.5) * 8,
          velocityX: (Math.random() - 0.5) * 0.9,
          velocityY: (Math.random() - 0.5) * 0.9,
          size: 2 + Math.random() * 3,
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.04,
          age: 0,
          lifetime: 420 + Math.random() * 360,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      sparkles.length = 0;
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-sparkles" aria-hidden="true" />;
}

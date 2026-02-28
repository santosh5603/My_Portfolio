"use client";

import { useRef, useEffect } from "react";
import { useScroll, useTransform } from "framer-motion";

interface ScrollyCanvasProps {
  children?: React.ReactNode;
  preloadedImages: HTMLImageElement[];
}

export default function ScrollyCanvas({ children, preloadedImages }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameCount = 120; // total 120 frames in the sequence
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || preloadedImages.length === 0) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const render = (index: number) => {
      const img = preloadedImages[Math.round(index)];
      if (!img) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;

      context.imageSmoothingEnabled = true;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // Initial render
    render(0);

    // Subscribe to scroll updates via framer-motion motion value
    const unsubscribe = frameIndex.on("change", (latest) => {
      requestAnimationFrame(() => render(latest));
    });

    const handleResize = () => render(frameIndex.get());
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [preloadedImages, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full object-cover" />
      </div>
      {children}
    </div>
  );
}

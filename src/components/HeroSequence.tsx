"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useTransform, motion } from "framer-motion";

export default function HeroSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const FRAME_COUNT = 168;

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const frameNum = String(i + 1).padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        loadedCount++;
        setProgress(loadedCount / FRAME_COUNT);
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setLoading(false);
        }
      };
      // Fallback in case of error (skip frame essentially)
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setLoading(false);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  // Canvas drawing
  useEffect(() => {
    if (loading || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = (progressValue: number) => {
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(progressValue * FRAME_COUNT)
      );
      const img = images[frameIndex];

      if (img && img.complete && img.naturalWidth !== 0) {
        // Handle HDPI displays
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        // Contain fit logic
        const hRatio = rect.width / img.width;
        const vRatio = rect.height / img.height;
        const ratio = Math.min(hRatio, vRatio);
        const centerShift_x = (rect.width - img.width * ratio) / 2;
        const centerShift_y = (rect.height - img.height * ratio) / 2;

        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.drawImage(
          img,
          0,
          0,
          img.width,
          img.height,
          centerShift_x,
          centerShift_y,
          img.width * ratio,
          img.height * ratio
        );
      }
    };

    const unsubscribe = smoothProgress.on("change", render);

    // Initial render
    render(smoothProgress.get());
    
    // Resize handler
    const handleResize = () => render(smoothProgress.get());
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [smoothProgress, images, loading]);

  // Motion values for beats
  // Beat A: 0 - 0.2
  const opacityA = useTransform(smoothProgress, [0, 0.1, 0.18, 0.2], [0, 1, 1, 0]);
  const yA = useTransform(smoothProgress, [0, 0.1, 0.18, 0.2], [20, 0, 0, -20]);

  // Beat B: 0.25 - 0.45
  const opacityB = useTransform(smoothProgress, [0.25, 0.35, 0.43, 0.45], [0, 1, 1, 0]);
  const yB = useTransform(smoothProgress, [0.25, 0.35, 0.43, 0.45], [20, 0, 0, -20]);

  // Beat C: 0.5 - 0.7
  const opacityC = useTransform(smoothProgress, [0.5, 0.6, 0.68, 0.7], [0, 1, 1, 0]);
  const yC = useTransform(smoothProgress, [0.5, 0.6, 0.68, 0.7], [20, 0, 0, -20]);

  // Beat D: 0.75 - 0.95
  const opacityD = useTransform(smoothProgress, [0.75, 0.85, 0.93, 0.95], [0, 1, 1, 0]);
  const yD = useTransform(smoothProgress, [0.75, 0.85, 0.93, 0.95], [20, 0, 0, -20]);

  // Scroll indicator fade
  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {loading && (
          <div className="absolute z-50 flex flex-col items-center justify-center space-y-4">
            <div className="h-1 w-48 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-200" 
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <p className="text-white/60 text-sm tracking-widest font-mono uppercase">
              Initializing Experience
            </p>
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-contain"
          style={{
            opacity: loading ? 0 : 1,
            transition: "opacity 1s ease-in-out"
          }}
        />

        {/* Scroll indicator */}
        <motion.div 
          style={{ opacity: scrollIndicatorOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0 animate-pulse" />
          <span className="text-white/40 text-xs uppercase tracking-widest">Scroll to Explore</span>
        </motion.div>

        {/* Scrollytelling Overlays */}
        {!loading && (
          <div className="absolute inset-0 z-10 pointer-events-none flex flex-col pt-[15vh]">
            
            {/* Beat A - Centered Intro */}
            <motion.div 
              style={{ opacity: opacityA, y: yA }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
            >
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white/90">
                CRAFTING<br/>THE WEB
              </h1>
              <p className="mt-6 text-xl md:text-2xl text-blue-500 font-medium tracking-wide">
                Full-Stack Developer · 1 year at Mangrove IT
              </p>
            </motion.div>

            {/* Beat B - Left Aligned */}
            <motion.div 
              style={{ opacity: opacityB, y: yB }}
              className="absolute inset-0 flex flex-col justify-center px-8 md:px-24"
            >
              <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white/90">
                FRONT TO BACK
              </h2>
              <p className="mt-6 max-w-xl text-lg md:text-xl text-white/60 leading-relaxed font-light">
                Architecting user experiences and robust systems. 
                <br/><span className="text-blue-500 font-medium mt-2 inline-block">Next.js · React · TypeScript · Tailwind · Redux · GraphQL</span>
              </p>
            </motion.div>

            {/* Beat C - Right Aligned */}
            <motion.div 
              style={{ opacity: opacityC, y: yC }}
              className="absolute inset-0 flex flex-col items-end justify-center text-right px-8 md:px-24"
            >
              <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white/90">
                SYSTEMS THAT SCALE
              </h2>
              <p className="mt-6 max-w-xl text-lg md:text-xl text-white/60 leading-relaxed font-light">
                Engineering reliable architecture from DB to API.
                <br/><span className="text-blue-500 font-medium mt-2 inline-block">Express · MongoDB · PostgreSQL · Bun · Docker · Jest</span>
              </p>
            </motion.div>

            {/* Beat D - Centered CTA Callout */}
            <motion.div 
              style={{ opacity: opacityD, y: yD }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
            >
              <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white/90">
                LET&apos;S BUILD TOGETHER
              </h2>
              <p className="mt-6 mb-8 text-xl text-white/60 font-light tracking-wide">
                <span className="text-white/90">Open to opportunities</span> · Available for freelance
              </p>
            </motion.div>

          </div>
        )}
      </div>
    </div>
  );
}

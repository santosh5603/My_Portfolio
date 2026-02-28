"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { personalInfo } from "@/config/data";

export default function Overlay() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track this exact container's scrolling
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Section 1: Intro (0% to 25%)
    const y1 = useTransform(scrollYProgress, [0, 0.25], [50, -100]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);

    // Section 2: Statement 1 (30% to 55%)
    const y2 = useTransform(scrollYProgress, [0.2, 0.3, 0.55], [100, 0, -100]);
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);

    // Section 3: Statement 2 (60% to 85%)
    const y3 = useTransform(scrollYProgress, [0.5, 0.6, 0.85], [100, 0, -100]);
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.75, 0.85], [0, 1, 1, 0]);

    return (
        <div ref={containerRef} className="absolute inset-0 z-10 w-full h-full pointer-events-none">
            <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-8 md:px-24 text-white">

                {/* Section 1: 0% scroll */}
                <motion.div
                    style={{ y: y1, opacity: opacity1 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-auto"
                >
                    <div className="text-center">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-lg">{personalInfo.name}</h1>
                        <p className="text-xl md:text-3xl font-light text-white/80">{personalInfo.role}</p>
                    </div>
                </motion.div>

                {/* Section 2: 30% scroll */}
                <motion.div
                    style={{ y: y2, opacity: opacity2 }}
                    className="absolute inset-0 flex flex-col justify-center items-start pointer-events-auto max-w-7xl mx-auto w-full px-8 md:px-24"
                >
                    <div className="max-w-xl">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 leading-tight drop-shadow-lg">I build digital experiences.</h2>
                        <div className="h-1 w-24 bg-white/50 rounded" />
                    </div>
                </motion.div>

                {/* Section 3: 60% scroll */}
                <motion.div
                    style={{ y: y3, opacity: opacity3 }}
                    className="absolute inset-0 flex flex-col justify-center items-end pointer-events-auto max-w-7xl mx-auto w-full px-8 md:px-24 text-right"
                >
                    <div className="max-w-xl">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 leading-tight drop-shadow-lg">Bridging design and engineering.</h2>
                        <div className="h-1 w-24 bg-white/50 rounded ml-auto" />
                    </div>
                </motion.div>

            </div>
        </div>
    );
}

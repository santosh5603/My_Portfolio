"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LoadingScreen from "./LoadingScreen";
import ScrollyCanvas from "./ScrollyCanvas";

export default function AppWrapper({ children }: { children: React.ReactNode }) {
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [progress, setProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [hideLoadingScreen, setHideLoadingScreen] = useState(false);

    const frameCount = 120; // total frames

    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            const formattedNumber = i.toString().padStart(3, '0');
            img.src = `/sequence/frame_${formattedNumber}_delay-0.066s.png`;

            img.onload = () => {
                loadedCount++;
                loadedImages[i] = img;
                setProgress((loadedCount / frameCount) * 100);

                if (loadedCount === frameCount) {
                    setImages(loadedImages);
                    // Add a slight delay before triggering the water drop reveal for effect
                    setTimeout(() => {
                        setIsLoaded(true);
                    }, 800);
                }
            };

            // Handle errors so we don't get stuck loading forever
            img.onerror = () => {
                loadedCount++;
                setProgress((loadedCount / frameCount) * 100);
                if (loadedCount === frameCount) {
                    setImages(loadedImages);
                    setTimeout(() => setIsLoaded(true), 800);
                }
            }
        }
    }, []);

    return (
        <>
            {!hideLoadingScreen && (
                <LoadingScreen
                    progress={progress}
                    isLoaded={isLoaded}
                    onComplete={() => setHideLoadingScreen(true)}
                />
            )}

            {/* Main Content Reveal - Realistic Water Drop Splash */}
            <motion.div
                className="relative w-full min-h-screen origin-center"
                initial={{
                    clipPath: "circle(0% at 50% 50%)",
                    filter: "blur(20px)",
                    scale: 1.1
                }}
                animate={{
                    clipPath: isLoaded ? "circle(150% at 50% 50%)" : "circle(0% at 50% 50%)",
                    filter: isLoaded ? "blur(0px)" : "blur(20px)",
                    scale: isLoaded ? 1 : 1.1
                }}
                transition={{
                    duration: 3,
                    ease: [0.65, 0, 0.05, 1], // ease out cubic, creates a more organic deceleration
                    delay: 0.2
                }}
            >
                <ScrollyCanvas preloadedImages={images}>
                    {children}
                </ScrollyCanvas>
            </motion.div>

            {/* Ripple Ring Effect */}
            <motion.div
                className="pointer-events-none fixed inset-0 z-40 origin-center rounded-full border border-white/30"
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                    scale: isLoaded ? 5 : 0,
                    opacity: isLoaded ? [0, 0.4, 0] : 0,
                    borderWidth: isLoaded ? ["20px", "1px", "0px"] : "0px"
                }}
                transition={{
                    duration: 2.5,
                    ease: [0.25, 1, 0.5, 1],
                    delay: 0.1
                }}
                style={{
                    top: "50%",
                    left: "50%",
                    width: "100vh",
                    height: "100vh",
                    transform: "translate(-50%, -50%)"
                }}
            />
        </>
    );
}

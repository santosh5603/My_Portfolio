"use client";

import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
    progress: number;
    onComplete: () => void;
    isLoaded: boolean;
}

export default function LoadingScreen({ progress, onComplete, isLoaded }: LoadingScreenProps) {
    return (
        <AnimatePresence onExitComplete={onComplete}>
            {!isLoaded && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212] overflow-hidden"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
                >
                    {/* Water Drop Animation Container */}
                    <div className="relative flex flex-col items-center justify-center">

                        {/* The Drop */}
                        <motion.div
                            className="w-16 h-16 bg-white/10 rounded-full border border-white/20 backdrop-blur-md shadow-[0_0_40px_rgba(255,255,255,0.1)] flex items-center justify-center"
                            initial={{ scale: 0.8, y: -50, opacity: 0 }}
                            animate={{
                                scale: [0.8, 1, 0.9, 1],
                                y: [0, 10, -5, 0],
                                opacity: 1
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            {/* Inner glowing drop */}
                            <div className="w-6 h-6 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
                        </motion.div>

                        {/* Loading Text */}
                        <motion.div
                            className="mt-8 text-white/50 text-sm tracking-[0.2em] font-light uppercase"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                            Loading {Math.round(progress)}%
                        </motion.div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

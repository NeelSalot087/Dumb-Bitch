"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function RecoveryProgress() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-10%" });
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (isInView) {
            const interval = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= 85) {
                        clearInterval(interval);
                        return 85;
                    }
                    return prev + 1;
                });
            }, 50);
            return () => clearInterval(interval);
        }
    }, [isInView]);

    return (
        <section
            id="recovery-progress"
            className="relative w-full h-[80vh] flex flex-col items-center justify-center bg-transparent overflow-hidden"
        >
            <div ref={containerRef} className="relative z-10 w-full max-w-4xl px-8 flex flex-col items-center space-y-12">
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1 }}
                >
                    <h2 className="text-4xl md:text-6xl font-sans font-black tracking-tighter text-[#1a1a1a]">
                        RECOVERY <br /> PROGRESS
                    </h2>
                </motion.div>

                <div className="w-full relative h-20 md:h-24 bg-black/5 rounded-full border-4 border-black p-2 flex items-center overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-[#ff1a75] via-[#9400d3] to-[#00bfff] rounded-full flex items-center justify-end px-6 shadow-[4px_4px_10px_rgba(255,26,117,0.3)]"
                        initial={{ width: "0%" }}
                        animate={isInView ? { width: `${progress}%` } : { width: "0%" }}
                        transition={{ duration: 2, ease: "easeOut" }}
                    >
                        <span className="text-white font-black text-2xl md:text-3xl italic">
                            {progress}%
                        </span>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 2, duration: 1 }}
                    className="flex items-center space-x-4"
                >
                    <div className="w-3 h-3 bg-[#32cd32] rounded-full animate-ping" />
                    <p className="text-xl md:text-3xl font-serif italic text-black font-black tracking-tighter">
                        Loading… Restoring Full Witch Mode…
                    </p>
                </motion.div>

                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    className="text-6xl"
                >
                    🧙‍♀️
                </motion.div>
            </div>
        </section>
    );
}

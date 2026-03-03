"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Wand2 } from "lucide-react";

export default function CustomCursor() {
    const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
    const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; color: string; size: number }[]>([]);
    const [isPointer, setIsPointer] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });

            // Create sparkle trail
            if (Math.random() > 0.6) {
                const newSparkle = {
                    id: Date.now(),
                    x: e.clientX,
                    y: e.clientY,
                    color: ["#ff1a75", "#ffd700", "#00bfff", "#9400d3"][Math.floor(Math.random() * 4)],
                    size: Math.random() * 10 + 5
                };
                setSparkles(prev => [...prev.slice(-20), newSparkle]); // Keep last 20 sparkles
            }

            // Check if hovering interactive element
            const target = e.target as HTMLElement;
            setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999]">
            {/* Sparkle Trail */}
            <AnimatePresence>
                {sparkles.map((s) => (
                    <motion.div
                        key={s.id}
                        initial={{ opacity: 0, scale: 0, rotate: 0 }}
                        animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], rotate: 180 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="absolute"
                        style={{
                            left: s.x,
                            top: s.y,
                            color: s.color,
                        }}
                    >
                        <Sparkles size={s.size} fill="currentColor" />
                    </motion.div>
                ))}
            </AnimatePresence>

            {/* Wand Cursor */}
            <motion.div
                animate={{
                    x: mousePos.x,
                    y: mousePos.y,
                    rotate: isPointer ? 15 : 0,
                    scale: isPointer ? 1.5 : 1
                }}
                transition={{ type: "spring", damping: 25, stiffness: 400, mass: 0.5 }}
                className="absolute text-[#ff1a75] drop-shadow-xl flex items-center justify-center p-4 bg-white/20 backdrop-blur-sm rounded-full border border-white/40"
                style={{ transform: "translate(-50%, -50%)" }}
            >
                <div className="relative">
                    <Wand2
                        size={28}
                        fill="#ff1a75"
                        className={isPointer ? "animate-pulse" : ""}
                    />
                    {isPointer && (
                        <motion.div
                            layoutId="cursor-glow"
                            className="absolute inset-0 bg-yellow-400 blur-xl opacity-40 scale-150"
                        />
                    )}
                </div>
            </motion.div>
        </div>
    );
}

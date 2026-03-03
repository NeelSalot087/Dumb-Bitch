"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const SPLATTER_PATHS = [
    "M23.1,10c-3.1-2.9-6.1-5.8-10.1-4c-2.4,1.1-3.6,3.6-4.6,6c-0.8,2-1.2,4.4-0.1,6.5c1.4,2.8,4.7,4.3,7.9,3.6c2.8-0.6,5.3-2.6,7.4-4.6 C25.8,15.3,26.2,12.9,23.1,10z",
    "M15,5c-4,0-8,4-8,8s4,8,8,8s8-4,8-8S19,5,15,5z",
    "M20,10c-5,0-10,5-5,10c5,5,10,0,5-10z",
    "M12,4c-3,0-5,2-5,5s2,5,5,5s5-2,5-5S15,4,12,4z M22,12c2,0,4-2,4-4s-2-4-4-4s-4,2-4,4S20,12,22,12z",
    "M10,20c0-3,2-5,5-5s5,2,5,5s-2,5-5,5S10,23,10,20z"
];

const COLORS = ["#ff1a75", "#ffd700", "#32cd32", "#9400d3", "#00bfff", "#ff8c00"];

export default function PaintSplatter() {
    const [splatters, setSplatters] = useState<{ id: number; x: number; y: number; path: string; color: string; size: number; rotation: number }[]>([]);
    const [clickVisuals, setClickVisuals] = useState<{ id: number; x: number; y: number; color: string }[]>([]);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Prevent on interactives
            if (target.closest('button') || target.closest('a') || target.closest('input') || target.closest('.cursor-pointer')) return;

            const color = COLORS[Math.floor(Math.random() * COLORS.length)];

            // 1. Static Splatter on Background
            const newSplatter = {
                id: Date.now(),
                x: e.pageX,
                y: e.pageY,
                path: SPLATTER_PATHS[Math.floor(Math.random() * SPLATTER_PATHS.length)],
                color: color,
                size: Math.random() * 200 + 100,
                rotation: Math.random() * 360
            };

            setSplatters(prev => [...prev, newSplatter]);

            // 2. Click Visual Feedback
            const newVisual = { id: Date.now(), x: e.clientX, y: e.clientY, color };
            setClickVisuals(prev => [...prev.slice(-5), newVisual]); // Limit history

            // 3. Dynamic Gulaal (Powder Burst) at click point
            confetti({
                particleCount: 25,
                spread: 360,
                origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
                colors: [color],
                gravity: 0.5,
                scalar: 0.8,
                shapes: ['circle'],
                startVelocity: 20,
                ticks: 60
            });
        };

        window.addEventListener("mousedown", handleClick);
        return () => window.removeEventListener("mousedown", handleClick);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[50] overflow-hidden min-h-full w-full select-none">
            {/* Background Splatters */}
            <div className="absolute inset-0 pointer-events-none">
                <AnimatePresence>
                    {splatters.map((s) => (
                        <motion.div
                            key={s.id}
                            initial={{ scale: 3, opacity: 0, rotate: s.rotation - 20 }}
                            animate={{ scale: 1, opacity: 0.4, rotate: s.rotation }}
                            className="absolute"
                            style={{
                                left: s.x,
                                top: s.y,
                                transform: `translate(-50%, -50%)`,
                            }}
                        >
                            <svg
                                width={s.size}
                                height={s.size}
                                viewBox="0 0 30 30"
                                fill={s.color}
                                className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.1)] filter blur-[0.5px] opacity-30 mix-blend-multiply"
                            >
                                <path d={s.path} />
                            </svg>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Click Burst Feedback (Screen Space) */}
            <AnimatePresence>
                {clickVisuals.map((v) => (
                    <motion.div
                        key={v.id}
                        initial={{ scale: 0, opacity: 1 }}
                        animate={{ scale: [0, 4, 1], opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        className="fixed w-10 h-10 border-4 rounded-full pointer-events-none"
                        style={{
                            left: v.x - 20,
                            top: v.y - 20,
                            borderColor: v.color,
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}

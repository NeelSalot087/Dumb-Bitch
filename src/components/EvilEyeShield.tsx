"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import { ShieldAlert, Zap, X, Minus } from "lucide-react";

// The "Bad Thoughts" that get repelled by the shield
const BAD_THOUGHTS = ["Productivity", "Emails", "Excel Sheets", "Deadlines", "Responsibilities", "Coursera Course", "Logistics", "Adulting"];

export default function EvilEyeShield() {
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Smooth trailing for the aura
    const springX = useSpring(mouseX, { damping: 20, stiffness: 200 });
    const springY = useSpring(mouseY, { damping: 20, stiffness: 200 });

    const [repelledThoughts, setRepelledThoughts] = useState<{ id: number; text: string; x: number; y: number }[]>([]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            // Occasionally spawn a "bad thought" that immediately gets repelled
            if (Math.random() > 0.98) {
                const thought = {
                    id: Date.now(),
                    text: BAD_THOUGHTS[Math.floor(Math.random() * BAD_THOUGHTS.length)],
                    x: e.clientX + (Math.random() - 0.5) * 100,
                    y: e.clientY + (Math.random() - 0.5) * 100
                };
                setRepelledThoughts(prev => [...prev.slice(-5), thought]); // Keep only few

                // Remove after animation
                setTimeout(() => {
                    setRepelledThoughts(prev => prev.filter(t => t.id !== thought.id));
                }, 1000);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden">
            {/* The Soft Aura Glow */}
            <motion.div
                style={{
                    x: springX,
                    y: springY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                className="absolute w-[400px] h-[400px] rounded-full"
            >
                {/* Layered Radial Glows */}
                <div className="absolute inset-0 bg-[#00bfff]/5 blur-[80px] rounded-full" />
                <div className="absolute inset-[100px] bg-[#9400d3]/5 blur-[60px] rounded-full" />

                {/* Orbiting Evil Eyes 🧿 */}
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        animate={{
                            rotate: 360,
                        }}
                        transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                        style={{
                            rotate: i * 120
                        }}
                    >
                        <motion.span
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                            className="text-2xl drop-shadow-lg select-none"
                            style={{ translate: "0px -120px" }}
                        >
                            🧿
                        </motion.span>
                    </motion.div>
                ))}

                {/* Shield Pulse Ring */}
                <motion.div
                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-[80px] border-2 border-[#00bfff]/30 rounded-full"
                />
            </motion.div>

            {/* Repelled Bad Thoughts Particles */}
            <AnimatePresence>
                {repelledThoughts.map((t) => (
                    <motion.div
                        key={t.id}
                        initial={{ opacity: 0.8, x: t.x, y: t.y, scale: 1 }}
                        animate={{
                            opacity: 0,
                            x: t.x + (Math.random() - 0.5) * 800,
                            y: t.y + (Math.random() - 0.5) * 800,
                            scale: 0.5,
                            filter: "blur(10px)"
                        }}
                        exit={{ opacity: 0 }}
                        className="absolute pointer-events-none"
                    >
                        <div className="flex items-center gap-2 bg-black/80 text-white px-4 py-2 rounded-full border border-white/20 shadow-2xl">
                            <X size={12} className="text-red-400" />
                            <span className="text-[12px] font-black uppercase tracking-widest">{t.text}</span>
                            <span className="text-red-400 text-[10px]">🧿 REPELLED</span>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>

            <div className="absolute top-10 right-10 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 opacity-30">
                <p className="text-[10px] font-black uppercase text-white tracking-[0.3em] flex items-center gap-2">
                    <ShieldAlert size={12} className="text-[#00bfff]" /> PROTECTIVE AURA: ACTIVE
                </p>
            </div>
        </div>
    );
}

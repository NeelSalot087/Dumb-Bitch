"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const PASTEL_COLORS = ["#ff99aa", "#b399ff", "#99e5ff", "#ffb366", "#fdff99"];

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    color: string;
    opacity: number;
}

export default function Chapter6() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const newParticles: Particle[] = [];
        for (let i = 0; i < 40; i++) {
            newParticles.push({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 150 + 50,
                color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)],
                opacity: Math.random() * 0.15 + 0.05,
            });
        }
        setParticles(newParticles);
    }, []);

    const containerVariants: any = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 2,
            },
        },
    };

    const lineVariants: any = {
        hidden: { opacity: 0, scale: 0.9, y: 10 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 1, ease: "backOut" }
        }
    };

    return (
        <section
            id="chapter-6"
            className="relative w-full h-screen flex flex-col items-center justify-center bg-white z-10 overflow-hidden"
        >
            {/* Soft Particles Return */}
            <div className="absolute inset-0 pointer-events-none">
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: p.opacity, rotate: 360 }}
                        transition={{ delay: 1, duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute rounded-full"
                        style={{
                            width: p.size,
                            height: p.size,
                            left: `${p.x}%`,
                            top: `${p.y}%`,
                            backgroundColor: p.color,
                            filter: `blur(${p.size * 0.8}px)`,
                        }}
                    />
                ))}
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative z-10 w-full max-w-6xl px-8 flex flex-col items-center text-center space-y-12"
            >
                <motion.h1
                    variants={lineVariants}
                    className="text-[12vw] md:text-[8vw] font-serif tracking-tighter text-rose-500 font-black italic"
                >
                    Recover.
                </motion.h1>

                <motion.h1
                    variants={lineVariants}
                    className="text-[12vw] md:text-[8vw] font-serif tracking-tighter text-blue-500 font-black italic"
                >
                    Return.
                </motion.h1>

                <motion.h1
                    variants={lineVariants}
                    className="text-[10vw] md:text-[6vw] font-serif italic text-purple-600 tracking-tighter"
                >
                    Resume being <br /> the <span className="underline decoration-double decoration-rose-400">chaotic witch</span>.
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 0.6, x: 0 }}
                    transition={{ delay: 8, duration: 1.5, type: "spring" }}
                    className="pt-24 flex flex-col items-center space-y-2"
                >
                    <p className="text-3xl font-serif italic">Raccoon</p>
                    <p className="text-[10px] font-sans uppercase tracking-[0.5em] text-stone-400">End of Official Mandate</p>
                </motion.div>
            </motion.div>

            {/* Final interactive footer */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 10, duration: 2 }}
                className="absolute bottom-8 text-[10px] font-sans text-stone-300 uppercase tracking-[0.8em]"
            >
                Stand up when ready.
            </motion.div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export default function HeroSection() {
    const [powderParticles, setPowderParticles] = useState<any[]>([]);

    useEffect(() => {
        const particles = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 100 + 50,
            color: ["#ff1a75", "#ffd700", "#32cd32", "#9400d3", "#00bfff"][i % 5],
            opacity: Math.random() * 0.3 + 0.1,
            delay: Math.random() * 2
        }));
        setPowderParticles(particles);
    }, []);

    const scrollToCrimes = () => {
        const section = document.getElementById("royal-declaration");
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            className="relative w-full min-h-screen flex flex-col items-center justify-center bg-transparent overflow-hidden pt-20"
            id="hero-section"
        >
            {/* Layered Powder Background */}
            <div className="absolute inset-0 pointer-events-none z-0">
                {powderParticles.map((p) => (
                    <motion.div
                        key={p.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: [0, 1, 0.8, 1.2, 1], opacity: p.opacity, rotate: [0, 90, 180, 270, 360] }}
                        transition={{ duration: 10, repeat: Infinity, delay: p.delay, ease: "linear" }}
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

            <div className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-6xl space-y-12 py-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: -50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", damping: 10, stiffness: 100 }}
                    className="bg-[#ff1a75] px-8 md:px-12 py-4 rounded-xl border-4 border-black/10 shadow-[8px_8px_0px_rgba(0,0,0,0.2)] animate-pulse"
                >
                    <h2 className="text-white font-black text-xl md:text-4xl uppercase tracking-[0.2em]">
                        🚨 Emergency Announcement 🚨
                    </h2>
                </motion.div>

                <div className="space-y-4">
                    <motion.h1
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1, duration: 1, type: "spring" }}
                        className="text-3xl md:text-7xl font-sans font-black italic text-[#1a1a1a]"
                    >
                        “Lisa chose surgery over Holi.
                    </motion.h1>
                    <motion.h1
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.5, duration: 1, type: "spring" }}
                        className="text-4xl md:text-8xl font-sans font-black text-[#ff1a75] tracking-tighter"
                    >
                        Suspicious behavior.”
                    </motion.h1>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2.5, type: "spring", damping: 8 }}
                    className="cursor-pointer group relative p-10"
                >
                    <div className="absolute inset-0 bg-yellow-400 rounded-full blur-[30px] opacity-30 group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
                    <button
                        onClick={scrollToCrimes}
                        className="relative px-8 md:px-12 py-4 md:py-6 bg-white border-4 border-black font-black text-xl md:text-3xl rounded-2xl group-hover:-translate-y-2 group-hover:shadow-[8px_8px_0px_rgba(255,26,117,1)] active:translate-y-0 active:shadow-none transition-all duration-200 pointer-events-auto"
                    >
                        INVESTIGATE THE CRIMES &rarr;
                    </button>
                </motion.div>
            </div>

            <motion.div
                className="absolute bottom-20 left-10 text-4xl"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
                🎨
            </motion.div>
            <motion.div
                className="absolute bottom-40 right-20 text-4xl"
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
                ✨
            </motion.div>
        </section>
    );
}

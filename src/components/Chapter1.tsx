"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

const HOLI_COLORS = ["#ff1a75", "#ff8c00", "#32cd32", "#9400d3", "#00bfff", "#ff00ff"];

interface Particle {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    opacity: number;
    drag: number;
}

export default function Chapter1() {
    const [particles, setParticles] = useState<Particle[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);
    const mouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const newParticles: Particle[] = [];
        const numParticles = 150;

        for (let i = 0; i < numParticles; i++) {
            const angle = (Math.random() * Math.PI * 2);
            const speed = (Math.random() * 3 + 0.5);

            newParticles.push({
                id: i,
                x: (Math.random() - 0.5) * 50,
                y: (Math.random() - 0.5) * 50,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: Math.random() * 40 + 8,
                color: HOLI_COLORS[Math.floor(Math.random() * HOLI_COLORS.length)],
                opacity: Math.random() * 0.6 + 0.3,
                drag: 0.96 + (Math.random() * 0.02),
            });
        }
        setParticles(newParticles);

        let animationFrameId: number;

        const render = () => {
            if (containerRef.current) {
                const children = containerRef.current.children;
                for (let i = 0; i < newParticles.length; i++) {
                    const p = newParticles[i];
                    const el = children[i] as HTMLElement;
                    if (el) {
                        p.x += p.vx;
                        p.y += p.vy;
                        p.vx *= p.drag;
                        p.vy *= p.drag;

                        // Gravity/Float
                        p.vy -= 0.01;

                        // Mouse influence (slight pull)
                        const dx = mouseRef.current.x - (window.innerWidth / 2 + p.x);
                        const dy = mouseRef.current.y - (window.innerHeight / 2 + p.y);
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 300) {
                            p.vx += dx * 0.0001;
                            p.vy += dy * 0.0001;
                        }

                        el.style.transform = `translate(-50%, -50%) translate3d(${p.x}px, ${p.y}px, 0)`;
                    }
                }
            }
            animationFrameId = requestAnimationFrame(render);
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };

        window.addEventListener("mousemove", handleMouseMove);
        animationFrameId = requestAnimationFrame(render);
        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    const handleScrollToNext = () => {
        gsap.to(window, {
            duration: 2.5,
            scrollTo: "#chapter-2",
            ease: "power4.inOut"
        });
    };

    return (
        <section
            className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-transparent z-10"
            id="chapter-1"
        >
            {/* Background Particles Container */}
            <div
                ref={containerRef}
                className="absolute inset-0 top-1/2 left-1/2 w-0 h-0 pointer-events-none mix-blend-multiply"
            >
                {particles.map((p) => (
                    <div
                        key={p.id}
                        className="absolute rounded-full"
                        style={{
                            width: p.size,
                            height: p.size,
                            backgroundColor: p.color,
                            opacity: p.opacity,
                            filter: `blur(${p.size * 0.6}px)`,
                            willChange: "transform",
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 flex flex-col items-center text-center space-y-4 max-w-4xl px-6 w-full">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="px-3 py-1 rounded bg-rose-500 text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-4 animate-pulse font-sans"
                >
                    Critical Logic Error: Witch Offline
                </motion.div>

                <div className="relative group">
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1, rotate: [0, 10, -10, 0] }}
                        transition={{ delay: 6.5, duration: 2, ease: "backOut" }}
                        className="absolute -top-16 left-1/2 -translate-x-1/2"
                    >
                        <div className="text-4xl text-yellow-500">👑</div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20, filter: "blur(20px)" }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                            textShadow: [
                                "0px 0px 0px rgba(255,26,117,0)",
                                "5px 5px 20px rgba(255,26,117,0.5)",
                                "0px 0px 0px rgba(255,26,117,0)"
                            ]
                        }}
                        transition={{
                            opacity: { delay: 2, duration: 1.5 },
                            y: { delay: 2, duration: 2 },
                            textShadow: { repeat: Infinity, duration: 3 }
                        }}
                        className="text-[25vw] md:text-[20vw] font-serif text-[#1a181b] leading-tight tracking-tighter"
                    >
                        Lisa.
                    </motion.h1>
                </div>

                <div className="space-y-6 pt-2">
                    <motion.p
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 3.5, duration: 1, type: "spring" }}
                        className="text-2xl md:text-5xl font-serif italic text-[#2d2a2e]/90 bg-white/40 backdrop-blur-sm px-4 py-1 rounded-lg"
                    >
                        Primary source of <span className="text-rose-500">beautiful </span> trouble.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 4.5, duration: 1 }}
                        className="text-sm md:text-base font-sans tracking-[0.4em] text-[#2d2a2e]/40 uppercase font-black"
                    >
                        * Currently in soft-girl mode *
                    </motion.p>

                    <div className="space-y-4 pt-4">
                        <motion.p
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 6.0, duration: 1 }}
                            className="text-lg md:text-2xl font-serif text-[#2d2a2e]/70"
                        >
                            The universe is literally holding its breath.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 7.5, duration: 1 }}
                            className="text-base md:text-xl font-serif italic text-[#ff1a75] font-bold"
                        >
                            And your raccoon is filing a formal complaint.
                        </motion.p>
                    </div>
                </div>

                <motion.button
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 9, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{
                        scale: 1.1,
                        rotate: [0, -1, 1, 0],
                        backgroundColor: "#ff1a75",
                        color: "#ffffff",
                    }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleScrollToNext}
                    className="mt-12 px-10 py-5 rounded-full glass-panel text-[#1a181b] font-black font-sans text-sm md:text-base tracking-[0.3em] uppercase transition-all duration-300 border-2 border-rose-500/20"
                >
                    WAKE UP THE WITCH
                </motion.button>
            </div>
        </section>
    );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import confetti from "canvas-confetti";
import Image from "next/image";

export default function FinalCall() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-10%" });
    const [isExploded, setIsExploded] = useState(false);

    useEffect(() => {
        if (isInView && !isExploded) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#ff1a75", "#ffd700", "#00bfff", "#9400d3"]
            });
            setIsExploded(true);
        }
    }, [isInView, isExploded]);

    const lineVariants: any = {
        hidden: { opacity: 0, scale: 0.5, rotate: -5 },
        visible: (i: number) => ({
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: { delay: i * 0.5, duration: 0.8, type: "spring", stiffness: 100 }
        })
    };

    return (
        <section
            id="final-call"
            className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center bg-white p-12 z-10"
        >
            <div className="absolute inset-0 bg-stone-50 mix-blend-multiply opacity-30 z-0 pointer-events-none" />

            <div ref={containerRef} className="relative z-10 w-full max-w-6xl flex flex-col items-center space-y-12 text-center py-20">
                <div className="flex flex-col items-center space-y-4">
                    <motion.h2
                        custom={0}
                        variants={lineVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="text-5xl md:text-8xl font-sans font-black tracking-tighter text-[#1a1a1a]"
                    >
                        Recover fast, <br />
                        <span className="text-[#ff1a75]">IDIOT.</span>
                    </motion.h2>

                    <motion.div
                        custom={1}
                        variants={lineVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="space-y-4 px-4"
                    >
                        <p className="text-2xl md:text-3xl font-serif italic text-black/60 leading-tight">
                            Holi is temporary. <br />
                            <span className="text-black font-black uppercase not-italic tracking-widest text-[#9400d3]">Your menace is permanent.</span>
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    custom={2}
                    variants={lineVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="pt-8 flex flex-col items-center"
                >
                    <h3 className="text-3xl md:text-5xl font-sans font-black text-[#1a1a1a] uppercase italic tracking-[0.2em] leading-tight">
                        Come back and <br />
                        <span className="text-[#ff1a75] underline decoration-8 decoration-black animate-pulse">bully me again.</span>
                    </h3>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 3, duration: 2 }}
                    className="pt-8 space-y-4"
                >
                    <div className="flex items-center space-x-4">
                        <span className="w-12 h-1 bg-[#ff1a75]" />
                        <span className="text-2xl font-black italic text-[#1a1a1a]">Raccoon</span>
                        <span className="w-12 h-1 bg-[#ff1a75]" />
                    </div>
                </motion.div>

                <motion.button
                    onClick={() => {
                        confetti({
                            particleCount: 150,
                            spread: 180,
                            origin: { y: 0.5 },
                            colors: ["#ff1a75", "#ffd700", "#00bfff", "#9400d3"]
                        });
                    }}
                    className="mt-8 group relative p-6 cursor-pointer"
                >
                    <div className="absolute inset-0 bg-[#ff1a75]/10 rounded-full blur-xl group-hover:scale-150 transition-all" />
                    <div className="relative w-20 h-20 group-hover:scale-125 transition-transform duration-300 drop-shadow-lg">
                        <Image
                            src="/raccoon-mascot.png"
                            alt="Final Raccoon"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-1 text-[10px] font-black rounded opacity-0 group-hover:opacity-100 transition-opacity">BOOM!</span>
                </motion.button>
            </div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 4, duration: 2 }}
                className="absolute bottom-8 text-[12px] font-sans text-stone-300 font-black uppercase tracking-[0.8em] text-center w-full px-4 flex items-center justify-center gap-4"
            >
                🧿 See you on the other side of anesthesia. 🧿
            </motion.p>
        </section>
    );
}

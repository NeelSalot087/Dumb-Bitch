"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Chapter3() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-20%" });

    const textVariants: any = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const stampVariants: any = {
        hidden: { opacity: 0, scale: 5, rotate: -45 },
        visible: {
            opacity: 0.9,
            scale: 1,
            rotate: -15,
            transition: {
                delay: 6,
                duration: 0.4,
                type: "spring",
                stiffness: 200,
            }
        }
    };

    return (
        <section
            id="chapter-3"
            className="relative w-full min-h-screen py-40 flex items-center justify-center overflow-hidden bg-[#faf7fb]"
        >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-20 pointer-events-none mix-blend-multiply" />

            <div ref={containerRef} className="relative z-10 w-full max-w-4xl px-8 flex flex-col items-center">
                <motion.div
                    className="w-full space-y-12 bg-white/50 backdrop-blur-xl p-12 rounded-3xl border-2 border-dashed border-[#2d2a2e]/10 shadow-2xl"
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 1.0 } }
                    }}
                >
                    <div className="text-center space-y-4">
                        <motion.p variants={textVariants} className="text-xs md:text-sm font-sans tracking-[0.8em] uppercase text-rose-500 font-bold">
                            Official Legal Summons
                        </motion.p>
                        <motion.h3 variants={textVariants} className="text-4xl md:text-6xl font-serif text-[#1a181b] tracking-tighter">
                            The Court of <span className="underline decoration-wavy decoration-yellow-500">Raccoon</span> <br /> vs <span className="italic text-[#ff1a75]">Productivity</span>
                        </motion.h3>
                    </div>

                    <div className="space-y-8 max-w-2xl mx-auto">
                        <div className="space-y-2 border-l-4 border-rose-500 pl-6">
                            <motion.p variants={textVariants} className="text-sm font-sans uppercase tracking-[0.3em] text-[#2d2a2e]/40">Exhibit A: Coursera.</motion.p>
                            <motion.p variants={textVariants} className="text-xl md:text-2xl font-serif text-[#1a181b]">
                                "I still hate your stupid Coursera, bitch."
                            </motion.p>
                            <motion.p variants={textVariants} className="text-sm italic text-[#2d2a2e]/60">: Submitted as evidence of unnecessary ambition.</motion.p>
                        </div>

                        <div className="space-y-2 border-l-4 border-blue-500 pl-6">
                            <motion.p variants={textVariants} className="text-sm font-sans uppercase tracking-[0.3em] text-[#2d2a2e]/40">Exhibit B: Physical State.</motion.p>
                            <motion.p variants={textVariants} className="text-xl md:text-2xl font-serif text-[#1a181b]">
                                Horizontal. 100% logic efficiency, 0% verticality.
                            </motion.p>
                        </div>

                        <div className="flex items-center space-x-4 pt-6">
                            <motion.div
                                variants={textVariants}
                                className="px-4 py-2 rounded-full border-2 border-rose-500 text-rose-500 font-black text-sm uppercase tracking-widest"
                            >
                                Respectfully.
                            </motion.div>
                            <motion.div
                                variants={textVariants}
                                className="px-4 py-2 rounded-full bg-rose-500 text-white font-black text-sm uppercase tracking-widest"
                            >
                                Disrespectfully.
                            </motion.div>
                        </div>
                    </div>

                    <div className="pt-12 text-center">
                        <motion.p variants={textVariants} className="text-xl md:text-3xl font-serif text-[#1a181b] leading-tight">
                            The Witch is hereby <span className="text-rose-500 font-black">ORDERED</span> to do absolutely nothing.
                        </motion.p>
                    </div>
                </motion.div>

                {/* Case Closed Stamp */}
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={stampVariants}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20"
                >
                    <div className="border-[12px] border-rose-600 text-rose-600 px-12 py-6 rounded-lg opacity-80 backdrop-blur-[2px]">
                        <p className="text-6xl md:text-9xl font-black font-sans tracking-tighter uppercase text-center leading-none">
                            CASE <br /> CLOSED.
                        </p>
                        <div className="text-center text-sm font-serif italic mt-2">Recovery is Non-Negotiable</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Hammer, Gavel, Scale } from "lucide-react";
import { useState } from "react";

export default function CourseraCourt() {
    const [isHit, setIsHit] = useState(false);

    const handleGavel = () => {
        setIsHit(true);
        setTimeout(() => setIsHit(false), 500);
    };

    return (
        <section
            id="coursera-court"
            className="relative w-full min-h-screen py-32 flex flex-col items-center justify-center bg-white overflow-hidden scroll-mt-20"
        >
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] opacity-10 pointer-events-none" />

            {/* Main Court Container */}
            <div className="relative z-10 w-full max-w-6xl px-8 flex flex-col items-center gap-16">

                {/* Header Labels */}
                <div className="flex flex-col items-center text-center gap-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="bg-[#ff1a75] text-white px-6 py-1 rounded-full text-[12px] font-black uppercase tracking-[0.5em] shadow-lg"
                    >
                        Official Verdict
                    </motion.div>


                </div>

                {/* Judge Raccoon & Content Area */}
                <div className="relative w-full flex flex-col md:flex-row items-center justify-between gap-12 bg-white/50 backdrop-blur-sm border-8 border-black p-8 md:p-16 rounded-[4rem] shadow-[20px_20px_0px_#000]">

                    <div className="flex-1 space-y-8 order-2 md:order-1">
                        <div className="space-y-2">
                            <h2 className="text-6xl md:text-9xl font-sans font-black tracking-tighter text-black leading-[0.85] uppercase">
                                NERDFEST <br /> <span className="text-[#ff1a75]">2026</span>
                            </h2>
                        </div>

                        <div className="space-y-6">
                            <p className="text-xl md:text-2xl font-serif italic text-black/60 max-w-md leading-tight">
                                "The court finds Lisa guilty of obsessing over certificates like they're Pokemon cards. <span className="font-black text-black">Cease fire on the quizzes.</span>"
                            </p>

                            <div className="pt-4 border-t-2 border-dashed border-black/20 flex flex-col gap-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-black/40">Sentence:</span>
                                <span className="text-xl font-black uppercase text-[#ff1a75]">100 HOURS OF NO CERTIFICATES</span>
                            </div>
                        </div>
                    </div>

                    {/* Judge Raccoon - Authority & Chaos */}
                    <div className="relative w-full md:w-[450px] flex flex-col items-center order-1 md:order-2">
                        {/* The Bench Backdrop */}
                        <div className="absolute inset-0 bg-black/5 rounded-[4rem] -rotate-3 -z-10" />

                        <motion.div
                            animate={isHit ? {
                                y: [0, -40, 0],
                                rotate: [0, -10, 10, 0],
                                scale: [1, 1.1, 1]
                            } : {}}
                            transition={{ duration: 0.4, type: "spring" }}
                            onClick={handleGavel}
                            className="relative w-full aspect-square cursor-pointer group"
                        >
                            {/* Floating Paint Splatters Layer */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    rotate: [0, 90, 180, 270, 360]
                                }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute -inset-10 pointer-events-none opacity-20"
                            >
                                <div className="absolute top-0 right-0 w-20 h-20 bg-[#ff1a75] rounded-full blur-2xl" />
                                <div className="absolute bottom-10 left-0 w-16 h-16 bg-[#ffd700] rounded-full blur-2xl" />
                            </motion.div>

                            <img
                                src="/judge-raccoon-new.png"
                                alt="Judge Raccoon"
                                className="w-full h-full object-contain relative z-10 drop-shadow-[0_30px_60px_rgba(0,0,0,0.3)] group-hover:brightness-110 transition-all duration-300"
                            />

                            {/* Animated Slander Stamp */}
                            <AnimatePresence>
                                {isHit && (
                                    <motion.div
                                        initial={{ scale: 4, opacity: 0, rotate: -60 }}
                                        animate={{ scale: 1, opacity: 1, rotate: -15 }}
                                        exit={{ scale: 2, opacity: 0 }}
                                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-[15px] border-red-600 text-red-600 px-10 py-6 rounded-[2rem] -rotate-15 pointer-events-none z-30 shadow-[0_0_50px_rgba(220,38,38,0.5)]"
                                    >
                                        <span className="text-8xl font-black font-sans uppercase">NERD!</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                        {/* Interactive Judge Label */}
                        <div className="mt-4 px-8 py-2 bg-black text-white font-black uppercase text-sm tracking-[0.3em] rounded-full rotate-2 shadow-xl border-2 border-white/20">
                            THE HONORABLE CHIEF TAUNTER
                        </div>
                    </div>

                </div>

                {/* Footnote */}
                <div className="flex gap-4 opacity-30 items-center">
                    <div className="h-[2px] w-20 bg-black" />
                    <span className="text-xs font-black uppercase tracking-[0.4em]">Docket #NERD-2026-LI</span>
                    <div className="h-[2px] w-20 bg-black" />
                </div>
            </div>

            <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
                <p className="text-[20vw] font-black text-black leading-none uppercase rotate-90">Slander</p>
            </div>
        </section>
    );
}

"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const FORTUNES = [
    "The Oracle sees it clearly: You will apply for a Nuclear Physics role, get filtered by a bot named 'Kevin', and blame IT sector for it.",
    "The spirits predict: In 48 hours, you will open 12 new Coursera tabs, enroll in 3, complete 0, and tell everyone you're 'upskilling'.",
    "Your future self is calling. She says: 'Put the LinkedIn badge down. You look ridiculous.' Listen to her.",
    "The crystal ball shows: You will try to add 'Surgical Recovery Specialist' to your resume. The Oracle is begging you not to.",
    "Prophecy: Damon Salvatore will walk in and flip the switch on your 'boring patient' era. Actually that's just a fever dream. Still, get up.",
    "The Raccoon has filed a formal prediction: You will attempt a career pivot every 3 days until someone physically confiscates your laptop.",
    "Your aura currently has the frequency of a textbook left out in the rain. Dry off and be a menace again.",
    "The Oracle predicts: You will spend 2 hours designing your 'learning path' and zero hours actually learning. Perfect efficiency.",
    "The spirits see a Coursera certificate in your future. And another one. And six more after that. When does it end, Lisa.",
    "Prophecy unlocked: The Raccoon is applying for YOUR job. He's already more qualified — zero Coursera certs, pure chaos energy.",
    "The crystal ball shows your recovery arc: Day 1 - rest. Day 2 - rest. Day 3 - apply to be a reactor engineer. Okay.",
    "The Oracle detects: You are secretly planning your next roast of the people around you. The spirits approve. That is the real healing.",
    "A vision: You are lying flat, staring at the ceiling, googling 'how to become a sommelier with no wine experience.' Classic Lisa.",
    "The spirits predict you will heal 40% faster the moment you start being annoying again. This is verified science. Raccoon-approved.",
    "Future alert: You will watch all of Vampire Diaries again during recovery and call it 'studying human psychology'. We believe you.",
    "The Oracle sees you attempting to coordinate your entire friend group via color-coded spreadsheets from your hospital bed. Nerd.",
    "Prophecy: The next thing you apply for will involve either: submarines, satellites, or artisanal cheese. We are prepared.",
    "The crystal ball is showing a version of you that is actually napping instead of planning a career pivot. We have never seen her before.",
    "The Raccoon predicts: You will ask 'are you taking notes?' during a casual conversation and wonder why people look scared.",
    "Final verdict from the Oracle: Your surgeon fixed your body. But only YOU can fix the LinkedIn problem. We're rooting for you. Barely.",
];

export default function HoliOracle() {
    const [fortune, setFortune] = useState<string | null>(null);
    const [isShaking, setIsShaking] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    const revealFortune = () => {
        setIsShaking(true);
        setFortune(null);

        // Scroll to the oracle ball so user sees the animation and fortune
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Trigger ball-specific confetti
        const end = Date.now() + 0.5 * 1000;
        const colors = ["#9400d3", "#ff1a75", "#ffd700"];

        (function frame() {
            confetti({
                particleCount: 2,
                angle: 60,
                spread: 30,
                origin: { x: 0.45, y: 0.5 },
                colors: colors,
                zIndex: 50
            });
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 30,
                origin: { x: 0.55, y: 0.5 },
                colors: colors,
                zIndex: 50
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());

        // After animation, set random fortune
        setTimeout(() => {
            const randomFortune = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
            setFortune(randomFortune);
            setIsShaking(false);

            // Massive burst on reveal
            confetti({
                particleCount: 40,
                spread: 70,
                origin: { y: 0.5 },
                colors: ["#9400d3", "#ff1a75", "#ffd700"],
                shapes: ['circle'],
                scalar: 1.2
            });
        }, 1000);
    };

    return (
        <section
            ref={sectionRef}
            id="oracle"
            className="relative w-full min-h-screen py-20 flex flex-col items-center justify-center bg-[#faf7fb] overflow-hidden"
        >
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#9400d3]/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 w-full max-w-4xl px-8 flex flex-col items-center gap-8 text-center">
                <div className="space-y-4">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-black text-[#9400d3] px-6 py-1 rounded-full text-xs font-black uppercase tracking-[0.5em] inline-block shadow-lg">
                        Mystical Insight
                    </motion.div>
                    <h2 className="text-4xl md:text-7xl font-sans font-black tracking-tighter text-[#1a1a1a]">
                        THE <span className="text-[#9400d3]">HOLI</span> <br /> ORACLE
                    </h2>
                    <p className="text-lg font-serif italic text-black/50">Click the ball to reveal your boring nerd future. 🧿</p>
                </div>

                {/* The Crystal Ball Container - Elevated for visibility */}
                <div className="relative flex flex-col items-center group">
                    <div
                        className="relative cursor-pointer"
                        onClick={revealFortune}
                    >
                        <motion.div
                            animate={isShaking ? {
                                x: [0, -15, 15, -15, 15, -10, 10, 0],
                                y: [0, 8, -8, 8, -8, 5, -5, 0],
                                scale: [1, 1.1, 1, 1.1, 1]
                            } : {}}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            className="relative w-56 h-56 md:w-72 md:h-72"
                        >
                            {/* Inner Glow/Liquid */}
                            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#9400d3] via-[#ff1a75] to-[#ffd700] p-1 animate-spin-slow">
                                <div className="w-full h-full rounded-full bg-white/20 backdrop-blur-md" />
                            </div>

                            {/* Glass Surface */}
                            <div className="absolute inset-0 rounded-full border-8 border-black shadow-[inset_0_0_60px_rgba(148,0,211,0.5)] bg-white/10 backdrop-blur-sm overflow-hidden">
                                <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/40 blur-3xl rounded-full" />
                                <div className="absolute bottom-10 right-10 w-20 h-20 bg-black/10 blur-xl rounded-full" />

                                {isShaking && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
                                        className="absolute inset-0 bg-white mix-blend-overlay"
                                    />
                                )}
                            </div>

                            {/* Base */}
                            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-44 h-10 bg-black rounded-[2rem] shadow-xl flex items-center justify-center">
                                <div className="w-36 h-1.5 bg-white/10 rounded-full" />
                            </div>
                        </motion.div>
                    </div>

                    {/* Sparkles */}
                    <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-[#ffd700]/10 blur-[80px] rounded-full -z-10 group-hover:bg-[#9400d3]/20 transition-colors"
                    />
                </div>

                {/* Prediction Display - Fixed height to prevent Layout Shift */}
                <div className="min-h-[140px] w-full max-w-2xl flex items-center justify-center mt-4">
                    <AnimatePresence mode="wait">
                        {fortune && !isShaking && (
                            <motion.div
                                key={fortune}
                                initial={{ opacity: 0, scale: 0.5, y: -20, rotate: -5 }}
                                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                                exit={{ opacity: 0, scale: 1.2, y: 20 }}
                                transition={{ type: "spring", damping: 12, stiffness: 200 }}
                                className="p-8 bg-white border-4 border-black rounded-[2.5rem] shadow-[12px_12px_0px_#9400d3] relative"
                            >
                                <div className="absolute -top-[16px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[16px] border-b-black" />
                                <p className="text-xl md:text-3xl font-serif italic font-black text-[#1a1a1a] leading-tight tracking-tight">
                                    “{fortune}”
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="absolute bottom-10 left-10 opacity-5 pointer-events-none select-none">
                <p className="text-[15vw] font-black text-black leading-none uppercase rotate-90">Oracle</p>
            </div>
        </section>
    );
}

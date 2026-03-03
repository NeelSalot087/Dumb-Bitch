"use client";

import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import confetti from "canvas-confetti";
import { BatteryCharging, Zap, Heart } from "lucide-react";

export default function EnergyInfusion() {
    const [progress, setProgress] = useState(0);
    const [isCharging, setIsCharging] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const controls = useAnimation();
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const startCharging = () => {
        if (isComplete) return;
        setIsCharging(true);
        timerRef.current = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    handleComplete();
                    return 100;
                }
                return prev + 1.5;
            });
        }, 30);
    };

    const stopCharging = () => {
        setIsCharging(false);
        if (timerRef.current) clearInterval(timerRef.current);
        if (!isComplete) {
            // Slowly drain if they let go
            timerRef.current = setInterval(() => {
                setProgress(prev => {
                    if (prev <= 0) {
                        if (timerRef.current) clearInterval(timerRef.current);
                        return 0;
                    }
                    return prev - 2;
                });
            }, 50);
        }
    };

    const handleComplete = () => {
        setIsComplete(true);
        setIsCharging(false);
        if (timerRef.current) clearInterval(timerRef.current);

        // Massive Cinematic Burst
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        // Final huge pop
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#ff1a75', '#ffd700', '#32cd32', '#9400d3']
        });
    };

    return (
        <section id="energy-infusion" className="relative w-full min-h-screen py-40 flex flex-col items-center justify-center bg-white overflow-hidden">
            {/* Ambient Pulse Background */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-b from-[#ff1a75]/10 via-transparent to-[#9400d3]/10"
            />

            <div className="relative z-10 w-full max-w-4xl px-8 flex flex-col items-center gap-12 text-center">
                <div className="space-y-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="bg-[#32cd32] text-white px-6 py-1 rounded-full text-xs font-black uppercase tracking-[0.5em] inline-block shadow-lg"
                    >
                        Emergency Protocol
                    </motion.div>
                    <h2 className="text-5xl md:text-8xl font-sans font-black tracking-tighter text-[#1a1a1a] leading-none">
                        SPARKLE <br /> <span className="text-[#32cd32]">INFUSION</span>
                    </h2>
                    <p className="text-xl font-serif italic text-black/50 max-w-xl mx-auto">
                        Surgery tried to steal your energy, but it forgot who the Witch is. <br />
                        <span className="font-bold text-black/80">Hold the core to reclaim your spark.</span>
                    </p>
                </div>

                {/* The Charging Core */}
                <div className="relative flex items-center justify-center">
                    <AnimatePresence>
                        {isComplete && (
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1.5, opacity: 1 }}
                                className="absolute inset-0 bg-[#ffd700] blur-[100px] rounded-full -z-10"
                            />
                        )}
                    </AnimatePresence>

                    <motion.button
                        onMouseDown={startCharging}
                        onMouseUp={stopCharging}
                        onTouchStart={startCharging}
                        onTouchEnd={stopCharging}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        animate={isCharging ? {
                            scale: [1, 1.1, 1],
                            rotate: [0, 2, -2, 0]
                        } : {}}
                        transition={{ duration: 0.2, repeat: Infinity }}
                        className={`relative w-64 h-64 md:w-80 md:h-80 rounded-full flex flex-col items-center justify-center transition-all duration-500 border-8 ${isComplete ? 'bg-[#ffd700] border-black text-black' : isCharging ? 'bg-black border-[#32cd32] text-white' : 'bg-white border-black text-black'} shadow-[20px_20px_0px_rgba(0,0,0,0.1)]`}
                    >
                        <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
                            <motion.div
                                className="absolute bottom-0 left-0 w-full bg-[#32cd32]"
                                animate={{ height: `${progress}%` }}
                                transition={{ type: "spring", damping: 20 }}
                            />
                        </div>

                        <div className="relative z-20 flex flex-col items-center space-y-4 select-none">
                            {isComplete ? (
                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                                    <Heart size={80} fill="currentColor" />
                                </motion.div>
                            ) : (
                                <>
                                    <Zap size={64} className={isCharging ? "animate-pulse" : ""} fill={isCharging ? "currentColor" : "none"} />
                                    <p className="text-4xl font-black font-sans leading-none">{Math.floor(progress)}%</p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em]">Hold to Infuse</p>
                                </>
                            )}
                        </div>
                    </motion.button>

                    {/* Orbiting Particles */}
                    <AnimatePresence>
                        {isCharging && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-[-40px] pointer-events-none"
                            >
                                {[...Array(6)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{
                                            rotate: 360,
                                            scale: [1, 1.5, 1],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            delay: i * 0.3,
                                            ease: "linear"
                                        }}
                                        className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-[#ff1a75]"
                                        style={{ marginLeft: -8, marginTop: -8, transformOrigin: '120px 120px' }}
                                    />
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <AnimatePresence>
                    {isComplete && (
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="bg-black text-white p-10 rounded-[3rem] shadow-[20px_20px_0px_#ffd700] border-4 border-black"
                        >
                            <h3 className="text-2xl md:text-5xl font-serif italic font-black leading-tight text-[#ffd700]">
                                “CRITICAL CHARGE COMPLETE. <br /> THE WITCH IS BACK.”
                            </h3>
                            <p className="mt-4 text-xs font-black uppercase tracking-[0.4em] opacity-60">
                                Energy Siphoned from Raccoon Stash. You are now 100% Chaos. 🧿
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none select-none">
                <p className="text-[25vw] font-black text-black leading-none uppercase -rotate-90">RECHARGE</p>
            </div>
        </section>
    );
}

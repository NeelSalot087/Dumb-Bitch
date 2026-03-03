"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import confetti from "canvas-confetti";
import Image from "next/image";

export default function WakeUpCall() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-10%" });
    const [isVampireMode, setIsVampireMode] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

    // Init audio on mount
    useEffect(() => {
        const audio = new Audio('/dracula.mp3.mp3');
        audio.loop = true;
        audio.volume = 0;
        audioRef.current = audio;
        return () => {
            audio.pause();
            audio.src = '';
        };
    }, []);

    // Sync with body class for global effects
    useEffect(() => {
        if (isVampireMode) {
            document.body.classList.add('vampire-active');
        } else {
            document.body.classList.remove('vampire-active');
        }
        return () => document.body.classList.remove('vampire-active');
    }, [isVampireMode]);

    const handleAwakening = () => {
        const nextMode = !isVampireMode;
        setIsVampireMode(nextMode);

        if (nextMode) {
            // 1. Blood Splatter Confetti
            const colors = ["#8b0000", "#ff0000", "#480607", "#000000"];
            const duration = 6 * 1000;
            const animationEnd = Date.now() + duration;

            const interval: any = setInterval(function () {
                const timeLeft = animationEnd - Date.now();
                if (timeLeft <= 0) return clearInterval(interval);

                confetti({
                    particleCount: 20,
                    startVelocity: 40,
                    spread: 360,
                    origin: { x: Math.random(), y: Math.random() - 0.2 },
                    colors: colors,
                    shapes: ['circle'],
                    gravity: 2.5,
                    scalar: 3,
                    ticks: 200
                });
            }, 200);

            // 2. Powerful Screen Shake
            document.body.classList.add('shake-it');
            setTimeout(() => {
                document.body.classList.remove('shake-it');
            }, 3000);

            // 3. Fade Dracula song in
            if (audioRef.current) {
                if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
                audioRef.current.currentTime = 0;
                audioRef.current.volume = 0;
                audioRef.current.play().catch(() => { });
                fadeIntervalRef.current = setInterval(() => {
                    if (audioRef.current && audioRef.current.volume < 0.019) {
                        audioRef.current.volume = Math.min(0.02, audioRef.current.volume + 0.005);
                    } else {
                        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
                    }
                }, 50);
            }
        } else {
            // Fade out the song
            if (audioRef.current && !audioRef.current.paused) {
                if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
                fadeIntervalRef.current = setInterval(() => {
                    if (audioRef.current && audioRef.current.volume > 0.01) {
                        audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.03);
                    } else {
                        audioRef.current?.pause();
                        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
                    }
                }, 50);
            }
        }
    };

    return (
        <section
            id="vampire-awakening"
            className={`relative w-full min-h-screen py-40 flex flex-col items-center justify-center transition-all duration-1000 overflow-hidden ${isVampireMode ? 'bg-[#000]' : 'bg-[#0f0f0f]'}`}
        >
            {/* Removed the extra local texture to clean up the Look */}

            {/* Dark Energy Pulse */}
            <AnimatePresence>
                {isVampireMode && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.3, scale: 1.5 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-radial-gradient from-[#8b0000] to-transparent rounded-full pointer-events-none z-0"
                    />
                )}
            </AnimatePresence>

            <div ref={containerRef} className="relative z-10 w-full max-w-6xl px-8 flex flex-col lg:flex-row items-center justify-between gap-16">

                {/* Image Side (Fierce Dark Figure) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1.5, type: "spring" }}
                    className="relative w-full max-w-md aspect-[3/4.5] group"
                >
                    {/* Glowing Aura behind figure */}
                    <div className={`absolute -inset-10 rounded-[4rem] transition-all duration-2000 blur-[80px] ${isVampireMode ? 'bg-[#ff0000]/30' : 'bg-white/5'}`} />

                    <div className={`relative w-full h-full rounded-[2rem] border-8 transition-all duration-2000 ${isVampireMode ? 'border-[#8b0000] shadow-[0_0_100px_rgba(139,0,0,0.5)]' : 'border-white/10'} overflow-hidden`}>
                        <Image
                            src="/dark_vampire_silhouette_tvd_1772509031567.png"
                            alt="The Dark Salvatore Profile"
                            fill
                            className={`object-cover transition-all duration-[2000ms] ${isVampireMode ? 'scale-110 brightness-110 saturate-150' : 'scale-100 brightness-[0.8] saturate-50'}`}
                            priority
                        />

                        {/* Dramatic Red Vignette when active */}
                        <div className={`absolute inset-0 bg-gradient-to-t from-black via-transparent to-[#8b0000]/10 transition-opacity duration-1000 ${isVampireMode ? 'opacity-100' : 'opacity-0'}`} />
                    </div>

                    {/* Red Eye Glow - Fierce Detail */}
                    {isVampireMode && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0.5, 1] }}
                            transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                            className="absolute top-[34%] left-[44%] w-3 h-3 bg-red-600 rounded-full blur-[3px] shadow-[0_0_20px_#ff0000] z-20"
                        />
                    )}
                </motion.div>

                {/* Text Side */}
                <div className="flex-1 space-y-12 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.5, type: "spring" }}
                    >
                        <h2 className={`text-4xl md:text-8xl font-sans font-black uppercase tracking-tighter leading-[0.85] transition-all duration-1000 ${isVampireMode ? 'text-[#ff0000]' : 'text-white/40'}`}>
                            {isVampireMode ? "NO MORE " : "ARE YOU "} <br />
                            <span className={`text-6xl md:text-[11rem] transition-all duration-[1000ms] ${isVampireMode ? 'text-white tracking-widest pl-2' : 'text-white/20 tracking-normal'} italic font-serif leading-none block`}>
                                {isVampireMode ? "HUMANITY." : "LIMITS?"}
                            </span>
                        </h2>
                    </motion.div>

                    <div className="space-y-8">
                        <AnimatePresence mode="wait">
                            {!isVampireMode ? (
                                <motion.p
                                    key="human"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="text-xl md:text-2xl font-serif text-white/50 italic leading-relaxed"
                                >
                                    "I’ve watched you run this human routine long enough. <br />
                                    It's time to admit you miss the violence. <br />
                                    The mayhem. The kicks. Me."
                                </motion.p>
                            ) : (
                                <motion.p
                                    key="vampire"
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className="text-2xl md:text-4xl font-sans font-black text-white uppercase leading-tight drop-shadow-2xl"
                                >
                                    "THAT'S THE SPIRIT, LISA. <br />
                                    FLIP THE SWITCH. <br />
                                    I GENUINELY MISS YOU <span className="text-[#ff0000] underline decoration-double">KICKING</span> ME. <br />
                                    COME BACK AND BE THE VILLAIN."
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="pt-8">
                        <motion.button
                            onClick={handleAwakening}
                            whileHover={{ scale: 1.1, boxShadow: isVampireMode ? "0 0 70px rgba(255,0,0,0.6)" : "0 0 30px rgba(255,255,255,0.1)" }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-16 py-8 border-4 font-black text-3xl uppercase tracking-[0.5em] transition-all duration-700 rounded-full ${isVampireMode ? 'bg-[#ff0000] border-white text-white rotate-2 shadow-[0_0_50px_rgba(255,0,0,0.5)]' : 'bg-transparent border-white/40 text-white/40 shadow-none'}`}
                        >
                            {isVampireMode ? "RIPPER ACTIVE" : "FLIP THE SWITCH"}
                        </motion.button>

                        {isVampireMode && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                onClick={() => setIsVampireMode(false)}
                                className="mt-8 text-white/20 text-[10px] uppercase font-black tracking-widest cursor-pointer hover:text-white transition-colors"
                            >
                                [ Recover Humanity ]
                            </motion.p>
                        )}
                    </div>
                </div>
            </div>

            {/* Blood Overlay Effects */}
            {isVampireMode && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.4, 0.2] }}
                        className="absolute inset-0 bg-gradient-to-tr from-[#8b0000]/60 via-transparent to-[#000]/90 pointer-events-none mix-blend-multiply z-20"
                    />
                    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#ff0000]/20 to-transparent pointer-events-none animate-pulse" />
                </>
            )}
        </section>
    );
}

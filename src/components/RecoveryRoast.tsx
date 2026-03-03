"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const ROASTS = [
    "Typical side character behavior. Go sleep.",
    "Is this your dramatic villain origin story? It's boring.",
    "My 99+ notifications are more interesting than your recovery progress.",
    "I've seen slower Wi-Fi than your healing speed. Pick it up.",
    "Stop whining and start sassing. You're losing your edge.",
    "Your Coursera certificates aren't going to save you here, witch.",
    "Recover fast or I'm claiming your territory as the superior chaos distributor.",
    "Wait, are you still in bed? I thought you were just really quiet.",
    "I'd offer sympathy, but my contract only covers sarcasm and paint-splattering.",
    "Is that anesthesia talking, or are you normally this dramatic? 🧿"
];

export default function RecoveryRoast() {
    const [inputValue, setInputValue] = useState("");
    const [roast, setRoast] = useState<string | null>(null);
    const [isThinking, setIsThinking] = useState(false);

    const generateRoast = () => {
        if (!inputValue.trim()) return;
        setIsThinking(true);
        setRoast(null);

        setTimeout(() => {
            const randomRoast = ROASTS[Math.floor(Math.random() * ROASTS.length)];
            setRoast(randomRoast);
            setIsThinking(false);
            setInputValue("");
        }, 1500);
    };

    return (
        <section id="recovery-roast" className="relative w-full min-h-screen py-40 flex flex-col items-center justify-center bg-[#fdf6f9] border-y-8 border-black z-10">
            <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl z-0 pointer-events-none" />

            <div className="relative z-10 w-full max-w-4xl px-8 flex flex-col items-center gap-12 text-center">
                <div className="space-y-4">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-black text-[#ff1a75] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.5em] inline-block">
                        AI Roast Engine v2.0
                    </motion.div>
                    <h2 className="text-4xl md:text-7xl font-sans font-black tracking-tighter text-[#1a1a1a]">
                        VENT TO <br /> THE RACCOON
                    </h2>
                    <p className="text-xl font-serif italic text-black/50">Tell him how much it sucks. He won't care.</p>
                </div>

                <div className="w-full flex flex-col md:flex-row gap-4 items-stretch">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Say something to the raccoon..."
                        className="flex-1 px-8 py-6 rounded-3xl border-4 border-black text-xl font-sans font-bold focus:outline-none focus:ring-4 focus:ring-[#ff1a75]/20 placeholder:text-black/20 bg-white shadow-[8px_8px_0px_#000] transition-all"
                        onKeyDown={(e) => e.key === 'Enter' && generateRoast()}
                    />
                    <motion.button
                        whileHover={{ scale: 1.05, rotate: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={generateRoast}
                        disabled={isThinking}
                        className="px-10 py-6 bg-[#ff1a75] text-white rounded-3xl font-black text-2xl uppercase tracking-widest border-4 border-black shadow-[8px_8px_0px_#000] hover:shadow-none translate-x-[4px] translate-y-[4px] hover:translate-x-[0px] hover:translate-y-[0px] transition-all disabled:opacity-50"
                    >
                        {isThinking ? "Thinking..." : "ROAST ME"}
                    </motion.button>
                </div>

                <div className="relative w-full min-h-[300px] flex flex-col items-center justify-center p-12 bg-white border-8 border-black rounded-[3rem] shadow-[20px_20px_0px_rgba(255,26,117,1)] overflow-hidden">
                    <div className="absolute top-0 inset-0 bg-[#ff1a75]/5 z-0" />

                    <AnimatePresence mode="wait">
                        {isThinking ? (
                            <motion.div
                                key="thinking"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.2 }}
                                className="flex flex-col items-center gap-6 z-10"
                            >
                                <div className="relative w-24 h-24 md:w-32 md:h-32 animate-bounce-slow">
                                    <Image src="/mischievous-raccoon.png" alt="Thinking" fill className="object-contain mix-blend-multiply" />
                                </div>
                                <p className="text-xs font-black uppercase tracking-[0.4em] text-black/40">Analyzing your weakness...</p>
                            </motion.div>
                        ) : roast ? (
                            <motion.div
                                key="roast"
                                initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
                                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                className="flex flex-col items-center gap-8 z-10"
                            >
                                <div className="flex flex-col md:flex-row items-center gap-8">
                                    <div className="relative w-24 h-24 md:w-32 md:h-32 shrink-0">
                                        <Image src="/mischievous-raccoon.png" alt="Roasting" fill className="object-contain mix-blend-multiply" />
                                    </div>
                                    <h3 className="text-2xl md:text-5xl font-mono font-black text-black leading-tight tracking-tight italic">
                                        “{roast}”
                                    </h3>
                                </div>
                                <div className="flex gap-2">
                                    {[1, 2, 3].map(i => <div key={i} className="w-2 h-2 rounded-full bg-[#ff1a75]" />)}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.p key="empty" className="text-black/20 text-xs font-black uppercase tracking-[1em] z-10">Waiting for your complaint</motion.p>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="absolute bottom-10 left-10 opacity-10 pointer-events-none select-none">
                <p className="text-[15vw] font-black text-black leading-none uppercase">ROAST</p>
            </div>
        </section>
    );
}

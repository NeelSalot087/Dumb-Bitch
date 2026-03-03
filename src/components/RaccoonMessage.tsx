"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";

export default function RaccoonMessage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-10%" });
    const [displayedText, setDisplayedText] = useState("");
    const fullText = "Listen witch. You’re allowed to be tired. Your madness is still pending. And I want daily bullying back once you recover.";

    useEffect(() => {
        if (isInView) {
            let i = 0;
            const interval = setInterval(() => {
                setDisplayedText(fullText.slice(0, i));
                i++;
                if (i > fullText.length) clearInterval(interval);
            }, 50);
            return () => clearInterval(interval);
        }
    }, [isInView]);

    return (
        <section
            id="raccoon-message"
            className="relative w-full min-h-screen flex flex-col items-center justify-center bg-white p-12 overflow-hidden z-10 border-y-8 border-black shadow-inner"
        >
            <div ref={containerRef} className="relative z-10 w-full max-w-6xl flex flex-col lg:flex-row items-center gap-16 py-32 justify-center">
                {/* Raccoon Character */}
                <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ duration: 1.2, type: "spring", damping: 12 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative cursor-pointer group shrink-0"
                >
                    <div className="w-64 h-64 md:w-96 md:h-96 relative drop-shadow-[0_20px_50px_#ff1a7533] bg-[#fff] rounded-full p-4 border-4 border-dashed border-black/10">
                        <Image
                            src="/mischievous-raccoon.png"
                            alt="Mischievous Raccoon"
                            fill
                            className="object-contain mix-blend-multiply"
                        />
                    </div>
                    <div className="absolute -bottom-4 right-10 bg-[#ffd700] text-black px-4 py-1 text-xs font-black uppercase rotate-[-3deg] border-2 border-black animate-pulse">
                        Chief Taunter
                    </div>
                </motion.div>

                {/* Typewriter Text Box */}
                <div className="flex-1 flex flex-col justify-center space-y-8 bg-black p-10 md:p-14 rounded-[3rem] border-8 border-[#ff1a75] shadow-[20px_20px_0px_#000] relative">
                    {/* Speech bubble arrow - improved design */}
                    <div className="hidden lg:block absolute left-0 top-1/2 -translate-x-[40px] -translate-y-1/2 w-0 h-0 border-t-[30px] border-t-transparent border-b-[30px] border-b-transparent border-r-[40px] border-r-black" />

                    <motion.div
                        className="text-2xl md:text-5xl font-mono font-bold text-white leading-[1.3] break-words tracking-tighter"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <span className="text-[#ff1a75]">&gt; </span>
                        {displayedText}
                        <span className="animate-pulse inline-block w-4 h-[1em] bg-[#ff1a75] ml-2 align-middle"></span>
                    </motion.div>

                    <div className="flex justify-between items-center opacity-30 text-[10px] font-black uppercase tracking-[0.5em] text-white/50 pt-8 border-t border-white/20">
                        <span>Status: 100% Sarcasm</span>
                        <span>Terminal: Witch-OS v0.1</span>
                    </div>
                </div>
            </div>

            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-black text-black/[0.04] pointer-events-none z-0 rotate-12 uppercase select-none"
            >
                Confess
            </motion.div>
        </section>
    );
}

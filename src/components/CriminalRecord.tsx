"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const CHARGES = [
    { title: "Abandoning Holi 2026", color: "#ff1a75", emoji: "🎨", details: "Missed the wildest day of the year for 'surgery'. Poor excuse." },
    { title: "Choosing anesthesia over rang", color: "#00bfff", emoji: "💊", details: "Preferring medical sleep over playing with colors. SUSPECT BEHAVIOR." },
    { title: "Acting tired like normal humans", color: "#ffd700", emoji: "🥱", details: "Menace distributors are supposed to have infinite energy. Penalty: 100 more roasts." },
    { title: "Forgetting she is certified mayhem royalty", color: "#9400d3", emoji: "👑", details: "Identity crisis in progress. We need to restore her crown immediately." }
];

function TradingCard({ charge, index, isInView, isVampire }: { charge: any; index: number; isInView: boolean; isVampire: boolean }) {
    const [stamped, setStamped] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left) / rect.width - 0.5);
        y.set((event.clientY - rect.top) / rect.height - 0.5);
    };

    const cardBg = isVampire ? '#0f0f0f' : '#ffffff';
    const titleColor = isVampire ? '#ffffff' : '#1a1a1a';
    const detailColor = isVampire ? 'rgba(255,220,220,0.5)' : 'rgba(0,0,0,0.4)';
    const borderColor = isVampire ? charge.color + '80' : '#000000';

    return (
        <motion.div
            initial={{ y: 120, opacity: 0, rotateY: index % 2 === 0 ? -20 : 20 }}
            animate={isInView ? { y: 0, opacity: 1, rotateY: 0 } : {}}
            transition={{ delay: index * 0.15 + 0.3, duration: 0.9, type: "spring", stiffness: 70 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); }}
            onClick={() => setStamped(s => !s)}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="group relative w-full md:w-64 aspect-[3/4.5] rounded-[2rem] cursor-crosshair select-none"
        >
            {/* Card Body */}
            <div
                className="absolute inset-0 rounded-[2rem] flex flex-col overflow-hidden"
                style={{
                    backgroundColor: cardBg,
                    border: `3px solid ${borderColor}`,
                    boxShadow: isVampire
                        ? `12px 12px 0px rgba(0,0,0,0.8), 0 0 30px ${charge.color}30`
                        : `12px 12px 0px #000`,
                }}
            >
                {/* Colored Header Band */}
                <div className="w-full h-2 shrink-0" style={{ backgroundColor: charge.color }} />

                {/* Dot indicators */}
                <div className="flex gap-1.5 px-4 pt-3 pb-1">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="w-2 h-2 rounded-full opacity-70" style={{ backgroundColor: charge.color }} />
                    ))}
                </div>

                {/* Content */}
                <div className="flex flex-col items-center flex-1 justify-center px-6 gap-5" style={{ transform: "translateZ(40px)" }}>
                    {/* Emoji Badge */}
                    <div
                        className="w-20 h-20 rounded-full flex items-center justify-center text-5xl group-hover:scale-110 transition-transform duration-500 shadow-lg"
                        style={{ backgroundColor: charge.color + '20', border: `2px solid ${charge.color}40` }}
                    >
                        {charge.emoji}
                    </div>

                    <h3
                        className="text-lg md:text-xl font-sans font-extrabold tracking-tight leading-tight text-center uppercase"
                        style={{ color: titleColor }}
                    >
                        {charge.title}
                    </h3>
                </div>

                {/* Details Footer */}
                <div
                    className="px-5 py-4 border-t border-dashed"
                    style={{ borderColor: isVampire ? 'rgba(255,0,0,0.15)' : 'rgba(0,0,0,0.08)' }}
                >
                    <p
                        className="text-[10px] font-black uppercase leading-snug tracking-widest italic text-center"
                        style={{ color: detailColor }}
                    >
                        {charge.details}
                    </p>
                </div>
            </div>

            {/* GUILTY Stamp — click to toggle */}
            <AnimatePresence>
                {stamped && (
                    <motion.div
                        initial={{ scale: 3, opacity: 0, rotate: -30 }}
                        animate={{ scale: 1, opacity: 1, rotate: -15 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                        style={{ transform: "translateZ(70px)" }}
                    >
                        <div
                            className="px-5 py-3 rounded-2xl"
                            style={{
                                border: `6px solid ${charge.color}`,
                                color: charge.color,
                                backgroundColor: isVampire ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.5)',
                                backdropFilter: 'blur(4px)',
                                boxShadow: `0 0 30px ${charge.color}60`
                            }}
                        >
                            <p className="text-4xl font-black font-sans uppercase leading-none">GUILTY</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hover Glint */}
            <div
                className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ transform: "translateZ(80px)" }}
            />
        </motion.div>
    );
}

export default function CriminalRecord() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-10%" });
    const [isVampire, setIsVampire] = useState(false);

    useEffect(() => {
        const observer = new MutationObserver(() => {
            setIsVampire(document.body.classList.contains('vampire-active'));
        });
        observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="criminal-record"
            className="relative w-full min-h-screen py-32 flex flex-col items-center justify-center overflow-hidden"
            style={{ backgroundColor: isVampire ? '#000000' : '#faf7fb' }}
        >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] opacity-10 pointer-events-none" />

            <div ref={containerRef} className="relative z-10 w-full max-w-7xl px-8 flex flex-col items-center space-y-16">
                <motion.div
                    className="text-center"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.8, type: "spring" }}
                >
                    <div className="bg-[#ff1a75] text-white px-6 py-1 rounded-full text-[12px] font-black uppercase tracking-[0.5em] mb-4 inline-block shadow-lg">
                        Lisa's Sin Bin
                    </div>
                    <h2
                        className="text-5xl md:text-9xl font-sans font-black tracking-tighter"
                        style={{ color: isVampire ? '#cc2200' : '#1a1a1a', textShadow: isVampire ? '0 0 40px rgba(200,0,0,0.4)' : 'none' }}
                    >
                        HOLI CRIMINAL <br /> RECORD
                    </h2>
                </motion.div>

                <p className="text-center font-serif italic opacity-50 -mt-8" style={{ color: isVampire ? '#e8ddd8' : '#1a1a1a' }}>
                    Click a card to stamp it guilty 👆
                </p>

                <div className="flex flex-wrap items-center justify-center gap-10 w-full perspective-[1000px]">
                    {CHARGES.map((charge, i) => (
                        <TradingCard key={i} charge={charge} index={i} isInView={isInView} isVampire={isVampire} />
                    ))}
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: isVampire ? 0.02 : 0.05 } : {}}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-black pointer-events-none z-0 rotate-12 uppercase select-none"
                style={{ color: isVampire ? '#ff0000' : '#000000' }}
            >
                BUSTED
            </motion.div>
        </section>
    );
}

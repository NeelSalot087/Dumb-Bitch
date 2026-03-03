"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Pill, FlaskConical, Stethoscope, Scissors } from "lucide-react";

const PILLS = [
    { name: "Liquid Sarcasm (500mg)", icon: FlaskConical, color: "#ff1a75", desc: "Take every time someone asks 'Are you feeling better?'" },
    { name: "Weaponized Sparkles", icon: Pill, color: "#ffd700", desc: "Apply liberally to any situation requiring a dramatic exit." },
    { name: "Pure Disaster Dust", icon: Pill, color: "#32cd32", desc: "Sniff once a day to maintain certified witch status." },
    { name: "Surgical Precision Sassing", icon: Scissors, color: "#9400d3", desc: "Guaranteed to silence annoying productivity enthusiasts." },
    { name: "Brain Fog Remover", icon: Stethoscope, color: "#00bfff", desc: "Contains 99% sarcasm, 1% caffeine." },
    { name: "Bullying Fuel (MAX)", icon: Pill, color: "#ff8c00", desc: "Double the dosage until daily raccoon bullying resumes." }
];

export default function PharmacyOfChaos() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-10%" });

    return (
        <section
            id="pharmacy-of-chaos"
            className="relative w-full min-h-screen py-40 flex flex-col items-center justify-center bg-white overflow-hidden z-10"
        >
            <div ref={containerRef} className="relative z-10 w-full max-w-6xl px-8 flex flex-col items-center gap-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1 }}
                    className="text-center"
                >
                    <motion.div className="bg-black text-[#ffd700] px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.5em] mb-4 inline-block">
                        Emergency Prescription
                    </motion.div>
                    <h2 className="text-5xl md:text-8xl font-sans font-black tracking-tighter text-[#1a1a1a]">
                        PHARMACY <br /> OF MAYHEM
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                    {PILLS.map((pill, i) => (
                        <motion.div
                            key={pill.name}
                            initial={{ opacity: 0, y: 50, rotate: i % 2 === 0 ? -2 : 2 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.1 + 0.5, duration: 1, type: "spring" }}
                            whileHover={{ scale: 1.05, rotate: 0 }}
                            className="group relative p-8 bg-[#faf7fb] border-4 border-black rounded-[2rem] shadow-[8px_8px_0px_#000] hover:shadow-[12px_12px_0px_rgba(255,26,117,0.5)] transition-all cursor-pointer"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div
                                    className="p-4 rounded-2xl border-2 border-black"
                                    style={{ backgroundColor: `${pill.color}20` }}
                                >
                                    <pill.icon size={32} style={{ color: pill.color }} />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-black/30">RX NO: {i + 101}</span>
                            </div>

                            <h3 className="text-2xl font-black text-black mb-2 group-hover:text-[#ff1a75] transition-colors">
                                {pill.name}
                            </h3>
                            <p className="text-sm font-serif italic text-black/60 leading-relaxed mb-6">
                                {pill.desc}
                            </p>

                            <div className="flex space-x-2">
                                {[1, 2, 3].map(dot => (
                                    <div key={dot} className="w-2 h-2 rounded-full bg-black/10" />
                                ))}
                            </div>

                            {/* Hover reveal overlay */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                className="absolute inset-0 bg-[#ff1a75]/10 rounded-[2rem] pointer-events-none"
                            />
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="flex items-center space-x-4 bg-stone-100 px-6 py-3 rounded-full border-2 border-black"
                >
                    <span className="text-xs font-black uppercase text-black italic">Take all at once for maximum bullying potential.</span>
                </motion.div>
            </div>

            <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[40vw] font-black text-black/[0.02] pointer-events-none select-none z-0">
                DRUGS
            </div>
        </section>
    );
}

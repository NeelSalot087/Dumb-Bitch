"use client";

import { motion } from "framer-motion";

export default function Chapter5() {
    const containerVariants: any = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 1.0,
            },
        },
    };

    const lineVariants: any = {
        hidden: { opacity: 0, scale: 0.8, rotate: -3 },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: { duration: 0.8, ease: "backOut" }
        }
    };

    const schedule = [
        { time: "09:00 AM", activity: "Morning Sarcasm (Mandatory)" },
        { time: "12:00 PM", activity: "High-Caliber Roast session" },
        { time: "04:00 PM", activity: "Questioning my life choices" },
        { time: "09:00 PM", activity: "Unsolicited chaos advice" }
    ];

    return (
        <section
            id="chapter-5"
            className="relative w-full min-h-screen py-32 flex flex-col items-center justify-center bg-white z-10"
        >
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10%" }}
                className="w-full max-w-4xl px-8 flex flex-col items-center text-center space-y-16"
            >
                <div className="space-y-4">
                    <motion.div
                        variants={lineVariants}
                        className="bg-yellow-400 text-black px-4 py-1 font-black uppercase text-xs tracking-[0.4em] inline-block"
                    >
                        Official Notice
                    </motion.div>
                    <motion.h2 variants={lineVariants} className="text-4xl md:text-7xl font-serif text-[#1a181b]">
                        RESUME BULLYING.
                    </motion.h2>
                    <motion.p variants={lineVariants} className="text-xl md:text-2xl font-serif italic text-rose-500">
                        The current lack of sarcasm is alarming.
                    </motion.p>
                </div>

                <div className="w-full max-w-md bg-stone-50 p-8 rounded-2xl border-2 border-dashed border-stone-200 shadow-xl">
                    <p className="text-sm font-sans uppercase tracking-[0.4em] mb-6 text-stone-400 font-bold text-left">Proposed Schedule:</p>
                    <div className="space-y-4">
                        {schedule.map((item, i) => (
                            <motion.div
                                key={i}
                                variants={lineVariants}
                                className="flex items-center justify-between border-b border-stone-100 pb-2"
                            >
                                <span className="text-xs font-mono text-stone-400">{item.time}</span>
                                <span className="text-base font-serif italic text-stone-800">{item.activity}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl">
                    <motion.div variants={lineVariants} className="p-8 bg-rose-50 rounded-2xl border-2 border-rose-100">
                        <p className="text-sm uppercase tracking-widest text-rose-400 font-bold mb-2">Softness Phase</p>
                        <p className="text-2xl font-serif">Temporary. Boring. Unbranded.</p>
                    </motion.div>
                    <motion.div variants={lineVariants} className="p-8 bg-blue-50 rounded-2xl border-2 border-blue-100">
                        <p className="text-sm uppercase tracking-widest text-blue-400 font-bold mb-2">Chaos Mode</p>
                        <p className="text-2xl font-serif">Permanent. Iconic. Essential.</p>
                    </motion.div>
                </div>
            </motion.div>

            {/* Tiny Raccoon SVG - More Interactive */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10, rotate: [0, 5, -5, 0] }}
                transition={{ duration: 0.5 }}
                className="absolute bottom-12 right-12 text-[#2d2a2e] cursor-pointer group"
            >
                <div className="absolute -top-12 -left-20 bg-black text-white px-3 py-1 text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    "Waiting for the bullying to start..."
                </div>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4L15 2L18 5L17 8H7L6 5L9 2L12 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M5 10C5 10 3 12 3 15C3 18 6 21 12 21C18 21 21 18 21 15C21 12 19 10 19 10" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="8" cy="14" r="1.5" fill="currentColor" />
                    <circle cx="16" cy="14" r="1.5" fill="currentColor" />
                    <path d="M11 17H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            </motion.div>
        </section>
    );
}

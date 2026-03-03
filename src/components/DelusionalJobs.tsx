"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FileText, Briefcase, Zap, X, Check } from "lucide-react";
import confetti from "canvas-confetti";

const JOBS = [
    { title: "Nuclear Physicist", category: "Scientific Delusion", desc: "Requires 10 years of experience in reactors. Lisa has 10 minutes of watching Chernobyl on Netflix.", icon: "⚛️" },
    { title: "Chief Sushi Architect", category: "Culinary Mayhem", desc: "She can't even find the soy sauce, but she's applying for 'Architect' because it sounds IT-ish.", icon: "🍣" },
    { title: "Professional Slapper", category: "Natural Talent", desc: "The only job she's actually qualified for. 100% success rate on my face.", icon: "👋" },
    { title: "Underwater Basket Weaver", category: "Creative Boredom", desc: "IT background? No problem. Commerce background? Perfect. Let's go.", icon: "🧺" },
    { title: "CEO of Google (Acting)", category: "Why Not", desc: "Just checking if they've noticed she has 400 Coursera certificates yet.", icon: "💼" }
];

export default function DelusionalJobs() {
    const [appliedId, setAppliedId] = useState<number | null>(null);
    const [status, setStatus] = useState<string | null>(null);

    const handleApply = (id: number) => {
        setAppliedId(id);
        setStatus("PENDING...");

        setTimeout(() => {
            if (JOBS[id].title === "Professional Slapper") {
                setStatus("HIRED IMMEDIATELY! 🧿");
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ["#32cd32", "#ffffff"]
                });
            } else {
                setStatus("REJECTED BY REALITY ❌");
            }

            // Clear status after 3 seconds
            setTimeout(() => {
                setStatus(null);
                setAppliedId(null);
            }, 3000);
        }, 1500);
    };

    return (
        <section id="career-hub" className="relative w-full min-h-screen py-32 flex flex-col items-center justify-center bg-[#faf7fb] overflow-hidden">
            {/* Background Text */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
                <p className="text-[18vw] font-black text-black leading-none uppercase rotate-90">Career</p>
            </div>

            <div className="relative z-10 w-full max-w-6xl px-8 flex flex-col items-center gap-16">
                <div className="text-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="bg-[#9400d3] text-white px-6 py-1 rounded-full text-[12px] font-black uppercase tracking-[0.5em] shadow-lg inline-block"
                    >
                        Hobby: Job Hunting
                    </motion.div>
                    <h2 className="text-5xl md:text-9xl font-sans font-black tracking-tighter text-[#1a1a1a] leading-none uppercase">
                        DELUSIONAL <br /> <span className="text-[#9400d3]">CAREER HUB</span>
                    </h2>
                    <p className="text-xl md:text-2xl font-serif italic text-black/50 max-w-2xl mx-auto">
                        "If it has a 'Submit' button, Lisa is clicking it. Backgrounds are just suggestions anyway."
                    </p>
                </div>

                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {JOBS.map((job, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="bg-white border-4 border-black p-8 rounded-[3rem] shadow-[12px_12px_0px_#000] flex flex-col justify-between gap-6 group hover:bg-[#9400d3]/5 transition-colors"
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-5xl group-hover:scale-125 transition-transform duration-500">{job.icon}</span>
                                    <Briefcase size={20} className="text-black/20" />
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-[#9400d3] mb-1">{job.category}</div>
                                    <h3 className="text-2xl font-black text-black uppercase leading-tight">{job.title}</h3>
                                </div>
                                <p className="text-sm font-serif italic text-black/60 leading-snug">
                                    {job.desc}
                                </p>
                            </div>

                            <button
                                onClick={() => handleApply(i)}
                                disabled={appliedId === i}
                                className={`w-full py-4 rounded-2xl text-xs font-black uppercase tracking-widest border-2 border-black transition-all ${appliedId === i ? 'bg-black text-white' : 'bg-white text-black hover:bg-black hover:text-white shadow-[4px_4px_0px_#000]'}`}
                            >
                                {appliedId === i && job.title !== "Professional Slapper" ? "REJECTED" : appliedId === i ? "HIRED!" : "QUICK APPLY"}
                            </button>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {status && (
                        <motion.div
                            initial={{ scale: 0, opacity: 0, rotate: -20 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            exit={{ scale: 0, opacity: 0 }}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[200] pointer-events-none"
                        >
                            <div className={`border-[16px] ${status.includes("HIRED") ? "border-[#32cd32] text-[#32cd32]" : "border-[#ff1a75] text-[#ff1a75]"} px-12 py-6 rounded-[3rem] bg-white animate-bounce shadow-2xl`}>
                                <p className="text-6xl md:text-9xl font-black font-sans uppercase text-center leading-none">
                                    {status}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}

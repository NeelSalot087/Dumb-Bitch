"use client";

import { motion } from "framer-motion";

export default function Chapter2() {
    const containerVariants: any = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 1.0,
            },
        },
    };

    const lineVariants: any = {
        hidden: { opacity: 0, x: -20, filter: "blur(10px)" },
        visible: {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section
            id="chapter-2"
            className="relative w-full min-h-screen py-32 flex flex-col justify-center overflow-hidden bg-transparent z-10"
        >
            <div className="max-w-6xl w-full px-8 md:px-16 lg:px-24">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-20%" }}
                    className="space-y-16 text-left"
                >
                    <div className="space-y-4">
                        <motion.h2
                            variants={lineVariants}
                            className="text-5xl md:text-[6vw] font-serif text-[#1a181b] leading-[1.1] tracking-tighter"
                        >
                            You disappearing <br /> <span className="text-[#ff99aa]">into softness?</span>
                        </motion.h2>
                        <motion.h2
                            variants={lineVariants}
                            className="text-5xl md:text-[6vw] font-serif text-[#1a181b] leading-[1.1] tracking-tighter"
                        >
                            Unbelievable <br /> <span className="text-[#b399ff]">casting decision.</span>
                        </motion.h2>
                    </div>

                    <motion.div variants={lineVariants} className="pt-8">
                        <p className="text-xl md:text-3xl font-sans text-[#2d2a2e]/60 tracking-tight">
                            You were hired as the main character.
                        </p>
                    </motion.div>

                    <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl">
                        <div className="space-y-4">
                            <motion.p variants={lineVariants} className="text-sm uppercase tracking-widest text-[#2d2a2e]/40">Hospital arc?</motion.p>
                            <motion.p variants={lineVariants} className="text-3xl md:text-4xl font-serif italic text-[#1a181b]">Accepted.</motion.p>
                        </div>
                        <div className="space-y-4">
                            <motion.p variants={lineVariants} className="text-sm uppercase tracking-widest text-[#2d2a2e]/40">Background energy?</motion.p>
                            <motion.p variants={lineVariants} className="text-3xl md:text-4xl font-serif italic text-[#ff99aa]">Rejected.</motion.p>
                        </div>
                    </div>

                    <div className="pt-20 space-y-6">
                        <motion.p variants={lineVariants} className="text-2xl md:text-4xl font-serif text-[#1a181b]/80">
                            Don’t be so low low. <br />
                            <span className="text-base md:text-lg font-sans uppercase tracking-[0.2em] text-[#2d2a2e]/40">It doesn’t suit your highness.</span>
                        </motion.p>

                        <motion.p
                            variants={lineVariants}
                            className="text-xl md:text-2xl font-serif italic text-[#b399ff]"
                        >
                            Witch behavior required immediately.
                        </motion.p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

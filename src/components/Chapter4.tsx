"use client";

import { motion } from "framer-motion";

export default function Chapter4() {
    const containerVariants: any = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 2.0,
            },
        },
    };

    const lineVariants: any = {
        hidden: { opacity: 0, scale: 0.98, filter: "blur(10px)" },
        visible: {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            transition: { duration: 2.5, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section
            id="chapter-4"
            className="relative w-full min-h-screen py-60 flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Peach Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#fdf6f9] via-[#ffeadb] to-[#fdf6f9] opacity-60" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-20%" }}
                className="relative z-10 w-full max-w-4xl px-8 flex flex-col items-center text-center space-y-32"
            >
                <div className="space-y-8 offset-y-[-10%]">
                    <motion.h3 variants={lineVariants} className="text-4xl md:text-6xl font-serif text-[#1a181b] tracking-tight">
                        Being tired is allowed.
                    </motion.h3>
                    <motion.h3 variants={lineVariants} className="text-4xl md:text-6xl font-serif text-[#1a181b] tracking-tight">
                        Being low is allowed.
                    </motion.h3>
                </div>

                <div className="space-y-12 translate-x-[5%]">
                    <motion.p variants={lineVariants} className="text-2xl md:text-3xl font-sans text-[#2d2a2e]/50 tracking-widest uppercase">
                        Forgetting who you are?
                    </motion.p>
                    <motion.p variants={lineVariants} className="text-6xl md:text-8xl font-serif italic text-[#ff99aa]">
                        Denied.
                    </motion.p>
                </div>

                <div className="space-y-8 translate-x-[-5%]">
                    <motion.h3 variants={lineVariants} className="text-3xl md:text-5xl font-sans text-[#1a181b]/70 tracking-tight">
                        Your chaos is not gone.
                    </motion.h3>
                    <motion.h3 variants={lineVariants} className="text-4xl md:text-6xl font-serif text-[#ffb366] italic">
                        It’s buffering.
                    </motion.h3>
                </div>

                <div className="space-y-16 pt-24">
                    <motion.p variants={lineVariants} className="text-xl md:text-2xl font-sans text-[#2d2a2e]/60 max-w-xl">
                        And I don’t like how you’re so down down about this hospital thing.
                    </motion.p>

                    <div className="space-y-4">
                        <motion.p variants={lineVariants} className="text-3xl md:text-5xl font-serif text-[#1a181b]">
                            You’re Lisa.
                        </motion.p>
                        <motion.p variants={lineVariants} className="text-2xl md:text-4xl font-serif italic text-[#b399ff]">
                            The crazy witch.
                        </motion.p>
                    </div>

                    <div className="space-y-2 pt-12">
                        <motion.p variants={lineVariants} className="text-xl md:text-2xl font-serif text-[#1a181b]/80">
                            Stand up internally.
                        </motion.p>
                        <motion.p variants={lineVariants} className="text-base md:text-lg font-sans uppercase tracking-[0.3em] text-[#2d2a2e]/40">
                            Even if physically horizontal.
                        </motion.p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function RoyalDeclaration() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-10%" });

    const textVariants: any = {
        hidden: { opacity: 0, x: -50, filter: "blur(10px)" },
        visible: {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            transition: { duration: 1, ease: "backOut" }
        }
    };

    const bubbleVariants: any = {
        hidden: { opacity: 0, scale: 0 },
        visible: (i: number) => ({
            opacity: 1,
            scale: 1,
            transition: { delay: 1.5 + (i * 0.2), duration: 0.8, type: "spring", stiffness: 100 }
        })
    };

    return (
        <section
            id="royal-declaration"
            className="relative w-full h-screen overflow-hidden flex flex-col md:flex-row bg-[#fdf6f9] z-10 border-y-8 border-black"
        >
            {/* Split Left (Diagonal Clip) */}
            <div className="relative w-full md:w-1/2 h-1/2 md:h-full bg-white flex items-center justify-center p-12 overflow-hidden z-10 border-b-4 md:border-b-0 md:border-r-4 border-black">
                <motion.div
                    initial={{ x: "-100%" }}
                    animate={isInView ? { x: "0%" } : {}}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 bg-[#ffd700] opacity-10 pointer-events-none"
                    style={{ clipPath: "polygon(0 0, 100% 0, 80% 100%, 0% 100%)" }}
                />

                <div className="relative flex flex-col space-y-8 max-w-xl">
                    <motion.div
                        variants={textVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        transition={{ delay: 0.5 }}
                        className="bg-black p-8 md:p-12 border-4 border-[#ff1a75] inline-block -rotate-2 shadow-[12px_12px_0px_#ffd700]"
                    >
                        <h2 className="text-4xl md:text-6xl font-sans font-black tracking-tighter text-white">
                            You are <span className="text-[#ff1a75]">LISA.</span>
                        </h2>
                    </motion.div>
                    <motion.div
                        variants={textVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        transition={{ delay: 0.8 }}
                        className="space-y-4"
                    >
                        <h3 className="text-3xl md:text-5xl font-serif italic text-black font-black rotate-1">
                            The crazy witch.
                        </h3>
                        <div className="bg-[#ffd700] inline-block px-4 py-1 rotate-[-1deg]">
                            <span className="text-black font-sans font-black uppercase text-xl md:text-2xl">The mayhem distributor.</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Split Right (Light section with strong text) */}
            <div className="relative w-full md:w-1/2 h-1/2 md:h-full bg-white flex items-center justify-center p-12">
                <div ref={containerRef} className="flex flex-col items-center justify-center space-y-12">
                    <motion.div
                        variants={textVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        transition={{ delay: 1 }}
                        className="text-center"
                    >
                        <h3 className="text-4xl md:text-6xl font-sans font-black text-black leading-tight tracking-tight uppercase">
                            Why are you acting <br />
                            <span className="inline-block animate-pulse text-[#ff1a75] scale-110 drop-shadow-2xl brightness-125">so low-low</span> <br />
                            and tired like a <br />
                            <span className="italic font-serif text-black opacity-30">side character?</span>
                        </h3>
                    </motion.div>
                </div>

                {/* Floating Random Elements */}
                {[0, 1, 2, 3].map((i) => (
                    <motion.div
                        key={i}
                        custom={i}
                        variants={bubbleVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="absolute w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-black bg-white flex items-center justify-center text-3xl shadow-xl z-20"
                        style={{
                            top: `${15 + i * 20}%`,
                            right: `${5 + (i % 2) * 15}%`,
                        }}
                    >
                        {["🧹", "💀", "💊", "🔥"][i]}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

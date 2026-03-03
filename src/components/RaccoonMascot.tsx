"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function RaccoonMascot() {
    const controls = useAnimation();
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const float = async () => {
            await controls.start({
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0],
                transition: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                },
            });
        };
        float();
    }, [controls]);

    return (
        <motion.div
            drag
            dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
            whileHover={{ scale: 1.15, rotate: 15 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            animate={controls}
            className="fixed bottom-10 right-10 z-[120] cursor-pointer pointer-events-auto select-none"
        >
            <div className="relative group">
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, y: 10, rotate: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                        className="absolute -top-20 -left-28 bg-[#ff1a75] text-white px-6 py-2 rounded-2xl text-sm font-black whitespace-nowrap shadow-[8px_8px_0px_#000] z-[130] border-4 border-black"
                    >
                        "Stop staring, witch!" 🧿
                    </motion.div>
                )}
                <div className="relative w-32 h-32 md:w-48 md:h-48 drop-shadow-[0_30px_30px_rgba(0,0,0,0.2)]">
                    <Image
                        src="/mischievous-raccoon.png"
                        alt="Mischievous Raccoon"
                        fill
                        className="object-contain mix-blend-multiply"
                        draggable={false}
                    />
                </div>
                {isHovered && (
                    <div className="absolute inset-0 bg-yellow-400/30 blur-3xl rounded-full -z-10 animate-pulse scale-150" />
                )}
            </div>
        </motion.div>
    );
}

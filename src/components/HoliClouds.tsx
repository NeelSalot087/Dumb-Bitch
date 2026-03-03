"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const CLOUDS = [
    { color: "rgba(255, 26, 117, 0.15)", size: "w-[80vw] h-[80vw]", top: "10%", left: "-10%", speed: 0.1 },
    { color: "rgba(255, 215, 0, 0.1)", size: "w-[60vw] h-[60vw]", top: "30%", right: "-15%", speed: 0.2 },
    { color: "rgba(0, 191, 255, 0.12)", size: "w-[70vw] h-[70vw]", top: "55%", left: "-20%", speed: 0.15 },
    { color: "rgba(148, 0, 211, 0.13)", size: "w-[90vw] h-[90vw]", top: "75%", right: "-25%", speed: 0.08 },
    { color: "rgba(50, 205, 50, 0.1)", size: "w-[50vw] h-[50vw]", top: "90%", left: "5%", speed: 0.25 },
];

export default function HoliClouds() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll();

    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden opacity-40">
            {CLOUDS.map((cloud, i) => {
                // Use scroll progress to move clouds at different relative speeds
                // Each cloud moves vertically by its 'speed' factor
                const yTransform = useTransform(
                    scrollYProgress,
                    [0, 1],
                    [0, -1000 * cloud.speed]
                );

                return (
                    <motion.div
                        key={i}
                        style={{
                            y: yTransform,
                            backgroundColor: cloud.color,
                            top: cloud.top,
                            left: cloud.left,
                            right: cloud.right
                        }}
                        className={`absolute rounded-full blur-[120px] mix-blend-multiply ${cloud.size}`}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 2, delay: i * 0.2 }}
                    />
                );
            })}
        </div>
    );
}

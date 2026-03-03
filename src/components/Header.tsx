"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [isWild, setIsWild] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const menuItems = [
        { label: "CRIMES", id: "criminal-record" },
        { label: "VERDICT", id: "coursera-court" },
        { label: "ORACLE", id: "oracle" },
        { label: "CAREER", id: "career" },
        { label: "PHARMACY", id: "pharmacy" },
        { label: "SIN BIN", id: "criminal-record" },
        { label: "PROGRESS", id: "recovery-progress" }
    ];

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleWild = () => {
        setIsWild(true);

        // Massive Confetti
        const end = Date.now() + 3 * 1000;
        const colors = ["#ff1a75", "#ffd700", "#32cd32", "#9400d3", "#00bfff"];

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            } else {
                setIsWild(false);
            }
        }());

        // Add shake class to body
        document.body.classList.add('shake-it');
        setTimeout(() => {
            document.body.classList.remove('shake-it');
        }, 3000);
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 w-full z-[110] transition-all duration-500 ${scrolled ? 'py-4 bg-white/95 backdrop-blur-xl border-b-4 border-black' : 'py-8 bg-transparent'}`}
        >
            <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
                <motion.div
                    whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                    onClick={scrollToTop}
                    className="text-2xl font-black text-[#ff1a75] cursor-pointer tracking-tighter flex items-center gap-2"
                >
                    LISA RECOVERY <span className="text-xl">🧿</span>
                </motion.div>

                <nav className="hidden lg:flex items-center space-x-8">
                    {menuItems.map((item, i) => (
                        <motion.a
                            key={i}
                            href={`#${item.id}`}
                            whileHover={{ scale: 1.2, color: "#ff1a75", rotate: i % 2 === 0 ? 5 : -5 }}
                            className="text-[10px] font-black uppercase tracking-[0.3em] text-black/60 hover:text-[#1a1a1a] transition-all"
                        >
                            {item.label}
                        </motion.a>
                    ))}
                </nav>

                <motion.button
                    onClick={toggleWild}
                    whileHover={{
                        scale: 1.1,
                        rotate: 5,
                        boxShadow: "0px 0px 30px rgba(255,26,117,0.5)"
                    }}
                    whileTap={{ scale: 0.9 }}
                    className={`px-6 py-3 bg-[#ff1a75] text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-[4px_4px_0px_#000] transition-transform ${isWild ? 'animate-ping' : ''}`}
                >
                    WILD MODE
                </motion.button>
            </div>
        </motion.header>
    );
}

"use client";

import React from "react";
import { motion } from "framer-motion";

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-center p-6">
            <div className="glass w-full max-w-6xl px-8 py-4 rounded-full flex items-center justify-between">
                <div className="text-2xl font-bold tracking-tighter frosted-glow">
                    SOL
                </div>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
                    <a href="#origin" className="hover:text-pine-neon transition-colors">유래</a>
                    <a href="#extraction" className="hover:text-pine-neon transition-colors">추출공법</a>
                    <a href="#clarity" className="hover:text-pine-neon transition-colors">명확함</a>
                    <a href="#shop" className="hover:text-pine-neon transition-colors">상점</a>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 rounded-full border border-pine-neon text-pine-neon text-sm font-bold shadow-[0_0_15px_rgba(0,255,148,0.3)] hover:bg-pine-neon hover:text-forest-deep transition-all"
                >
                    지금 리프레시
                </motion.button>
            </div>
        </nav>
    );
};

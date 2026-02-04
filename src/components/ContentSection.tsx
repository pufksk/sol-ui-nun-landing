"use client";

import React from "react";
import { motion } from "framer-motion";

interface ContentSectionProps {
    headline: string;
    sub: string;
    alignment?: "left" | "right" | "center";
}

export const ContentSection: React.FC<ContentSectionProps> = ({
    headline,
    sub,
    alignment = "left"
}) => {
    const getAlignmentClass = () => {
        switch (alignment) {
            case "right": return "ml-auto text-right";
            case "center": return "mx-auto text-center";
            default: return "mr-auto text-left";
        }
    };

    return (
        <section className="h-screen w-full flex items-center px-10 md:px-32">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ amount: 0.5 }}
                className={`max-w-2xl ${getAlignmentClass()}`}
            >
                <motion.h2
                    className="text-7xl md:text-9xl font-bold mb-8 frosted-glow leading-tight tracking-tighter"
                >
                    {headline}
                </motion.h2>
                <motion.p
                    className="text-xl md:text-2xl text-white/70 tracking-wide font-light max-w-xl"
                >
                    {sub}
                </motion.p>
            </motion.div>
        </section>
    );
};

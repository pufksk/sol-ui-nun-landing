"use client";

import { Navbar } from "@/components/Navbar";
import { CanvasScroll } from "@/components/CanvasScroll";
import { ContentSection } from "@/components/ContentSection";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative bg-forest-deep text-white selection:bg-pine-neon/30">
      <Navbar />

      {/* Background Canvas Sequence */}
      {/* Providing 200 physical frames which will be mapped across the scroll */}
      <CanvasScroll
        frameCount={200}
        framePath="/sequence"
      />

      {/* Storytelling Content Sections */}
      <div className="relative z-10 w-full">

        {/* 0-15% Hero Section */}
        <ContentSection
          headline="머리까지 시원해지는 청량함."
          sub="캔에 담긴 소나무 숲의 정수를 경험해보세요."
          alignment="left"
        />

        {/* 15-40% Origin Reveal */}
        <ContentSection
          headline="명확함을 위한 수확."
          sub="최상의 테르펜 보존을 위해 엄선된 가장 어린 솔싹만을 담았습니다."
          alignment="right"
        />

        {/* 40-65% Science/Extraction */}
        <ContentSection
          headline="저온 추출 테크놀로지."
          sub="급속 냉동된 신선함이 당신의 감각을 깨웁니다."
          alignment="left"
        />

        {/* 65-85% Sensation */}
        <ContentSection
          headline="당신의 마음을 깨우세요."
          sub="일상의 소음을 뚫고 전달되는 한 모금. 순수한 집중의 순간."
          alignment="right"
        />

        {/* 85-100% Reassembly / CTA */}
        <section className="h-screen w-full flex flex-col items-center justify-center px-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <h2 className="text-8xl md:text-[12rem] font-bold mb-16 frosted-glow leading-none tracking-tighter">
              숲을 마시다.
            </h2>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(0, 255, 148, 0.6)" }}
              whileTap={{ scale: 0.95 }}
              className="px-16 py-6 bg-pine-neon text-forest-deep text-2xl font-black rounded-full shadow-[0_0_30px_rgba(0,255,148,0.4)] transition-all"
            >
              스타터 팩 구매하기
            </motion.button>

            <p className="mt-16 text-white/40 text-base uppercase tracking-[0.5em] font-medium">
              Next-Gen Botanical Engineering
            </p>
          </motion.div>
        </section>

      </div>

      {/* Footer / Credits */}
      <footer className="relative z-10 py-10 text-center text-white/20 text-xs tracking-widest uppercase">
        © 2026 Sol-ui-Nun Experience — Awwwards Concept
      </footer>
    </main>
  );
}

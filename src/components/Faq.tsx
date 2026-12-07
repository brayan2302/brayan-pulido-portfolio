"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { UI_COPY, getFaqs } from "@/data/translations";
import { TextReveal } from "./TextReveal";

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { lang } = usePreferences();
  const copy = UI_COPY[lang].faq;
  const faqs = getFaqs(lang);

  const toggleItem = (idx: number) => {
    setOpenIdx((current) => (current === idx ? null : idx));
  };

  return (
    <section id="faq" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <TextReveal>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0E0E55] dark:text-[#F0F0FC]">
                {copy.titleStart}{" "}
                <span className="bg-gradient-to-r from-[#0E0E55] to-[#4343D7] dark:from-[#6F6FE5] dark:to-[#9A9AEE] bg-clip-text text-transparent">
                  {copy.titleAccent}
                </span>
              </h2>
            </TextReveal>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl glass-card transition-all duration-200 overflow-hidden ${isOpen
                    ? "border-[#9A9AEE] dark:border-[#6F6FE5]/50 shadow-[0_4px_24px_rgba(111,111,229,0.12)]"
                    : "border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20"
                    }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-semibold text-base sm:text-lg text-[#0E0E55] dark:text-[#F0F0FC] group-hover:text-[#23239F] dark:group-hover:text-[#C5C5F5] transition-colors">
                      {faq.question}
                    </span>
                    <div
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen
                        ? "bg-[#C5C5F5]/45 dark:bg-[#4343D7]/20 text-[#4343D7] dark:text-[#9A9AEE] rotate-180"
                        : "bg-slate-100 dark:bg-white/[0.04] text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white"
                        }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden={!isOpen}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 pt-3 text-sm sm:text-base text-[#3D3D6B] dark:text-[#C5C5F5]/90 leading-relaxed whitespace-pre-line border-t border-slate-100 dark:border-white/[0.05]">
                      {faq.answer}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Star,
  Video,
  X,
  Zap,
} from "lucide-react";
import { CLIENTS_SOCIAL_PROOF, CONTACT_INFO } from "@/data/portfolio";
import { usePreferences } from "@/context/PreferencesContext";
import { UI_COPY, getBentoProjects } from "@/data/translations";
import { VideoShowcase } from "./VideoShowcase";
import {
  getCaseSlugById,
  getCountryCode,
  getProjectDrawer,
} from "@/data/project-drawers";
import { TextReveal } from "./TextReveal";
import { Pipeline } from "./Pipeline";
import { TechBadge, TechLogo } from "./TechBadge";
import { CircleFlag } from "./CircleFlag";

function ProjectCardVisual({ id, isEs }: { id: string; isEs: boolean }) {
  if (id === "orca-quimica") {
    return (
      <div className="w-full max-w-[270px] space-y-2 -rotate-1 group-hover:rotate-0 transition-transform duration-300">
        <div className="p-3 rounded-xl bg-white dark:bg-[#14141e] border border-[#C5C5F5] dark:border-[#6F6FE5]/35 shadow-md flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-[#F0F0FC] dark:bg-[#4343D7]/20 border border-[#C5C5F5] dark:border-[#6F6FE5]/35 flex items-center justify-center shrink-0">
              <TechLogo name="WhatsApp" className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#0E0E55] dark:text-[#F0F0FC] truncate">
                {isEs ? "Agente IA · Orca Química" : "AI Agent · Orca Química"}
              </p>
              <p className="text-[10px] text-[#3D3D6B] dark:text-[#9A9AEE] truncate">
                Docker · Self-Hosted · Gemini
              </p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold shrink-0">
            24/7
          </span>
        </div>
        <div className="ml-3 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#14141e]/90 border border-[#C5C5F5] dark:border-[#6F6FE5]/30 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TechLogo name="n8n" className="w-3.5 h-3.5" />
            <TechLogo name="Docker" className="w-3.5 h-3.5" />
            <TechLogo name="Gemini" className="w-3.5 h-3.5" />
            <TechLogo name="Chatwoot" className="w-3.5 h-3.5" />
          </div>
          <span className="text-[10px] font-bold text-[#4343D7] dark:text-[#9A9AEE]">
            {isEs ? "Tasa BCV" : "BCV Rate"}
          </span>
        </div>
      </div>
    );
  }

  if (id === "widestep") {
    return (
      <div className="w-full max-w-[270px] space-y-2 -rotate-1 group-hover:rotate-0 transition-transform duration-300">
        <div className="p-3 rounded-xl bg-white dark:bg-[#14141e] border border-slate-200/90 dark:border-white/15 shadow-md flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-[#F0F0FC] dark:bg-[#4343D7]/20 border border-[#C5C5F5] dark:border-[#6F6FE5]/35 flex items-center justify-center shrink-0">
              <TechLogo name="Claude" className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#0E0E55] dark:text-[#F0F0FC] truncate">
                {isEs ? "Generador de Listicles" : "AI Listicle Engine"}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                Next.js + Supabase + Claude
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold shrink-0">
            <TechLogo name="Vercel" className="w-3 h-3" />
            <span>Vercel</span>
          </span>
        </div>
        <div className="ml-3 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#14141e]/90 border border-[#9A9AEE]/40 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TechLogo name="Next.js" className="w-3.5 h-3.5" />
            <TechLogo name="Supabase" className="w-3.5 h-3.5" />
            <TechLogo name="n8n" className="w-3.5 h-3.5" />
            <TechLogo name="Mistral AI" className="w-3.5 h-3.5" />
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#4343D7] dark:text-[#6F6FE5]">
            <TechLogo name="GitHub" className="w-3 h-3" />
            <span>GitHub</span>
          </span>
        </div>
      </div>
    );
  }

  if (id === "kimmon") {
    return (
      <div className="w-full max-w-[270px] space-y-2 rotate-1 group-hover:rotate-0 transition-transform duration-300">
        <div className="flex flex-wrap gap-1.5 justify-center">
          {[
            { label: "Figma UI", icon: "Figma" },
            { label: "Next.js", icon: "Next.js" },
            { label: "LinkedIn", icon: "LinkedIn" },
          ].map((chip) => (
            <span
              key={chip.label}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#14141e] border border-slate-200 dark:border-white/15 shadow-xs text-[10px] font-semibold text-slate-700 dark:text-slate-200"
            >
              <TechLogo name={chip.icon} className="w-3 h-3" />
              <span>{chip.label}</span>
            </span>
          ))}
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-[#14141e] border border-emerald-500/35 shadow-md flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-[#F0F0FC] dark:bg-[#4343D7]/20 border border-[#C5C5F5] dark:border-[#6F6FE5]/35 flex items-center justify-center shrink-0">
              <TechLogo name="Framer Motion" className="w-3.5 h-3.5" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                {isEs ? "Sistema Modular B2B" : "Modular B2B System"}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                {isEs ? "Embudos LinkedIn" : "LinkedIn outreach"}
              </p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold">
            Live
          </span>
        </div>
      </div>
    );
  }

  if (id === "creandovisual") {
    return (
      <div className="w-full max-w-[270px] space-y-2 -rotate-1 group-hover:rotate-0 transition-transform duration-300">
        <div className="p-3 rounded-xl bg-white dark:bg-[#14141e] border border-[#9A9AEE]/35 shadow-md flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#F0F0FC] dark:bg-[#4343D7]/20 border border-[#C5C5F5] dark:border-[#6F6FE5]/35 flex items-center justify-center shrink-0">
              <TechLogo name="Next.js" className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                {isEs ? "Landing Next.js + IA" : "Next.js + AI Landing"}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                ImageKit CDN &bull; AVIF
              </p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-[#4343D7] text-white text-[10px] font-bold">
            Fast
          </span>
        </div>
        <div className="mr-3 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#14141e]/90 border border-emerald-500/35 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TechLogo name="ImageKit" className="w-3.5 h-3.5" />
            <TechLogo name="Tailwind CSS" className="w-3.5 h-3.5" />
            <span className="text-[10px] font-medium text-slate-700 dark:text-slate-300">
              {isEs ? "Agenda WhatsApp" : "WhatsApp booking"}
            </span>
          </div>
          <TechLogo name="WhatsApp" className="w-3.5 h-3.5" />
        </div>
      </div>
    );
  }

  if (id === "reels-tiktok") {
    return (
      <div className="w-full max-w-[270px] space-y-2 rotate-1 group-hover:rotate-0 transition-transform duration-300">
        <div className="grid grid-cols-4 gap-1.5 text-center">
          {["0:03", "B-Roll", "SFX", "CTA"].map((step, i) => (
            <div
              key={step}
              className={`py-1.5 rounded-lg text-[10px] font-bold shadow-xs ${
                i === 0
                  ? "bg-[#4343D7] text-white"
                  : "bg-white dark:bg-[#14141e] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15"
              }`}
            >
              {step}
            </div>
          ))}
        </div>
        <div className="p-2.5 rounded-xl bg-white dark:bg-[#14141e] border border-emerald-500/35 shadow-md flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TechLogo name="CapCut" className="w-3.5 h-3.5" />
            <TechLogo name="DaVinci Resolve" className="w-3.5 h-3.5" />
            <TechLogo name="TikTok" className="w-3.5 h-3.5" />
          </div>
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold">
            9:16
          </span>
        </div>
      </div>
    );
  }

  if (id === "n8n-flows") {
    return (
      <div className="w-full max-w-[270px] space-y-2 -rotate-1 group-hover:rotate-0 transition-transform duration-300">
        <div className="p-3 rounded-xl bg-white dark:bg-[#14141e] border border-[#9A9AEE]/35 shadow-md flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TechLogo name="WhatsApp" className="w-4 h-4" />
            <span className="text-[11px] font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
              WhatsApp &rarr; Claude
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold">
            <TechLogo name="n8n" className="w-3 h-3" />
            <span>n8n</span>
          </span>
        </div>
        <div className="ml-3 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#14141e]/90 border border-slate-200 dark:border-white/15 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TechLogo name="Claude" className="w-3.5 h-3.5" />
            <TechLogo name="OpenAI" className="w-3.5 h-3.5" />
            <span className="text-[10px] font-medium text-slate-700 dark:text-slate-300">
              {isEs ? "Sync CRM 24/7" : "24/7 CRM Sync"}
            </span>
          </div>
          <Zap className="w-3.5 h-3.5 text-amber-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[270px] space-y-2 rotate-1 group-hover:rotate-0 transition-transform duration-300">
      <div className="p-3 rounded-xl bg-white dark:bg-[#14141e] border border-[#9A9AEE]/35 shadow-md flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TechLogo name="Next.js" className="w-4 h-4" />
          <TechLogo name="TypeScript" className="w-4 h-4" />
          <span className="text-[11px] font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
            Next.js + TS
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold">
          SSR
        </span>
      </div>
      <div className="mr-3 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#14141e]/90 border border-[#C5C5F5] dark:border-[#6F6FE5]/30 shadow-sm flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TechLogo name="Tailwind CSS" className="w-3.5 h-3.5" />
          <TechLogo name="Framer Motion" className="w-3.5 h-3.5" />
          <TechLogo name="reCAPTCHA v3" className="w-3.5 h-3.5" />
        </div>
        <span className="text-[10px] font-mono font-bold text-[#4343D7] dark:text-[#9A9AEE]">
          ES / EN
        </span>
      </div>
    </div>
  );
}

export function BentoProjects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showPipeline, setShowPipeline] = useState(false);
  const { lang } = usePreferences();
  const copy = UI_COPY[lang].bento;
  const projects = getBentoProjects(lang);
  const isEs = lang === "es";

  const activeDrawer = selectedId ? getProjectDrawer(selectedId, lang) : null;

  // Close drawer on Escape key
  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedId(null);
        setShowPipeline(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  return (
    <section id="trabajos" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brands & Teams Strip ABOVE Projects */}
        <div className="pb-14 mb-12 border-b border-slate-200 dark:border-white/10">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-7">
            {isEs
              ? "Marcas y equipos que han confiado en mi trabajo"
              : "Brands & teams that have trusted my work"}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14">
            {CLIENTS_SOCIAL_PROOF.map((brand) => (
              <a
                key={brand.name}
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                title={brand.name}
                className="group flex items-center gap-3 opacity-70 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
              >
                <div className="relative w-10 h-10 shrink-0">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-white/15 bg-white shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {brand.verified && (
                    <span
                      title="Verified"
                      className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#0095F6] border-[1.5px] border-white dark:border-[#09090d] flex items-center justify-center shadow-xs"
                    >
                      <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 text-white fill-none stroke-current" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </div>
                <span className="text-base sm:text-lg font-bold tracking-tight text-slate-600 dark:text-slate-300 group-hover:text-slate-950 dark:group-hover:text-white transition-colors">
                  {brand.name}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Full-Width Dark Video Showcase below Brands */}
        <VideoShowcase embedded />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <TextReveal>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0E0E55] dark:text-[#F0F0FC]">
                {copy.titleStart}{" "}
                <span className="bg-gradient-to-r from-[#0E0E55] to-[#4343D7] dark:from-[#6F6FE5] dark:to-[#9A9AEE] bg-clip-text text-transparent">
                  {copy.titleAccent}
                </span>
              </h2>
            </TextReveal>
            <p className="mt-4 text-[#3D3D6B] dark:text-[#9A9AEE] text-base sm:text-lg leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card border border-slate-300 dark:border-white/15 hover:border-[#9A9AEE] dark:border-[#6F6FE5]/40 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white transition-all self-start md:self-auto cursor-pointer"
          >
            {copy.cta}
            <ArrowUpRight className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5]" />
          </a>
        </div>

        {/* Clean SaaS-Style Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const cardDrawer = getProjectDrawer(project.id, lang);
            const openProject = () => {
              setSelectedId(project.id);
              setShowPipeline(false);
            };

            return (
              <article
                key={project.id}
                className="group text-left rounded-3xl bg-white dark:bg-[#0e0e14] border border-slate-200/90 dark:border-white/10 shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-none hover:shadow-[0_16px_40px_rgba(67,67,215,0.12)] hover:border-[#9A9AEE] dark:border-[#6F6FE5]/50 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Soft Ocean Top Visual Container */}
                <button
                  type="button"
                  onClick={openProject}
                  aria-label={
                    isEs
                      ? `Abrir caso de estudio: ${project.title}`
                      : `Open case study: ${project.title}`
                  }
                  className="h-44 sm:h-48 px-5 py-4 bg-gradient-to-br from-[#F0F0FC] via-[#FFFFFF] to-[#C5C5F5]/45 dark:from-[#0E0E55]/55 dark:via-[#0A0A26] dark:to-[#23239F]/30 flex items-center justify-center border-b border-slate-100 dark:border-white/10 overflow-hidden w-full cursor-pointer"
                >
                  <ProjectCardVisual id={project.id} isEs={isEs} />
                </button>

                {/* Bottom Body */}
                <div className="p-6 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-[#4343D7] dark:text-[#6F6FE5] font-semibold mb-2">
                      {project.category}
                    </span>

                    <h3 className="text-xl font-bold text-[#0E0E55] dark:text-[#F0F0FC] leading-snug mb-2.5">
                      <button
                        type="button"
                        onClick={openProject}
                        className="text-left group-hover:text-[#23239F] dark:group-hover:text-[#C5C5F5] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="text-sm text-[#3D3D6B] dark:text-[#9A9AEE] leading-relaxed mb-6">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={openProject}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-medium border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-200 hover:bg-[#4343D7] hover:text-white hover:border-[#4343D7] transition-all cursor-pointer"
                    >
                      {isEs ? "Vista rápida" : "Quick view"}
                    </button>

                    <Link
                      href={`/${lang}/cases/${getCaseSlugById(project.id)}`}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium text-[#0E0E55] dark:text-[#9A9AEE] bg-[#F0F0FC] dark:bg-[#4343D7]/15 border border-[#C5C5F5] dark:border-[#6F6FE5]/30 hover:bg-[#6F6FE5]/20 transition-colors cursor-pointer"
                    >
                      <span>{isEs ? "Caso completo" : "Full case"}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    {cardDrawer.repoUrl && (
                      <>
                        <a
                          href={cardDrawer.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={cardDrawer.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub Repository`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium bg-slate-900/[0.04] dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:border-[#9A9AEE] dark:border-[#6F6FE5]/50 transition-colors cursor-pointer"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Upwork-Style Slide-Over Left Drawer */}
      <AnimatePresence>
        {activeDrawer && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedId(null);
                setShowPipeline(false);
              }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />

            {/* Sliding Left Panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              role="dialog"
              aria-modal="true"
              aria-label={activeDrawer.title}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-[660px] bg-white dark:bg-[#0b0b12] border-r border-slate-200 dark:border-white/10 shadow-2xl flex flex-col text-left"
            >
              {/* Drawer Sticky Header */}
              <div className="px-6 sm:px-8 py-5 border-b border-slate-200 dark:border-white/10 flex items-start justify-between gap-4 shrink-0 bg-white/95 dark:bg-[#0b0b12]/95 backdrop-blur-md">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0E0E55] dark:text-[#F0F0FC] leading-tight">
                    {activeDrawer.title}
                  </h2>
                  <Link
                    href={`/${lang}/cases/${activeDrawer.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#4343D7] dark:text-[#6F6FE5] hover:underline cursor-pointer"
                  >
                    <span>
                      {isEs ? "Abrir página del caso de estudio" : "Open dedicated case page"}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <button
                  type="button"
                  aria-label={isEs ? "Cerrar panel" : "Close panel"}
                  onClick={() => {
                    setSelectedId(null);
                    setShowPipeline(false);
                  }}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-slate-600 dark:text-slate-300 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Drawer Body */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-7">
                {/* 1. Project Overview */}
                <section className="space-y-2.5">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                    <span className="w-1 h-4 rounded-full bg-[#4343D7] inline-block" />
                    <span>{isEs ? "Resumen del Proyecto" : "Project Overview"}</span>
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeDrawer.overview}
                  </p>
                </section>

                {/* 2. My Role & Responsibilities */}
                <section className="space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                    <span className="w-1 h-4 rounded-full bg-[#4343D7] inline-block" />
                    <span>
                      {isEs ? "Mi Rol & Responsabilidades" : "My Role & Responsibilities"}
                    </span>
                  </h3>
                  <ul className="space-y-2.5">
                    {activeDrawer.responsibilities.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <ArrowRight className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5] shrink-0 mt-1" />
                        <span>
                          <strong className="text-[#0E0E55] dark:text-[#F0F0FC] font-semibold">
                            {item.label}:
                          </strong>{" "}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 3. Tech Stack & Skills */}
                <section className="space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                    <span className="w-1 h-4 rounded-full bg-[#4343D7] inline-block" />
                    <span>{isEs ? "Stack & Habilidades" : "Tech Stack & Skills"}</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activeDrawer.stack.map((skill) => (
                      <TechBadge key={skill} name={skill} size="sm" />
                    ))}
                  </div>
                </section>

                {/* 4. Measurable Results (2x2 Grid) */}
                <section className="space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                    <span className="w-1 h-4 rounded-full bg-[#4343D7] inline-block" />
                    <span>{isEs ? "Resultados Medibles" : "Measurable Results"}</span>
                  </h3>
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 grid grid-cols-2 gap-4">
                    {activeDrawer.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-2xl sm:text-3xl font-bold text-[#4343D7] dark:text-[#6F6FE5] leading-tight">
                          {metric.value}
                        </p>
                        <p className="text-xs text-[#3D3D6B] dark:text-[#9A9AEE] mt-0.5">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Explanatory Walkthrough Video (Claude) */}
                {activeDrawer.hasWalkthrough && (
                  <section className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setShowPipeline((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#F0F0FC] dark:bg-[#4343D7]/15 text-[#0E0E55] dark:text-[#9A9AEE] border border-[#C5C5F5] dark:border-[#6F6FE5]/30 hover:bg-[#6F6FE5]/20 transition-colors cursor-pointer"
                    >
                      <Video className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {showPipeline
                          ? isEs
                            ? "Ocultar Video Explicativo"
                            : "Hide Walkthrough Video"
                          : isEs
                          ? "Ver Video Explicativo (Claude)"
                          : "Watch Walkthrough Video (Claude)"}
                      </span>
                    </button>

                    {showPipeline && (
                      <div className="pt-2">
                        <Pipeline
                          title={
                            isEs
                              ? "Video Explicativo: AI-Driven Listicle Generation"
                              : "Walkthrough Video: AI-Driven Listicle Generation"
                          }
                        />
                      </div>
                    )}
                  </section>
                )}

                {/* 5. Client Feedback (Upwork Verification Style) */}
                <section className="space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                    <span className="w-1 h-4 rounded-full bg-[#4343D7] inline-block" />
                    <span>{isEs ? "Feedback del Cliente" : "Client Feedback"}</span>
                  </h3>

                  <div className="p-5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-3 shadow-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <CircleFlag
                          countryCode={getCountryCode(activeDrawer.feedback.country)}
                          size={18}
                          title={activeDrawer.feedback.country}
                        />
                        <p className="font-bold text-sm text-[#0E0E55] dark:text-[#F0F0FC]">
                          {activeDrawer.feedback.author}{" "}
                          <span className="font-normal text-slate-500 dark:text-slate-400">
                            ({activeDrawer.feedback.country})
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className="flex items-center gap-0.5">
                          {[0, 1, 2, 3, 4].map((s) => (
                            <Star
                              key={s}
                              className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          5.0 of 5
                        </span>
                      </div>
                    </div>

                    <blockquote className="p-3.5 rounded-r-xl bg-slate-50 dark:bg-black/30 border-l-2 border-amber-400 text-xs sm:text-sm italic text-slate-700 dark:text-slate-300 leading-relaxed">
                      &ldquo;{activeDrawer.feedback.quote}&rdquo;
                    </blockquote>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs">
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                        <Check className="w-3.5 h-3.5" />
                        {isEs ? "Método de pago verificado" : "Payment method verified"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                        <Check className="w-3.5 h-3.5" />
                        {isEs ? "Identidad verificada" : "Identity verified"}
                      </span>
                      <span className="text-[#3D3D6B] dark:text-[#9A9AEE] font-medium">
                        {isEs ? "Total invertido:" : "Total spent:"}{" "}
                        <strong className="text-[#0E0E55] dark:text-[#F0F0FC]">
                          {activeDrawer.feedback.spent}
                        </strong>
                      </span>
                    </div>
                  </div>
                </section>
              </div>

              {/* Drawer Sticky Footer Actions */}
              <div
                className={`px-6 sm:px-8 py-4 border-t border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#0b0b12]/95 backdrop-blur-md grid gap-3 shrink-0 ${
                  activeDrawer.repoUrl ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2"
                }`}
              >
                <a
                  href={activeDrawer.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-[#0E0E55] dark:text-[#F0F0FC] bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/15 hover:border-[#4343D7] transition-colors cursor-pointer"
                >
                  <span>{isEs ? "Demo en vivo" : "Live Demo"}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {activeDrawer.repoUrl && (
                  <a
                    href={activeDrawer.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-[#0E0E55] dark:text-[#F0F0FC] bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/15 hover:border-[#4343D7] transition-colors cursor-pointer"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4343D7] to-[#23239F] hover:from-[#23239F] hover:to-[#4343D7] shadow-[0_4px_18px_rgba(67,67,215,0.35)] transition-all cursor-pointer"
                >
                  <span>{isEs ? "Contáctame" : "Contact Me"}</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

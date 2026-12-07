"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  ExternalLink,
  Rocket,
  ShieldCheck,
  User,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AboutAndStack } from "@/components/AboutAndStack";
import { TechBadge } from "@/components/TechBadge";
import { CONTACT_INFO, TECH_STACK_ITEMS } from "@/data/portfolio";
import { usePreferences } from "@/context/PreferencesContext";

export default function SobreMiPage() {
  const { lang } = usePreferences();
  const isEs = lang === "es";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <Header />

      <main className="flex-1 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#3D3D6B] dark:text-[#9A9AEE] hover:text-[#23239F] dark:hover:text-[#C5C5F5] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEs ? "Volver al inicio" : "Back to home"}</span>
          </Link>
        </div>

        <AboutAndStack />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="sr-only">
            <h1>
              {isEs ? "El Arquitecto, La Metodología y " : "The Architect, The Methodology & "}
              <span className="bg-gradient-to-r from-[#0E0E55] to-[#4343D7] dark:from-[#6F6FE5] dark:to-[#9A9AEE] bg-clip-text text-transparent">
                {isEs ? "La Visión." : "The Vision."}
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              {isEs
                ? "Soy Brayan Pulido, ingeniero en automatización con IA y desarrollador Full-Stack basado en Venezuela (Global Remote • Zona Horaria EST), con más de 6 años trabajando 100% asíncrono con equipos B2B, startups y agencias."
                : "I'm Brayan Pulido, an AI Automation Engineer & Full-Stack Developer based in Venezuela (Global Remote • EST Timezone), with 6+ years working 100% asynchronously with B2B teams, startups, and agencies."}
            </p>
          </div>

          {/* 3 Pillars: The Architect / The Methodology / The Vision */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-7 rounded-2xl glass-card border border-slate-200 dark:border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#C5C5F5]/45 dark:bg-[#4343D7]/20 border border-[#C5C5F5] dark:border-[#6F6FE5]/30 flex items-center justify-center text-[#4343D7] dark:text-[#6F6FE5]">
                <User className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                {isEs ? "El Arquitecto (Quién soy)" : "The Architect (Who I am)"}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isEs
                  ? "Soy un ingeniero híbrido. No solo escribo código ni conecto APIs; construyo arquitecturas robustas. Combino ingeniería web moderna (Next.js, TypeScript, Supabase) con orquestación avanzada en n8n, integraciones LLM y narrativa visual de alta retención. Cada sistema está diseñado para producción y cero caídas."
                  : "I am a hybrid engineer. I don’t just write code or connect APIs; I build robust architectures. I combine modern web engineering (Next.js, TypeScript, Supabase) with advanced n8n orchestration, LLM integrations, and high-retention visual storytelling. Every system I build is designed for production reliability and zero-downtime execution."}
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl glass-card border border-slate-200 dark:border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#C5C5F5]/45 dark:bg-[#4343D7]/20 border border-[#C5C5F5] dark:border-[#6F6FE5]/30 flex items-center justify-center text-[#0E0E55] dark:text-[#9A9AEE]">
                <Compass className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                {isEs ? "La Metodología (Cómo ayudo)" : "The Methodology (How I help)"}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isEs
                  ? "Colaboro con fundadores y agencias ambiciosas para resolver cuellos de botella, optimizar flujos existentes y minimizar costos de API. Ya sea completar un pipeline de n8n inconcluso o lanzar un MVP en Next.js de alta conversión, entro, corrijo la arquitectura y entrego ROI medible en semanas, no meses."
                  : "I partner with ambitious founders and agencies to troubleshoot bottlenecks, optimize existing workflows, and minimize API costs. Whether you need to complete an unfinished n8n pipeline or ship a high-converting Next.js MVP, I step in, fix the architecture, and deliver measurable ROI in weeks, not months."}
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl glass-card border border-slate-200 dark:border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <Rocket className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                {isEs ? "La Visión (Hacia dónde voy)" : "The Vision (Where I'm going)"}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isEs
                  ? "Ser el Technical PM y Arquitecto de Sistemas de referencia para empresas B2B globales—construyendo pipelines autónomos con IA y sistemas híbridos No-Code/Full-Stack que operan 24/7 con fiabilidad para que tu equipo se enfoque en crecer."
                  : "To be the go-to Technical PM and Systems Architect for global B2B companies—building autonomous AI pipelines and hybrid No-Code/Full-Stack systems that run reliably 24/7, allowing your team to focus on growth instead of manual operations."}
              </p>
            </div>
          </div>

          {/* Licencias y certificaciones */}
          <section className="rounded-3xl p-6 sm:p-10 glass-card border border-[#C5C5F5] dark:border-[#6F6FE5]/30 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0E0E55] dark:text-[#F0F0FC] flex items-center gap-2.5">
                  <Award className="w-6 h-6 text-[#4343D7] dark:text-[#6F6FE5]" />
                  <span>
                    {isEs ? "Licencias y certificaciones" : "Licenses & Certifications"}
                  </span>
                </h2>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-xs font-mono self-start sm:self-center">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{isEs ? "Credencial Oficial" : "Official Credential"}</span>
              </span>
            </div>

            {/* Airtable Certification Card */}
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                    {/* Airtable emblem */}
                    <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
                      <path fill="#FCB400" d="M11.99 2L2.5 5.8v1.1l9.49 3.8 9.51-3.8V5.8L11.99 2z" />
                      <path fill="#18BFFF" d="M2.5 8.15v8.2l8.6 3.45v-8.2L2.5 8.15z" />
                      <path fill="#F82B60" d="M21.5 8.15l-8.6 3.45v8.2l8.6-3.45v-8.2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                      Airtable No Code AI App Builder Certification
                    </h3>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Airtable
                    </p>
                  </div>
                </div>

                <div className="text-xs sm:text-sm text-[#3D3D6B] dark:text-[#9A9AEE] space-y-1 pl-1">
                  <p>
                    {isEs
                      ? "Expedición: jul. de 2026 · Vencimiento: ago. de 2028"
                      : "Issued: Jul 2026 · Expires: Aug 2028"}
                  </p>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {isEs ? "ID de la credencial:" : "Credential ID:"}{" "}
                    <span className="text-slate-800 dark:text-slate-200 font-semibold">
                      qyzi7xt9rey3
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {isEs ? "Aptitudes:" : "Skills:"}
                  </span>
                  <a
                    href="https://www.linkedin.com/in/brayanpoficial/overlay/1068110141/skill-associations-details/?associationType=certifications"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#F0F0FC] dark:bg-[#4343D7]/15 text-[#0E0E55] dark:text-[#9A9AEE] border border-[#C5C5F5] dark:border-[#6F6FE5]/30 hover:bg-[#6F6FE5]/20 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{isEs ? "Automatización" : "Automation"}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
                <a
                  href="https://verify.skilljar.com/c/qyzi7xt9rey3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4343D7] to-[#23239F] hover:from-[#23239F] hover:to-[#4343D7] shadow-[0_0_20px_rgba(67,67,215,0.35)] transition-all cursor-pointer"
                >
                  <span>{isEs ? "Mostrar credencial" : "Show credential"}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </section>

          {/* Stack Técnico */}
          <section className="space-y-5">
            <h2 className="text-lg font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
              {isEs ? "Herramientas & Stack" : "Tools & Stack"}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {TECH_STACK_ITEMS.map((item) => (
                <TechBadge key={item.name} name={item.name} size="md" />
              ))}
            </div>
          </section>

          {/* CTA Final */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#F0F0FC] via-[#C5C5F5]/40 to-[#F0F0FC] dark:from-[#0E0E55]/30 dark:via-[#23239F]/20 dark:to-[#4343D7]/20 border border-[#C5C5F5] dark:border-[#6F6FE5]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                {isEs
                  ? "¿Listo para optimizar tus operaciones o lanzar tu próximo sistema?"
                  : "Ready to optimize your operations or launch your next system?"}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {isEs
                  ? "Agenda una llamada técnica de 30 min o escríbeme directo por WhatsApp para revisar tu arquitectura."
                  : "Schedule a 30-min technical call or message me directly on WhatsApp to discuss your architecture."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/agendar"
                className="px-5 py-2.5 rounded-full text-sm font-semibold glass-card border border-[#C5C5F5] dark:border-[#6F6FE5]/35 text-[#0E0E55] dark:text-[#F0F0FC] hover:bg-[#F0F0FC] dark:bg-[#4343D7]/15 transition-colors cursor-pointer"
              >
                {isEs ? "Agendar 30 min" : "Schedule 30 min"}
              </Link>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4343D7] to-[#23239F] hover:from-[#23239F] hover:to-[#4343D7] transition-all cursor-pointer"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

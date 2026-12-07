"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Globe2,
  Wifi,
  ArrowUpRight,
  Award,
  MapPin,
  Clock,
  Download,
  BadgeCheck,
  CheckCircle2,
  Briefcase,
  Sparkles,
  GraduationCap,
  Target,
} from "lucide-react";
import { TECH_STACK_ITEMS, CONTACT_INFO } from "@/data/portfolio";
import { usePreferences } from "@/context/PreferencesContext";
import { UI_COPY } from "@/data/translations";
import { TechBadge } from "./TechBadge";
import { TextReveal } from "./TextReveal";

const HIGHLIGHT_ICONS = [
  <Globe2 key="g" className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5] shrink-0" />,
  <Wifi key="w" className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5] shrink-0" />,
  <ShieldCheck key="s" className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />,
];

export function AboutAndStack() {
  const { lang } = usePreferences();
  const isEs = lang === "es";
  const copy = UI_COPY[lang].about;
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Caracas",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(formatted.toLowerCase());
      } catch {
        setLocalTime("EST / UTC-4");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="sobre-mi" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 max-w-2xl">
          <TextReveal>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0E0E55] dark:text-[#F0F0FC]">
              {copy.titleStart}{" "}
              <span className="bg-gradient-to-r from-[#0E0E55] to-[#4343D7] dark:from-[#6F6FE5] dark:to-[#9A9AEE] bg-clip-text text-transparent">
                {copy.titleAccent}
              </span>
            </h2>
          </TextReveal>
        </div>

        {/* Upwork-Style Profile Card */}
        <div className="rounded-3xl bg-white/85 dark:bg-[#0e0e14]/90 border border-slate-200 dark:border-white/10 shadow-[0_12px_40px_rgba(15,23,42,0.06)] dark:shadow-none backdrop-blur-xl overflow-hidden">
          {/* Top Profile Header Bar (Upwork Aesthetic) */}
          <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/70 dark:bg-white/[0.02]">
            <div className="flex items-center gap-4 sm:gap-5">
              {/* Avatar + Online Dot */}
              <div className="relative shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-emerald-500/70 bg-slate-200 dark:bg-slate-800 shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://ik.imagekit.io/ns9uknww8b/1778203029773.png"
                    alt="Brayan Pulido"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  title={isEs ? "Disponible ahora" : "Available now"}
                  className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0e0e14]"
                />
              </div>

              {/* Name, Verified Badge & Location + Live Local Time */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0E0E55] dark:text-[#F0F0FC] tracking-tight">
                    Brayan P.
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>{isEs ? "Identidad Verificada" : "ID Verified"}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#3D3D6B] dark:text-[#9A9AEE]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#4343D7] dark:text-[#6F6FE5] shrink-0" />
                    <span>Venezuela (Global Remote)</span>
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">&bull;</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                    <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>
                      {localTime
                        ? `${localTime} ${isEs ? "hora local (VET)" : "local time (VET)"}`
                        : "UTC-4 (VET)"}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Header Actions: Download CV (PDF) & View Story */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/cv-brayan-pulido.pdf"
                download="Brayan-Pulido-CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-[0_4px_18px_rgba(16,185,129,0.28)] transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{isEs ? "Descargar CV (PDF)" : "Download CV (PDF)"}</span>
              </a>

              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-white/15 hover:border-[#4343D7] dark:hover:border-[#9A9AEE] bg-white dark:bg-white/[0.04] transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5]" />
                <span>{isEs ? "Historia y Certs" : "Story & Certs"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Two-Column Upwork Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sidebar (Availability, Stats, Languages, Uptime) */}
            <aside className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 space-y-6 bg-slate-50/40 dark:bg-white/[0.01]">
              {/* Upwork Availability Card */}
              <div className="p-4 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/25 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isEs ? "Disponible para proyectos" : "Available Now"}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-600 text-white">
                    Open
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isEs
                    ? "Respuesta en menos de 2h · Contratos por proyecto o retainer mensual."
                    : "Replies in <2h · Available for fixed-scope sprints or monthly retainers."}
                </p>
              </div>

              {/* Upwork Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                  <p className="text-lg font-bold text-[#0E0E55] dark:text-[#F0F0FC]">100%</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isEs ? "Éxito de entrega" : "Job Success"}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                  <p className="text-lg font-bold text-[#0E0E55] dark:text-[#F0F0FC]">+6 Yrs</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isEs ? "Trabajo Remoto" : "Remote Delivery"}
                  </p>
                </div>
              </div>

              {/* Reliability Highlights */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {isEs ? "Garantía Operativa" : "Operational Guarantee"}
                </h4>
                <div className="space-y-2.5">
                  {copy.highlights.map((item, idx) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300"
                    >
                      <div className="mt-0.5">{HIGHLIGHT_ICONS[idx]}</div>
                      <div>
                        <p className="font-semibold text-[#0E0E55] dark:text-[#F0F0FC]">
                          {item.title}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="pt-2 border-t border-slate-200 dark:border-white/10 space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {isEs ? "Idiomas" : "Languages"}
                </h4>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {isEs ? "Español: Nativo" : "Spanish: Native"}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {isEs ? "Inglés: Fluido" : "English: Fluent"}
                  </span>
                </div>
              </div>
            </aside>

            {/* Right Main Column (Upwork Bio + Tech Stack) */}
            <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-lg sm:text-xl font-bold text-[#0E0E55] dark:text-[#F0F0FC] flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-[#4343D7] dark:text-[#6F6FE5] shrink-0" />
                    <span>
                      AI Automation Engineer | n8n, Next.js &amp; LLM Workflows
                    </span>
                  </h4>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#4343D7] dark:text-[#6F6FE5] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isEs ? "Consultar disponibilidad" : "Check availability"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <p className="text-[#3D3D6B] dark:text-[#C5C5F5]/90 text-sm sm:text-base leading-relaxed">
                  {copy.bioStart ? (
                    <>
                      {copy.bioStart}{" "}
                      <strong className="text-slate-950 dark:text-white">
                        Brayan Pulido
                      </strong>
                      ,{" "}
                    </>
                  ) : null}
                  {copy.bioBody}
                </p>

                {/* Certification Roadmap & Professional Vision */}
                <div className="pt-5 border-t border-slate-200 dark:border-white/10 space-y-3.5">
                  <h5 className="text-sm sm:text-base font-bold text-[#0E0E55] dark:text-[#F0F0FC] flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5] shrink-0" />
                    <span>
                      {isEs
                        ? "Roadmap de Certificaciones y Visión Profesional"
                        : "Certification Roadmap & Professional Vision"}
                    </span>
                  </h5>

                  <p className="text-xs sm:text-sm text-[#3D3D6B] dark:text-[#C5C5F5]/90 leading-relaxed">
                    {isEs
                      ? "Mi objetivo es cerrar la brecha entre la ejecución técnica y el liderazgo estratégico de proyectos. Para formalizar mi experiencia y entregar sistemas B2B aún más sólidos, estoy cursando activamente las credenciales más reconocidas de la industria:"
                      : "My goal is to bridge the gap between technical execution and strategic project leadership. To formalize my expertise and deliver even more robust B2B systems, I am actively pursuing the industry's most recognized credentials:"}
                  </p>

                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10">
                      <Award className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        <p className="font-semibold text-[#0E0E55] dark:text-[#F0F0FC]">
                          <a
                            href="https://scrum.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4343D7] dark:text-[#6F6FE5] hover:underline"
                          >
                            Scrum.org
                          </a>{" "}
                          {isEs ? "Certificaciones (En progreso)" : "Certifications (In Progress)"}
                        </p>
                        <p className="mt-0.5">
                          {isEs
                            ? "Profundizando mis habilidades de entrega ágil y product ownership a través de las rutas Professional Scrum Master (PSM I) y Professional Scrum Product Owner (PSPO I)."
                            : "Deepening my agile delivery and product ownership skills through the Professional Scrum Master (PSM I) and Professional Scrum Product Owner (PSPO I) tracks."}
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10">
                      <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        <p className="font-semibold text-[#0E0E55] dark:text-[#F0F0FC]">
                          Project Management Institute (PMI){" "}
                          <span className="text-emerald-600 dark:text-emerald-400">
                            {isEs ? "(Meta)" : "(Target)"}
                          </span>
                        </p>
                        <p className="mt-0.5">
                          {isEs
                            ? "Preparándome para la certificación Project Management Professional (PMP)® para validar mi capacidad de liderar proyectos complejos multifuncionales y gestionar prioridades de negocio a escala global."
                            : "Working towards the Project Management Professional (PMP)® certification to validate my ability to lead complex, cross-functional projects and manage business priorities at a global scale."}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Tech Stack Grid with Logos */}
              <div className="pt-6 border-t border-slate-200 dark:border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#0E0E55] dark:text-[#9A9AEE] font-semibold">
                    {copy.stackTitle}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {TECH_STACK_ITEMS.length} {copy.stackCount}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {TECH_STACK_ITEMS.map((item) => (
                    <TechBadge key={item.name} name={item.name} size="md" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

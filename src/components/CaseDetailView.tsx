import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Star,
} from "lucide-react";
import type { Lang } from "@/context/PreferencesContext";
import { getCountryCode, type ProjectDrawerData } from "@/data/project-drawers";
import { CONTACT_INFO } from "@/data/portfolio";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TechBadge } from "./TechBadge";
import { CircleFlag } from "./CircleFlag";
import { Pipeline } from "./Pipeline";

interface CaseDetailViewProps {
  project: ProjectDrawerData;
  lang: Lang;
}

export function CaseDetailView({ project, lang }: CaseDetailViewProps) {
  const isEs = lang === "es";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <Header />

      <main className="flex-1 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <Link
              href={`/${lang}#trabajos`}
              className="inline-flex items-center gap-1.5 hover:text-[#23239F] dark:hover:text-[#C5C5F5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{isEs ? "Volver a proyectos" : "Back to projects"}</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 dark:text-slate-200 font-medium truncate">
              {project.title}
            </span>
          </div>

          {/* Case Study Header */}
          <section className="rounded-3xl p-6 sm:p-10 bg-white/85 dark:bg-[#0e0e14]/90 border border-slate-200 dark:border-white/10 shadow-sm space-y-6">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0E0E55] dark:text-[#F0F0FC] leading-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.overview}
            </p>

            {/* Primary Proof & Contact Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4343D7] to-[#23239F] hover:from-[#23239F] hover:to-[#4343D7] shadow-[0_4px_18px_rgba(67,67,215,0.35)] transition-all cursor-pointer"
              >
                <span>{isEs ? "Demo en vivo" : "Live Demo"}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[#0E0E55] dark:text-[#F0F0FC] bg-white dark:bg-white/[0.04] border border-slate-300 dark:border-white/15 hover:border-[#4343D7] transition-colors cursor-pointer"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 hover:bg-emerald-500/20 transition-colors cursor-pointer"
              >
                <span>{isEs ? "Cotizar algo similar" : "Request similar build"}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Architectural Specs / Results Grid */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
              {isEs ? "Resultados y Arquitectura" : "Architecture & Outcomes"}
            </h2>
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-5">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-2xl sm:text-3xl font-bold text-[#4343D7] dark:text-[#6F6FE5]">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#3D3D6B] dark:text-[#9A9AEE] mt-1">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Responsibilities */}
          <section className="p-6 sm:p-8 rounded-2xl bg-white/80 dark:bg-[#0e0e14] border border-slate-200 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
              {isEs ? "Mi Rol y Responsabilidades" : "My Role & Responsibilities"}
            </h2>
            <ul className="space-y-3">
              {project.responsibilities.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  <ArrowRight
                    className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5] shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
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

          {/* Tech Stack */}
          <section className="p-6 sm:p-8 rounded-2xl bg-white/80 dark:bg-[#0e0e14] border border-slate-200 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
              {isEs ? "Stack Tecnológico" : "Tech Stack & Skills"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((skill) => (
                <TechBadge key={skill} name={skill} size="md" />
              ))}
            </div>
          </section>

          {/* Walkthrough Video if available */}
          {project.hasWalkthrough && (
            <section className="space-y-3">
              <Pipeline
                title={
                  isEs
                    ? `Video Explicativo: ${project.title}`
                    : `Walkthrough Video: ${project.title}`
                }
              />
            </section>
          )}

          {/* Client Feedback */}
          <section className="p-6 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-3 shadow-xs">
            <div className="flex items-center gap-2">
              <CircleFlag
                countryCode={getCountryCode(project.feedback.country)}
                size={18}
                title={project.feedback.country}
              />
              <p className="font-bold text-sm text-[#0E0E55] dark:text-[#F0F0FC]">
                {project.feedback.author}{" "}
                <span className="font-normal text-slate-500 dark:text-slate-400">
                  ({project.feedback.country})
                </span>
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5" aria-label="5 of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star
                    key={s}
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                5.0 of 5
              </span>
            </div>
            <blockquote className="p-3.5 rounded-r-xl bg-slate-50 dark:bg-black/30 border-l-2 border-amber-400 text-xs sm:text-sm italic text-slate-700 dark:text-slate-300 leading-relaxed">
              &ldquo;{project.feedback.quote}&rdquo;
            </blockquote>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs">
              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                {isEs ? "Método de pago verificado" : "Payment method verified"}
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                {isEs ? "Identidad verificada" : "Identity verified"}
              </span>
              <span className="text-[#3D3D6B] dark:text-[#9A9AEE] font-medium">
                {project.feedback.spent}
              </span>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Layers,
  MessageSquare,
} from "lucide-react";
import type { Lang } from "@/context/PreferencesContext";
import type { ServicePageData } from "@/data/service-pages";
import { CONTACT_INFO } from "@/data/portfolio";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TechBadge } from "./TechBadge";

interface ServiceDetailViewProps {
  service: ServicePageData;
  lang: Lang;
}

export function ServiceDetailView({ service, lang }: ServiceDetailViewProps) {
  const isEs = lang === "es";
  const isCore = service.slug === "ai-automation";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <Header />

      <main className="flex-1 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <Link
              href={`/${lang}#servicios`}
              className="inline-flex items-center gap-1.5 hover:text-[#23239F] dark:hover:text-[#C5C5F5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{isEs ? "Volver a servicios" : "Back to services"}</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 dark:text-slate-200 font-medium truncate">
              {service.title}
            </span>
          </div>

          {/* Hero Card */}
          <section className="rounded-3xl p-6 sm:p-10 bg-white/85 dark:bg-[#0e0e14]/90 border border-slate-200 dark:border-white/10 shadow-sm space-y-6">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono border ${
                isCore
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35 font-semibold"
                  : "bg-slate-900/[0.04] dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10"
              }`}
            >
              {service.badge}
            </span>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0E0E55] dark:text-[#F0F0FC] leading-tight">
              {service.title}
            </h1>

            <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              {service.subtitle}
            </p>

            <p className="text-sm sm:text-base text-[#3D3D6B] dark:text-[#9A9AEE] leading-relaxed pt-2 border-t border-slate-200 dark:border-white/10">
              {service.overview}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/${lang}#contacto`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4343D7] to-[#23239F] hover:from-[#23239F] hover:to-[#4343D7] shadow-[0_4px_20px_rgba(67,67,215,0.35)] transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>{isEs ? "Cotizar este servicio" : "Request a quote"}</span>
              </Link>

              <Link
                href="/schedule"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-white/15 hover:border-[#4343D7] dark:hover:border-[#9A9AEE] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5]" aria-hidden="true" />
                <span>{isEs ? "Agendar 30 min" : "Schedule 30-min call"}</span>
              </Link>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-sm font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 hover:bg-emerald-500/20 transition-colors cursor-pointer"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Deliverables */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
              {isEs ? "Qué incluye exactamente" : "What is included"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.deliverables.map((item) => (
                <article
                  key={item.title}
                  className="p-6 rounded-2xl bg-white/80 dark:bg-[#0e0e14] border border-slate-200 dark:border-white/10 space-y-2"
                >
                  <h3 className="text-base font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#3D3D6B] dark:text-[#9A9AEE] leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Ideal For + Process */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="p-6 sm:p-7 rounded-2xl bg-white/80 dark:bg-[#0e0e14] border border-slate-200 dark:border-white/10 space-y-4">
              <h2 className="text-lg font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                {isEs ? "Ideal para" : "Ideal for"}
              </h2>
              <ul className="space-y-3">
                {service.idealFor.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-500 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-6 sm:p-7 rounded-2xl bg-white/80 dark:bg-[#0e0e14] border border-slate-200 dark:border-white/10 space-y-4">
              <h2 className="text-lg font-bold text-[#0E0E55] dark:text-[#F0F0FC]">
                {isEs ? "Proceso de ejecución" : "Execution process"}
              </h2>
              <ol className="space-y-3">
                {service.process.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#4343D7]/15 text-[#0E0E55] dark:text-[#9A9AEE] border border-[#C5C5F5] dark:border-[#6F6FE5]/30 text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Stack & Related Case Study */}
          <section className="p-6 sm:p-8 rounded-2xl bg-white/80 dark:bg-[#0e0e14] border border-slate-200 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <h2 className="text-sm font-mono uppercase tracking-wider text-[#4343D7] dark:text-[#6F6FE5] font-semibold flex items-center gap-2">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>{isEs ? "Tecnologías utilizadas" : "Tech Stack"}</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <TechBadge key={tech} name={tech} size="sm" />
                ))}
              </div>
            </div>

            <Link
              href={`/${lang}/cases/${service.relatedCaseSlug}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#0E0E55] dark:text-[#F0F0FC] bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 hover:border-[#4343D7] transition-colors shrink-0 cursor-pointer"
            >
              <span>
                {isEs ? "Ver caso relacionado:" : "Related case:"}{" "}
                {service.relatedCaseTitle}
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

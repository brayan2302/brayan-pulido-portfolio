"use client";

import React from "react";
import Link from "next/link";
import { Bot, Code2, Mail, Database, ArrowUpRight, Sparkles } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { UI_COPY, getServices } from "@/data/translations";
import { TechBadge } from "./TechBadge";
import { TextReveal } from "./TextReveal";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "ai-automation": (
    <Bot className="w-6 h-6 text-[#4343D7] dark:text-[#6F6FE5]" />
  ),
  "klaviyo-email": (
    <Mail className="w-6 h-6 text-[#4343D7] dark:text-[#6F6FE5]" />
  ),
  "web-dev": (
    <Code2 className="w-6 h-6 text-[#4343D7] dark:text-[#6F6FE5]" />
  ),
  "crm-ops": (
    <Database className="w-6 h-6 text-[#0E0E55] dark:text-[#9A9AEE]" />
  ),
};

export function Services() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang].services;
  const services = getServices(lang);

  return (
    <section id="servicios" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <article
              key={service.id}
              className="group relative rounded-2xl p-7 glass-card glass-card-hover flex flex-col justify-between overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-[#4343D7]/10 dark:bg-[#4343D7]/15 blur-3xl group-hover:bg-[#6F6FE5]/20 dark:group-hover:bg-[#6F6FE5]/25 transition-colors"
              />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#F0F0FC] dark:bg-[#4343D7]/15 border border-[#C5C5F5] dark:border-[#6F6FE5]/30 flex items-center justify-center">
                    {SERVICE_ICONS[service.id] ?? (
                      <Sparkles className="w-6 h-6 text-[#4343D7] dark:text-[#6F6FE5]" />
                    )}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono border ${
                      service.id === "ai-automation"
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35 font-semibold"
                        : "bg-slate-900/[0.04] dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10"
                    }`}
                  >
                    {service.metric}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#0E0E55] dark:text-[#F0F0FC] mb-3">
                  {service.title}
                </h3>

                <p className="text-[#3D3D6B] dark:text-[#9A9AEE] text-sm sm:text-base leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <TechBadge key={tag} name={tag} size="sm" />
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/${lang}/services/${service.id}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:border-[#4343D7] dark:hover:border-[#9A9AEE] hover:text-[#23239F] dark:hover:text-[#C5C5F5] transition-colors cursor-pointer"
                  >
                    <span>{lang === "es" ? "Ver detalle" : "Service details"}</span>
                  </Link>

                  <a
                    href="#contacto"
                    aria-label={
                      lang === "es"
                        ? `Cotizar servicio de ${service.title}`
                        : `Inquire about ${service.title}`
                    }
                    title={lang === "es" ? "Cotizar servicio" : "Get a quote"}
                    className="shrink-0 w-9 h-9 rounded-full bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 group-hover:text-[#23239F] dark:group-hover:text-white group-hover:bg-[#C5C5F5]/45 dark:bg-[#4343D7]/20 dark:group-hover:bg-[#4343D7]/20 group-hover:border-[#9A9AEE] dark:border-[#6F6FE5]/40 transition-all cursor-pointer"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

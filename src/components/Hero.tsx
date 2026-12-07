"use client";

import React from "react";
import {
  ArrowRight,
  MessageSquare,
  Globe,
  Clock,
  Zap,
} from "lucide-react";
import { CLIENTS_SOCIAL_PROOF } from "@/data/portfolio";
import { usePreferences } from "@/context/PreferencesContext";
import { UI_COPY, getHeroMetrics } from "@/data/translations";
import { GradientWaves } from "./GradientWaves";
import { TextReveal } from "./TextReveal";
import ColorBends from "./ColorBends";

export function Hero() {
  const { lang } = usePreferences();
  const isEs = lang === "es";
  const copy = UI_COPY[lang].hero;
  const metrics = getHeroMetrics(lang);

  return (
    <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-28 overflow-hidden">
      {/* Background: ColorBends Dynamic Shader Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-45 dark:opacity-65 overflow-hidden">
        <ColorBends
          colors={["#0E0E55", "#4343D7", "#6F6FE5"]}
          rotation={90}
          speed={0.2}
          scale={1}
          frequency={1}
          warpStrength={1}
          mouseInfluence={1}
          noise={0.15}
          parallax={0.5}
          iterations={1}
          intensity={1.5}
          bandWidth={6}
          transparent
        />
      </div>
      <GradientWaves className="absolute inset-0" intensity="normal" />

      {/* Smooth bottom fade into page background so there is no hard horizontal seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-48 bg-gradient-to-b from-transparent to-[var(--background)] z-[1]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Availability Status */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-700 dark:text-emerald-300 mb-6 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>{copy.pill}</span>
        </div>

        {/* Social Proof Row (clean spacing, crisp contrast, no visual clutter) */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-7">
          <div className="flex -space-x-2">
            {CLIENTS_SOCIAL_PROOF.map((client) => (
              <a
                key={client.name}
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                title={client.name}
                aria-label={isEs ? `Visitar sitio de ${client.name}` : `Visit ${client.name} website`}
                className="group relative w-8 h-8 rounded-full ring-2 ring-[var(--background)] hover:ring-[#4343D7]/80 bg-white dark:bg-[#111118] flex items-center justify-center overflow-hidden hover:-translate-y-0.5 hover:z-20 transition-all duration-200 cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={client.logo}
                  alt={client.name}
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </a>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 tracking-tight">
            <span className="text-slate-500 dark:text-slate-400 mr-1.5">
              {copy.exClients}
            </span>
            <span className="font-semibold text-[#0E0E55] dark:text-[#F0F0FC]">
              {CLIENTS_SOCIAL_PROOF.map((client, idx) => (
                <React.Fragment key={client.name}>
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#23239F] dark:hover:text-[#C5C5F5] hover:underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    {client.name}
                  </a>
                  {idx < CLIENTS_SOCIAL_PROOF.length - 1 ? (
                    <span className="text-slate-400 dark:text-slate-500 font-normal mx-1.5">
                      &middot;
                    </span>
                  ) : (
                    ""
                  )}
                </React.Fragment>
              ))}
            </span>
          </p>
        </div>

        {/* Giant Headline with TextReveal */}
        <TextReveal>
          <h1
            className="font-bold tracking-tight text-[#0E0E55] dark:text-[#F0F0FC] max-w-5xl leading-[1.06]"
            style={{ fontSize: "clamp(2.1rem, 5vw, 4.75rem)" }}
          >
            {copy.headlinePrefix}{" "}
            <span className="bg-gradient-to-r from-[#0E0E55] via-[#23239F] to-[#4343D7] dark:from-[#9A9AEE] dark:via-[#6F6FE5] dark:to-[#C5C5F5] bg-clip-text text-transparent">
              {copy.headlineAccent}
            </span>
          </h1>
        </TextReveal>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-[#3D3D6B] dark:text-[#C5C5F5]/90 max-w-2xl leading-relaxed">
          {copy.subtitleStart ? (
            <>
              {copy.subtitleStart}{" "}
              <strong className="text-slate-950 dark:text-white font-semibold">
                Brayan Pulido
              </strong>
              .{" "}
            </>
          ) : null}
          {copy.subtitleBody}
        </p>

        {/* Metrics Row (pill-free high-contrast spec strip) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100">
          {metrics.map((metric, idx) => (
            <React.Fragment key={metric.label}>
              <div className="inline-flex items-center gap-2 tracking-tight">
                {idx === 0 && (
                  <Clock className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5] shrink-0" />
                )}
                {idx === 1 && (
                  <Zap className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5] shrink-0" />
                )}
                {idx === 2 && (
                  <Globe className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5] shrink-0" />
                )}
                <span>{metric.label}</span>
              </div>
              {idx < metrics.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block h-3.5 w-px bg-slate-300 dark:bg-white/15"
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#trabajos"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#0E0E55] via-[#23239F] to-[#4343D7] hover:from-[#23239F] hover:to-[#4343D7] border border-[#9A9AEE]/35 shadow-[0_0_32px_rgba(67,67,215,0.4)] hover:shadow-[0_0_45px_rgba(111,111,229,0.65)] transition-all cursor-pointer"
          >
            {copy.ctaPrimary}
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 glass-card hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] border border-slate-300 dark:border-white/15 hover:border-[#9A9AEE] dark:border-[#6F6FE5]/40 transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#4343D7] dark:text-[#6F6FE5]" />
            {copy.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}

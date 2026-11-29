"use client";

import React, { useState, useRef } from "react";
import {
  ArrowRight,
  MessageSquare,
  Globe,
  Clock,
  Zap,
  Play,
  Video,
} from "lucide-react";
import { CLIENTS_SOCIAL_PROOF } from "@/data/portfolio";
import { usePreferences } from "@/context/PreferencesContext";
import { UI_COPY, getHeroMetrics } from "@/data/translations";
import { GradientWaves } from "./GradientWaves";
import { TextReveal } from "./TextReveal";
import ColorBends from "./ColorBends";

export function Hero() {
  const [videoMissing, setVideoMissing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { lang } = usePreferences();
  const isEs = lang === "es";
  const copy = UI_COPY[lang].hero;
  const metrics = getHeroMetrics(lang);

  const handlePlayClick = () => {
    if (videoRef.current && !videoMissing) {
      videoRef.current.muted = false;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-28 overflow-hidden">
      {/* Background: ColorBends Dynamic Shader Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-45 dark:opacity-65 overflow-hidden">
        <ColorBends
          colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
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

        {/* Social Proof Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div className="flex -space-x-2.5">
            {CLIENTS_SOCIAL_PROOF.map((client) => (
              <a
                key={client.name}
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${client.name} (visitar)`}
                aria-label={`Visitar sitio de ${client.name}`}
                className="group relative w-8 h-8 sm:w-9 sm:h-9 rounded-full ring-2 ring-white dark:ring-[#050505] hover:ring-purple-500 bg-white dark:bg-[#111118] flex items-center justify-center shadow-md hover:scale-125 hover:z-20 transition-all duration-200 cursor-pointer"
              >
                <span className="w-full h-full rounded-full overflow-hidden block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={client.logo}
                    alt={client.name}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover group-hover:brightness-105 transition-all"
                    loading="eager"
                  />
                </span>
                {client.verified && (
                  <span
                    title="Verified"
                    className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#0095F6] border-[1.5px] border-white dark:border-[#050505] flex items-center justify-center shadow-xs"
                  >
                    <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 text-white fill-none stroke-current" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                )}
              </a>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {copy.exClients}{" "}
            <span className="font-medium text-slate-900 dark:text-slate-200">
              {CLIENTS_SOCIAL_PROOF.map((client, idx) => (
                <React.Fragment key={client.name}>
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-900 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-400 underline decoration-slate-300 dark:decoration-white/20 hover:decoration-purple-500 transition-colors cursor-pointer"
                  >
                    {client.name}
                  </a>
                  {idx < CLIENTS_SOCIAL_PROOF.length - 1 ? ", " : ""}
                </React.Fragment>
              ))}
            </span>
          </p>
        </div>

        {/* Giant Headline with TextReveal */}
        <TextReveal>
          <h1
            className="font-bold tracking-tight text-slate-900 dark:text-white max-w-5xl leading-[1.06]"
            style={{ fontSize: "clamp(2.1rem, 5vw, 4.75rem)" }}
          >
            {copy.headlinePrefix}{" "}
            <span className="bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 dark:from-purple-300 dark:via-purple-500 dark:to-indigo-400 bg-clip-text text-transparent">
              {copy.headlineAccent}
            </span>
          </h1>
        </TextReveal>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-slate-600 dark:text-slate-300/90 max-w-2xl leading-relaxed">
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

        {/* Metrics Row */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          {metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-slate-200 dark:border-white/10"
            >
              {idx === 0 && (
                <Clock className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              )}
              {idx === 1 && (
                <Zap className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              )}
              {idx === 2 && (
                <Globe className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              )}
              <span>{metric.label}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#trabajos"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border border-purple-400/30 shadow-[0_0_32px_rgba(139,92,246,0.4)] hover:shadow-[0_0_45px_rgba(168,85,247,0.65)] transition-all cursor-pointer"
          >
            {copy.ctaPrimary}
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 glass-card hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] border border-slate-300 dark:border-white/15 hover:border-purple-400/40 transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            {copy.ctaSecondary}
          </a>
        </div>

        {/* Intro Video Section Container */}
        <div className="relative w-full max-w-4xl mt-14">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-purple-600/25 via-violet-600/15 to-indigo-600/25 blur-2xl opacity-70"
          />

          <div className="relative rounded-2xl overflow-hidden border border-slate-800/80 dark:border-white/15 bg-[#09090d]/95 backdrop-blur-2xl shadow-2xl text-left">
            {/* macOS Window Bar */}
            <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs bg-purple-500/20 text-purple-200 border border-purple-500/30 font-mono">
                <Video className="w-3.5 h-3.5 text-purple-300" />
                <span>
                  {isEs ? "intro-brayan-pulido.mp4" : "meet-brayan-intro.mp4"}
                </span>
              </div>

              <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                {isEs ? "Demo · Video final pronto" : "Demo · Final video soon"}
              </span>
            </div>

            {/* 16:9 Video Stage */}
            <div className="relative aspect-video w-full bg-gradient-to-br from-[#0e0e16] via-[#131322] to-[#09090d] flex items-center justify-center overflow-hidden">
              {!videoMissing ? (
                <>
                  <video
                    ref={videoRef}
                    src="https://ik.imagekit.io/ns9uknww8b/sample-video.mp4"
                    poster="/brayan-avatar.jpg"
                    autoPlay
                    loop
                    muted={!isPlaying}
                    controls={isPlaying}
                    playsInline
                    preload="metadata"
                    onError={() => setVideoMissing(true)}
                    className="w-full h-full object-cover"
                  />

                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={handlePlayClick}
                      aria-label={isEs ? "Reproducir video de presentación" : "Play intro video"}
                      className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/45 hover:bg-black/35 transition-colors cursor-pointer"
                    >
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.65)] group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 text-white fill-white ml-1" />
                      </span>
                      <span className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white bg-black/60 border border-white/15 backdrop-blur-md">
                        {isEs
                          ? "Ver presentación de Brayan Pulido"
                          : "Watch Brayan Pulido's Intro"}
                      </span>
                      <span className="text-[11px] font-mono text-slate-300/90 bg-black/50 px-3 py-1 rounded-full border border-white/10">
                        {isEs
                          ? "Video demo por ahora · Video final en producción (pronto)"
                          : "Demo video for now · Final intro in production (coming soon)"}
                      </span>
                    </button>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center text-center px-6 py-10 space-y-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-purple-500/60 shadow-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/brayan-avatar.jpg"
                        alt="Brayan Pulido"
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center border-2 border-[#09090d] shadow-md">
                      <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                    </span>
                  </div>
                  <div className="space-y-1.5 max-w-md">
                    <p className="text-base sm:text-lg font-semibold text-white">
                      {isEs
                        ? "Video de Presentación (Próximamente)"
                        : "Intro Video (Coming Soon)"}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400">
                      {isEs
                        ? "Sube tu video como public/intro-video.mp4 y se reproducirá aquí automáticamente."
                        : "Drop your video as public/intro-video.mp4 and it will play here automatically."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

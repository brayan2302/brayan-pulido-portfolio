"use client";

import React from "react";
import { Video } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";

interface PipelineProps {
  title?: string;
  description?: string;
  videoUrl?: string;
  posterUrl?: string;
}

export function Pipeline({
  title,
  description,
  videoUrl = "https://ik.imagekit.io/ns9uknww8b/sample-video.mp4",
  posterUrl = "https://ik.imagekit.io/ns9uknww8b/Logo%20Wide%20Step.jpg",
}: PipelineProps) {
  const { lang } = usePreferences();
  const isEs = lang === "es";

  return (
    <div className="rounded-2xl border border-[#C5C5F5] dark:border-[#6F6FE5]/30 bg-[#0c0c14] overflow-hidden p-4 sm:p-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 mb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#6F6FE5]/20 border border-[#9A9AEE] dark:border-[#6F6FE5]/40 flex items-center justify-center text-[#6F6FE5] shrink-0">
            <Video className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">
              {title ||
                (isEs
                  ? "Video Explicativo del Sistema"
                  : "System Walkthrough Video")}
            </h4>
            <p className="text-xs text-slate-400">
              {isEs
                ? "Demostración técnica de arquitectura y ejecución"
                : "Technical architecture & execution walkthrough"}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/[0.06] text-slate-200 border border-white/10 self-start sm:self-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://cdn.simpleicons.org/claude"
            alt="Claude"
            width={14}
            height={14}
            className="w-3.5 h-3.5 shrink-0"
            loading="lazy"
          />
          <span>Claude Walkthrough</span>
        </span>
      </div>

      <div className="relative aspect-video rounded-xl overflow-hidden bg-black/80 border border-white/10">
        <video
          controls
          preload="metadata"
          poster={posterUrl}
          className="w-full h-full object-cover"
        >
          <source src={videoUrl} type="video/mp4" />
          {isEs
            ? "Tu navegador no soporta el elemento de video."
            : "Your browser does not support the video element."}
        </video>
      </div>

      <p className="text-xs text-slate-400 mt-3 leading-relaxed">
        {description ||
          (isEs
            ? "Recorrido por el panel en Next.js, integración con flujos e IA, validación UTF-8 y vista previa sin CORS."
            : "Walkthrough of the Next.js admin panel, AI workflow integration, UTF-8 buffer protection, and CORS-free preview proxy.")}
      </p>
    </div>
  );
}

export default Pipeline;

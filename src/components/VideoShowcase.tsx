"use client";

import React, { useState, useRef } from "react";
import { Play } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";

const POSTER_URL = "https://ik.imagekit.io/ns9uknww8b/11zon.webp";
const VIDEO_URL = "https://ik.imagekit.io/ns9uknww8b/sample-video.mp4";

export function VideoShowcase({ embedded = false }: { embedded?: boolean }) {
  const { lang } = usePreferences();
  const isEs = lang === "es";
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setIsPlaying(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => { });
      }
    }, 50);
  };

  const Wrapper = embedded ? "div" : "section";

  return (
    <Wrapper
      aria-label={isEs ? "Presentación en video" : "Video introduction"}
      className={
        embedded
          ? "mb-16 sm:mb-20"
          : "px-3 sm:px-6 lg:px-8 pb-16 sm:pb-24"
      }
    >
      <div className="relative max-w-7xl mx-auto rounded-[28px] sm:rounded-[38px] bg-[#07071A] border border-[#6F6FE5]/25 px-5 py-12 sm:px-10 sm:py-16 lg:py-20 overflow-hidden shadow-[0_30px_90px_-20px_rgba(14,14,85,0.6)]">
        {/* Subtle Indigo Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-[#4343D7]/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[340px] rounded-full bg-[#4343D7]/25 blur-[110px]"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Top Indigo Pill */}
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium text-[#F0F0FC] bg-gradient-to-b from-[#4343D7] to-[#23239F] border border-[#9A9AEE]/45 shadow-[0_6px_20px_rgba(67,67,215,0.45)] mb-6">
            {isEs ? "Del flujo a producción" : "From workflow to production"}
          </span>

          {/* Two-line Clean Heading */}
          <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-[#C5C5F5] leading-[1.18] max-w-2xl mb-10 sm:mb-12">
            {isEs ? (
              <>
                Con <strong className="font-bold text-white">Brayan</strong>, tu operación
                <br className="hidden sm:block" /> escala{" "}
                <strong className="font-bold text-white">en piloto automático</strong>
              </>
            ) : (
              <>
                With <strong className="font-bold text-white">Brayan</strong>, your operations
                <br className="hidden sm:block" /> scale{" "}
                <strong className="font-bold text-white">on autopilot</strong>
              </>
            )}
          </h2>

          {/* 16:9 Rounded Video Frame */}
          <div className="relative w-full max-w-4xl aspect-video rounded-2xl sm:rounded-3xl overflow-hidden border border-[#6F6FE5]/30 bg-[#040412] shadow-[0_24px_80px_rgba(0,0,0,0.65)] group">
            {!isPlaying ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={POSTER_URL}
                  alt={
                    isEs
                      ? "Brayan Pulido — Presentación de automatización e IA"
                      : "Brayan Pulido — AI automation and systems overview"
                  }
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.015]"
                />

                {/* Indigo-tinted bottom-left vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#23239F]/55 via-transparent to-[#07071A]/35"
                />

                {/* Centered Frosted Play Button */}
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label={
                    isEs ? "Reproducir video de presentación" : "Play introduction video"
                  }
                  className="absolute inset-0 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A9AEE]"
                >
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/25 hover:bg-white/35 backdrop-blur-md border border-white/45 flex items-center justify-center shadow-[0_12px_36px_rgba(14,14,85,0.55)] group-hover:scale-110 transition-all duration-300">
                    <Play
                      className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-white ml-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </>
            ) : (
              <video
                ref={videoRef}
                src={VIDEO_URL}
                poster={POSTER_URL}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full object-cover bg-black"
              />
            )}
          </div>
        </div>
      </div>
    </Wrapper>
  );
}


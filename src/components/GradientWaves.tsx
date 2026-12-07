"use client";

import React from "react";

interface GradientWavesProps {
  className?: string;
  intensity?: "normal" | "strong";
}

export function GradientWaves({
  className = "",
  intensity = "normal",
}: GradientWavesProps) {
  const opacityClass =
    intensity === "strong"
      ? "opacity-30 dark:opacity-80"
      : "opacity-25 dark:opacity-55";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      {/* Subtle Dot Grid */}
      <div
        className="absolute inset-0 bg-dot-grid opacity-55"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 100%)",
        }}
      />

      {/* Animated Gradient Waves (Indigo-Blue Scale) */}
      <div
        className={`absolute -top-[25%] left-1/2 -translate-x-1/2 w-[140%] h-[75%] animate-wave-1 ${opacityClass}`}
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(111, 111, 229, 0.28), rgba(67, 67, 215, 0.16) 45%, rgba(14, 14, 85, 0.10) 70%, transparent 100%)",
          filter: "blur(64px)",
        }}
      />

      <div
        className={`absolute top-[10%] -left-[15%] w-[85%] h-[60%] animate-wave-2 ${opacityClass}`}
        style={{
          background:
            "radial-gradient(circle at 40% 50%, rgba(154, 154, 238, 0.24), rgba(35, 35, 159, 0.16) 50%, transparent 75%)",
          filter: "blur(80px)",
        }}
      />

      <div
        className={`absolute top-[5%] -right-[15%] w-[80%] h-[55%] animate-wave-1 ${opacityClass}`}
        style={{
          background:
            "radial-gradient(circle at 60% 45%, rgba(67, 67, 215, 0.22), rgba(14, 14, 85, 0.16) 45%, transparent 75%)",
          filter: "blur(80px)",
        }}
      />
    </div>
  );
}

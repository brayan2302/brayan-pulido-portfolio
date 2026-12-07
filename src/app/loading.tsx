"use client";

import { usePreferences } from "@/context/PreferencesContext";

export default function Loading() {
  const { lang } = usePreferences();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-[#C5C5F5] dark:border-[#6F6FE5]/25 animate-ping" />
          <div className="w-12 h-12 rounded-full border-2 border-t-[#4343D7] border-r-[#6F6FE5] border-b-transparent border-l-transparent animate-spin" />
        </div>
        <p className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400">
          {lang === "es" ? "Cargando portafolio..." : "Loading portfolio..."}
        </p>
      </div>
    </div>
  );
}

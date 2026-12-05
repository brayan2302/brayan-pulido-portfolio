"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export type Theme = "dark" | "light";
export type Lang = "es" | "en";

interface PreferencesContextValue {
  theme: Theme;
  lang: Lang;
  isReady: boolean;
  toggleTheme: () => void;
  toggleLang: () => void;
  setLang: (lang: Lang) => void;
  setTheme: (theme: Theme) => void;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  theme: "dark",
  lang: "es",
  isReady: false,
  toggleTheme: () => {},
  toggleLang: () => {},
  setLang: () => {},
  setTheme: () => {},
});

declare global {
  interface Window {
    __INITIAL_PREFS__?: {
      theme?: Theme;
      lang?: Lang;
    };
  }
}

function applyThemeToDom(nextTheme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(nextTheme);
  root.style.colorScheme = nextTheme;
}

function detectSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem("bp_theme") as Theme | null;
    if (stored === "light" || stored === "dark") return stored;
    if (window.__INITIAL_PREFS__?.theme) return window.__INITIAL_PREFS__.theme;
    return "light";
  } catch {
    return "light";
  }
}

function getLangFromPath(pathname: string | null): Lang | null {
  if (!pathname) return null;
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/es" || pathname.startsWith("/es/")) return "es";
  return null;
}

function detectSystemLang(pathname: string | null): Lang {
  const pathLang = getLangFromPath(pathname);
  if (pathLang) return pathLang;
  if (typeof window === "undefined") return "es";
  try {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang === "es" || urlLang === "en") return urlLang;
    const stored = window.localStorage.getItem("bp_lang") as Lang | null;
    if (stored === "es" || stored === "en") return stored;
    if (window.__INITIAL_PREFS__?.lang) return window.__INITIAL_PREFS__.lang;
    const navLang = (
      navigator.language ||
      (navigator as unknown as { userLanguage?: string }).userLanguage ||
      "es"
    ).toLowerCase();
    return navLang.startsWith("es") ? "es" : "en";
  } catch {
    return "es";
  }
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const routeLang = getLangFromPath(pathname);

  const [theme, setThemeState] = useState<Theme>("light");
  const [stateLang, setLangState] = useState<Lang>(routeLang ?? "es");
  const [isReady, setIsReady] = useState<boolean>(false);

  const lang: Lang = routeLang ?? stateLang;

  useEffect(() => {
    const initTimer = setTimeout(() => {
      const detectedTheme = detectSystemTheme();
      const detectedLang = detectSystemLang(pathname);

      setThemeState(detectedTheme);
      applyThemeToDom(detectedTheme);

      setLangState(detectedLang);
      document.documentElement.lang = detectedLang;

      setIsReady(true);
    }, 0);

    let mediaQuery: MediaQueryList | null = null;
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      try {
        const manual = window.localStorage.getItem("bp_theme");
        if (!manual) {
          const next: Theme = e.matches ? "dark" : "light";
          setThemeState(next);
          applyThemeToDom(next);
        }
      } catch {}
    };

    try {
      if (window.matchMedia) {
        mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        mediaQuery.addEventListener("change", handleSystemThemeChange);
      }
    } catch {}

    return () => {
      clearTimeout(initTimer);
      try {
        mediaQuery?.removeEventListener("change", handleSystemThemeChange);
      } catch {}
    };
  }, [pathname]);

  const setTheme = (next: Theme) => {
    setThemeState(next);
    applyThemeToDom(next);
    try {
      window.localStorage.setItem("bp_theme", next);
    } catch {}
  };

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("bp_lang", next);
    } catch {}

    if (pathname) {
      if (pathname === "/en" || pathname.startsWith("/en/") || pathname === "/es" || pathname.startsWith("/es/")) {
        const nextPath = pathname.replace(/^\/(es|en)/, `/${next}`);
        if (nextPath !== pathname) {
          router.push(nextPath);
        }
      } else if (pathname === "/") {
        router.push(`/${next}`);
      }
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const toggleLang = () => {
    setLang(lang === "es" ? "en" : "es");
  };

  return (
    <PreferencesContext.Provider
      value={{ theme, lang, isReady, toggleTheme, toggleLang, setLang, setTheme }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}

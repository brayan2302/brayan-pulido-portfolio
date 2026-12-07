"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon,
  ChevronDown,
  Check,
  Zap,
  Database,
  Mail,
  Code2,
  Sparkles,
  User,
  HelpCircle,
  Calendar,
} from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { UI_COPY } from "@/data/translations";
import { CircleFlag } from "./CircleFlag";
import { PromoBanner } from "./PromoBanner";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [whyOpen, setWhyOpen] = useState(false);

  const langMenuRef = useRef<HTMLDivElement>(null);
  const themeMenuRef = useRef<HTMLDivElement>(null);
  const solutionsRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);

  const { theme, lang, setTheme, setLang } = usePreferences();
  const copy = UI_COPY[lang];
  const isEs = lang === "es";

  const automationLinks = [
    {
      label: isEs ? "Flujos n8n e IA" : "n8n & AI Workflows",
      href: `/${lang}/services/ai-automation`,
      icon: Zap,
    },
    {
      label: isEs ? "CRM & RevOps Sync" : "CRM & RevOps Sync",
      href: `/${lang}/services/crm-ops`,
      icon: Database,
    },
    {
      label: isEs ? "Klaviyo & Lifecycle" : "Klaviyo & Lifecycle",
      href: `/${lang}/services/klaviyo-email`,
      icon: Mail,
    },
  ];

  const systemsLinks = [
    {
      label: isEs ? "Ingeniería Next.js" : "Next.js Engineering",
      href: `/${lang}/services/web-dev`,
      icon: Code2,
    },
    {
      label: isEs ? "Motor IA Listicles" : "AI Listicle Engine",
      href: `/${lang}/cases/ai-driven-listicle-generation`,
      icon: Sparkles,
    },
  ];

  const whyLinks = [
    {
      label: isEs ? "Sobre mí & Stack" : "About & Stack",
      href: "/about",
      icon: User,
    },
    {
      label: isEs ? "Preguntas frecuentes" : "Common Questions",
      href: `/${lang}#faq`,
      icon: HelpCircle,
    },
    {
      label: isEs ? "Agendar llamada (30m)" : "Schedule a 30-min Call",
      href: "/schedule",
      icon: Calendar,
    },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdowns when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
      if (solutionsRef.current && !solutionsRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
      if (whyRef.current && !whyRef.current.contains(e.target as Node)) {
        setWhyOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangMenuOpen(false);
        setThemeMenuOpen(false);
        setSolutionsOpen(false);
        setWhyOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeAllMenus = () => {
    setSolutionsOpen(false);
    setWhyOpen(false);
    setLangMenuOpen(false);
    setThemeMenuOpen(false);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    closeAllMenus();
    if (href.includes("#") && typeof window !== "undefined") {
      const p = window.location.pathname;
      const isHomeRoute = p === "/" || p === "/es" || p === "/en";
      if (isHomeRoute) {
        e.preventDefault();
        const id = href.split("#")[1];
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          window.history.pushState(null, "", `#${id}`);
        }
      }
    }
  };

  return (
    <div className="fixed top-0 inset-x-0 z-50 flex flex-col">
      <PromoBanner />
      <header
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "py-3 bg-white/85 dark:bg-[#050505]/85 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "py-4 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Left: Profile Photo Logo */}
          <Link
            href={`/${lang}`}
            aria-label={isEs ? "Ir al inicio - Brayan Pulido" : "Go to home - Brayan Pulido"}
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none min-w-0 shrink"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden ring-2 ring-[#6F6FE5]/45 shadow-[0_0_20px_rgba(111,111,229,0.3)] group-hover:scale-105 transition-transform shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://ik.imagekit.io/ns9uknww8b/1778203029773.png"
                alt="Brayan Pulido"
                width={36}
                height={36}
                className="w-full h-full object-cover"
              />
            </span>
            <span className="font-bold text-base sm:text-lg tracking-tight text-[#0E0E55] dark:text-[#F0F0FC] truncate">
              Brayan Pulido
            </span>
          </Link>

          {/* Center: Focused Dropdown Navigation (Desktop) */}
          <nav
            aria-label={isEs ? "Navegación principal" : "Main navigation"}
            className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 rounded-full glass-card"
          >
            {/* Solutions Dropdown */}
            <div ref={solutionsRef} className="relative">
              <button
                type="button"
                aria-expanded={solutionsOpen}
                onClick={() => {
                  setSolutionsOpen((prev) => !prev);
                  setWhyOpen(false);
                  setLangMenuOpen(false);
                  setThemeMenuOpen(false);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                  solutionsOpen
                    ? "text-[#0E0E55] dark:text-white bg-[#F0F0FC] dark:bg-[#4343D7]/20"
                    : "text-[#3D3D6B] hover:text-[#0E0E55] dark:text-[#C5C5F5] dark:hover:text-white hover:bg-[#F0F0FC]/70 dark:hover:bg-white/[0.06]"
                }`}
              >
                <span>{isEs ? "Soluciones" : "Solutions"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    solutionsOpen ? "rotate-180 text-[#4343D7]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {solutionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 mt-3 w-[440px] rounded-2xl p-5 bg-white/95 dark:bg-[#0B0B24]/95 backdrop-blur-xl border border-[#C5C5F5] dark:border-[#6F6FE5]/30 shadow-[0_24px_60px_-12px_rgba(14,14,85,0.22)] z-50"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#0E0E55] dark:text-[#F0F0FC] mb-3 px-2">
                          {isEs ? "Automatización" : "Automation"}
                        </p>
                        <div className="space-y-1">
                          {automationLinks.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm text-[#3D3D6B] dark:text-[#C5C5F5] hover:text-[#0E0E55] dark:hover:text-white hover:bg-[#F0F0FC] dark:hover:bg-[#4343D7]/20 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-[#4343D7] dark:text-[#9A9AEE] shrink-0" aria-hidden="true" />
                                <span>{item.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#0E0E55] dark:text-[#F0F0FC] mb-3 px-2">
                          {isEs ? "Web & Sistemas" : "Web & Systems"}
                        </p>
                        <div className="space-y-1">
                          {systemsLinks.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm text-[#3D3D6B] dark:text-[#C5C5F5] hover:text-[#0E0E55] dark:hover:text-white hover:bg-[#F0F0FC] dark:hover:bg-[#4343D7]/20 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-[#4343D7] dark:text-[#9A9AEE] shrink-0" aria-hidden="true" />
                                <span>{item.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Results Direct Link */}
            <Link
              href={`/${lang}#trabajos`}
              onClick={(e) => handleNavClick(e, `/${lang}#trabajos`)}
              className="px-4 py-1.5 text-sm font-medium text-[#3D3D6B] hover:text-[#0E0E55] dark:text-[#C5C5F5] dark:hover:text-white rounded-full hover:bg-[#F0F0FC]/70 dark:hover:bg-white/[0.06] transition-colors"
            >
              {isEs ? "Resultados" : "Results"}
            </Link>

            {/* Why Brayan? Dropdown */}
            <div ref={whyRef} className="relative">
              <button
                type="button"
                aria-expanded={whyOpen}
                onClick={() => {
                  setWhyOpen((prev) => !prev);
                  setSolutionsOpen(false);
                  setLangMenuOpen(false);
                  setThemeMenuOpen(false);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                  whyOpen
                    ? "text-[#0E0E55] dark:text-white bg-[#F0F0FC] dark:bg-[#4343D7]/20"
                    : "text-[#3D3D6B] hover:text-[#0E0E55] dark:text-[#C5C5F5] dark:hover:text-white hover:bg-[#F0F0FC]/70 dark:hover:bg-white/[0.06]"
                }`}
              >
                <span>{isEs ? "¿Por qué Brayan?" : "Why Brayan?"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    whyOpen ? "rotate-180 text-[#4343D7]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {whyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-3 w-64 rounded-2xl p-2 bg-white/95 dark:bg-[#0B0B24]/95 backdrop-blur-xl border border-[#C5C5F5] dark:border-[#6F6FE5]/30 shadow-[0_24px_60px_-12px_rgba(14,14,85,0.22)] z-50"
                  >
                    <div className="space-y-1">
                      {whyLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={(e) => handleNavClick(e, item.href)}
                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-[#3D3D6B] dark:text-[#C5C5F5] hover:text-[#0E0E55] dark:hover:text-white hover:bg-[#F0F0FC] dark:hover:bg-[#4343D7]/20 transition-colors"
                          >
                            <Icon className="w-4 h-4 text-[#4343D7] dark:text-[#9A9AEE] shrink-0" aria-hidden="true" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right: Language Dropdown, Theme Dropdown, Single Unified CTA */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language Submenu Dropdown */}
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setLangMenuOpen((prev) => !prev);
                  setThemeMenuOpen(false);
                  setSolutionsOpen(false);
                  setWhyOpen(false);
                }}
                aria-expanded={langMenuOpen}
                aria-label={isEs ? "Seleccionar idioma" : "Select language"}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-full glass-card text-xs font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white hover:border-[#9A9AEE] dark:border-[#6F6FE5]/40 transition-colors cursor-pointer"
              >
                <CircleFlag countryCode={isEs ? "es" : "us"} size={16} />
                <span>{isEs ? "ES" : "EN"}</span>
                <ChevronDown
                  className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${
                    langMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-40 rounded-2xl p-1.5 bg-white/95 dark:bg-[#0e0e14]/95 backdrop-blur-xl border border-slate-200 dark:border-white/15 shadow-2xl z-50"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setLang("es");
                        setLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                        isEs
                          ? "bg-[#C5C5F5]/45 dark:bg-[#4343D7]/20 text-[#0E0E55] dark:text-[#9A9AEE]"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <CircleFlag countryCode="es" size={16} />
                        <span>Español</span>
                      </span>
                      {isEs && <Check className="w-3.5 h-3.5 text-purple-500" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setLang("en");
                        setLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                        !isEs
                          ? "bg-[#C5C5F5]/45 dark:bg-[#4343D7]/20 text-[#0E0E55] dark:text-[#9A9AEE]"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <CircleFlag countryCode="us" size={16} />
                        <span>English</span>
                      </span>
                      {!isEs && <Check className="w-3.5 h-3.5 text-purple-500" />}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Submenu Dropdown */}
            <div ref={themeMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setThemeMenuOpen((prev) => !prev);
                  setLangMenuOpen(false);
                  setSolutionsOpen(false);
                  setWhyOpen(false);
                }}
                aria-expanded={themeMenuOpen}
                aria-label={isEs ? "Seleccionar tema" : "Select theme"}
                className="inline-flex items-center gap-1 p-2.5 rounded-full glass-card text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white hover:border-purple-400/40 transition-colors cursor-pointer"
              >
                {theme === "dark" ? (
                  <Moon className="w-4 h-4 text-purple-400" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-500" />
                )}
                <ChevronDown
                  className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${
                    themeMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {themeMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-40 rounded-2xl p-1.5 bg-white/95 dark:bg-[#0e0e14]/95 backdrop-blur-xl border border-slate-200 dark:border-white/15 shadow-2xl z-50"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setTheme("light");
                        setThemeMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                        theme === "light"
                          ? "bg-[#C5C5F5]/45 dark:bg-[#4343D7]/20 text-[#0E0E55] dark:text-[#9A9AEE]"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Sun className="w-3.5 h-3.5 text-amber-500" />
                        <span>{copy.themeLight}</span>
                      </span>
                      {theme === "light" && <Check className="w-3.5 h-3.5 text-[#4343D7]" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setTheme("dark");
                        setThemeMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                        theme === "dark"
                          ? "bg-[#C5C5F5]/45 dark:bg-[#4343D7]/20 text-[#0E0E55] dark:text-[#9A9AEE]"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Moon className="w-3.5 h-3.5 text-[#6F6FE5]" />
                        <span>{copy.themeDark}</span>
                      </span>
                      {theme === "dark" && <Check className="w-3.5 h-3.5 text-[#4343D7]" />}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Single Unified Primary CTA */}
            <Link
              href={`/${lang}#contacto`}
              onClick={(e) => handleNavClick(e, `/${lang}#contacto`)}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4343D7] to-[#23239F] hover:from-[#23239F] hover:to-[#0E0E55] border border-[#9A9AEE]/35 shadow-[0_6px_22px_rgba(67,67,215,0.32)] hover:shadow-[0_8px_28px_rgba(111,111,229,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              <span>{copy.headerCta}</span>
              <ArrowUpRight className="w-4 h-4 text-white" aria-hidden="true" />
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen
                  ? isEs
                    ? "Cerrar menú de navegación"
                    : "Close navigation menu"
                  : isEs
                    ? "Abrir menú de navegación"
                    : "Open navigation menu"
              }
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-3 mx-4 p-4 rounded-2xl glass-card border border-[#C5C5F5] dark:border-[#6F6FE5]/30 bg-white/95 dark:bg-[#0B0B24]/95 space-y-4 shadow-xl max-h-[80vh] overflow-y-auto">
            <div>
              <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6F6FE5]">
                {isEs ? "Soluciones" : "Solutions"}
              </p>
              <div className="space-y-1">
                {[...automationLinks, ...systemsLinks].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        setMobileOpen(false);
                        handleNavClick(e, item.href);
                      }}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#0E0E55] dark:text-[#F0F0FC] hover:bg-[#F0F0FC] dark:hover:bg-[#4343D7]/20 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-[#4343D7] dark:text-[#9A9AEE]" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#C5C5F5]/60 dark:border-[#6F6FE5]/20 pt-3">
              <Link
                href={`/${lang}#trabajos`}
                onClick={(e) => {
                  setMobileOpen(false);
                  handleNavClick(e, `/${lang}#trabajos`);
                }}
                className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#0E0E55] dark:text-[#F0F0FC] hover:bg-[#F0F0FC] dark:hover:bg-[#4343D7]/20 transition-colors"
              >
                {isEs ? "Resultados" : "Results"}
              </Link>
            </div>

            <div className="border-t border-[#C5C5F5]/60 dark:border-[#6F6FE5]/20 pt-3">
              <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6F6FE5]">
                {isEs ? "¿Por qué Brayan?" : "Why Brayan?"}
              </p>
              <div className="space-y-1">
                {whyLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        setMobileOpen(false);
                        handleNavClick(e, item.href);
                      }}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#0E0E55] dark:text-[#F0F0FC] hover:bg-[#F0F0FC] dark:hover:bg-[#4343D7]/20 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-[#4343D7] dark:text-[#9A9AEE]" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

              <Link
                href={`/${lang}#contacto`}
                onClick={(e) => {
                  setMobileOpen(false);
                  handleNavClick(e, `/${lang}#contacto`);
                }}
                className="flex items-center justify-center gap-2 w-full mt-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4343D7] to-[#23239F] shadow-[0_4px_20px_rgba(67,67,215,0.35)]"
              >
                <span>{copy.headerCta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
      </header>
    </div>
  );
}

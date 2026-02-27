"use client";

import { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n-context";
import { Locale } from "@/lib/translations";

const localeLabels: Record<Locale, string> = {
  it: "IT",
  en: "EN",
  de: "DE",
};

export default function Navbar() {
  const { t, locale, setLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: t("nav.about") },
    { href: "#rooms", label: t("nav.rooms") },
    { href: "#location", label: t("nav.location") },
    { href: "#contact", label: t("nav.contact") },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span
              className={`text-2xl font-serif tracking-wide transition-colors duration-500 ${
                scrolled ? "text-stone-900" : "text-white"
              }`}
            >
              Corte
            </span>
            <span
              className={`text-2xl font-serif tracking-widest transition-colors duration-500 ${
                scrolled ? "text-amber-800" : "text-amber-200"
              }`}
            >
              XXII
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors duration-300 hover:opacity-70 ${
                  scrolled ? "text-stone-700" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            ))}

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className={`flex items-center gap-1 text-sm tracking-wide transition-colors duration-300 ${
                  scrolled ? "text-stone-600" : "text-white/80"
                }`}
              >
                {localeLabels[locale]}
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-xl border border-stone-100 py-1 min-w-[80px]">
                  {(Object.keys(localeLabels) as Locale[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setLocale(l);
                        setLangOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                        locale === l
                          ? "text-amber-800 bg-amber-50 font-medium"
                          : "text-stone-600 hover:bg-stone-50"
                      }`}
                    >
                      {localeLabels[l]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#contact"
              className={`text-sm px-5 py-2.5 rounded-full transition-all duration-300 ${
                scrolled
                  ? "bg-amber-800 text-white hover:bg-amber-900"
                  : "bg-white/15 text-white border border-white/30 hover:bg-white/25 backdrop-blur-sm"
              }`}
            >
              {t("nav.book")}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden transition-colors ${
              scrolled ? "text-stone-800" : "text-white"
            }`}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-stone-100 px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-stone-700 text-base"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2 border-t border-stone-100">
            {(Object.keys(localeLabels) as Locale[]).map((l) => (
              <button
                key={l}
                onClick={() => {
                  setLocale(l);
                  setMenuOpen(false);
                }}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  locale === l
                    ? "bg-amber-800 text-white"
                    : "bg-stone-100 text-stone-600"
                }`}
              >
                {localeLabels[l]}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="block text-center bg-amber-800 text-white py-3 rounded-full text-sm"
          >
            {t("nav.book")}
          </a>
        </div>
      </div>
    </nav>
  );
}

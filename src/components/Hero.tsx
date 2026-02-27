"use client";

import { useI18n } from "@/lib/i18n-context";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
      {/* Background Image — Lake + Mountains */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1586105251261-72a756497a11?w=1920&q=80"
          alt="Lake Orta and mountains"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-32 right-8 lg:right-16 hidden lg:block">
        <div className="w-px h-24 bg-white/30" />
        <p className="text-white/50 text-xs tracking-[0.3em] mt-4 rotate-90 origin-top-left translate-x-3">
          {t("hero.location")}
        </p>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 lg:pb-28 w-full">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-amber-300" />
            <span className="text-amber-200 text-sm tracking-[0.25em] uppercase font-light">
              {t("hero.subtitle")}
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
            Corte
            <span className="block text-amber-200 tracking-wider">XXII</span>
          </h1>

          <p className="text-white/80 text-lg sm:text-xl font-light leading-relaxed max-w-lg mb-10">
            {t("hero.tagline")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#rooms"
              className="inline-flex items-center justify-center gap-2 bg-white text-stone-900 px-8 py-4 text-sm tracking-wide rounded-full hover:bg-amber-50 transition-colors"
            >
              {t("hero.cta")}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <div className="w-px h-8 bg-white/30 animate-pulse" />
      </div>
    </section>
  );
}

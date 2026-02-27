"use client";

import { useI18n } from "@/lib/i18n-context";

export default function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Label */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-px bg-amber-800" />
          <span className="text-amber-800 text-xs tracking-[0.25em] uppercase">
            {t("about.label")}
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Text */}
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 leading-tight mb-8">
              {t("about.title")}
            </h2>
            <div className="space-y-5 text-stone-600 leading-relaxed">
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
              <p className="text-stone-800 font-medium italic font-serif text-lg">
                {t("about.p3")}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-stone-200">
              <div>
                <div className="text-amber-800 font-serif text-2xl mb-1">2</div>
                <div className="text-stone-500 text-sm">{t("about.historic")}</div>
              </div>
              <div>
                <div className="text-amber-800 font-serif text-2xl mb-1">2</div>
                <div className="text-stone-500 text-sm">{t("about.modern")}</div>
              </div>
              <div>
                <div className="text-amber-800 font-serif text-2xl mb-1">4</div>
                <div className="text-stone-500 text-sm">{t("about.rooms")}</div>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
                  alt="Courtyard"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square bg-amber-50 flex items-center justify-center p-8">
                <div className="text-center">
                  <span className="font-serif text-4xl text-amber-800 block">XXII</span>
                  <span className="text-stone-400 text-xs tracking-[0.2em] uppercase mt-2 block">
                    Borgomanero
                  </span>
                </div>
              </div>
            </div>
            <div className="pt-8 space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80"
                  alt="Room interior"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt="Lake Orta"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

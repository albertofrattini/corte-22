"use client";

import { useI18n } from "@/lib/i18n-context";

export default function Buildings() {
  const { t } = useI18n();

  return (
    <section className="py-24 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-px bg-amber-800" />
          <span className="text-amber-800 text-xs tracking-[0.25em] uppercase">
            {t("buildings.label")}
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 leading-tight mb-16">
          {t("buildings.title")}
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Historic */}
          <div className="group relative rounded-3xl overflow-hidden bg-white">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                alt="Historic building"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-stone-900">
                  {t("buildings.historic.title")}
                </h3>
              </div>
              <p className="text-stone-600 leading-relaxed">
                {t("buildings.historic.desc")}
              </p>
              <div className="flex gap-2 mt-6">
                <span className="px-3 py-1 bg-stone-100 rounded-full text-stone-600 text-xs">
                  Camera Sofia
                </span>
                <span className="px-3 py-1 bg-stone-100 rounded-full text-stone-600 text-xs">
                  Camera Carolina
                </span>
              </div>
            </div>
          </div>

          {/* Modern */}
          <div className="group relative rounded-3xl overflow-hidden bg-white">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="Modern building"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-stone-900">
                  {t("buildings.modern.title")}
                </h3>
              </div>
              <p className="text-stone-600 leading-relaxed">
                {t("buildings.modern.desc")}
              </p>
              <div className="flex gap-2 mt-6">
                <span className="px-3 py-1 bg-stone-100 rounded-full text-stone-600 text-xs">
                  Appartamento
                </span>
                <span className="px-3 py-1 bg-stone-100 rounded-full text-stone-600 text-xs">
                  Camera di Letta
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

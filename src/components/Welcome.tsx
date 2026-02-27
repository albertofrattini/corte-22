"use client";

import { useI18n } from "@/lib/i18n-context";

const amenities = [
  {
    key: "coffee",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h1a4 4 0 010 8h-1M3 8h14v9a4 4 0 01-4 4H7a4 4 0 01-4-4V8zm2-4h10m-5-2v2" />
      </svg>
    ),
  },
  {
    key: "water",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3c-4 6-8 9.5-8 13a8 8 0 0016 0c0-3.5-4-7-8-13z" />
      </svg>
    ),
  },
  {
    key: "tea",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 11h12a4 4 0 010 8H4m0-8V7a2 2 0 012-2h8a2 2 0 012 2v4M4 11v8m4-12v-1m4 1v-1" />
      </svg>
    ),
  },
  {
    key: "biscuits",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.75 1.75 0 003 15.546M12 3v2m4.243 1.757l-1.414 1.414M20 12h-2M6 12H4m2.343-4.829L4.93 5.757M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function Welcome() {
  const { t } = useI18n();

  return (
    <section className="py-24 lg:py-32 bg-amber-50/50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-amber-800" />
            <span className="text-amber-800 text-xs tracking-[0.25em] uppercase">
              {t("welcome.label")}
            </span>
            <div className="w-8 h-px bg-amber-800" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 leading-tight mb-6">
            {t("welcome.title")}
          </h2>

          <p className="text-stone-600 leading-relaxed text-lg mb-16">
            {t("welcome.desc")}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {amenities.map((amenity) => (
            <div
              key={amenity.key}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4 text-amber-800">
                {amenity.icon}
              </div>
              <span className="text-stone-700 text-sm font-medium">
                {t(`welcome.${amenity.key}`)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

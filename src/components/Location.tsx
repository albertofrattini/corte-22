"use client";

import { useI18n } from "@/lib/i18n-context";

const destinations = [
  {
    key: "orta",
    image: "https://images.unsplash.com/photo-1568870523-e9e0141bfae8?w=600&q=80",
  },
  {
    key: "maggiore",
    image: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=600&q=80",
  },
  {
    key: "mountains",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
  },
  {
    key: "wine",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&q=80",
  },
];

export default function Location() {
  const { t } = useI18n();

  return (
    <section id="location" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-px bg-amber-800" />
          <span className="text-amber-800 text-xs tracking-[0.25em] uppercase">
            {t("location.label")}
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 leading-tight">
            {t("location.title")}
          </h2>
          <div className="flex items-end">
            <p className="text-stone-600 leading-relaxed text-lg">
              {t("location.desc")}
            </p>
          </div>
        </div>

        {/* Lake & Mountain Image Banner */}
        <div className="rounded-3xl overflow-hidden aspect-[21/9] mb-16 relative">
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80"
            alt="Italian lakes panorama"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-white text-sm font-light tracking-wide">
              {t("location.center")} — {t("location.centerDesc")}
            </span>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.key}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4]"
            >
              <img
                src={dest.image}
                alt={t(`location.${dest.key}`)}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-serif text-lg mb-1">
                  {t(`location.${dest.key}`)}
                </h3>
                <p className="text-white/70 text-xs leading-relaxed">
                  {t(`location.${dest.key}Desc`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

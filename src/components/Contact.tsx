"use client";

import { useI18n } from "@/lib/i18n-context";

export default function Contact() {
  const { t } = useI18n();

  return (
    <section id="contact" className="py-24 lg:py-32 bg-stone-900 text-white relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-amber-400" />
              <span className="text-amber-400 text-xs tracking-[0.25em] uppercase">
                {t("contact.label")}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6">
              {t("contact.title")}
            </h2>

            <p className="text-stone-400 leading-relaxed text-lg mb-12">
              {t("contact.desc")}
            </p>

            <div className="space-y-6">
              <a
                href="mailto:info@corte22.it"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center group-hover:bg-amber-800 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                    {t("contact.email")}
                  </div>
                  <div className="text-white group-hover:text-amber-200 transition-colors">
                    info@corte22.it
                  </div>
                </div>
              </a>

              <a
                href="tel:+390000000000"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center group-hover:bg-amber-800 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                    {t("contact.phone")}
                  </div>
                  <div className="text-white group-hover:text-amber-200 transition-colors">
                    +39 000 000 0000
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                    {t("contact.address")}
                  </div>
                  <div className="text-white">
                    Via della Corte 22, Borgomanero (NO)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — CTA Card */}
          <div className="flex items-center">
            <div className="w-full bg-stone-800/50 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-stone-700/50">
              <div className="text-center">
                <div className="font-serif text-5xl text-amber-400 mb-4">XXII</div>
                <h3 className="font-serif text-2xl text-white mb-3">Corte XXII</h3>
                <p className="text-stone-400 text-sm mb-8">Borgomanero, Piemonte, Italia</p>

                <div className="space-y-4">
                  <a
                    href="https://www.booking.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-amber-700 hover:bg-amber-800 text-white py-4 rounded-full text-sm tracking-wide transition-colors"
                  >
                    {t("contact.booking")}
                  </a>
                  <a
                    href="mailto:info@corte22.it"
                    className="block w-full bg-transparent border border-stone-600 hover:border-stone-400 text-white py-4 rounded-full text-sm tracking-wide transition-colors"
                  >
                    {t("contact.email")}
                  </a>
                </div>

                {/* Mountain silhouette decoration */}
                <div className="mt-10 pt-8 border-t border-stone-700/50">
                  <svg viewBox="0 0 400 60" className="w-full text-stone-700/50" fill="currentColor">
                    <path d="M0 60 L50 25 L80 40 L130 10 L170 35 L200 15 L240 40 L280 20 L320 38 L360 12 L400 30 L400 60 Z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useI18n } from "@/lib/i18n-context";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-stone-950 text-stone-400 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-white font-serif text-lg">Corte</span>
            <span className="text-amber-400 font-serif text-lg tracking-wider">XXII</span>
          </div>

          <p className="text-stone-500 text-sm text-center">
            {t("footer.tagline")}
          </p>

          <div className="text-stone-500 text-xs">
            &copy; {new Date().getFullYear()} Corte XXII. {t("footer.rights")}.
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useI18n } from "@/lib/i18n-context";

const roomImages = [
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=700&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=700&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=700&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80",
];

type RoomKey = "sofia" | "carolina" | "apartment" | "letta";

interface RoomData {
  key: RoomKey;
  image: string;
  tags: string[];
}

const rooms: RoomData[] = [
  { key: "sofia", image: roomImages[0], tags: ["privateBath", "sharedKitchen"] },
  { key: "carolina", image: roomImages[1], tags: ["privateBath", "sharedKitchen"] },
  { key: "apartment", image: roomImages[2], tags: ["privateBath", "independent"] },
  { key: "letta", image: roomImages[3], tags: ["privateBath"] },
];

export default function Rooms() {
  const { t } = useI18n();

  return (
    <section id="rooms" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-px bg-amber-800" />
          <span className="text-amber-800 text-xs tracking-[0.25em] uppercase">
            {t("rooms.label")}
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 leading-tight mb-16">
          {t("rooms.title")}
        </h2>

        <div className="grid sm:grid-cols-2 gap-8">
          {rooms.map((room) => (
            <div
              key={room.key}
              className="group bg-stone-50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={room.image}
                  alt={t(`rooms.${room.key}.name`)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs text-stone-700">
                    {t(`rooms.${room.key}.floor`)}
                  </span>
                </div>
              </div>

              <div className="p-6 lg:p-8">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-serif text-xl lg:text-2xl text-stone-900">
                    {t(`rooms.${room.key}.name`)}
                  </h3>
                  <span className="flex items-center gap-1 text-stone-500 text-sm shrink-0 ml-4">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    {t(`rooms.${room.key}.capacity`)}
                  </span>
                </div>

                <p className="text-stone-600 text-sm leading-relaxed mb-4">
                  {t(`rooms.${room.key}.desc`)}
                </p>

                {room.key === "carolina" && (
                  <div className="flex items-center gap-2 mb-4 text-amber-800 text-xs bg-amber-50 px-3 py-2 rounded-lg">
                    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {t("rooms.carolina.note")}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-6">
                  {room.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white rounded-full text-xs text-stone-600 border border-stone-200"
                    >
                      {t(`rooms.${tag}`)}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-amber-800 text-sm font-medium hover:text-amber-900 transition-colors group/link"
                >
                  {t("rooms.inquire")}
                  <svg
                    className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

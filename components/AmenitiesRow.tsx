import { AirVent, Car, Coffee, Sparkles, Wifi, Waves } from "lucide-react";
import { content } from "@/lib/content";

const icons = {
  wifi: Wifi,
  pool: Waves,
  breakfast: Coffee,
  ac: AirVent,
  parking: Car,
  quiet: Sparkles,
} as const;

export function AmenitiesRow() {
  return (
    <section
      dir="rtl"
      className="relative z-10 border-t border-[rgba(201,164,104,0.18)] bg-[#141312] px-6 py-10"
      aria-label="שירותים במלון"
    >
      <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6">
        {content.amenities.map((a) => {
          const Icon = icons[a.id as keyof typeof icons];
          return (
            <li key={a.id} className="flex items-center gap-2 text-[13px] text-[rgba(243,235,224,0.82)]">
              <Icon className="text-[#c9a468]" size={18} strokeWidth={1.25} aria-hidden />
              {a.label}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
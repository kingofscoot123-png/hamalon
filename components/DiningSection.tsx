import { GoldButton } from "@/components/GoldButton";
import { content } from "@/lib/content";
import { images } from "@/lib/images";

export function DiningSection() {
  return (
    <section
      id="dining"
      dir="rtl"
      className="relative z-10 border-t border-[rgba(201,164,104,0.18)] bg-[#141312] px-6 py-20 text-[#f3ebe0]"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <div className="aspect-[4/3] overflow-hidden rounded-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.courtyardDining}
            alt="שולחן ארוחה בחצר עם אור נרות וקשתות אבן"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a468]">{content.dining.kicker}</p>
          <h2
            className="mt-3 text-[clamp(1.8rem,3.5vw,2.4rem)] font-normal leading-tight"
            style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
          >
            {content.dining.title}
          </h2>
          <p className="mt-4 text-[14px] text-[rgba(243,235,224,0.75)]">{content.dining.chef}</p>
          <p className="mt-2 text-[13px] text-[#c9a468]">{content.dining.hours}</p>
          <p className="mt-4 text-[13px] leading-relaxed text-[rgba(243,235,224,0.68)]">{content.dining.kashrut}</p>
          <ul className="mt-6 space-y-2 border-t border-[rgba(243,235,224,0.1)] pt-6 text-[14px] text-[rgba(243,235,224,0.8)]">
            {content.dining.sample.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <GoldButton href={content.whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-8">
            הזמנת מקום לערב
          </GoldButton>
        </div>
      </div>
    </section>
  );
}
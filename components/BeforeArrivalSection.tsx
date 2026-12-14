import { GoldButtonOutline } from "@/components/GoldButton";
import { content } from "@/lib/content";

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent("רחוב סמדר 13 ראש העין")}&output=embed`;

export function BeforeArrivalSection() {
  const b = content.beforeArrival;
  const rows = [
    ["צ'ק-אין", `מ־${b.checkIn}`],
    ["צ'ק-אאוט", `עד ${b.checkOut}`],
    ["ארוחת בוקר", b.breakfast],
    ["חניה", b.parking],
    ["ביטולים", b.cancellation],
    ["ילדים", b.children],
    ["חיות", b.pets],
    ["נגישות", b.accessibility],
    ["כשרות", b.kosher],
    ["מרחק", b.distanceTelAviv],
  ] as const;

  return (
    <section
      id="arrival"
      dir="rtl"
      className="relative z-10 border-t border-[rgba(201,164,104,0.18)] bg-[#0f0e0d] px-6 py-20 text-[#f3ebe0]"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a468]">לפני שמגיעים</p>
        <h2
          className="mt-3 text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal"
          style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
        >
          מה חשוב לדעת
        </h2>
        <InfoGrid rows={rows} />
        <a
          href={content.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block overflow-hidden rounded-sm border border-[rgba(201,164,104,0.2)]"
        >
          <iframe
            title={`מפת ${content.address}`}
            src={MAP_EMBED}
            className="h-64 w-full grayscale-[30%] contrast-[1.05] md:h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </a>
        <MapNavLinks />
      </div>
    </section>
  );
}

function InfoGrid({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <dl className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label} className="border-b border-[rgba(243,235,224,0.08)] pb-3">
          <dt className="text-[11px] uppercase tracking-[0.14em] text-[#c9a468]">{label}</dt>
          <dd className="mt-1 text-[14px] leading-relaxed text-[rgba(243,235,224,0.82)]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function MapNavLinks() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <GoldButtonOutline href={content.wazeHref} target="_blank" rel="noopener noreferrer">
        ניווט בוויז
      </GoldButtonOutline>
      <GoldButtonOutline href={content.mapsHref} target="_blank" rel="noopener noreferrer">
        Google Maps
      </GoldButtonOutline>
    </div>
  );
}
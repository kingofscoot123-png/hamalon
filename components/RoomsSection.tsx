import { GoldButton } from "@/components/GoldButton";
import { content, roomBookingMessage, whatsappBooking } from "@/lib/content";

export function RoomsSection() {
  return (
    <section
      id="rooms"
      dir="rtl"
      className="relative z-10 border-t border-[rgba(201,164,104,0.18)] bg-[#141312] px-6 py-20 text-[#f3ebe0]"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a468]">לינה</p>
        <h2
          className="mt-3 max-w-2xl text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal leading-tight"
          style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
        >
          שלוש דרכים להתארח
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[rgba(243,235,224,0.72)]">
          מחירים מוצגים להמחשה — סופיים באישור אישי בוואטסאפ.
        </p>

        <ul className="mt-14 grid gap-12 lg:grid-cols-3">
          {content.rooms.map((room) => {
            const href = whatsappBooking(roomBookingMessage(room.title));
            return (
              <li key={room.id} className="flex flex-col">
                <RoomPhoto src={room.image} alt={room.alt} />
                <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-[#c9a468]">{room.units}</p>
                <h3
                  className="mt-2 text-2xl font-normal"
                  style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
                >
                  {room.title}
                </h3>
                <p className="mt-1 text-[14px] text-[rgba(243,235,224,0.7)]">{room.subtitle}</p>
                <dl className="mt-5 space-y-2 text-[13px] text-[rgba(243,235,224,0.78)]">
                  <RoomMetaRow label="גודל" value={`${room.sqm} מ״ר`} />
                  <RoomMetaRow label="מיטה" value={room.bed} />
                  <RoomMetaRow label="נוף" value={room.view} />
                </dl>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {room.amenities.map((a) => (
                    <li
                      key={a}
                      className="rounded-full border border-[rgba(201,164,104,0.35)] px-3 py-1 text-[11px] text-[#c9a468]"
                    >
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[15px]">
                  החל מ־
                  <span className="text-xl text-[#f3ebe0]" style={{ fontFamily: '"Frank Ruhl Libre", serif' }}>
                    ₪{room.priceFrom.toLocaleString("he-IL")}
                  </span>{" "}
                  ללילה
                </p>
                <GoldButton href={href} target="_blank" rel="noopener noreferrer" className="mt-6 w-full sm:w-auto">
                  הזמנה
                </GoldButton>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function RoomMetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-[rgba(243,235,224,0.08)] pb-2">
      <dt className="text-[rgba(243,235,224,0.5)]">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function RoomPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#1a1816]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
    </div>
  );
}
import { content } from "@/lib/content";

export function FaqSection() {
  return (
    <section
      id="faq"
      dir="rtl"
      className="relative z-10 border-t border-[rgba(201,164,104,0.18)] bg-[#141312] px-6 py-20 text-[#f3ebe0]"
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a468]">שאלות נפוצות</p>
        <h2
          className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-normal"
          style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
        >
          לפני ששולחים הודעה
        </h2>
        <ul className="mt-10 divide-y divide-[rgba(243,235,224,0.1)]">
          {content.faq.map((item) => (
            <li key={item.q} className="py-6">
              <h3 className="text-[15px] font-medium text-[#f3ebe0]">{item.q}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[rgba(243,235,224,0.72)]">{item.a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
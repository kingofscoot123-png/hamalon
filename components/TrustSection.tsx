import { content } from "@/lib/content";

export function TrustSection() {
  return (
    <section dir="rtl" className="relative z-10 border-t border-[rgba(201,164,104,0.12)] bg-[#141312] px-6 py-16 text-center">
      <div className="mx-auto max-w-2xl">
        <h2
          className="text-xl font-normal text-[#f3ebe0]"
          style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
        >
          {content.trust.headline}
        </h2>
        <p className="mt-4 text-[14px] leading-relaxed text-[rgba(243,235,224,0.68)]">{content.trust.body}</p>
        <a
          href={content.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-[13px] text-[#c9a468] underline-offset-4 hover:underline"
        >
          {content.trust.mapsCta}
        </a>
      </div>
    </section>
  );
}
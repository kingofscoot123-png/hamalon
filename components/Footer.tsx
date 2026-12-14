import { content } from "@/lib/content";

export function Footer() {
  return (
    <footer
      dir="rtl"
      className="border-t border-[rgba(201,164,104,0.18)] bg-[#0a0705] px-6 py-16 text-center text-[#f3ebe0]"
      style={{ fontFamily: "Heebo, Arial, sans-serif" }}
    >
      <p className="tracking-[0.14em] text-[#c9a468]">{content.footer}</p>
      <a href={content.phoneHref} className="mt-4 block text-lg text-[#f3ebe0] transition hover:text-[#c9a468]">
        {content.phoneDisplay}
      </a>
      <a
        href={content.mapsHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-[rgba(243,235,224,0.72)] transition hover:text-[#c9a468]"
      >
        {content.address}
      </a>
    </footer>
  );
}

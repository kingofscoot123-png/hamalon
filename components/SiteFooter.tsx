import Link from "next/link";
import { asset } from "@/lib/asset";
import { content } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer
      dir="rtl"
      className="border-t border-[rgba(201,164,104,0.18)] bg-[#0a0705] px-6 pb-28 pt-16 text-[#f3ebe0] md:pb-16"
      style={{ fontFamily: "Heebo, Arial, sans-serif" }}
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        <div>
          <p className="text-lg tracking-[0.08em] text-[#c9a468]" style={{ fontFamily: '"Frank Ruhl Libre", serif' }}>
            {content.brand}
          </p>
          <p className="mt-2 text-[13px] text-[rgba(243,235,224,0.65)]">{content.tagline}</p>
          <p className="mt-4 text-[12px] text-[rgba(243,235,224,0.5)]">{content.legal.businessNote}</p>
        </div>
        <nav aria-label="ניווט תחתון">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#c9a468]">ניווט</p>
          <ul className="mt-4 space-y-2 text-[14px]">
            {content.nav.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[rgba(243,235,224,0.78)] hover:text-[#c9a468]">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link href={asset("/terms")} className="text-[rgba(243,235,224,0.78)] hover:text-[#c9a468]">
                {content.legal.terms}
              </Link>
            </li>
            <li>
              <Link href={asset("/accessibility")} className="text-[rgba(243,235,224,0.78)] hover:text-[#c9a468]">
                {content.legal.accessibility}
              </Link>
            </li>
            <li>
              <Link href={asset("/privacy")} className="text-[rgba(243,235,224,0.78)] hover:text-[#c9a468]">
                {content.legal.privacy}
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#c9a468]">יצירת קשר</p>
          <p className="mt-4 text-[13px] text-[rgba(243,235,224,0.65)]">שעות מענה: {content.serviceHours}</p>
          <a href={content.phoneHref} className="mt-3 block text-lg hover:text-[#c9a468]">
            {content.phoneDisplay}
          </a>
          <a
            href={content.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-[14px] text-[#c9a468]"
          >
            וואטסאפ
          </a>
          <a
            href={content.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-[14px] text-[rgba(243,235,224,0.72)] hover:text-[#c9a468]"
          >
            {content.address}
          </a>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-[rgba(243,235,224,0.08)] pt-8 text-center text-[12px] text-[rgba(243,235,224,0.45)]">
        {content.footer} · {content.operator}
      </p>
    </footer>
  );
}
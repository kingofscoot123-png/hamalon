import Link from "next/link";
import { asset } from "@/lib/asset";
import { content } from "@/lib/content";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-6 py-20 text-[#f3ebe0]">
      <Link href={asset("/")} className="text-[13px] text-[#c9a468] hover:underline">
        ← חזרה ל{content.brand}
      </Link>
      <h1
        className="mt-8 text-3xl font-normal"
        style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
      >
        {title}
      </h1>
      <div className="prose-invert mt-8 space-y-4 text-[15px] leading-relaxed text-[rgba(243,235,224,0.85)]">
        {children}
      </div>
    </main>
  );
}
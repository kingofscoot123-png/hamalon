"use client";

import { ArrivalPalaceScroll } from "@/components/ui/arrival-palace-scroll";

const PALACE_FONTS =
  '"Heebo", "Frank Ruhl Libre", "Albert Sans", ui-sans-serif, system-ui, sans-serif';

export function ArrivalPalaceSite() {
  return (
    <div className="min-h-screen bg-[#141312]" dir="rtl" style={{ fontFamily: PALACE_FONTS }}>
      <ArrivalPalaceScroll />
    </div>
  );
}

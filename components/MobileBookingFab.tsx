"use client";

import { content } from "@/lib/content";

export function MobileBookingFab() {
  return (
    <a
      href={content.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-0 inset-x-0 z-50 flex items-center justify-center border-t border-[rgba(201,164,104,0.35)] bg-[#c9a468] py-4 text-[14px] font-semibold text-[#141312] md:hidden"
      dir="rtl"
    >
      הזמנת חדר
    </a>
  );
}
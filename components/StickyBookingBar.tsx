"use client";

import { useEffect, useState } from "react";
import { content, roomBookingMessage, whatsappBooking } from "@/lib/content";

export function StickyBookingBar() {
  const [visible, setVisible] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = whatsappBooking(roomBookingMessage("כללי", checkIn, checkOut, guests));

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 hidden border-b border-[rgba(201,164,104,0.25)] bg-[rgba(20,19,18,0.94)] px-4 py-3 backdrop-blur-md transition duration-300 md:block ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
      }`}
      dir="rtl"
      aria-hidden={!visible}
    >
      <form
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 text-[#f3ebe0]"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(href, "_blank", "noopener,noreferrer");
        }}
      >
        <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.16em] text-[#c9a468]">
          כניסה
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="rounded-md border border-[rgba(243,235,224,0.2)] bg-[#1a1816] px-3 py-2 text-[13px] text-[#f3ebe0]"
          />
        </label>
        <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.16em] text-[#c9a468]">
          יציאה
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="rounded-md border border-[rgba(243,235,224,0.2)] bg-[#1a1816] px-3 py-2 text-[13px] text-[#f3ebe0]"
          />
        </label>
        <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.16em] text-[#c9a468]">
          אורחים
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="rounded-md border border-[rgba(243,235,224,0.2)] bg-[#1a1816] px-3 py-2 text-[13px] text-[#f3ebe0]"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={String(n)}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="mt-4 rounded-full border border-[#c9a468] bg-[#c9a468] px-8 py-2.5 text-[13px] font-semibold text-[#141312] transition hover:bg-transparent hover:text-[#c9a468] md:mt-5"
        >
          בדיקת זמינות
        </button>
        <a href={content.phoneHref} className="mt-5 hidden text-[12px] text-[rgba(243,235,224,0.6)] lg:inline">
          {content.phoneDisplay}
        </a>
      </form>
    </div>
  );
}
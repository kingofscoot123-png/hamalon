"use client";

import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { content } from "@/lib/content";

export function GallerySection() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <section
      id="gallery"
      dir="rtl"
      className="relative z-10 border-t border-[rgba(201,164,104,0.18)] bg-[#0f0e0d] px-6 py-20 text-[#f3ebe0]"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a468]">גלריה</p>
        <h2
          className="mt-3 text-[clamp(1.8rem,3.5vw,2.6rem)] font-normal"
          style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
        >
          מהחדר אל החצר
        </h2>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {content.gallery.map((item, i) => (
            <li key={item.src} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block h-full w-full overflow-hidden rounded-sm bg-[#1a1816] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9a468]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  className="aspect-square h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="sr-only">הגדלת תמונה</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && content.gallery[open] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal
          aria-label="תצוגת תמונה מוגדלת"
          onClick={close}
        >
          <button
            type="button"
            className="absolute left-4 top-4 rounded-full border border-[rgba(243,235,224,0.3)] p-2 text-[#f3ebe0]"
            onClick={close}
            aria-label="סגירה"
          >
            <X size={20} />
          </button>
          <figure className="max-h-[90vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.gallery[open].src}
              alt={content.gallery[open].alt}
              className="max-h-[85vh] w-auto max-w-full object-contain"
            />
            <figcaption className="mt-3 text-center text-[13px] text-[rgba(243,235,224,0.7)]">
              {content.gallery[open].alt}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
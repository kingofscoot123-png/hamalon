import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center rounded-full border border-[#c9a468] bg-[#c9a468] px-6 py-3 text-[13px] font-semibold text-[#141312] transition hover:bg-transparent hover:text-[#c9a468] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a468]";

export function GoldButton({ className = "", ...props }: ComponentProps<"a">) {
  return <a className={`${base} ${className}`} {...props} />;
}

export function GoldButtonOutline({ className = "", ...props }: ComponentProps<"a">) {
  return (
    <a
      className={`inline-flex items-center justify-center rounded-full border border-[rgba(243,235,224,0.28)] px-6 py-3 text-[13px] font-medium text-[#f3ebe0] transition hover:border-[#c9a468] hover:text-[#c9a468] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a468] ${className}`}
      {...props}
    />
  );
}
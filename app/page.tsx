import { ArrivalPalaceSite } from "@/components/ArrivalPalaceSite";
import { BookingStrip } from "@/components/BookingStrip";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <main id="top" className="min-h-screen bg-[#141312]">
      <ArrivalPalaceSite />
      <BookingStrip />
      <Footer />
    </main>
  );
}

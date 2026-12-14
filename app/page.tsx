import { ArrivalPalaceSite } from "@/components/ArrivalPalaceSite";
import { AmenitiesRow } from "@/components/AmenitiesRow";
import { BeforeArrivalSection } from "@/components/BeforeArrivalSection";
import { BookingStrip } from "@/components/BookingStrip";
import { DiningSection } from "@/components/DiningSection";
import { FaqSection } from "@/components/FaqSection";
import { GallerySection } from "@/components/GallerySection";
import { MobileBookingFab } from "@/components/MobileBookingFab";
import { RoomsSection } from "@/components/RoomsSection";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyBookingBar } from "@/components/StickyBookingBar";
import { TrustSection } from "@/components/TrustSection";

export default function Page() {
  return (
    <main id="top" className="min-h-screen bg-[#141312]">
      <StickyBookingBar />
      <ArrivalPalaceSite />
      <AmenitiesRow />
      <RoomsSection />
      <GallerySection />
      <DiningSection />
      <BeforeArrivalSection />
      <TrustSection />
      <FaqSection />
      <BookingStrip />
      <SiteFooter />
      <MobileBookingFab />
    </main>
  );
}
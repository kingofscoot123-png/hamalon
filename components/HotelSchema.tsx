import { content } from "@/lib/content";
import { images } from "@/lib/images";

export function HotelSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: content.brand,
    description: content.meta.description,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://kingofscoot123-png.github.io/hamalon",
    telephone: "+972-54-353-4973",
    image: images.og,
    address: {
      "@type": "PostalAddress",
      streetAddress: "סמדר 13",
      addressLocality: "ראש העין",
      addressCountry: "IL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 32.095,
      longitude: 34.954,
    },
    checkinTime: "16:00",
    checkoutTime: "11:00",
    amenityFeature: content.amenities.map((a) => ({
      "@type": "LocationFeatureSpecification",
      name: a.label,
      value: true,
    })),
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
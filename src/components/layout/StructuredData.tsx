import { BUSINESS } from "@/lib/constants";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: BUSINESS.name,
    description:
      "Experience comfort, tranquility, and unforgettable stays at Stay-In. Premium motel and stay-in house in the mountains.",
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    url: "https://stay-in.vercel.app",
    image: "https://stay-in.vercel.app/og-image.jpg",
    priceRange: "₱700 - ₱2,500",
    address: BUSINESS.address
      ? {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.address,
        }
      : undefined,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi" },
      { "@type": "LocationFeatureSpecification", name: "Air Conditioning" },
      { "@type": "LocationFeatureSpecification", name: "Free Parking" },
      { "@type": "LocationFeatureSpecification", name: "Hot Shower" },
      { "@type": "LocationFeatureSpecification", name: "Outdoor Kitchen" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

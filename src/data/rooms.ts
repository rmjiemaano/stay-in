/**
 * Room data for Stay-In.
 * Replace images, names, descriptions, and pricing with real content.
 */

export type Room = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  pricePerNight: number;
  capacity: number;
  bedType: string;
  size: string;
  amenities: string[];
  images: {
    src: string;
    alt: string;
  }[];
  featured?: boolean;
};

export const rooms: Room[] = [
  {
    id: "budget-room",
    name: "Budget Room",
    tagline: "Cozy & affordable",
    description:
      "A warm and inviting room with everything you need for a comfortable night's rest. Perfect for solo travelers or couples looking for great value without compromise.",
    pricePerNight: 500,
    capacity: 2,
    bedType: "1 Double Bed",
    size: "20 sqm",
    amenities: [
      "Free Wi-Fi",
      "Air Conditioning",
      "Hot Shower",
      "Flat-screen TV",
      "Fresh Towels",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        alt: "Cozy budget room with double bed and warm lighting",
      },
      {
        src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
        alt: "Budget room seating area with flat-screen TV",
      },
      {
        src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
        alt: "Clean bathroom with hot shower",
      },
    ],
    featured: true,
  },
  {
    id: "standard-room",
    name: "Standard Room",
    tagline: "Relax in comfort",
    description:
      "A spacious room with a queen bed, private balcony, and lovely views. Great for couples or business travelers who want a little extra space to unwind.",
    pricePerNight: 800,
    capacity: 2,
    bedType: "1 Queen Bed",
    size: "25 sqm",
    amenities: [
      "Free Wi-Fi",
      "Air Conditioning",
      "Private Balcony",
      "Hot Shower",
      "Flat-screen TV",
      "Mini Refrigerator",
      "Work Desk",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
        alt: "Standard room with queen bed and balcony view",
      },
      {
        src: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
        alt: "Private balcony with mountain view",
      },
      {
        src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
        alt: "Work desk and mini refrigerator area",
      },
    ],
    featured: true,
  },
  {
    id: "family-room",
    name: "Family Room",
    tagline: "Room for the whole family",
    description:
      "A generous space with a queen bed and bunk bed. Plenty of room for the kids to play and the adults to relax. Warm, homey, and built for making memories together.",
    pricePerNight: 1200,
    capacity: 6,
    bedType: "1 Queen + 1 Bunk Bed",
    size: "35 sqm",
    amenities: [
      "Free Wi-Fi",
      "Air Conditioning",
      "Hot Shower",
      "Flat-screen TV",
      "Bunk Bed for Kids",
      "Extra Storage",
      "Garden Access",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
        alt: "Family room with queen bed and bunk bed",
      },
      {
        src: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80",
        alt: "Kids bunk bed area with fun decor",
      },
      {
        src: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80",
        alt: "Family room spacious living area",
      },
    ],
  },
  {
    id: "barkada-room",
    name: "Barkada Room",
    tagline: "Perfect for groups",
    description:
      "The ultimate group stay room! With multiple beds and plenty of floor space, it's ideal for barkada getaways, team outings, or family reunions. Big enough for everyone to stay together.",
    pricePerNight: 1500,
    capacity: 10,
    bedType: "4 Double Beds + 2 Extra Mattresses",
    size: "50 sqm",
    amenities: [
      "Free Wi-Fi",
      "Air Conditioning",
      "Hot Shower",
      "Flat-screen TV",
      "Mini Refrigerator",
      "Extra Mattresses",
      "Large Common Area",
      "Garden Access",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80",
        alt: "Spacious barkada room with multiple beds for groups",
      },
      {
        src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
        alt: "Large common area with seating for the whole group",
      },
      {
        src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
        alt: "Barkada room with air conditioning and flat-screen TV",
      },
    ],
    featured: true,
  },
];

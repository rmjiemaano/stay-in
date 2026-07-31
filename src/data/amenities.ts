/**
 * Placeholder amenity data.
 * Replace with real amenities, resort features, and services.
 * Use camelCase icon names from lucide-react.
 */

export type AmenityCategory = "room-comforts" | "outdoor" | "services" | "kitchen-dining";

export type Amenity = {
  id: string;
  icon: string; // Lucide icon name (kebab-case)
  title: string;
  description: string;
  category: AmenityCategory;
};

export type AmenityGroup = {
  category: AmenityCategory;
  label: string;
  description: string;
  items: Amenity[];
};

export const amenityGroups: AmenityGroup[] = [
  {
    category: "room-comforts",
    label: "Room Comforts",
    description: "Everything you need for a restful, relaxing stay.",
    items: [
      {
        id: "ac",
        icon: "thermometer-snowflake",
        title: "Air Conditioning",
        description:
          "Every room is equipped with reliable, climate-controlled air conditioning for your comfort.",
        category: "room-comforts",
      },
      {
        id: "wifi",
        icon: "wifi",
        title: "Free High-Speed Wi-Fi",
        description:
          "Stay connected throughout the property with fast, free wireless internet.",
        category: "room-comforts",
      },
      {
        id: "tv",
        icon: "tv",
        title: "Flat-Screen TV",
        description:
          "Kick back and enjoy cable channels and streaming on a modern flat-screen TV.",
        category: "room-comforts",
      },
      {
        id: "shower",
        icon: "shower-head",
        title: "Hot Shower",
        description:
          "Powerful hot water systems so you always get a great shower, any time of day.",
        category: "room-comforts",
      },
      {
        id: "linens",
        icon: "bed-single",
        title: "Premium Bedding",
        description:
          "High-thread-count sheets, plush pillows, and cozy duvets on every bed.",
        category: "room-comforts",
      },
      {
        id: "comfort-rooms",
        icon: "toilet",
        title: "Clean Comfort Rooms",
        description:
          "Spotlessly clean bathrooms and toilets (CR), regularly sanitized for your peace of mind.",
        category: "room-comforts",
      },
    ],
  },
  {
    category: "outdoor",
    label: "Outdoor & Nature",
    description: "Step outside and soak in the fresh air and beautiful surroundings.",
    items: [
      {
        id: "garden",
        icon: "flower-2",
        title: "Lush Gardens",
        description:
          "Stroll through our well-maintained gardens with native plants and flowers.",
        category: "outdoor",
      },
      {
        id: "view-deck",
        icon: "mountain",
        title: "Scenic View Deck",
        description:
          "A shared deck with stunning mountain and valley views. Perfect for sunrise coffee.",
        category: "outdoor",
      },
      {
        id: "bonfire",
        icon: "flame",
        title: "Bonfire Area",
        description:
          "Evenings by the fire pit under the stars. A guest favorite every night.",
        category: "outdoor",
      },
      {
        id: "parking",
        icon: "car",
        title: "Free Parking",
        description:
          "Secure, well-lit parking available for all guests at no extra charge.",
        category: "outdoor",
      },
      {
        id: "outdoor-kitchen",
        icon: "cooking-pot",
        title: "Outdoor Kitchen",
        description:
          "A fully equipped open-air kitchen. Cook your own meals, grill fresh food, and dine under the sky.",
        category: "outdoor",
      },
    ],
  },
  {
    category: "services",
    label: "Guest Services",
    description: "We take care of the details so you can focus on relaxing.",
    items: [
      {
        id: "reception",
        icon: "concierge-bell",
        title: "24/7 Reception",
        description:
          "Friendly staff available around the clock to assist with anything you need.",
        category: "services",
      },
      {
        id: "housekeeping",
        icon: "sparkles",
        title: "Daily Housekeeping",
        description:
          "Fresh towels, made beds, and a tidy room. Every single day of your stay.",
        category: "services",
      },
      {
        id: "laundry",
        icon: "shirt",
        title: "Laundry Service",
        description:
          "Wash-and-fold laundry service available so you can pack light.",
        category: "services",
      },
      {
        id: "tours",
        icon: "map",
        title: "Tour Assistance",
        description:
          "We can help arrange local tours, hikes, and activities to explore the area.",
        category: "services",
      },
    ],
  },
  {
    category: "kitchen-dining",
    label: "Kitchen & Dining",
    description: "Great food and drinks without leaving the property.",
    items: [
      {
        id: "breakfast",
        icon: "coffee",
        title: "Complimentary Breakfast",
        description:
          "Start your day right with a free hot breakfast featuring local favorites.",
        category: "kitchen-dining",
      },
      {
        id: "grill",
        icon: "chef-hat",
        title: "BBQ Grill Station",
        description:
          "Fire up the communal grill for an outdoor feast with family and friends.",
        category: "kitchen-dining",
      },
      {
        id: "minibar",
        icon: "wine",
        title: "In-Room Refreshments",
        description:
          "A curated selection of drinks and snacks available right in your room.",
        category: "kitchen-dining",
      },
    ],
  },
];

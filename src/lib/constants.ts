/**
 * Site-wide constants.
 * Import from here. Never hardcode business contact info in components.
 */

export const BUSINESS = {
  name: "Stay-In",
  tagline: "Your Mountain Escape",
  owner: "Remejie Maano",
  phone: "09976873572",
  phoneDisplay: "0997 687 3572",
  email: "remejiemaano17@gmail.com",
  /** For a future address / location */
  address: "",
} as const;

export const SITE = {
  url: "https://stay-in.vercel.app",
  name: "Stay-In",
  description:
    "Experience comfort, tranquility, and unforgettable stays at Stay-In. Premium motel and stay-in house.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

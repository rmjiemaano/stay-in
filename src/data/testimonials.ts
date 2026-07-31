/**
 * Placeholder guest testimonials.
 * Replace with real reviews from satisfied guests.
 */

export type Testimonial = {
  id: string;
  guestName: string;
  location: string;
  rating: number; // 1-5
  text: string;
  date: string;
  avatarUrl: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    guestName: "Maria Santos",
    location: "Manila, PH",
    rating: 5,
    text: "What an incredible escape from the city! The view from our balcony was breathtaking every morning. Remejie and the staff made us feel like family. We are already planning our next visit.",
    date: "June 2026",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    id: "t2",
    guestName: "James & Lily Cruz",
    location: "Cebu, PH",
    rating: 5,
    text: "We booked the Family Room for a weekend with the kids and it was perfect. The garden, the bonfire at night, the warm breakfast. The kids did not want to leave. Highly recommend!",
    date: "May 2026",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    id: "t3",
    guestName: "Anna Reyes",
    location: "Davao, PH",
    rating: 5,
    text: "The Premium King Suite exceeded every expectation. Waking up to that mountain panorama with a cup of coffee on the balcony. It does not get better than this. The bed was unbelievably comfortable too!",
    date: "April 2026",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    id: "t4",
    guestName: "Marco Villanueva",
    location: "Baguio, PH",
    rating: 5,
    text: "A hidden gem. The place is thoughtfully designed, impeccably clean, and the hospitality is world-class. I've stayed at resorts twice the price that weren't half as good. Will keep coming back.",
    date: "March 2026",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
  {
    id: "t5",
    guestName: "The Gonzales Family",
    location: "Quezon City, PH",
    rating: 5,
    text: "Our family reunion weekend at Stay-In was everything we hoped for. The bonfire area was the highlight. We spent hours sharing stories under the stars. Thank you for the wonderful memories!",
    date: "February 2026",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&q=80",
  },
];

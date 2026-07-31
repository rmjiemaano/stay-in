import { Hero } from "@/components/sections/Hero";
import { Rooms } from "@/components/sections/Rooms";
import { Amenities } from "@/components/sections/Amenities";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { BookingCTA } from "@/components/sections/BookingCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Rooms />
      <Amenities />
      <Gallery />
      <About />
      <Testimonials />
      <Contact />
      <BookingCTA />
    </>
  );
}

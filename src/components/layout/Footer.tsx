import { Container } from "@/components/ui/Container";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";
import { formatPhone } from "@/lib/utils";
import {
  Phone,
  Mail,
  MapPin,
  ChevronRight,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-stone-900 text-stone-300">
      {/* Top section */}
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <span className="font-heading text-2xl font-bold text-white">
              Stay-In
            </span>
            <p className="mt-4 max-w-sm leading-relaxed text-stone-400">
              Your mountain escape awaits. Comfort, tranquility, and warm
              hospitality. Book your stay at Stay-In and create memories that
              last a lifetime.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group inline-flex items-center gap-1 text-sm text-stone-400 transition-colors hover:text-brand-accent"
                >
                  <ChevronRight
                    size={14}
                    className="opacity-0 transition-all group-hover:opacity-100"
                  />
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">
              Contact Us
            </h4>
            <div className="flex flex-col gap-4">
              {/* Phone */}
              <a
                href={`tel:${BUSINESS.phone}`}
                className="group inline-flex items-center gap-3 text-stone-400 transition-colors hover:text-brand-accent"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-800 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-stone-900">
                  <Phone size={16} />
                </span>
                <span>{formatPhone(BUSINESS.phone)}</span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="group inline-flex items-center gap-3 text-stone-400 transition-colors hover:text-brand-accent"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-800 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-stone-900">
                  <Mail size={16} />
                </span>
                <span>{BUSINESS.email}</span>
              </a>

              {/* Address (placeholder) */}
              {BUSINESS.address && (
                <span className="inline-flex items-center gap-3 text-stone-400">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-800 text-brand-accent">
                    <MapPin size={16} />
                  </span>
                  <span>{BUSINESS.address}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-stone-800">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-sm text-stone-500 sm:flex-row">
          <p>
            &copy; {currentYear} Stay-In. All rights reserved. Owned by{" "}
            {BUSINESS.owner}.
          </p>
          <p>
            Built with ❤️ for your perfect escape.
          </p>
        </Container>
      </div>
    </footer>
  );
}

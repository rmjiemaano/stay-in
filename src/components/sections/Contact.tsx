"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/FadeInSection";
import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";
import { formatPhone } from "@/lib/utils";
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = "5d4c25b1-dc3b-4bb7-976c-83f307f6c37f";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [cooldown, setCooldown] = useState(0);

  // Cooldown timer
  const startCooldown = () => {
    setCooldown(60);
    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (cooldown > 0) return;

    setStatus("sending");
    setStatusMessage("");

    try {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_KEY);
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("message", message.trim());
      formData.append("subject", `New Stay-In Inquiry from ${name.trim()}`);

      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setStatusMessage("Thank you! Your message has been sent. We'll get back to you soon!");
        setName("");
        setEmail("");
        setMessage("");
        startCooldown();
      } else {
        setStatus("error");
        setStatusMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Network error. Please check your connection and try again.");
    }
  };

  const isSubmitDisabled = status === "sending" || cooldown > 0;

  return (
    <section id="contact" className="py-20 sm:py-28">
      <Container>
        <FadeInSection>
          <SectionHeading
            eyebrow="Get In Touch"
            heading="Ready to Book Your Stay?"
            subtitle="Have questions or want to reserve a room? Send us a message or
              reach out directly. We&apos;d love to hear from you."
          />
        </FadeInSection>

        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5">
          {/* Contact Info Sidebar */}
          <FadeInSection className="lg:col-span-2" delay={0.1}>
            <div className="space-y-6">
              <p className="text-stone-600">
                Reach us anytime. We&apos;re here to help you plan the perfect
                stay.
              </p>

              <div className="space-y-4">
                {/* Phone */}
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="group flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition-all hover:border-brand-accent hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-white">
                    <Phone size={20} />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-stone-900">Phone</p>
                    <p className="text-stone-500">{formatPhone(BUSINESS.phone)}</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition-all hover:border-brand-accent hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-white">
                    <Mail size={20} />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-stone-900">Email</p>
                    <p className="text-sm text-stone-500 break-all">{BUSINESS.email}</p>
                  </div>
                </a>

                {/* Address (placeholder) */}
                {BUSINESS.address && (
                  <div className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-stone-900">Location</p>
                      <p className="text-stone-500">{BUSINESS.address}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </FadeInSection>

          {/* Contact Form */}
          <FadeInSection className="lg:col-span-3" delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-md sm:p-8"
            >
              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-stone-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-stone-900 placeholder:text-stone-400 transition-colors focus:border-brand-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-stone-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="juan@example.com"
                    className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-stone-900 placeholder:text-stone-400 transition-colors focus:border-brand-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-stone-700"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi! I'd like to inquire about booking a room..."
                    className="w-full resize-none rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-stone-900 placeholder:text-stone-400 transition-colors focus:border-brand-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                  />
                </div>

                {/* Submit */}
                <div className="flex items-center gap-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitDisabled}
                    className="min-w-[180px]"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : cooldown > 0 ? (
                      `Wait ${cooldown}s`
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </Button>

                  {/* Status feedback */}
                  {status === "success" && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600"
                    >
                      <CheckCircle size={16} />
                      Sent!
                    </motion.span>
                  )}
                  {status === "error" && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600"
                    >
                      <AlertCircle size={16} />
                      {statusMessage}
                    </motion.span>
                  )}
                </div>
              </div>
            </form>
          </FadeInSection>
        </div>
      </Container>
    </section>
  );
}

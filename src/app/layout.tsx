import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StructuredData } from "@/components/layout/StructuredData";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stay-in.vercel.app"),
  title: {
    default: "Stay-In | Your Mountain Escape | Remejie Maano",
    template: "%s | Stay-In",
  },
  description:
    "Experience comfort, tranquility, and unforgettable stays at Stay-In. Premium motel and stay-in house. Book your escape today.",
  keywords: [
    "stay-in",
    "motel",
    "stay-in house",
    "accommodation",
    "mountain escape",
  ],
  authors: [{ name: "Remejie Maano" }],
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: "Stay-In",
    title: "Stay-In | Your Mountain Escape",
    description:
      "Experience comfort, tranquility, and unforgettable stays at Stay-In. Book your escape today.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Stay-In | Premium Motel and Stay-In House",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stay-In | Your Mountain Escape",
    description:
      "Experience comfort, tranquility, and unforgettable stays at Stay-In. Book your escape today.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface-light text-stone-800">
        <StructuredData />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

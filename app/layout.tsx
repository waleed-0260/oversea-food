import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Oversea Seafood KL — Live Tank-to-Table Dining in Kuala Lumpur",
  description:
    "Dive into 30+ types of live seafood at Oversea Seafood KL, 436 Jalan Tun Razak. Pick your catch from our aquarium tanks, watch it travel by conveyor belt to our award-winning kitchen, and feast. Pork-free. Open daily 11am–3pm & 6pm–11pm.",
  keywords: [
    "live seafood KL",
    "seafood restaurant Kuala Lumpur",
    "tank to table",
    "Oversea Seafood",
    "Jalan Tun Razak restaurant",
    "pork free seafood KL",
    "lobster KL",
    "crab restaurant KL",
  ],
  openGraph: {
    title: "Oversea Seafood KL — Live Tank-to-Table Dining",
    description:
      "30+ types of live seafood in aquarium tanks. You pick it, we weigh it, our conveyor belt delivers it to the kitchen. Award-winning feast dining at 436 Jalan Tun Razak, KL.",
    siteName: "Oversea Seafood KL",
    locale: "en_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oversea Seafood KL — Live Tank-to-Table Dining",
    description:
      "Pick your lobster, crab, or oysters from our live tanks. Watch it ride our conveyor belt to the kitchen. Feast. Pork-free. KL's most fun seafood experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAF6EC] text-[#221E1A]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

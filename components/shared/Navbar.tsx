"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Menu } from "lucide-react";
import { useUIStore } from "@/lib/store";
import { MobileNav } from "./MobileNav";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { setMobileNavOpen } = useUIStore();
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 40);
  });

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#221E1A]/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        )}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" aria-label="Oversea Seafood KL Home">
              <span className="text-2xl" aria-hidden>🐠</span>
              <div>
                <span
                  className="block font-bold text-lg leading-none text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Oversea Seafood
                </span>
                <span className="block text-xs text-[#6FA89B] font-medium tracking-widest uppercase">KL</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors duration-200 relative py-1",
                    pathname === link.href
                      ? "text-[#C99A3D]"
                      : "text-white/80 hover:text-white"
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C99A3D] rounded-full"
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Reserve CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/reservations"
                className="bg-[#D9572C] hover:bg-[#bf4a22] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Reserve a Table
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 text-white hover:text-[#C99A3D] transition-colors"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileNav links={navLinks} />
    </>
  );
}

import Link from "next/link";
import { MapPin, Clock, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#221E1A] text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl" aria-hidden>🐠</span>
              <div>
                <p
                  className="font-bold text-white text-lg leading-none"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Oversea Seafood KL
                </p>
                <p className="text-xs text-[#6FA89B] tracking-widest uppercase mt-0.5">
                  Tank-to-Table Dining
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60 mb-5">
              Dive into the freshest catch, innovatively served, and explore the depths of flavor and sea wonders.
            </p>
            {/* Pork-free badge */}
            <span className="inline-flex items-center gap-1.5 bg-[#0E7090]/30 border border-[#0E7090]/50 text-[#6FA89B] text-xs font-semibold px-3 py-1.5 rounded-full">
              🚫🐷 Pork-Free
            </span>
          </div>

          {/* Nav */}
          <div>
            <h3
              className="text-white font-semibold text-sm uppercase tracking-widest mb-5"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#C99A3D] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3
              className="text-white font-semibold text-sm uppercase tracking-widest mb-5"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Opening Hours
            </h3>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-3">
                <Clock size={16} className="text-[#0E7090] mt-0.5 shrink-0" />
                <div>
                  <p className="text-white/80 font-medium">Lunch</p>
                  <p className="text-white/50">11:00am – 3:00pm</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={16} className="text-[#0E7090] mt-0.5 shrink-0" />
                <div>
                  <p className="text-white/80 font-medium">Dinner</p>
                  <p className="text-white/50">6:00pm – 11:00pm</p>
                </div>
              </div>
              <p className="text-white/40 text-xs mt-1">Open daily. Peak hours around 8pm — book ahead!</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-white font-semibold text-sm uppercase tracking-widest mb-5"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Find Us
            </h3>
            <div className="flex flex-col gap-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#D9572C] mt-0.5 shrink-0" />
                <p className="text-white/60 leading-relaxed">
                  436 Jalan Tun Razak,<br />
                  beside Royal Selangor Golf Club,<br />
                  near Spark Club KL,<br />
                  Kuala Lumpur
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-[#D9572C] shrink-0" />
                <a href="tel:+60321456789" className="text-white/60 hover:text-white transition-colors">
                  +603-2145 6789
                </a>
              </div>
              {/* Social */}
              <div className="flex items-center gap-4 mt-1">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/50 hover:text-[#C99A3D] transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white/50 hover:text-[#C99A3D] transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Oversea Seafood KL · Part of Oversea Enterprise Berhad</p>
          <p>Publicly listed · Award-winning since inception</p>
        </div>
      </div>
    </footer>
  );
}

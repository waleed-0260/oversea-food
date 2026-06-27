"use client";

import Link from "next/link";
import { MapPin, Clock, Phone } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";

export function VisitUs() {
  return (
    <section className="py-24 bg-[#FAF6EC]" aria-labelledby="visit-us-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeReveal>
          <SectionHeading
            id="visit-us-heading"
            eyebrow="Come Find Us"
            title="We're Easy to Find, Hard to Leave"
            subtitle="Right beside Royal Selangor Golf Club and Spark Club KL, with two seatings every day."
          />
        </FadeReveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info panel */}
          <FadeReveal direction="left">
            <div className="flex flex-col gap-8">
              {/* Address */}
              <div className="flex items-start gap-4 bg-white rounded-2xl border border-[#0E7090]/10 p-6 shadow-sm">
                <div className="w-12 h-12 bg-[#D9572C]/10 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-[#D9572C]" size={22} />
                </div>
                <div>
                  <h3
                    className="font-semibold text-[#221E1A] mb-1"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Address
                  </h3>
                  <p className="text-[#221E1A]/70 text-sm leading-relaxed">
                    436 Jalan Tun Razak<br />
                    Beside Royal Selangor Golf Club<br />
                    Near Spark Club KL<br />
                    Kuala Lumpur, Malaysia
                  </p>
                  <a
                    href="https://maps.google.com/?q=436+Jalan+Tun+Razak+Kuala+Lumpur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0E7090] text-xs font-medium mt-2 hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 bg-white rounded-2xl border border-[#0E7090]/10 p-6 shadow-sm">
                <div className="w-12 h-12 bg-[#0E7090]/10 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="text-[#0E7090]" size={22} />
                </div>
                <div>
                  <h3
                    className="font-semibold text-[#221E1A] mb-2"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Opening Hours
                  </h3>
                  <div className="flex flex-col gap-1 text-sm text-[#221E1A]/70">
                    <div className="flex items-center gap-3">
                      <span className="w-16 text-[#221E1A]/50">Lunch</span>
                      <span className="font-medium text-[#221E1A]">11:00am – 3:00pm</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-16 text-[#221E1A]/50">Dinner</span>
                      <span className="font-medium text-[#221E1A]">6:00pm – 11:00pm</span>
                    </div>
                    <p className="text-[#D9572C] text-xs mt-2 font-medium">
                      ⚡ Peak hours around 8pm. Evenings can see 10–15 min waits — book ahead for groups!
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone & Social */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+60321456789"
                  className="flex items-center gap-3 bg-white rounded-2xl border border-[#0E7090]/10 p-5 shadow-sm hover:border-[#0E7090]/40 transition-colors flex-1"
                >
                  <Phone className="text-[#D9572C]" size={20} />
                  <div>
                    <p className="text-xs text-[#221E1A]/50">Call us</p>
                    <p className="font-semibold text-[#221E1A] text-sm">+603-2145 6789</p>
                  </div>
                </a>
                <div className="flex items-center gap-3 bg-white rounded-2xl border border-[#0E7090]/10 p-5 shadow-sm flex-1">
                  <div>
                    <p className="text-xs text-[#221E1A]/50 mb-2">Follow us</p>
                    <div className="flex items-center gap-3">
                      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[#221E1A]/50 hover:text-[#D9572C] transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                      </a>
                      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[#221E1A]/50 hover:text-[#0E7090] transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reserve CTA */}
              <Link
                href="/reservations"
                className="block text-center bg-[#D9572C] hover:bg-[#bf4a22] text-white font-bold py-4 rounded-full text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
              >
                Reserve a Table
              </Link>
            </div>
          </FadeReveal>

          {/* Map placeholder */}
          <FadeReveal direction="right">
            <div className="rounded-2xl overflow-hidden border border-[#0E7090]/15 shadow-md h-96 lg:h-full min-h-80 bg-[#c8e8f0] flex items-center justify-center">
              <iframe
                title="Oversea Seafood KL location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.7926!2d101.7204!3d3.1588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMy4xNTg4LDEwMS43MjA0!5e0!3m2!1sen!2smy!4v1!5m2!1sen!2smy"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-80 lg:min-h-0 h-full w-full"
              />
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}

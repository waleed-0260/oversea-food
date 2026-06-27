import { ReservationForm } from "@/components/sections/ReservationForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { Clock, MapPin, Star } from "lucide-react";

export const metadata = {
  title: "Reserve a Table | Oversea Seafood KL",
  description:
    "Book your table at Oversea Seafood KL. Live tank-to-table seafood dining in Kuala Lumpur — pork-free, award-winning, and open daily for lunch and dinner.",
};

export default function ReservationsPage() {
  return (
    <div className="pt-24 pb-20 bg-[#FAF6EC] min-h-screen">
      {/* Header */}
      <div className="wave-bg py-20 px-4 relative overflow-hidden">
        <FadeReveal>
          <SectionHeading
            eyebrow="Reservations"
            title="Save Your Spot at the Tanks"
            subtitle="Peak evenings (especially around 8pm) fill up fast. Book ahead — especially for groups of 6 or more — and we'll have your table ready when you arrive."
            light
          />
        </FadeReveal>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Sidebar info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <FadeReveal direction="left">
              <div className="bg-white rounded-2xl border border-[#0E7090]/10 p-6 shadow-sm">
                <h3
                  className="font-bold text-[#221E1A] mb-4 flex items-center gap-2"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  <Clock size={18} className="text-[#0E7090]" />
                  Opening Hours
                </h3>
                <div className="space-y-2 text-sm text-[#221E1A]/70">
                  <div className="flex justify-between">
                    <span>Lunch</span>
                    <span className="font-medium text-[#221E1A]">11:00am – 3:00pm</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dinner</span>
                    <span className="font-medium text-[#221E1A]">6:00pm – 11:00pm</span>
                  </div>
                  <p className="text-xs text-[#D9572C] font-medium pt-2 border-t border-[#0E7090]/10 mt-2">
                    Open daily · Peak around 8pm
                  </p>
                </div>
              </div>
            </FadeReveal>

            <FadeReveal direction="left" delay={0.1}>
              <div className="bg-white rounded-2xl border border-[#0E7090]/10 p-6 shadow-sm">
                <h3
                  className="font-bold text-[#221E1A] mb-4 flex items-center gap-2"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  <MapPin size={18} className="text-[#D9572C]" />
                  Location
                </h3>
                <p className="text-sm text-[#221E1A]/70 leading-relaxed">
                  436 Jalan Tun Razak<br />
                  Beside Royal Selangor Golf Club<br />
                  Near Spark Club KL<br />
                  Kuala Lumpur
                </p>
              </div>
            </FadeReveal>

            <FadeReveal direction="left" delay={0.2}>
              <div className="bg-white rounded-2xl border border-[#C99A3D]/20 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Star size={18} className="text-[#C99A3D]" fill="#C99A3D" />
                  <span className="font-bold text-[#221E1A]" style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
                    4.7 · 650+ reviews
                  </span>
                </div>
                <p className="text-sm text-[#221E1A]/60 leading-relaxed italic">
                  "Guests typically spend 2–4 hours here. Clear your evening — you won't want to rush this one."
                </p>
              </div>
            </FadeReveal>

            <FadeReveal direction="left" delay={0.3}>
              <div className="bg-[#0E7090]/8 border border-[#0E7090]/20 rounded-xl p-5 text-sm text-[#221E1A]/70">
                <p className="font-semibold text-[#0E7090] mb-1">What happens next?</p>
                <p className="leading-relaxed">
                  Our team will confirm your reservation via phone or email within 24 hours. No deposit required — just show up hungry.
                </p>
              </div>
            </FadeReveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <FadeReveal direction="right">
              <div className="bg-white rounded-2xl border border-[#0E7090]/10 p-8 shadow-sm">
                <ReservationForm />
              </div>
            </FadeReveal>
          </div>
        </div>
      </div>
    </div>
  );
}

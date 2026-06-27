"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { awards } from "@/lib/data";

export function Awards() {
  return (
    <section className="py-24 bg-[#221E1A] relative overflow-hidden" aria-labelledby="awards-heading">
      {/* Gold shimmer accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{ background: "radial-gradient(ellipse at 50% 50%, #C99A3D 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeReveal>
          <SectionHeading
            id="awards-heading"
            eyebrow="Backed by Excellence"
            title="Decades of Awards. One Table to Beat."
            subtitle="Oversea Seafood KL is part of Oversea Enterprise Berhad — a publicly-listed Malaysian restaurant group with a legacy of culinary recognition that spans continents."
            light
          />
        </FadeReveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {awards.map((award, i) => (
            <FadeReveal key={award.title} delay={i * 0.1}>
              <div className="bg-white/5 border border-[#C99A3D]/30 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300 h-full">
                <div className="text-[#C99A3D] text-2xl mb-3" aria-hidden>🏆</div>
                <h3
                  className="text-white font-semibold text-base mb-2 leading-snug"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {award.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{award.body}</p>
              </div>
            </FadeReveal>
          ))}
        </div>

        <FadeReveal delay={0.5} className="mt-12 text-center">
          <p className="text-white/40 text-sm max-w-xl mx-auto">
            Our other group brands include Restaurant Oversea, Oversea Palace Seafood, and EMP KL — each earning their own place in Malaysia&apos;s culinary history. This outlet at Jalan Tun Razak is proudly pork-free.
          </p>
        </FadeReveal>
      </div>
    </section>
  );
}

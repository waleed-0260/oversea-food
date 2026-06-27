"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { goodForCards } from "@/lib/data";

export function GoodFor() {
  return (
    <section className="py-24 wave-bg-light" aria-labelledby="good-for-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeReveal>
          <SectionHeading
            id="good-for-heading"
            eyebrow="Who's It For?"
            title="Great for Every Kind of Feast"
            subtitle="Whether you're bringing the whole family, planning a date night to remember, or celebrating in a big, rowdy group — Oversea Seafood KL was made for you."
          />
        </FadeReveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {goodForCards.map((card, i) => (
            <FadeReveal key={card.title} delay={i * 0.1}>
              <div className="bg-white rounded-2xl border border-[#0E7090]/10 p-7 text-center shadow-sm hover:shadow-md hover:border-[#0E7090]/30 transition-all duration-300 h-full flex flex-col items-center">
                <span className="text-5xl mb-4" role="img" aria-label={card.title}>
                  {card.icon}
                </span>
                <h3
                  className="font-bold text-[#221E1A] text-base mb-2"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-[#221E1A]/60 text-sm leading-relaxed">{card.description}</p>
              </div>
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DishCard } from "@/components/shared/DishCard";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { signatureDishes } from "@/lib/data";

export function SignatureCatches() {
  return (
    <section className="py-24 bg-[#FAF6EC]" aria-labelledby="signature-catches-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeReveal>
          <SectionHeading
            id="signature-catches-heading"
            eyebrow="Signature Catches"
            title="The Stars of Our Tanks"
            subtitle="Hand-picked by our guests night after night — these are the dishes that keep people coming back for a 3-hour feast."
          />
        </FadeReveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {signatureDishes.map((dish, i) => (
            <FadeReveal key={dish.id} delay={i * 0.07}>
              <DishCard item={dish} />
            </FadeReveal>
          ))}
        </div>

        {/* Market price note */}
        <FadeReveal delay={0.3}>
          <div className="mt-8 flex items-start gap-3 bg-[#0E7090]/8 border border-[#0E7090]/20 rounded-xl p-5 max-w-2xl mx-auto">
            <span className="text-xl shrink-0" aria-hidden>💡</span>
            <p className="text-sm text-[#221E1A]/70 leading-relaxed">
              <strong className="text-[#0E7090]">Live seafood is priced by market rate and weight</strong> — your selection is weighed in front of you before cooking, so there are no surprises.
              Ask our staff for today&apos;s rates; pricing varies with season and availability.
            </p>
          </div>
        </FadeReveal>

        <FadeReveal delay={0.4} className="mt-10 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-[#0E7090] hover:bg-[#0a5a73] text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
          >
            See Full Menu →
          </Link>
        </FadeReveal>
      </div>
    </section>
  );
}

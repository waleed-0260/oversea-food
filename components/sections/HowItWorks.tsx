"use client";

import { motion } from "framer-motion";
import { howItWorksSteps } from "@/lib/data";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function HowItWorks() {
  return (
    <section className="py-24 wave-bg relative overflow-hidden" aria-labelledby="how-it-works-heading">
      {/* Subtle wave overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden>
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full" preserveAspectRatio="none">
          <path
            fill="white"
            d="M0,160L60,165.3C120,171,240,181,360,165.3C480,149,600,107,720,112C840,117,960,171,1080,181.3C1200,192,1320,160,1380,144L1440,128V320H0Z"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <SectionHeading
            id="how-it-works-heading"
            eyebrow="The Experience"
            title="From Tank to Table"
            subtitle="Six steps. Zero guesswork. Maximum freshness. Here's exactly how your seafood makes the journey."
            light
          />
        </motion.div>

        {/* Steps grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {howItWorksSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-white/8 backdrop-blur-sm border border-white/15 rounded-2xl p-7 group hover:bg-white/15 transition-colors duration-300"
            >
              {/* Step number */}
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-8 h-8 rounded-full bg-[#C99A3D] text-[#221E1A] text-sm font-bold flex items-center justify-center shrink-0"
                  aria-hidden
                >
                  {step.step}
                </span>
                <span className="text-2xl" role="img" aria-label={step.title}>
                  {step.icon}
                </span>
              </div>

              <h3
                className="font-bold text-white text-lg mb-2 leading-snug"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {step.title}
              </h3>
              <p className="text-white/65 text-sm leading-relaxed">{step.description}</p>

              {/* Connector arrow — hide on last col items */}
              {i < howItWorksSteps.length - 1 && (
                <div
                  className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 text-[#C99A3D]/60 text-xl select-none"
                  aria-hidden
                >
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-white/60 text-sm italic">
            The only conveyor belt of its kind in KL — and probably the most fun way to order dinner you've ever experienced.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

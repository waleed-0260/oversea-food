"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems } from "@/lib/data";
import { DishCard } from "@/components/shared/DishCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import type { MenuCategory } from "@/types";

const tabs: { value: MenuCategory | "all"; label: string; emoji: string }[] = [
  { value: "all", label: "All Dishes", emoji: "🍽️" },
  { value: "live-seafood", label: "Live Seafood", emoji: "🦞" },
  { value: "fish", label: "Fish", emoji: "🐟" },
  { value: "claypot", label: "Claypot & Wok", emoji: "🍲" },
  { value: "vegetables", label: "Vegetables & Tofu", emoji: "🥦" },
  { value: "soups", label: "Soups", emoji: "🍜" },
  { value: "rice-noodles", label: "Rice & Noodles", emoji: "🍚" },
  { value: "desserts-drinks", label: "Desserts & Drinks", emoji: "🍮" },
];

export default function MenuPage() {
  const [active, setActive] = useState<MenuCategory | "all">("all");

  const filtered = active === "all" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#FAF6EC]">
      {/* Header */}
      <div className="wave-bg py-20 px-4 relative overflow-hidden">
        <FadeReveal>
          <SectionHeading
            eyebrow="Our Menu"
            title="What's Swimming Today"
            subtitle="From the tanks on our first floor to your table — everything weighed fresh, cooked to order. Live seafood prices vary by season; ask our staff for today's rates."
            light
          />
        </FadeReveal>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Market price notice */}
        <FadeReveal>
          <div className="flex items-start gap-3 bg-[#0E7090]/8 border border-[#0E7090]/20 rounded-xl p-5 mb-10 max-w-3xl mx-auto">
            <span className="text-xl shrink-0" aria-hidden>🐠</span>
            <p className="text-sm text-[#221E1A]/70 leading-relaxed">
              <strong className="text-[#0E7090]">Live seafood prices are seasonal and market-rate.</strong> Your selection is weighed in front of you at the tanks — what you see is what you pay, no surprises. Prices below are approximate guides only; confirm with our staff on the day.
            </p>
          </div>
        </FadeReveal>

        {/* Tab bar */}
        <FadeReveal delay={0.1}>
          <div
            className="flex flex-wrap gap-2 justify-center mb-10"
            role="tablist"
            aria-label="Menu categories"
          >
            {tabs.map((tab) => (
              <button
                key={tab.value}
                role="tab"
                aria-selected={active === tab.value}
                onClick={() => setActive(tab.value)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === tab.value
                    ? "bg-[#0E7090] text-white shadow-md"
                    : "bg-white border border-[#0E7090]/20 text-[#221E1A]/70 hover:border-[#0E7090] hover:text-[#0E7090]"
                }`}
              >
                <span aria-hidden>{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </FadeReveal>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            role="tabpanel"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: "easeOut" }}
              >
                <DishCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-[#221E1A]/40">
            <span className="text-5xl" aria-hidden>🍽️</span>
            <p className="mt-4 text-base">No dishes in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

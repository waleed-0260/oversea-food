"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BubbleField } from "@/components/shared/RippleAccent";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden wave-bg" aria-label="Hero">
      {/* Background image overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-bg.jpg"
          alt="Live seafood tanks and feast spread at Oversea Seafood KL"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
      </div>

      {/* Bubble animation */}
      <BubbleField count={12} />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#C99A3D] animate-pulse" />
            Live Seafood · Tank to Table · Pork-Free
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-4xl"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Dive Into the{" "}
          <span className="text-[#C99A3D]">Freshest Catch</span>,<br className="hidden sm:block" />
          Innovatively Served
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed"
        >
          Hand-pick your lobster, crab, or oysters from 30+ types of live seafood in our aquarium tanks. Watch your
          catch ride our one-of-a-kind conveyor belt straight to our award-winning kitchen. Then feast.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-6 mt-8 text-sm"
        >
          {[
            { value: "30+", label: "Live seafood types" },
            { value: "4.7★", label: "650+ reviews" },
            { value: "2–4 hrs", label: "Typical feast time" },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center">
              <span className="text-2xl font-bold text-[#C99A3D]" style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
                {value}
              </span>
              <span className="text-white/60 text-xs mt-0.5">{label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 mt-10"
        >
          <Link
            href="/menu"
            className="inline-flex items-center justify-center bg-[#C99A3D] hover:bg-[#b8892e] text-[#221E1A] font-bold px-8 py-4 rounded-full text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
          >
            View Menu
          </Link>
          <Link
            href="/reservations"
            className="inline-flex items-center justify-center bg-[#D9572C] hover:bg-[#bf4a22] text-white font-bold px-8 py-4 rounded-full text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
          >
            Reserve a Table
          </Link>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-16 flex flex-col items-center gap-2 text-white/40 text-xs"
          aria-hidden
        >
          <span>Scroll to explore</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

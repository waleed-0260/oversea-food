"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "@/lib/data";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import type { GalleryImage } from "@/types";

const categories: { value: GalleryImage["category"] | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "tanks", label: "Live Tanks 🐠" },
  { value: "conveyor", label: "Conveyor Belt 🔄" },
  { value: "dishes", label: "Dishes 🍽️" },
  { value: "dining", label: "Dining Room 🪑" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryImage["category"] | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "all" ? galleryImages : galleryImages.filter((g) => g.category === activeCategory);

  function openLightbox(idx: number) {
    setLightboxIndex(idx);
  }

  function closeLightbox() {
    setLightboxIndex(null);
  }

  function prev() {
    setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  }

  function next() {
    setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
    if (e.key === "Escape") closeLightbox();
  }

  return (
    <div className="pt-24 pb-20 bg-[#FAF6EC] min-h-screen">
      {/* Header */}
      <div className="wave-bg py-20 px-4">
        <FadeReveal>
          <SectionHeading
            eyebrow="Gallery"
            title="See What Awaits You"
            subtitle="From the living tanks to the feast on the table — a glimpse of the Oversea Seafood KL experience."
            light
          />
        </FadeReveal>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Category filter */}
        <FadeReveal>
          <div className="flex flex-wrap gap-2 justify-center mb-10" role="tablist" aria-label="Gallery categories">
            {categories.map((cat) => (
              <button
                key={cat.value}
                role="tab"
                aria-selected={activeCategory === cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.value
                    ? "bg-[#0E7090] text-white shadow-md"
                    : "bg-white border border-[#0E7090]/20 text-[#221E1A]/70 hover:border-[#0E7090] hover:text-[#0E7090]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </FadeReveal>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
            role="tabpanel"
          >
            {filtered.map((img, i) => (
              <motion.button
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                onClick={() => openLightbox(i)}
                className="relative group aspect-square rounded-xl overflow-hidden bg-[#c8e8f0] focus:outline-none focus:ring-2 focus:ring-[#0E7090] focus:ring-offset-2"
                aria-label={`View ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0E7090]/0 group-hover:bg-[#0E7090]/40 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-3 text-center leading-tight">
                    {img.alt}
                  </span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
            onClick={closeLightbox}
            onKeyDown={handleKeyDown}
            role="dialog"
            aria-modal
            aria-label="Image viewer"
            tabIndex={0}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 text-white/70 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 z-10 text-white/70 hover:text-white transition-colors p-3 rounded-full hover:bg-white/10"
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl h-[70vh] mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 z-10 text-white/70 hover:text-white transition-colors p-3 rounded-full hover:bg-white/10"
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>

            {/* Caption */}
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm text-center px-4 max-w-sm">
              {filtered[lightboxIndex].alt}
            </p>

            {/* Counter */}
            <p className="absolute top-6 left-1/2 -translate-x-1/2 text-white/50 text-xs">
              {lightboxIndex + 1} / {filtered.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

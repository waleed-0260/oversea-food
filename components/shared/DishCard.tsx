"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/types";

interface DishCardProps {
  item: MenuItem;
  className?: string;
}

export function DishCard({ item, className }: DishCardProps) {
  return (
    <motion.article
      whileHover={{ scale: 1.03, boxShadow: "0 20px 48px rgba(14,112,144,0.18)" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={cn(
        "relative bg-white rounded-2xl overflow-hidden flex flex-col border border-[#0E7090]/10",
        className
      )}
    >
      {/* Image */}
      <div className="relative h-52 w-full bg-[#c8e8f0] overflow-hidden">
        <Image
          src={item.imagePath ?? "/images/placeholder-dish.jpg"}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        {item.isFavourite && (
          <span className="absolute top-3 left-3 bg-[#D9572C] text-white text-xs font-semibold px-3 py-1 rounded-full">
            Customer Favourite ★
          </span>
        )}
        {item.isMarketPrice && (
          <span className="absolute top-3 right-3 bg-[#0E7090] text-white text-xs font-medium px-2.5 py-1 rounded-full">
            Market Price
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="font-semibold text-[#221E1A] text-base leading-snug mb-1.5"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          {item.name}
        </h3>
        <p className="text-sm text-[#221E1A]/65 leading-relaxed flex-1">{item.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span
            className={cn(
              "font-bold text-sm",
              item.isMarketPrice ? "text-[#0E7090]" : "text-[#C99A3D]"
            )}
          >
            {item.price}
          </span>
          {item.isMarketPrice && (
            <span className="text-xs text-[#221E1A]/40 italic">Seasonal rate</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

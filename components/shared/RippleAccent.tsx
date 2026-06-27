"use client";

import { motion } from "framer-motion";

interface RippleAccentProps {
  className?: string;
  color?: string;
  count?: number;
}

export function RippleAccent({ className, color = "#0E7090", count = 3 }: RippleAccentProps) {
  return (
    <div className={`absolute pointer-events-none select-none ${className ?? ""}`} aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border"
          style={{ borderColor: color, width: 80, height: 80, top: "50%", left: "50%", marginTop: -40, marginLeft: -40 }}
          animate={{ scale: [1, 2.8], opacity: [0.5, 0] }}
          transition={{
            duration: 2.4,
            delay: i * 0.8,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

export function BubbleField({ count = 8 }: { count?: number }) {
  const bubbles = Array.from({ length: count }).map((_, i) => ({
    left: `${8 + i * (84 / count)}%`,
    size: 6 + (i % 4) * 4,
    delay: i * 0.4,
    duration: 3 + (i % 3),
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {bubbles.map((b, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/20"
          style={{ left: b.left, bottom: "-5%", width: b.size, height: b.size }}
          animate={{ y: [0, -200, -400], opacity: [0, 0.7, 0] }}
          transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}

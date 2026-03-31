"use client";

import { motion } from "framer-motion";

export interface Brand {
  name: string;
  tagline: string;
  color: string;
  initials: string;
}



export default function BrandLogosCarousel({ brands }: { brands: Brand[] }) {
  const doubled = [...brands, ...brands];

  return (
    <div className="overflow-hidden py-12">
      <p className="text-center text-sm opacity-60 uppercase tracking-widest mb-6">
        Artistes & artisans partenaires
      </p>
      <motion.div
        className="flex gap-10 items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ width: "200%" }}
      >
        {doubled.map((b, i) => (
          <div
            key={`${b.name}-${i}`}
            className="flex-shrink-0 flex flex-col items-center gap-2 min-w-[130px]"
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg text-white shadow-sm"
              style={{ backgroundColor: b.color }}
            >
              {b.initials}
            </div>
            <p className="text-xs font-semibold text-center">{b.name}</p>
            <p className="text-xs opacity-55 text-center">{b.tagline}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}


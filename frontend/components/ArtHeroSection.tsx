"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Cta = { href: string; label: string };

export default function ArtHeroSection({
  imageSrc,
  imageAlt,
  kicker,
  title,
  subtitle,
  primary,
  secondary,
}: {
  imageSrc: string;
  imageAlt: string;
  kicker: string;
  title: string;
  subtitle: string;
  primary: Cta;
  secondary: Cta;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.35]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>
      {/* Grain + vignette (style « white cube » muséal) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/55 to-primary/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-transparent to-primary/20" />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 py-24 md:py-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-accent/95 uppercase tracking-[0.35em] text-[11px] sm:text-xs font-semibold">
            {kicker}
          </p>
          <h1 className="font-heading text-hero text-white mt-5 max-w-[18ch] text-balance drop-shadow-sm">
            {title}
          </h1>
          <p className="text-white/90 mt-6 text-lg sm:text-xl max-w-2xl leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <Link
              href={primary.href}
              className="inline-flex items-center justify-center rounded-full bg-accent text-ink px-8 py-3.5 font-semibold shadow-soft hover:bg-accent/92 transition-colors"
            >
              {primary.label}
            </Link>
            <Link
              href={secondary.href}
              className="inline-flex items-center justify-center rounded-full border border-white/35 text-white px-8 py-3.5 font-semibold hover:bg-white/10 transition-colors backdrop-blur-[2px]"
            >
              {secondary.label}
            </Link>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.2 }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/35 flex justify-center pt-2">
          <motion.div
            className="w-1 h-2 rounded-full bg-white/60"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

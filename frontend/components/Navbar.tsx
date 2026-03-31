"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Frame } from "lucide-react";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Galerie Saint-Georges";

const NAV_LINKS = [
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Expositions", href: "/galerie" },
  { label: "Artistes", href: "/catalogue" },
  { label: "Événements", href: "/evenements" },
  { label: "Cercle des amis", href: "/club-lecture" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 text-white transition-[background,box-shadow] duration-300 ${
        scrolled ? "bg-primary/95 backdrop-blur-md shadow-lg py-3" : "bg-primary py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-white">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-ink shadow-sm ring-1 ring-white/10">
            <Frame className="h-6 w-6" aria-hidden="true" strokeWidth={2} />
          </span>
          <span className="font-heading text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
            {siteName}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-white/88 hover:text-accent transition-colors text-xs font-semibold uppercase tracking-[0.18em]"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/evenements"
            className="bg-accent text-ink px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-accent/90 transition-colors shrink-0"
          >
            Vernissages
          </Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white p-2"
          aria-label="Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <nav className="lg:hidden bg-primary border-t border-white/10 px-4 py-6 space-y-4">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-white/95 hover:text-accent text-lg font-semibold"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/evenements"
            onClick={() => setOpen(false)}
            className="block bg-accent text-ink px-6 py-3 rounded-full text-center font-bold mt-4"
          >
            Vernissages
          </Link>
        </nav>
      )}
    </header>
  );
}

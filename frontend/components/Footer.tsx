import Link from "next/link";
import LsdevFooterCredit from "./LsdevFooterCredit";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Galerie Saint-Georges";

const LINKS = [
  { label: "Accueil", href: "/" },
  { label: "Expositions", href: "/galerie" },
  { label: "Artistes", href: "/catalogue" },
  { label: "Événements", href: "/evenements" },
  { label: "Cercle des amis", href: "/club-lecture" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-4">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10 mb-10">
        <div>
          <h3 className="font-heading text-2xl font-bold mb-3 text-accent">{siteName}</h3>
          <p className="text-white/75 text-sm leading-relaxed">
            Galerie d’art contemporain à Lyon — expositions, conseil, tirages et encadrement. Un lieu blanc pour
            regarder l’œuvre, pas le décor.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent/90">Navigation</h4>
          <ul className="space-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/75 hover:text-accent text-sm transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent/90">Contact</h4>
          <div className="space-y-2 text-sm text-white/75">
            <p>6 Place Saint-Jean, 69005 Lyon</p>
            <p>Tél : 04 72 00 19 10</p>
            <p>contact@galerie-saint-georges.fr</p>
            <p className="mt-3 text-white/60">Mer–Sam · 11h–19h</p>
            <div className="flex gap-4 mt-4">
              <a
                href="https://instagram.com/galeriesaintgeorges"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
      <LsdevFooterCredit />
    </footer>
  );
}

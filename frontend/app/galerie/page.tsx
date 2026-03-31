import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import galleryImages from "../../../content/gallery-images.json";

export const metadata: Metadata = {
  title: "Expositions — Galerie Saint-Georges",
  description:
    "Parcourez l’espace d’exposition : accrochages contemporains, photographies, peintures et installations au cœur du Vieux Lyon.",
  openGraph: {
    title: "Expositions — Galerie Saint-Georges",
    description: "Œuvres accrochées, volumes blancs et parcours de visite — place Saint-Jean, Lyon.",
  },
};

export default function GaleriePage() {
  const { art } = galleryImages;

  return (
    <div className="pt-28">
      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-sm uppercase tracking-[0.25em] text-primary/55">Espace</p>
        <h1 className="font-heading text-h1 text-primary mt-3">L’exposition</h1>
        <p className="mt-6 max-w-3xl leading-relaxed text-ink/80 text-lg">
          Un parcours pensé pour le regard : chaque œuvre dispose de l’espace nécessaire, la lumière souligne les
          matières sans les écraser. Les visuels ci-dessous illustrent l’ambiance de nos accrochages — du format
          intime au pan mural.
        </p>
        <p className="mt-4 max-w-3xl leading-relaxed text-ink/75">
          Vernissages sur réservation, visites en petit groupe possible : écrivez-nous pour les créneaux
          disponibles.
        </p>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-20">
        <div className="rounded-3xl bg-white/70 border border-primary/10 p-8 md:p-10 shadow-card">
          <h2 className="font-heading text-2xl md:text-3xl text-primary">Œuvres & salles</h2>
          <p className="mt-4 text-base text-ink/75 leading-relaxed max-w-3xl">
            Photographie, peinture, estampe et sculpture : des médiums variés, une présentation unifiée par le blanc
            des murs et la régularité des axes de visite.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {art.map((item) => (
              <div
                key={item.src}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card border border-primary/10 group"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24">
        <div className="rounded-3xl bg-primary text-white p-10 md:p-12 shadow-card border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h3 className="font-heading text-2xl">Visite ou achat</h3>
            <p className="text-white/85 mt-3 max-w-2xl leading-relaxed">
              Une question sur une œuvre, un projet d’acquisition ou un coup de cœur à confirmer ? Nous répondons
              sous quelques jours ouvrés.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-accent text-ink px-8 py-3.5 font-semibold hover:bg-accent/90 transition-colors shrink-0"
          >
            Nous écrire
          </Link>
        </div>
      </BlurFadeWrapper>
    </div>
  );
}

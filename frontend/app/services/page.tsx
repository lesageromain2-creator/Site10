import Image from "next/image";
import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";

import imagesMap from "../../../content/images-map.json";

const SERVICES = [
  {
    title: "Expositions & accrochages",
    text: "Une programmation contemporaine : pièces fortes, séries, œuvres à découvrir au calme.",
    image: imagesMap.services["service-1"],
  },
  {
    title: "Conseil acquisition",
    text: "Choisir une œuvre, comprendre la démarche, comparer les formats : un accompagnement simple et honnête.",
    image: imagesMap.services["service-2"],
  },
  {
    title: "Tirages & éditions",
    text: "Éditions limitées, photographies, estampes : on vous guide sur les tirages et certifications.",
    image: imagesMap.services["service-3"],
  },
  {
    title: "Encadrement & accrochage",
    text: "Recommandations d’encadrement et conseils d’accrochage pour une mise en valeur juste.",
    image: imagesMap.gallery["gallery-1"],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-28">
      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-sm uppercase tracking-widest opacity-60">Services</p>
        <h1 className="font-heading text-h1 text-primary mt-3">Une galerie, un accompagnement</h1>
        <p className="mt-5 max-w-3xl leading-relaxed opacity-80">
          Notre rôle : vous aider à regarder, comprendre, et choisir — sans jargon, à votre rythme.
        </p>
      </BlurFadeWrapper>

      <div className="max-w-7xl mx-auto px-4 pb-20 grid md:grid-cols-2 gap-6">
        {SERVICES.map((s) => (
          <BlurFadeWrapper key={s.title} className="rounded-3xl overflow-hidden bg-white/70 border border-primary/10 shadow-card">
            <div className="relative h-56">
              <Image src={s.image} alt={s.title} fill className="object-cover" />
            </div>
            <div className="p-7">
              <h2 className="font-heading text-2xl text-primary">{s.title}</h2>
              <p className="mt-3 text-sm opacity-80 leading-relaxed">{s.text}</p>
            </div>
          </BlurFadeWrapper>
        ))}
      </div>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24">
        <div className="rounded-3xl bg-primary text-white p-10 md:p-12 shadow-card border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-2xl">Une demande particulière ?</h3>
            <p className="text-white/80 mt-2 max-w-2xl">
              Recherche d’un livre, commande groupée, suggestion de lecture, ou envie de proposer un événement : écrivez-nous.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-accent text-ink px-7 py-3.5 font-semibold hover:bg-accent/90 transition-colors"
          >
            Nous contacter
          </Link>
        </div>
      </BlurFadeWrapper>
    </div>
  );
}


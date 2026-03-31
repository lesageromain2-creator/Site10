import Image from "next/image";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import imagesMap from "../../../content/images-map.json";

export default function AboutPage() {
  return (
    <div className="pt-24">
      <section className="py-16 bg-paper">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <BlurFadeWrapper>
            <h1 className="font-heading text-h1 text-primary mb-6">À propos</h1>
            <p className="text-lg leading-relaxed text-ink/85">
              <strong>Galerie Saint-Georges</strong> présente une sélection d’œuvres contemporaines
              dans un esprit “white cube” : laisser de l’air, regarder mieux, et prendre le temps.
            </p>
            <p className="text-lg leading-relaxed text-ink/85 mt-4">
              Nous aimons la médiation simple : expliquer une technique, un tirage, une démarche,
              sans jargon. Vous êtes accompagné·e, que ce soit pour découvrir ou pour acquérir.
            </p>
          </BlurFadeWrapper>
          <BlurFadeWrapper delay={0.1} className="relative h-[420px] rounded-3xl overflow-hidden shadow-soft border border-primary/10">
            <Image
              src={imagesMap.about}
              alt="Salle d’exposition blanche, œuvres contemporaines"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </BlurFadeWrapper>
        </div>
      </section>

      <section className="py-16 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Sélection",
              text: "Une sélection courte : pièces fortes, séries, et éditions limitées.",
            },
            {
              title: "Médiation",
              text: "Clés de lecture, contextes, techniques : comprendre pour mieux choisir.",
            },
            {
              title: "Temps forts",
              text: "Vernissages, visites guidées et ateliers — à taille humaine.",
            },
          ].map((c, i) => (
            <BlurFadeWrapper key={c.title} delay={0.05 * i} className="rounded-2xl bg-white/70 border border-primary/10 shadow-card p-7">
              <h2 className="font-heading text-h3 text-ink mb-3">{c.title}</h2>
              <p className="text-sm leading-relaxed text-ink/80">{c.text}</p>
            </BlurFadeWrapper>
          ))}
        </div>
      </section>
    </div>
  );
}


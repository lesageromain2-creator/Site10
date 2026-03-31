import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";

export default function CataloguePage() {
  return (
    <div className="pt-28">
      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-sm uppercase tracking-widest opacity-60">Œuvres</p>
        <h1 className="font-heading text-h1 text-primary mt-3">Parcours d’exposition</h1>
        <p className="mt-5 max-w-3xl leading-relaxed opacity-80">
          Cette page présente l’esprit de la sélection (séries, techniques, formats). La liste détaillée
          des œuvres sera reliée au backend dès que la base du site sera disponible.
        </p>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24 grid lg:grid-cols-3 gap-6">
        {[
          {
            title: "Séries",
            text: "Des ensembles cohérents : variations, recherches, répétitions, rythme."
          },
          {
            title: "Pièces fortes",
            text: "Les œuvres qui structurent l’accrochage : présence, matière, composition."
          },
          {
            title: "Formats & techniques",
            text: "Photographie, estampe, peinture : des choix de formats expliqués clairement."
          }
        ].map((c) => (
          <div
            key={c.title}
            className="rounded-3xl bg-white/70 border border-primary/10 shadow-card p-7"
          >
            <h2 className="font-heading text-2xl text-primary">{c.title}</h2>
            <p className="mt-3 text-sm opacity-80 leading-relaxed">{c.text}</p>
          </div>
        ))}
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24">
        <div className="rounded-3xl bg-primary text-white p-10 md:p-12 shadow-card border border-white/10">
          <h3 className="font-heading text-2xl">Une œuvre en tête ?</h3>
          <p className="text-white/85 mt-3 max-w-2xl">
            Envoyez-nous une référence (ou même une description), et on vous répond avec une proposition
            ou une piste d’acquisition.
          </p>
          <div className="mt-7">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-accent text-ink px-7 py-3.5 font-semibold hover:bg-accent/90 transition-colors"
            >
              Nous écrire
            </Link>
          </div>
        </div>
      </BlurFadeWrapper>
    </div>
  );
}


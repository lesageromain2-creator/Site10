import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";

export default function CercleAmisPage() {
  return (
    <div className="pt-28">
      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-sm uppercase tracking-[0.25em] text-primary/55">Communauté</p>
        <h1 className="font-heading text-h1 text-primary mt-3">Cercle des amis</h1>
        <p className="mt-6 max-w-3xl leading-relaxed text-ink/80 text-lg">
          Le Cercle réunit collectionneurs débutants, mécènes du quartier et passionnés d’art contemporain autour
          d’échanges courts et de moments privilégiés : avant-premières, rencontres avec les artistes, visites en
          dehors des heures d’ouverture.
        </p>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-20 grid lg:grid-cols-3 gap-6">
        {[
          {
            title: "Accès privilégié",
            text: "Invitations aux vernissages et aux premières présentations de série — avant le grand public.",
          },
          {
            title: "Rencontres",
            text: "Tables rondes légères avec les artistes et les imprimeurs partenaires : comprendre la genèse d’une œuvre.",
          },
          {
            title: "Mécénat de proximité",
            text: "Soutenir une résidence ou un accrochage expérimental : des enveloppes modestes, un impact visible sur la programmation.",
          },
        ].map((c) => (
          <div key={c.title} className="rounded-3xl bg-white/80 border border-primary/10 shadow-card p-8">
            <h2 className="font-heading text-2xl text-primary">{c.title}</h2>
            <p className="mt-4 text-sm text-ink/78 leading-relaxed">{c.text}</p>
          </div>
        ))}
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24">
        <div className="rounded-3xl bg-primary text-white p-10 md:p-12 shadow-card border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-2xl">Recevoir la lettre du Cercle</h3>
            <p className="text-white/85 mt-2 max-w-2xl">
              Indiquez votre intérêt par message : nous vous envoyons le calendrier des prochains temps forts et les
              modalités d’adhésion.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-accent text-ink px-7 py-3.5 font-semibold hover:bg-accent/90 transition-colors shrink-0"
          >
            Écrire à la galerie
          </Link>
        </div>
      </BlurFadeWrapper>
    </div>
  );
}

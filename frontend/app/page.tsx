import Image from "next/image";
import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import BrandLogosCarousel from "@/components/BrandLogosCarousel";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import MapSection from "@/components/MapSection";
import ArtHeroSection from "@/components/ArtHeroSection";
import { StaggerItem, StaggerSection } from "@/components/MotionStagger";

import brands from "../../content/brands.json";
import reviews from "../../content/reviews.json";
import addressData from "../../content/address.json";
import imagesMap from "../../content/images-map.json";
import galleryImages from "../../content/gallery-images.json";

const EXCERPT = galleryImages.art.slice(0, 6);

export default function HomePage() {
  return (
    <div className="pt-0">
      <ArtHeroSection
        imageSrc={imagesMap.hero}
        imageAlt="Salle de galerie d’art blanche, œuvres contemporaines accrochées"
        kicker="Galerie contemporaine · Vieux Lyon"
        title="Galerie Saint-Georges"
        subtitle="Un espace « white cube » au cœur de la Presqu’île : expositions renouvelées, médiation accessible, et accompagnement pour votre première acquisition comme pour les collections affirmées."
        primary={{ href: "/galerie", label: "Voir l’exposition" }}
        secondary={{ href: "/evenements", label: "Vernissages & visites" }}
      />

      <div className="border-y border-primary/10 bg-paper/90 backdrop-blur-sm">
        <BlurFadeWrapper className="max-w-7xl mx-auto px-4">
          <BrandLogosCarousel brands={brands} />
        </BlurFadeWrapper>
      </div>

      <BlurFadeWrapper className="py-24 bg-gradient-to-b from-paper to-white/80">
        <section className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-sm uppercase tracking-[0.25em] text-primary/55">En ce moment</p>
            <h2 className="font-heading text-h2 text-primary mt-3">L’accrochage & le regard</h2>
            <p className="mt-5 text-base text-ink/75 leading-relaxed">
              Des œuvres choisies pour leur présence, leur matière et leur cohérence de série. Ici, on prend le
              temps : parcourir la salle, s’approcher, reculer — avant d’engager la conversation avec l’équipe.
            </p>
          </div>

          <StaggerSection className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {EXCERPT.map((item, i) => (
              <StaggerItem
                key={item.src}
                className={
                  i === 0 ? "col-span-2 lg:col-span-2 row-span-1" : ""
                }
              >
                <div
                  className={`relative overflow-hidden rounded-2xl border border-primary/10 shadow-card bg-white group ${
                    i === 0 ? "aspect-[21/9] lg:aspect-[2.4/1]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </StaggerItem>
            ))}
          </StaggerSection>

          <div className="text-center mt-14">
            <Link
              href="/galerie"
              className="inline-flex items-center justify-center rounded-full bg-primary text-white px-9 py-3.5 font-semibold hover:bg-primary/90 transition-colors shadow-soft"
            >
              Parcourir toute la galerie
            </Link>
          </div>
        </section>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-24">
        <section className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-sm uppercase tracking-[0.25em] text-primary/55">Accompagnement</p>
            <h2 className="font-heading text-h2 text-primary mt-3">Ce que nous proposons</h2>
            <p className="mt-4 text-ink/70 max-w-2xl mx-auto">
              De la découverte à l’accrochage chez vous : des services nets, sans artifice commercial.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Expositions",
                text: "Programmation contemporaine, accrochages renouvelés et parcours lisible dans l’espace.",
                img: imagesMap.services["service-1"],
              },
              {
                title: "Conseil",
                text: "Comprendre une technique, un tirage, une cotation : des réponses directes, sans jargon.",
                img: imagesMap.services["service-2"],
              },
              {
                title: "Éditions & tirages",
                text: "Photographies, estampes et pièces numérotées — avec les bons repères.",
                img: imagesMap.services["service-3"],
              },
              {
                title: "Encadrement",
                text: "Choix de cadre et conseils d’accrochage pour mettre en valeur sans surcharger.",
                img: imagesMap.gallery["gallery-1"],
              },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-2xl overflow-hidden bg-white/80 border border-primary/10 shadow-card hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative h-44">
                  <Image
                    src={s.img}
                    alt={`Illustration — ${s.title}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-primary">{s.title}</h3>
                  <p className="mt-3 text-sm text-ink/72 leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-primary/25 px-8 py-3.5 font-semibold text-primary hover:bg-primary/5 transition-colors"
            >
              Tous les services
            </Link>
          </div>
        </section>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-24 bg-primary/[0.03]">
        <section className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative h-[min(440px,70vw)] lg:h-[480px] rounded-3xl overflow-hidden shadow-card border border-primary/10 order-2 lg:order-1">
            <Image
              src={imagesMap.about}
              alt="Salle d’exposition, volumes blancs et œuvres accrochées"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-sm uppercase tracking-[0.25em] text-primary/55">Notre esprit</p>
            <h2 className="font-heading text-h2 text-primary mt-3">Un lieu pour regarder vrai</h2>
            <p className="mt-6 leading-relaxed text-ink/80">
              <strong className="text-ink">Galerie Saint-Georges</strong> défend une présentation sobre : murs
              clairs, lumière travaillée, œuvres qui respirent. Nous croyons qu’un bon accrochage rend l’art plus
              accessible — pas plus intimidant.
            </p>
            <p className="mt-4 leading-relaxed text-ink/80">
              Que vous passiez pour un vernissage ou pour une première acquisition, vous êtes accueilli·e avec la
              même exigence de clarté et de respect du regard.
            </p>
            <div className="flex flex-wrap gap-3 mt-10">
              <Link
                href="/a-propos"
                className="rounded-full bg-primary text-white px-7 py-3 font-semibold hover:bg-primary/90 transition-colors"
              >
                La galerie en détail
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-primary/25 px-7 py-3 font-semibold hover:bg-primary/5 transition-colors"
              >
                Écrire à l’équipe
              </Link>
            </div>
          </div>
        </section>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-24">
        <section className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-sm uppercase tracking-[0.25em] text-primary/55">Confiance</p>
            <h2 className="font-heading text-h2 text-primary mt-3">Une relation de proximité</h2>
            <p className="mt-4 text-ink/70 max-w-2xl mx-auto">
              Médiation, écoute et suivi : trois piliers pour un lieu où l’on revient.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[imagesMap.confiance["confiance-1"], imagesMap.confiance["confiance-2"], imagesMap.confiance["confiance-3"]].map(
              (src, i) => (
                <div
                  key={src}
                  className="relative h-80 rounded-3xl overflow-hidden shadow-card border border-primary/10 group"
                >
                  <Image
                    src={src}
                    alt={
                      i === 0
                        ? "Échange avec une médiatrice devant les œuvres"
                        : i === 1
                          ? "Détail d’accrochage et lumière zénithale"
                          : "Conseil encadrement et matériaux"
                    }
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )
            )}
          </div>
        </section>
      </BlurFadeWrapper>

      <BlurFadeWrapper>
        <TestimonialsCarousel reviews={reviews} />
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-24 bg-white/50">
        <section className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-primary/55">Lieu</p>
            <h2 className="font-heading text-h2 text-primary mt-3">Face à la cathédrale</h2>
            <p className="mt-6 leading-relaxed text-ink/80">
              Installée <strong className="text-ink">place Saint-Jean</strong>, la galerie s’inscrit dans le rythme du
              Vieux Lyon : pavés, lumière du soir sur les pierres, et ce calme propice au regard. Un cadre idéal pour
              découvrir une œuvre avant de la vivre chez soi.
            </p>
            <p className="mt-4 leading-relaxed text-ink/80">
              Métro D, funiculaire, vélo’v : l’accès est simple pour les visiteurs comme pour les livraisons encadrées.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { src: imagesMap.lyon["lyon-1"], alt: "Vieux Lyon, toits et cathédrale" },
              { src: imagesMap.lyon["lyon-2"], alt: "Ruelle pavée du Vieux Lyon" },
              { src: imagesMap.lyon["lyon-3"], alt: "Quais et lumière du soir à Lyon" },
            ].map((img) => (
              <div
                key={img.src}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-soft border border-primary/10"
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="33vw" />
              </div>
            ))}
          </div>
        </section>
      </BlurFadeWrapper>

      <BlurFadeWrapper>
        <MapSection data={addressData} />
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-24">
        <section className="max-w-7xl mx-auto px-4">
          <div className="rounded-3xl bg-primary text-white overflow-hidden shadow-card border border-white/10 relative">
            <div className="absolute inset-0 opacity-[0.07] pointer-events-none bg-[radial-gradient(circle_at_30%_20%,#D13B2F,transparent_50%)]" />
            <div className="p-10 md:p-14 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center relative">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-white/65">Soutien</p>
                <h2 className="font-heading text-h2 mt-4 text-balance">Cercle des amis de la galerie</h2>
                <p className="mt-4 text-white/85 leading-relaxed">
                  Visites privées, avant-premières et rencontres avec les artistes : rejoignez un petit cercle de
                  mécènes et passionnés qui font vivre la programmation.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <Link
                  href="/club-lecture"
                  className="rounded-full bg-accent text-ink px-7 py-3.5 font-semibold text-center hover:bg-accent/90 transition-colors"
                >
                  Découvrir le cercle
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/30 px-7 py-3.5 font-semibold text-center hover:bg-white/10 transition-colors"
                >
                  Être recontacté·e
                </Link>
              </div>
            </div>
          </div>
        </section>
      </BlurFadeWrapper>
    </div>
  );
}

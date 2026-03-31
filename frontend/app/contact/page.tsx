"use client";

import { useState } from "react";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import { api } from "@/lib/api";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());

    try {
      const res = await api.contact(payload as Record<string, unknown>);
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError("Une erreur est survenue. Réessayez dans un instant.");
    }
  }

  return (
    <div className="pt-28">
      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-sm uppercase tracking-widest opacity-60">Contact</p>
        <h1 className="font-heading text-h1 text-primary mt-3">Nous écrire</h1>
        <p className="mt-5 max-w-3xl leading-relaxed opacity-80">
          Une question, une commande, une suggestion, une demande d’événement ? Écrivez-nous : on vous répond rapidement.
        </p>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24 grid lg:grid-cols-2 gap-10 items-start">
        <form
          onSubmit={onSubmit}
          className="rounded-3xl bg-white/70 border border-primary/10 shadow-card p-8"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold">Prénom</label>
              <input
                name="first_name"
                required
                className="mt-2 w-full rounded-2xl border border-primary/15 bg-white px-4 py-3 outline-none focus:border-primary/40"
              />
            </div>
            <div>
              <label className="text-sm font-semibold">Nom</label>
              <input
                name="last_name"
                required
                className="mt-2 w-full rounded-2xl border border-primary/15 bg-white px-4 py-3 outline-none focus:border-primary/40"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="text-sm font-semibold">Email</label>
            <input
              type="email"
              name="email"
              required
              className="mt-2 w-full rounded-2xl border border-primary/15 bg-white px-4 py-3 outline-none focus:border-primary/40"
            />
          </div>
          <div className="mt-4">
            <label className="text-sm font-semibold">Objet</label>
            <input
              name="subject"
              required
              placeholder="Commande, conseil, événement…"
              className="mt-2 w-full rounded-2xl border border-primary/15 bg-white px-4 py-3 outline-none focus:border-primary/40"
            />
          </div>
          <div className="mt-4">
            <label className="text-sm font-semibold">Message</label>
            <textarea
              name="message"
              required
              rows={6}
              className="mt-2 w-full rounded-2xl border border-primary/15 bg-white px-4 py-3 outline-none focus:border-primary/40 resize-y"
              placeholder="Dites-nous ce que vous cherchez (titre/auteur si commande, goûts si conseil, etc.)"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 rounded-full bg-primary text-white px-7 py-3.5 font-semibold hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {status === "sending" ? "Envoi..." : "Envoyer"}
          </button>

          {status === "sent" ? (
            <p className="mt-4 text-sm text-secondary font-semibold">
              Message envoyé. Merci, on revient vers vous rapidement.
            </p>
          ) : null}
          {status === "error" ? <p className="mt-4 text-sm text-red-700 font-semibold">{error}</p> : null}
        </form>

        <div className="rounded-3xl bg-primary text-white p-8 shadow-card border border-white/10">
          <h2 className="font-heading text-2xl">Infos</h2>
          <div className="mt-5 space-y-2 text-white/85">
            <p>
              <strong>Adresse :</strong> 6 Place Saint-Jean, 69005 Lyon
            </p>
            <p>
              <strong>Tél :</strong> 04 72 00 19 10
            </p>
            <p>
              <strong>Email :</strong> contact@galerie-saint-georges.fr
            </p>
            <p className="mt-4 text-white/75 text-sm">
              <strong>Horaires :</strong> Mer–Sam 11h–19h · Dim fermé
            </p>
          </div>
        </div>
      </BlurFadeWrapper>
    </div>
  );
}


"use client";

import { useMemo, useState } from "react";
import { api } from "@/lib/api";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const disabled = useMemo(() => status === "sending", [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      subject: String(form.get("subject") || ""),
      message: String(form.get("message") || ""),
    };

    try {
      const res = await api.contact(payload);
      if (!res.ok) throw new Error("Bad response");
      setStatus("sent");
      setMessage("Merci, votre message a bien été envoyé. Nous vous répondons rapidement.");
      (e.currentTarget as HTMLFormElement).reset();
    } catch {
      setStatus("error");
      setMessage("Oups, une erreur est survenue. Réessayez dans un instant.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid md:grid-cols-2 gap-4">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-ink">Nom</span>
          <input
            name="name"
            required
            disabled={disabled}
            className="h-12 rounded-xl border border-primary/15 bg-white/70 px-4 outline-none focus:ring-2 focus:ring-accent/60"
            placeholder="Votre nom"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-ink">Email</span>
          <input
            name="email"
            type="email"
            required
            disabled={disabled}
            className="h-12 rounded-xl border border-primary/15 bg-white/70 px-4 outline-none focus:ring-2 focus:ring-accent/60"
            placeholder="vous@exemple.fr"
          />
        </label>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-ink">Téléphone (optionnel)</span>
          <input
            name="phone"
            disabled={disabled}
            className="h-12 rounded-xl border border-primary/15 bg-white/70 px-4 outline-none focus:ring-2 focus:ring-accent/60"
            placeholder="04 00 00 00 00"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-ink">Sujet</span>
          <input
            name="subject"
            required
            disabled={disabled}
            className="h-12 rounded-xl border border-primary/15 bg-white/70 px-4 outline-none focus:ring-2 focus:ring-accent/60"
            placeholder="Commande, événement, club lecture…"
          />
        </label>
      </div>

      <label className="grid gap-2">
        <span className="text-sm font-semibold text-ink">Message</span>
        <textarea
          name="message"
          required
          disabled={disabled}
          rows={6}
          className="rounded-xl border border-primary/15 bg-white/70 px-4 py-3 outline-none focus:ring-2 focus:ring-accent/60 resize-y"
          placeholder="Dites-nous ce que vous cherchez ou ce dont vous avez besoin."
        />
      </label>

      <button
        type="submit"
        disabled={disabled}
        className="mt-2 inline-flex justify-center rounded-full bg-primary text-white px-8 py-3.5 font-bold hover:bg-primary/90 transition-colors disabled:opacity-60"
      >
        {status === "sending" ? "Envoi…" : "Envoyer"}
      </button>

      {message ? (
        <p
          className={`text-sm ${
            status === "sent" ? "text-secondary" : status === "error" ? "text-red-700" : "text-ink/70"
          }`}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}


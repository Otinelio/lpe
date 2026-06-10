import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Clock, Instagram, MessageCircle } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Réservation — La Petite Epicerie" },
      { name: "description", content: "Réservez votre table ou contactez-nous au Marché de Cacaveli, Lomé." },
      { property: "og:title", content: "Réserver une table — La Petite Epicerie" },
      { property: "og:description", content: "Réservation rapide via WhatsApp au +228 92 19 77 77." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const HOURS = Array.from({ length: 20 }, (_, i) => {
  const m = 12 * 60 + i * 30;
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${h}h${mm === 0 ? "" : mm}`;
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "19h30", people: "2", occasion: "Aucune", message: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    const msg = `Bonjour La Petite Epicerie,\nJe souhaite réserver une table :\nNom : ${form.name}\nTéléphone : ${form.phone}\nDate : ${form.date}\nHeure : ${form.time}\nNombre de personnes : ${form.people}\nOccasion : ${form.occasion}\nMessage : ${form.message}\nMerci de confirmer ma réservation.`;
    window.open(whatsappUrl(msg), "_blank");
  };

  return (
    <PageTransition>
      <section className="relative h-[50vh] flex items-end overflow-hidden grain-overlay">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/80 to-anthracite/40" />
        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pb-14">
          <p className="font-display uppercase tracking-[0.3em] text-gold text-xs">Contact</p>
          <h1 className="font-serif text-6xl md:text-7xl text-[var(--cream)] mt-3">Nous Trouver & Réserver</h1>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="font-serif text-3xl text-[var(--cream)]">Coordonnées</h2>
            <ul className="mt-6 space-y-5">
              <li className="flex gap-3 text-[var(--cream)]/80"><MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" /><span>Marché de Cacaveli<br />Agoè-Cacavéli, Lomé, Togo</span></li>
              <li className="flex gap-3 text-[var(--cream)]/80"><Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" />+228 92 19 77 77</li>
              <li className="flex gap-3 text-[var(--cream)]/80"><Clock className="h-5 w-5 text-gold shrink-0 mt-0.5" /><span>Lun–Sam : 12h–22h<br />Dimanche : Fermé</span></li>
              <li className="flex gap-3 text-[var(--cream)]/80"><Instagram className="h-5 w-5 text-gold shrink-0 mt-0.5" /><a href="https://instagram.com/lapetiteepicerie228" target="_blank" rel="noreferrer" className="hover:text-gold">@lapetiteepicerie228</a></li>
            </ul>
            <div className="mt-8 rounded-2xl overflow-hidden border border-[var(--gold)]/25 aspect-[4/3]">
              <iframe
                title="Carte Marché de Cacaveli"
                src="https://www.google.com/maps?q=Cacaveli+Lome+Togo&output=embed"
                className="h-full w-full"
                loading="lazy"
              />
            </div>
          </div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="rounded-2xl bg-[var(--dark-soft)] border border-[var(--gold)]/25 p-8">
            <h2 className="font-serif text-3xl text-[var(--cream)]">Réserver une Table</h2>
            <div className="mt-6 grid gap-4">
              <input placeholder="Nom complet" value={form.name} onChange={set("name")} className="bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2.5 text-[var(--cream)] placeholder:text-[var(--cream)]/40" />
              <input placeholder="Téléphone" value={form.phone} onChange={set("phone")} className="bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2.5 text-[var(--cream)] placeholder:text-[var(--cream)]/40" />
              <div className="grid grid-cols-2 gap-3">
                <input type="date" value={form.date} onChange={set("date")} className="bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2.5 text-[var(--cream)]" />
                <select value={form.time} onChange={set("time")} className="bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2.5 text-[var(--cream)]">
                  {HOURS.map((h) => <option key={h}>{h}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select value={form.people} onChange={set("people")} className="bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2.5 text-[var(--cream)]">
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}
                  <option>12+</option>
                </select>
                <select value={form.occasion} onChange={set("occasion")} className="bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2.5 text-[var(--cream)]">
                  {["Aucune", "Anniversaire", "Repas d'affaires", "Soirée romantique", "Événement privé"].map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <textarea rows={4} placeholder="Message / demandes spéciales" value={form.message} onChange={set("message")} className="bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2.5 text-[var(--cream)] placeholder:text-[var(--cream)]/40" />
              <button onClick={submit} disabled={!form.name || !form.phone || !form.date}
                className="inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--gold)] text-anthracite font-medium hover:bg-[var(--terracotta)] hover:text-white transition-colors disabled:opacity-40">
                <MessageCircle className="h-4 w-4" /> Envoyer la Réservation via WhatsApp
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}

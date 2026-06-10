import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Plus, MessageCircle } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { BotanicDivider } from "@/components/site/BotanicDivider";
import { MENU, MENU_CATEGORIES } from "@/data/menu";
import { useCart } from "@/store/cartStore";
import { formatFCFA, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/restaurant")({
  head: () => ({
    meta: [
      { title: "Le Menu — La Petite Epicerie, Lomé" },
      { name: "description", content: "Notre menu bistronomique : sushis, crêpes, gaufres, planches charcuterie et fromages, vins fins." },
      { property: "og:title", content: "Notre Menu — La Petite Epicerie" },
      { property: "og:description", content: "Cuisine bistronomique au cœur du Marché de Cacaveli, Lomé." },
      { property: "og:url", content: "/restaurant" },
    ],
    links: [{ rel: "canonical", href: "/restaurant" }],
  }),
  component: RestaurantPage,
});

function RestaurantPage() {
  const [activeCat, setActiveCat] = useState<string>(MENU_CATEGORIES[0]);
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);

  const handleAdd = (id: string, name: string, price: number) => {
    add({ id, name, price, source: "restaurant" });
    setOpen(true);
  };

  return (
    <PageTransition>
      <section className="relative h-[70vh] flex items-end overflow-hidden grain-overlay">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/80 to-anthracite/30" />
        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pb-16">
          <p className="font-display uppercase tracking-[0.3em] text-gold text-xs">Bistro · Bar à Vin</p>
          <h1 className="font-serif text-6xl md:text-7xl text-[var(--cream)] mt-3">Notre Menu</h1>
          <p className="font-display italic text-[var(--champagne)] mt-3">Cuisine de Bistro Raffinée — Suggestions du Marché</p>
        </div>
      </section>

      {/* Sticky tab nav */}
      <div className="sticky top-20 z-30 bg-anthracite/95 backdrop-blur border-y border-[var(--gold)]/20">
        <div className="mx-auto max-w-7xl px-4 flex overflow-x-auto gap-1 py-3">
          {MENU_CATEGORIES.map((c) => (
            <button key={c} onClick={() => setActiveCat(c)}
              className={`shrink-0 px-4 py-2 text-sm tracking-wide uppercase relative transition-colors ${
                activeCat === c ? "text-gold font-medium" : "text-[var(--cream)]/65 hover:text-[var(--cream)]"
              }`}>
              {c}
              {activeCat === c && <span className="absolute left-3 right-3 -bottom-0.5 h-px bg-gold" />}
            </button>
          ))}
        </div>
      </div>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-4xl text-[var(--cream)] text-center">{activeCat}</h2>
          <BotanicDivider />
          <div className="grid md:grid-cols-2 gap-6">
            {MENU.filter((m) => m.category === activeCat).map((m, i) => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="flex gap-4 rounded-2xl overflow-hidden bg-[var(--dark-soft)] border border-[var(--gold)]/15 card-lift">
                <img src={m.image} alt={m.name} loading="lazy" className="w-32 sm:w-40 h-auto object-cover shrink-0" />
                <div className="flex-1 py-5 pr-5 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl text-[var(--cream)]">{m.name}</h3>
                    <span className="font-serif text-gold whitespace-nowrap">{m.price ? formatFCFA(m.price) : "Selon marché"}</span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--cream)]/65">{m.description}</p>
                  {m.tags && (
                    <div className="mt-2 flex gap-2">
                      {m.tags.map((t) => (
                        <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-[var(--gold)]/40 text-gold">{t}</span>
                      ))}
                    </div>
                  )}
                  <button onClick={() => handleAdd(m.id, m.name, m.price || 0)}
                    className="mt-auto self-start mt-3 inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-full bg-[var(--gold)]/15 text-gold hover:bg-[var(--gold)] hover:text-anthracite transition-colors">
                    <Plus className="h-4 w-4" /> Ajouter au panier
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald py-12 px-6 text-center">
        <h3 className="font-serif text-3xl md:text-4xl text-[var(--champagne)]">Sushi Night — Chaque Vendredi Soir</h3>
        <p className="mt-2 text-[var(--cream)]/80">Réservation recommandée</p>
        <a href={whatsappUrl("Bonjour, je souhaite réserver pour la Sushi Night.")} target="_blank" rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--gold)] text-anthracite font-medium hover:bg-[var(--champagne)]">
          <MessageCircle className="h-4 w-4" /> Je Réserve
        </a>
      </section>
    </PageTransition>
  );
}

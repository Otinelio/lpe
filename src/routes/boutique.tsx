import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { ShoppingCart, Info, Package, MapPin, Truck, MessageCircle } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { BotanicDivider } from "@/components/site/BotanicDivider";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { useCart } from "@/store/cartStore";
import { formatFCFA, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/boutique")({
  head: () => ({
    meta: [
      { title: "Boutique Épicerie Fine — La Petite Epicerie, Lomé" },
      { name: "description", content: "Épices, charcuterie, fromages, vins et produits locaux. Commande WhatsApp, retrait au marché ou livraison Lomé." },
      { property: "og:title", content: "Boutique — La Petite Epicerie" },
      { property: "og:description", content: "Épices, charcuterie, fromages, vins et produits locaux à Lomé." },
      { property: "og:url", content: "/boutique" },
    ],
    links: [{ rel: "canonical", href: "/boutique" }],
  }),
  component: BoutiquePage,
});

function BoutiquePage() {
  const [cat, setCat] = useState<string>("Tous");
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);

  const products = useMemo(
    () => (cat === "Tous" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat)),
    [cat],
  );

  // Configurator state
  const [step, setStep] = useState(1);
  const [base, setBase] = useState("");
  const [size, setSize] = useState("");
  const [msg, setMsg] = useState("");
  const estimate = useMemo(() => {
    const baseMap: Record<string, number> = { "Charcuterie & Fromage": 18000, "Épices & Terroir Local": 12000, "Vin & Fromage": 22000, "Prestige (tout)": 45000 };
    const sizeMul: Record<string, number> = { "Small (3 produits)": 1, "Medium (5 produits)": 1.6, "Grand (8 produits)": 2.4 };
    return Math.round((baseMap[base] || 0) * (sizeMul[size] || 0));
  }, [base, size]);

  return (
    <PageTransition>
      <section className="relative h-[70vh] flex items-end overflow-hidden grain-overlay">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=2000&q=80)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/75 to-anthracite/20" />
        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pb-16">
          <p className="font-display uppercase tracking-[0.3em] text-gold text-xs">Épicerie Fine</p>
          <h1 className="font-serif text-6xl md:text-7xl text-[var(--cream)] mt-3">La Boutique</h1>
          <p className="font-display italic text-[var(--champagne)] mt-3 max-w-xl">
            Épices, Charcuterie, Fromages, Vins — Produits Locaux & d'Importation
          </p>
          <div className="mt-6 flex gap-3 flex-wrap">
            <a href="#produits" className="px-6 py-3 rounded-full border border-gold text-gold hover:bg-gold hover:text-anthracite">Parcourir les Produits</a>
            <a href={whatsappUrl("Bonjour, je souhaite commander des produits de la boutique.")} target="_blank" rel="noreferrer"
              className="px-6 py-3 rounded-full bg-[var(--terracotta)] text-white hover:bg-[var(--bordeaux)] inline-flex items-center gap-2">
              <MessageCircle className="h-4 w-4" /> Commander par WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Notice */}
      <div className="bg-[var(--gold)] text-anthracite py-3 px-6 text-sm text-center flex items-center justify-center gap-2">
        <Info className="h-4 w-4" />
        <span>Commande & Livraison : Contactez-nous au +228 92 19 77 77 ou passez au Marché de Cacaveli.</span>
      </div>

      {/* Tabs */}
      <div id="produits" className="sticky top-20 z-30 bg-anthracite/95 backdrop-blur border-b border-[var(--gold)]/20">
        <div className="mx-auto max-w-7xl px-4 flex overflow-x-auto gap-1 py-3">
          {PRODUCT_CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`shrink-0 px-4 py-2 text-sm uppercase tracking-wide rounded-full transition-colors ${
                cat === c ? "bg-[var(--gold)] text-anthracite" : "text-[var(--cream)]/70 hover:text-[var(--cream)]"
              }`}>{c}</button>
          ))}
        </div>
      </div>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 9) * 0.04 }}
                className="group relative rounded-2xl overflow-hidden bg-[var(--dark-soft)] border border-[var(--gold)]/15 card-lift flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className={`absolute top-3 left-3 text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full ${
                    p.origin === "local" ? "bg-[var(--emerald)] text-[var(--champagne)]" : "bg-[var(--gold)] text-anthracite"
                  }`}>{p.origin === "local" ? "Local" : "Import"}</span>
                  {p.inStock === false && (
                    <div className="absolute inset-0 bg-black/70 grid place-items-center">
                      <span className="font-display text-[var(--terracotta)] text-xl">Rupture de Stock</span>
                    </div>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-lg text-[var(--cream)]">{p.name}</h3>
                  <p className="mt-1 text-sm text-[var(--cream)]/60">{p.description}</p>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="font-serif text-gold text-lg">{formatFCFA(p.price)}</span>
                    <button
                      onClick={() => { add({ id: p.id, name: p.name, price: p.price, source: "boutique", category: p.category }); setOpen(true); }}
                      className="inline-flex items-center gap-1.5 text-sm px-3.5 py-2 rounded-full bg-[var(--gold)]/15 text-gold hover:bg-[var(--gold)] hover:text-anthracite active:scale-95 transition">
                      <ShoppingCart className="h-4 w-4" /> Ajouter
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Configurator */}
      <section className="py-20 px-6 bg-gradient-to-b from-anthracite to-[#22201d]">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="font-display text-gold uppercase tracking-[0.3em] text-xs">Sur Mesure</p>
            <h2 className="font-serif text-4xl md:text-5xl mt-2 text-[var(--cream)]">Créer Mon Panier Cadeau Personnalisé</h2>
            <BotanicDivider />
          </div>

          <div className="rounded-2xl bg-[var(--dark-soft)] border border-[var(--gold)]/20 p-8">
            <div className="flex justify-between mb-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className={`flex-1 h-1 mx-1 rounded-full ${step >= n ? "bg-gold" : "bg-[var(--gold)]/20"}`} />
              ))}
            </div>

            {step === 1 && (
              <div>
                <p className="font-display text-[var(--cream)] mb-4">Étape 1 — Choisissez une base</p>
                <div className="grid grid-cols-2 gap-3">
                  {["Charcuterie & Fromage", "Épices & Terroir Local", "Vin & Fromage", "Prestige (tout)"].map((b) => (
                    <button key={b} onClick={() => setBase(b)}
                      className={`p-4 rounded-lg border text-left text-sm ${base === b ? "border-gold bg-[var(--gold)]/10 text-gold" : "border-[var(--gold)]/25 text-[var(--cream)]/80"}`}>{b}</button>
                  ))}
                </div>
                <button disabled={!base} onClick={() => setStep(2)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[var(--gold)] text-anthracite text-sm disabled:opacity-40">Continuer</button>
              </div>
            )}
            {step === 2 && (
              <div>
                <p className="font-display text-[var(--cream)] mb-4">Étape 2 — Taille du panier</p>
                <div className="grid gap-3">
                  {["Small (3 produits)", "Medium (5 produits)", "Grand (8 produits)"].map((s) => (
                    <button key={s} onClick={() => setSize(s)}
                      className={`p-4 rounded-lg border text-left text-sm ${size === s ? "border-gold bg-[var(--gold)]/10 text-gold" : "border-[var(--gold)]/25 text-[var(--cream)]/80"}`}>{s}</button>
                  ))}
                </div>
                <div className="flex gap-2 mt-6">
                  <button onClick={() => setStep(1)} className="px-5 py-2.5 rounded-full border border-[var(--gold)]/40 text-[var(--cream)] text-sm">Retour</button>
                  <button disabled={!size} onClick={() => setStep(3)} className="px-6 py-2.5 rounded-full bg-[var(--gold)] text-anthracite text-sm disabled:opacity-40">Continuer</button>
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <p className="font-display text-[var(--cream)] mb-4">Étape 3 — Mot pour la carte cadeau</p>
                <textarea value={msg} onChange={(e) => setMsg(e.target.value.slice(0, 100))} rows={3}
                  placeholder="Votre message (max 100 caractères)"
                  className="w-full p-3 rounded-lg bg-anthracite border border-[var(--gold)]/25 text-[var(--cream)] placeholder:text-[var(--cream)]/40" />
                <p className="text-xs text-[var(--cream)]/40 mt-1">{msg.length}/100</p>
                <p className="mt-4 text-[var(--cream)]/80">Estimation : <span className="text-gold font-serif text-xl">{formatFCFA(estimate)}</span></p>
                <div className="flex gap-2 mt-6">
                  <button onClick={() => setStep(2)} className="px-5 py-2.5 rounded-full border border-[var(--gold)]/40 text-[var(--cream)] text-sm">Retour</button>
                  <a href={whatsappUrl(`Bonjour La Petite Epicerie,\nJe souhaite configurer un panier cadeau :\nBase : ${base}\nTaille : ${size}\nMessage carte : ${msg}\nEstimation : ${formatFCFA(estimate)}\nMerci de me confirmer.`)} target="_blank" rel="noreferrer"
                    className="px-6 py-2.5 rounded-full bg-[var(--terracotta)] text-white text-sm inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" /> Finaliser via WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-anthracite border-t border-[var(--gold)]/15">
        <div className="mx-auto max-w-5xl grid sm:grid-cols-3 gap-6 text-center">
          {[
            { Icon: Package, label: "Emballage Cadeau Offert" },
            { Icon: MapPin, label: "Retrait Marché de Cacaveli" },
            { Icon: Truck, label: "Livraison Lomé disponible" },
          ].map(({ Icon, label }) => (
            <div key={label} className="p-6 rounded-2xl border border-[var(--gold)]/20">
              <Icon className="h-7 w-7 text-gold mx-auto mb-3" />
              <p className="font-display text-[var(--cream)]">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}

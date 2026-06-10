import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Leaf, Plus, Minus, CheckCircle, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MENU, MENU_CATEGORIES } from "@/data/menu";
import { useOrders } from "@/store/ordersStore";
import { formatFCFA } from "@/lib/whatsapp";

export const Route = createFileRoute("/table/$tableNumber")({
  head: () => ({
    meta: [
      { title: "Commander à Table — La Petite Epicerie" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TablePage,
});

type Step = "name" | "menu" | "confirmed";

function TablePage() {
  const { tableNumber } = Route.useParams();
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [activeCat, setActiveCat] = useState<string>(MENU_CATEGORIES[0]);
  const [cart, setCart] = useState<Record<string, number>>({});
  const addOrder = useOrders((s) => s.add);

  const items = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const m = MENU.find((x) => x.id === id)!;
          return { id, name: m.name, price: m.price, qty };
        })
        .filter((i) => i.qty > 0),
    [cart],
  );
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  const send = () => {
    addOrder({ tableId: tableNumber, guestName: name, items, total });
    setStep("confirmed");
    setTimeout(() => {
      setCart({});
      setStep("menu");
    }, 8000);
  };

  return (
    <div className="min-h-screen bg-emerald grain-overlay text-[var(--cream)]">
      <header className="px-6 py-5 flex items-center justify-between border-b border-[var(--gold)]/30">
        <div className="flex items-center gap-2">
          <Leaf className="h-5 w-5 text-gold" />
          <span className="font-serif text-xl">La Petite Epicerie</span>
        </div>
        <span className="px-4 py-1.5 rounded-full bg-[var(--gold)] text-anthracite text-sm font-medium">Table {tableNumber}</span>
      </header>

      <AnimatePresence mode="wait">
        {step === "name" && (
          <motion.div key="name" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="px-6 py-16 max-w-md mx-auto text-center">
            <h1 className="font-serif text-4xl">Bienvenue</h1>
            <p className="mt-3 text-[var(--champagne)]">Indiquez votre prénom pour commencer.</p>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre prénom"
              className="mt-8 w-full bg-anthracite/40 border border-[var(--gold)]/40 rounded-lg px-4 py-3 text-center text-lg" />
            <button onClick={() => name && setStep("menu")} disabled={!name}
              className="mt-5 w-full py-3 rounded-full bg-[var(--gold)] text-anthracite font-medium disabled:opacity-40">
              Voir le menu
            </button>
          </motion.div>
        )}

        {step === "menu" && (
          <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="px-6 pt-5">
              <p className="font-display text-[var(--champagne)]">Bonjour {name}</p>
              <h2 className="font-serif text-3xl">Notre Menu</h2>
            </div>

            <div className="sticky top-0 z-20 bg-emerald/95 backdrop-blur border-y border-[var(--gold)]/30 mt-5">
              <div className="flex overflow-x-auto gap-1 px-4 py-2">
                {MENU_CATEGORIES.map((c) => (
                  <button key={c} onClick={() => setActiveCat(c)}
                    className={`shrink-0 px-3 py-1.5 text-xs uppercase tracking-wide rounded-full ${
                      activeCat === c ? "bg-[var(--gold)] text-anthracite" : "text-[var(--cream)]/80"
                    }`}>{c}</button>
                ))}
              </div>
            </div>

            <div className="px-4 py-6 pb-32 grid gap-3">
              {MENU.filter((m) => m.category === activeCat).map((m) => (
                <div key={m.id} className="flex gap-3 p-3 rounded-2xl bg-anthracite/40 border border-[var(--gold)]/25">
                  <img src={m.image} alt={m.name} loading="lazy" className="h-20 w-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-display">{m.name}</p>
                    <p className="text-xs text-[var(--cream)]/65">{m.description}</p>
                    <p className="text-gold text-sm mt-1">{m.price ? formatFCFA(m.price) : "Selon marché"}</p>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1">
                    <button onClick={() => setCart((c) => ({ ...c, [m.id]: (c[m.id] || 0) + 1 }))}
                      className="h-8 w-8 grid place-items-center rounded-full bg-[var(--gold)] text-anthracite"><Plus className="h-4 w-4" /></button>
                    {cart[m.id] > 0 && (
                      <>
                        <span className="text-sm font-medium">{cart[m.id]}</span>
                        <button onClick={() => setCart((c) => ({ ...c, [m.id]: Math.max(0, (c[m.id] || 0) - 1) }))}
                          className="h-7 w-7 grid place-items-center rounded-full bg-[var(--gold)]/20 text-gold"><Minus className="h-3.5 w-3.5" /></button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div className="fixed bottom-0 inset-x-0 bg-anthracite border-t border-[var(--gold)]/40 px-5 py-4 flex items-center gap-4 z-30">
                <div className="flex-1">
                  <p className="text-xs text-[var(--cream)]/60 uppercase tracking-wider">{items.reduce((s, i) => s + i.qty, 0)} articles</p>
                  <p className="font-serif text-xl text-gold">{formatFCFA(total)}</p>
                </div>
                <button onClick={send} className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--gold)] text-anthracite font-medium">
                  <ShoppingBag className="h-4 w-4" /> Envoyer ma commande
                </button>
              </div>
            )}
          </motion.div>
        )}

        {step === "confirmed" && (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-24 text-center max-w-md mx-auto">
            <CheckCircle className="h-20 w-20 text-gold mx-auto animate-float" />
            <h2 className="mt-6 font-serif text-3xl">Commande reçue</h2>
            <p className="mt-3 text-[var(--champagne)]">Votre commande a bien été reçue ! Notre équipe arrive dans quelques instants.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useState } from "react";
import { X, Trash2, Plus, Minus, MessageCircle } from "lucide-react";
import { useCart } from "@/store/cartStore";
import { formatFCFA, whatsappUrl } from "@/lib/whatsapp";
import { useOrders } from "@/store/ordersStore";

export function CartDrawer() {
  const { items, isOpen, setOpen, setQty, remove, clear, total } = useCart();
  const addOrder = useOrders((s) => s.add);
  const [name, setName] = useState("");
  const [table, setTable] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<"retrait" | "livraison">("retrait");
  const [address, setAddress] = useState("");

  const hasBoutique = items.some((i) => i.source === "boutique");
  const hasResto = items.some((i) => i.source === "restaurant");

  const t = total();

  const buildMessage = () => {
    const lines = items
      .map((i) => `- ${i.name} × ${i.qty} : ${formatFCFA(i.price * i.qty)}`)
      .join("\n");
    if (hasBoutique && !hasResto) {
      return `Bonjour La Petite Epicerie,\nJe souhaite commander les produits suivants depuis votre boutique :\n${lines}\nTotal : ${formatFCFA(t)}\nNom : ${name}\nTéléphone : ${phone}\nMode : ${mode === "retrait" ? "Retrait au Marché" : `Livraison à : ${address}`}\nMerci de confirmer ma commande.`;
    }
    return `Bonjour La Petite Epicerie,\nJe souhaite passer la commande suivante :\n${lines}\nTotal : ${formatFCFA(t)}\nNom : ${name}\nTable n° : ${table || "-"}\nMerci !`;
  };

  const sendOrder = () => {
    if (hasResto && name && table) {
      addOrder({
        tableId: table,
        guestName: name,
        items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })),
        total: t,
      });
    }
    window.open(whatsappUrl(buildMessage()), "_blank");
    clear();
    setOpen(false);
  };

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
      <aside
        className={`fixed top-0 right-0 z-[70] h-full w-full max-w-md bg-[var(--dark-soft)] border-l border-[var(--gold)]/30 shadow-2xl transition-transform duration-400 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } flex flex-col`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-[var(--gold)]/20">
          <h3 className="font-serif text-2xl text-[var(--cream)]">Votre Panier</h3>
          <button onClick={() => setOpen(false)} className="text-[var(--cream)] hover:text-gold"><X /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {items.length === 0 ? (
            <p className="text-[var(--cream)]/60 italic text-center py-12">Votre panier est vide.</p>
          ) : (
            items.map((i) => (
              <div key={i.id} className="flex gap-3 p-3 rounded-lg bg-anthracite border border-[var(--gold)]/15">
                <div className="flex-1">
                  <p className="font-display text-[var(--cream)]">{i.name}</p>
                  <p className="text-xs text-[var(--cream)]/60 uppercase tracking-wider">{i.source}</p>
                  <p className="text-sm text-gold mt-1">{formatFCFA(i.price)}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setQty(i.id, i.qty - 1)} className="h-7 w-7 grid place-items-center rounded-full bg-[var(--gold)]/15 text-gold"><Minus className="h-3 w-3" /></button>
                    <span className="text-[var(--cream)] w-5 text-center">{i.qty}</span>
                    <button onClick={() => setQty(i.id, i.qty + 1)} className="h-7 w-7 grid place-items-center rounded-full bg-[var(--gold)]/15 text-gold"><Plus className="h-3 w-3" /></button>
                  </div>
                  <button onClick={() => remove(i.id)} className="text-[var(--cream)]/40 hover:text-[var(--terracotta)] mt-2"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[var(--gold)]/20 px-6 py-4 space-y-3">
            <input
              value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Votre nom"
              className="w-full bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2 text-[var(--cream)] placeholder:text-[var(--cream)]/40 text-sm"
            />
            {hasBoutique ? (
              <>
                <input
                  value={phone} onChange={(e) => setPhone(e.target.value)}
                  placeholder="Téléphone"
                  className="w-full bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2 text-[var(--cream)] placeholder:text-[var(--cream)]/40 text-sm"
                />
                <div className="flex gap-2 text-sm">
                  {(["retrait", "livraison"] as const).map((m) => (
                    <button key={m} onClick={() => setMode(m)}
                      className={`flex-1 py-2 rounded-md border ${mode === m ? "bg-[var(--gold)] text-anthracite border-[var(--gold)]" : "border-[var(--gold)]/30 text-[var(--cream)]"}`}>
                      {m === "retrait" ? "Retrait Marché" : "Livraison Lomé"}
                    </button>
                  ))}
                </div>
                {mode === "livraison" && (
                  <input
                    value={address} onChange={(e) => setAddress(e.target.value)}
                    placeholder="Adresse de livraison"
                    className="w-full bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2 text-[var(--cream)] placeholder:text-[var(--cream)]/40 text-sm"
                  />
                )}
              </>
            ) : (
              <input
                value={table} onChange={(e) => setTable(e.target.value)}
                placeholder="N° de table (optionnel)"
                className="w-full bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2 text-[var(--cream)] placeholder:text-[var(--cream)]/40 text-sm"
              />
            )}

            <div className="flex items-center justify-between pt-2 text-[var(--cream)]">
              <span className="font-display">Total</span>
              <span className="font-serif text-2xl text-gold">{formatFCFA(t)}</span>
            </div>
            <button
              onClick={sendOrder}
              disabled={!name}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--gold)] text-anthracite font-medium hover:bg-[var(--terracotta)] hover:text-white transition-colors disabled:opacity-50"
            >
              <MessageCircle className="h-4 w-4" /> Commander via WhatsApp
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

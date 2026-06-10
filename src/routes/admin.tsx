import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Leaf, Trash2 } from "lucide-react";
import { useOrders, type OrderStatus } from "@/store/ordersStore";
import { formatFCFA } from "@/lib/whatsapp";
import { MENU } from "@/data/menu";
import { PRODUCTS } from "@/data/products";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — La Petite Epicerie" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

const TABS = ["Menu Restaurant", "Boutique Produits", "Commandes", "Événements", "Paramètres"] as const;

function PinPad({ onOk, pin }: { onOk: () => void; pin: string }) {
  const [v, setV] = useState("");
  return (
    <div className="min-h-screen bg-anthracite grid place-items-center px-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Leaf className="h-6 w-6 text-gold" />
          <span className="font-serif text-2xl text-[var(--cream)]">Admin</span>
        </div>
        <div className="flex justify-center gap-3 mb-8">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`h-12 w-12 rounded-lg border ${v.length > i ? "border-gold bg-[var(--gold)]/20" : "border-[var(--gold)]/30"} grid place-items-center text-gold font-serif text-2xl`}>{v[i] ? "•" : ""}</div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 max-w-xs">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k) => (
            <button key={k} disabled={!k}
              onClick={() => {
                if (k === "⌫") setV((p) => p.slice(0, -1));
                else if (k) {
                  const nv = (v + k).slice(0, 4); setV(nv);
                  if (nv.length === 4) setTimeout(() => { if (nv === pin) onOk(); else setV(""); }, 150);
                }
              }}
              className="h-14 rounded-lg bg-[var(--dark-soft)] border border-[var(--gold)]/25 text-[var(--cream)] font-display text-xl hover:bg-[var(--gold)]/15 disabled:opacity-0">{k}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminPage() {
  const [auth, setAuth] = useState(false);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Menu Restaurant");
  if (!auth) return <PinPad pin="9999" onOk={() => setAuth(true)} />;

  return (
    <div className="min-h-screen bg-anthracite text-[var(--cream)]">
      <header className="border-b border-[var(--gold)]/30 px-6 h-16 flex items-center gap-3">
        <Leaf className="h-5 w-5 text-gold" />
        <span className="font-serif text-xl">Admin</span>
      </header>
      <div className="border-b border-[var(--gold)]/15 px-4 flex overflow-x-auto gap-1 py-2">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`shrink-0 px-4 py-2 text-sm rounded-full ${tab === t ? "bg-[var(--gold)] text-anthracite" : "text-[var(--cream)]/70 hover:text-[var(--cream)]"}`}>{t}</button>
        ))}
      </div>
      <div className="p-6">
        {tab === "Menu Restaurant" && <MenuTab />}
        {tab === "Boutique Produits" && <ProductsTab />}
        {tab === "Commandes" && <OrdersTab />}
        {tab === "Événements" && <EventsTab />}
        {tab === "Paramètres" && <SettingsTab />}
      </div>
    </div>
  );
}

function MenuTab() {
  return (
    <div className="grid gap-2">
      <p className="text-[var(--cream)]/65 text-sm mb-2">Gestion du menu (démonstration, données locales)</p>
      {MENU.map((m) => (
        <div key={m.id} className="rounded-lg bg-[var(--dark-soft)] border border-[var(--gold)]/15 px-4 py-3 flex items-center justify-between">
          <div>
            <p className="font-display">{m.name}</p>
            <p className="text-xs text-[var(--cream)]/60">{m.category} · {m.price ? formatFCFA(m.price) : "—"}</p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked /> Disponible
          </label>
        </div>
      ))}
    </div>
  );
}

function ProductsTab() {
  return (
    <div className="grid gap-2">
      <p className="text-[var(--cream)]/65 text-sm mb-2">Gestion de la boutique (démonstration, données locales)</p>
      {PRODUCTS.map((p) => (
        <div key={p.id} className="rounded-lg bg-[var(--dark-soft)] border border-[var(--gold)]/15 px-4 py-3 flex items-center justify-between">
          <div>
            <p className="font-display">{p.name}</p>
            <p className="text-xs text-[var(--cream)]/60">{p.category} · {formatFCFA(p.price)} · {p.origin}</p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked /> En stock
          </label>
        </div>
      ))}
    </div>
  );
}

function OrdersTab() {
  const orders = useOrders((s) => s.orders);
  const setStatus = useOrders((s) => s.setStatus);
  const remove = useOrders((s) => s.remove);
  return (
    <div className="grid gap-3">
      {orders.length === 0 && <p className="text-[var(--cream)]/50 italic">Aucune commande.</p>}
      {orders.map((o) => (
        <div key={o.id} className="rounded-xl bg-[var(--dark-soft)] border border-[var(--gold)]/20 p-4">
          <div className="flex justify-between">
            <p className="font-display">Table {o.tableId} · {o.guestName}</p>
            <button onClick={() => remove(o.id)} className="text-[var(--cream)]/40 hover:text-[var(--terracotta)]"><Trash2 className="h-4 w-4" /></button>
          </div>
          <p className="text-xs text-[var(--cream)]/60">{new Date(o.timestamp).toLocaleString("fr-FR")}</p>
          <ul className="text-sm mt-2">
            {o.items.map((i) => <li key={i.id}>{i.qty}× {i.name} — {formatFCFA(i.price * i.qty)}</li>)}
          </ul>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-serif text-gold">{formatFCFA(o.total)}</span>
            <select value={o.status} onChange={(e) => setStatus(o.id, e.target.value as OrderStatus)}
              className="bg-anthracite border border-[var(--gold)]/30 rounded-md px-2 py-1 text-sm">
              {(["en_attente", "confirmee", "preparation", "servi", "cloture"] as OrderStatus[]).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}

function EventsTab() {
  return (
    <div className="grid gap-3 max-w-2xl">
      {["Sushi Night", "Déjeuner Thématique", "Soirée Vin & Fromages"].map((t) => (
        <div key={t} className="rounded-lg bg-[var(--dark-soft)] border border-[var(--gold)]/15 p-4">
          <p className="font-display">{t}</p>
          <input defaultValue="" placeholder="Date" className="mt-2 w-full bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2 text-sm" />
          <textarea defaultValue="" placeholder="Description" rows={2} className="mt-2 w-full bg-anthracite border border-[var(--gold)]/25 rounded-md px-3 py-2 text-sm" />
        </div>
      ))}
    </div>
  );
}

function SettingsTab() {
  return (
    <div className="grid gap-4 max-w-md">
      <label className="grid gap-1 text-sm">
        Numéro WhatsApp
        <input defaultValue="+228 92 19 77 77" className="bg-[var(--dark-soft)] border border-[var(--gold)]/25 rounded-md px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Horaires
        <input defaultValue="Lun–Sam 12h–22h" className="bg-[var(--dark-soft)] border border-[var(--gold)]/25 rounded-md px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        PIN Réception
        <input defaultValue="1234" className="bg-[var(--dark-soft)] border border-[var(--gold)]/25 rounded-md px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        PIN Admin
        <input defaultValue="0000" className="bg-[var(--dark-soft)] border border-[var(--gold)]/25 rounded-md px-3 py-2" />
      </label>
      <p className="text-xs text-[var(--cream)]/50">Paramètres enregistrés localement (démo).</p>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { KeyRound, Leaf } from "lucide-react";
import { useOrders, type OrderStatus, type TableOrder } from "@/store/ordersStore";
import { formatFCFA } from "@/lib/whatsapp";

export const Route = createFileRoute("/reception")({
  head: () => ({ meta: [{ title: "Réception — La Petite Epicerie" }, { name: "robots", content: "noindex" }] }),
  component: ReceptionPage,
});

const TABLES = [...Array.from({ length: 15 }, (_, i) => String(i + 1)), "Bar"];

function PinPad({ onOk, pin }: { onOk: () => void; pin: string }) {
  const [v, setV] = useState("");
  return (
    <div className="min-h-screen bg-anthracite grid place-items-center px-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Leaf className="h-6 w-6 text-gold" />
          <span className="font-serif text-2xl text-[var(--cream)]">La Petite Epicerie</span>
        </div>
        <div className="flex justify-center gap-3 mb-8">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`h-12 w-12 rounded-lg border ${v.length > i ? "border-gold bg-[var(--gold)]/20" : "border-[var(--gold)]/30"} grid place-items-center text-gold font-serif text-2xl`}>
              {v[i] ? "•" : ""}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 max-w-xs">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k) => (
            <button key={k} disabled={!k}
              onClick={() => {
                if (k === "⌫") setV((p) => p.slice(0, -1));
                else if (k) {
                  const nv = (v + k).slice(0, 4);
                  setV(nv);
                  if (nv.length === 4) {
                    setTimeout(() => { if (nv === pin) onOk(); else setV(""); }, 150);
                  }
                }
              }}
              className="h-14 rounded-lg bg-[var(--dark-soft)] border border-[var(--gold)]/25 text-[var(--cream)] font-display text-xl hover:bg-[var(--gold)]/15 disabled:opacity-0">
              {k === "⌫" ? <KeyRound className="h-5 w-5 mx-auto" /> : k}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const STATUS_LABEL: Record<OrderStatus, string> = {
  en_attente: "En attente", confirmee: "Confirmée", preparation: "En préparation", servi: "Servi", cloture: "Clôturée",
};
const STATUS_COLOR: Record<OrderStatus, string> = {
  en_attente: "bg-amber-500", confirmee: "bg-emerald-500", preparation: "bg-orange-500", servi: "bg-sky-500", cloture: "bg-zinc-500",
};

function ReceptionPage() {
  const [auth, setAuth] = useState(false);
  const orders = useOrders((s) => s.orders);
  const setStatus = useOrders((s) => s.setStatus);
  const markRead = useOrders((s) => s.markRead);
  const [activeTable, setActiveTable] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());
  const lastCountRef = useRef(orders.length);

  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(i);
  }, []);

  // chime on new order
  useEffect(() => {
    if (orders.length > lastCountRef.current) {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.frequency.value = 880; o.type = "sine";
        g.gain.value = 0.08;
        o.connect(g); g.connect(ctx.destination);
        o.start(); o.stop(ctx.currentTime + 0.3);
      } catch { }
    }
    lastCountRef.current = orders.length;
  }, [orders.length]);

  const tableStatus = useMemo(() => {
    const map: Record<string, OrderStatus | null> = {};
    for (const t of TABLES) map[t] = null;
    for (const o of orders) {
      if (o.status === "cloture") continue;
      if (!map[o.tableId]) map[o.tableId] = o.status;
    }
    return map;
  }, [orders]);

  const displayed = activeTable ? orders.filter((o) => o.tableId === activeTable) : orders;
  const today = orders.filter((o) => new Date(o.timestamp).toDateString() === new Date(now).toDateString());
  const revenue = today.reduce((s, o) => s + o.total, 0);
  const topTable = today.reduce<Record<string, number>>((m, o) => ({ ...m, [o.tableId]: (m[o.tableId] || 0) + 1 }), {});
  const topTableEntry = Object.entries(topTable).sort((a, b) => b[1] - a[1])[0];
  const topDish = today.flatMap((o) => o.items).reduce<Record<string, number>>((m, i) => ({ ...m, [i.name]: (m[i.name] || 0) + i.qty }), {});
  const topDishEntry = Object.entries(topDish).sort((a, b) => b[1] - a[1])[0];

  if (!auth) return <PinPad pin="9999" onOk={() => setAuth(true)} />;

  return (
    <div className="min-h-screen bg-anthracite text-[var(--cream)]">
      <header className="border-b border-[var(--gold)]/30 px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Leaf className="h-5 w-5 text-gold" />
          <span className="font-serif text-xl">Réception</span>
        </div>
        <div className="text-sm text-[var(--cream)]/70">{new Date(now).toLocaleString("fr-FR")}</div>
      </header>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-6 py-5 border-b border-[var(--gold)]/15">
        {[
          ["Commandes aujourd'hui", String(today.length)],
          ["Revenu total", formatFCFA(revenue)],
          ["Table active", topTableEntry ? `Table ${topTableEntry[0]}` : "—"],
          ["Plat phare", topDishEntry ? topDishEntry[0] : "—"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-[var(--dark-soft)] border border-[var(--gold)]/20 p-4">
            <p className="text-xs text-[var(--cream)]/60 uppercase tracking-wider">{k}</p>
            <p className="font-serif text-xl text-gold mt-1">{v}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-[260px_1fr] min-h-[calc(100vh-180px)]">
        {/* Tables sidebar */}
        <aside className="border-r border-[var(--gold)]/15 p-4">
          <p className="text-xs uppercase tracking-wider text-[var(--cream)]/60 mb-3">Tables</p>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => setActiveTable(null)}
              className={`col-span-3 p-2 rounded-lg text-xs ${!activeTable ? "bg-[var(--gold)] text-anthracite" : "bg-[var(--dark-soft)]"}`}>
              Toutes
            </button>
            {TABLES.map((t) => {
              const s = tableStatus[t];
              const color = s ? STATUS_COLOR[s] : "bg-zinc-600";
              return (
                <button key={t} onClick={() => setActiveTable(t)}
                  className={`p-3 rounded-lg border text-sm flex items-center justify-between ${activeTable === t ? "border-gold bg-[var(--gold)]/10" : "border-[var(--gold)]/15 bg-[var(--dark-soft)]"}`}>
                  <span>{t}</span>
                  <span className={`h-2 w-2 rounded-full ${color}`} />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Orders panel */}
        <section className="p-5 space-y-3">
          {displayed.length === 0 && <p className="text-[var(--cream)]/50 italic">Aucune commande.</p>}
          {displayed.map((o) => <OrderCard key={o.id} o={o} onStatus={setStatus} onRead={markRead} />)}
        </section>
      </div>
    </div>
  );
}

function OrderCard({ o, onStatus, onRead }: { o: TableOrder; onStatus: (id: string, s: OrderStatus) => void; onRead: (id: string) => void; }) {
  useEffect(() => { if (!o.read) onRead(o.id); }, []);
  return (
    <div className="rounded-2xl bg-[var(--dark-soft)] border border-[var(--gold)]/20 p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl">Table {o.tableId}</span>
            {!o.read && <span className="h-2 w-2 rounded-full bg-red-500" />}
          </div>
          <p className="text-sm text-[var(--cream)]/70">{o.guestName} · {new Date(o.timestamp).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</p>
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full ${STATUS_COLOR[o.status]} text-white`}>{STATUS_LABEL[o.status]}</span>
      </div>
      <ul className="mt-3 text-sm divide-y divide-[var(--gold)]/10">
        {o.items.map((i) => (
          <li key={i.id} className="py-1.5 flex justify-between">
            <span>{i.qty}× {i.name}</span>
            <span className="text-[var(--cream)]/70">{formatFCFA(i.price * i.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-serif text-gold">{formatFCFA(o.total)}</span>
        <div className="flex flex-wrap gap-1.5">
          {(["confirmee", "preparation", "servi", "cloture"] as OrderStatus[]).map((s) => (
            <button key={s} onClick={() => onStatus(o.id, s)}
              className={`text-xs px-3 py-1.5 rounded-full border ${o.status === s ? "border-gold bg-[var(--gold)]/15 text-gold" : "border-[var(--gold)]/25 text-[var(--cream)]/70 hover:border-gold"}`}>
              {STATUS_LABEL[s]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

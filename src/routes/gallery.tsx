import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — La Petite Epicerie" },
      { name: "description", content: "Plongez dans l'univers visuel de La Petite Epicerie : ambiance, plats, soirées." },
      { property: "og:title", content: "Galerie — La Petite Epicerie" },
      { property: "og:description", content: "L'atmosphère bistronomique et l'épicerie fine en images." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const IDS = [
  "photo-1452195100486-9cc805987862",
  "photo-1596040033229-a9821ebd058d",
  "photo-1510812431401-41d2bd2722f3",
  "photo-1414235077428-338989a2e8c0",
  "photo-1579871494447-9811cf80d66c",
  "photo-1562376552-0d160a2f238d",
  "photo-1486297678162-eb2a19b0a32d",
  "photo-1517248135467-4c7edcad34c4",
  "photo-1565299543923-37dd37887442",
  "photo-1547595628-c61a29f496f0",
  "photo-1533090481720-856c6e3c1fdc",
  "photo-1467003909585-2f8a72700288",
];

const u = (id: string, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);
  const close = () => setActive(null);
  const next = () => setActive((a) => (a === null ? null : (a + 1) % IDS.length));
  const prev = () => setActive((a) => (a === null ? null : (a - 1 + IDS.length) % IDS.length));

  return (
    <PageTransition>
      <section className="relative h-[45vh] flex items-end overflow-hidden bg-anthracite">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#2c6e49_0%,transparent_60%)] opacity-40" />
        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pb-14">
          <p className="font-display uppercase tracking-[0.3em] text-gold text-xs">Visuel</p>
          <h1 className="font-serif text-6xl md:text-7xl text-[var(--cream)] mt-3">Galerie</h1>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-7xl columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {IDS.map((id, i) => (
            <button key={id} onClick={() => setActive(i)} className="block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[var(--gold)]/15 group">
              <img src={u(id, 800)} alt="" loading="lazy" className="w-full group-hover:scale-105 transition-transform duration-700" />
            </button>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-[var(--dark-soft)]">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-4xl text-[var(--cream)] text-center">Nos Soirées</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { t: "Sushi Night", img: "photo-1579871494447-9811cf80d66c" },
              { t: "Soirée Vins", img: "photo-1510812431401-41d2bd2722f3" },
              { t: "Déjeuner Thématique", img: "photo-1414235077428-338989a2e8c0" },
            ].map((e) => (
              <div key={e.t} className="relative h-80 rounded-2xl overflow-hidden border border-[var(--gold)]/20 group">
                <img src={u(e.img, 900)} alt={e.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite via-transparent to-transparent" />
                <h3 className="absolute bottom-5 left-5 font-serif text-2xl text-[var(--cream)]">{e.t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {active !== null && (
        <div className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center px-6" onClick={close}>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-6 text-gold p-3"><ChevronLeft className="h-8 w-8" /></button>
          <img src={u(IDS[active], 1600)} alt="" className="max-h-[85vh] max-w-full rounded-lg" onClick={(e) => e.stopPropagation()} />
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-6 text-gold p-3"><ChevronRight className="h-8 w-8" /></button>
          <button onClick={close} className="absolute top-6 right-6 text-gold p-2"><X className="h-7 w-7" /></button>
        </div>
      )}
    </PageTransition>
  );
}

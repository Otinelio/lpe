import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Wine, ShoppingBag, UtensilsCrossed, ChevronDown, CalendarDays, ArrowRight } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { BotanicDivider } from "@/components/site/BotanicDivider";
import { whatsappUrl, formatFCFA } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "La Petite Epicerie — L'Oasis des Épicuriens, Lomé" },
      { name: "description", content: "Bar à vin, épicerie fine et bistro convivial au Marché de Cacaveli, Lomé. Charcuterie, fromages, sushis et suggestions du chef." },
      { property: "og:title", content: "La Petite Epicerie — L'Oasis des Épicuriens" },
      { property: "og:description", content: "L'adresse épicurienne de Lomé : restaurant, bar à vin et boutique d'épicerie fine." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const SIGNATURES = [
  { name: "Plateau Fromages & Charcuterie", desc: "Sélection d'importation", price: 8500, img: "photo-1452195100486-9cc805987862" },
  { name: "Sushis Maison", desc: "Sélection quotidienne du chef", price: 7000, img: "photo-1579871494447-9811cf80d66c" },
  { name: "Crêpe Signature", desc: "Garnitures premium", price: 3500, img: "photo-1519676867240-f03562e64548" },
  { name: "Gaufre Gourmande", desc: "Sucrée ou salée", price: 2800, img: "photo-1562376552-0d160a2f238d" },
  { name: "Suggestion du Chef", desc: "Selon arrivages", price: 0, img: "photo-1546833999-b9f581a1996d" },
  { name: "Panini Premium", desc: "Charcuterie artisanale", price: 3200, img: "photo-1528735602780-2552fd46c7af" },
];

const EVENTS = [
  { title: "Sushi Night", date: "Tous les vendredis soir", desc: "Plateaux exclusifs et accords vins. Réservation recommandée." },
  { title: "Déjeuner Thématique", date: "Samedis en alternance", desc: "Menu d'inspiration changeant : Italie, Asie, Afrique de l'Ouest." },
  { title: "Soirée Vin & Fromages", date: "Mensuel — date à confirmer", desc: "Dégustation commentée par notre sommelier." },
];

const PREVIEW = [
  { name: "Épices Locales", img: "photo-1596040033229-a9821ebd058d" },
  { name: "Charcuterie", img: "photo-1565299543923-37dd37887442" },
  { name: "Fromages", img: "photo-1486297678162-eb2a19b0a32d" },
  { name: "Vins & Champagnes", img: "photo-1510812431401-41d2bd2722f3" },
];

const u = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

function HomePage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden grain-overlay">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${u("photo-1414235077428-338989a2e8c0", 2000)})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-anthracite" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#1C1C1C_95%)]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1 }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <p className="font-display text-gold tracking-[0.4em] uppercase text-xs mb-6">Lomé · Togo</p>
          <h1 className="font-serif text-6xl md:text-8xl text-[var(--cream)] leading-[0.95]">
            L'Oasis des<br />Épicuriens
          </h1>
          <p className="mt-8 font-body text-[var(--champagne)] tracking-wide">
            Restaurant · Bar à Vin · Épicerie Fine — Marché de Cacaveli
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/restaurant" className="px-8 py-3.5 rounded-full border border-[var(--gold)] text-gold hover:bg-[var(--gold)] hover:text-anthracite transition-all">
              Voir le Menu
            </Link>
            <Link to="/boutique" className="px-8 py-3.5 rounded-full bg-[var(--terracotta)] text-white hover:bg-[var(--bordeaux)] transition-all">
              Explorer la Boutique
            </Link>
          </div>
        </motion.div>

        <ChevronDown className="absolute bottom-8 h-6 w-6 text-gold animate-bounce z-10" />
      </section>

      {/* Concept strip */}
      <section className="bg-anthracite border-y border-[var(--gold)]/20">
        <div className="mx-auto max-w-6xl px-6 py-10 grid grid-cols-3 gap-6 text-center">
          {[
            { Icon: Wine, label: "Bar à Vin" },
            { Icon: ShoppingBag, label: "Épicerie Fine" },
            { Icon: UtensilsCrossed, label: "Bistro Gourmand" },
          ].map(({ Icon, label }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-3">
              <Icon className="h-7 w-7 text-gold" />
              <span className="font-display text-[var(--champagne)] tracking-wide">{label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Univers */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-display text-gold uppercase tracking-[0.3em] text-xs">Découvrir</p>
            <h2 className="font-serif text-5xl md:text-6xl mt-3 text-[var(--cream)]">Nos Univers</h2>
            <BotanicDivider />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "La Table", desc: "Cuisine bistronomique généreuse, sushis et plats de saison.", img: "photo-1414235077428-338989a2e8c0", to: "/contact", cta: "Réserver" },
              { title: "La Cave", desc: "Vins fins, champagnes et accords mets-vins.", img: "photo-1510812431401-41d2bd2722f3", to: "/restaurant", cta: "Le Menu" },
              { title: "L'Épicerie", desc: "Charcuterie, fromages affinés et épices d'exception.", img: "photo-1452195100486-9cc805987862", to: "/boutique", cta: "Commander" },
            ].map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="group rounded-2xl overflow-hidden bg-[var(--dark-soft)] border border-[var(--gold)]/15 card-lift">
                <div className="h-64 overflow-hidden">
                  <img src={u(c.img, 900)} alt={c.title} loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-3xl text-[var(--cream)]">{c.title}</h3>
                  <p className="mt-2 text-[var(--cream)]/70 text-sm leading-relaxed">{c.desc}</p>
                  <Link to={c.to} className="mt-5 inline-flex items-center gap-2 text-gold group/link">
                    {c.cta} <ArrowRight className="h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature dishes */}
      <section className="py-20 px-6 bg-gradient-to-b from-anthracite via-[#221f1c] to-anthracite">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <p className="font-display text-gold uppercase tracking-[0.3em] text-xs">Inspirations</p>
            <h2 className="font-serif text-5xl mt-3 text-[var(--cream)]">Coups de Cœur du Chef</h2>
          </div>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 -mx-6 px-6">
            {SIGNATURES.map((s) => (
              <div key={s.name} className="snap-start shrink-0 w-[300px] md:w-[340px] rounded-2xl overflow-hidden bg-[var(--dark-soft)] border border-[var(--gold)]/15 card-lift">
                <img src={u(s.img, 700)} alt={s.name} loading="lazy" className="h-52 w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-display text-xl text-[var(--cream)]">{s.name}</h3>
                  <p className="text-sm text-[var(--cream)]/60 mt-1">{s.desc}</p>
                  <p className="mt-3 text-gold font-serif text-lg">{s.price ? formatFCFA(s.price) : "Prix variable"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-20 px-6 bg-emerald">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-10">
            <CalendarDays className="h-7 w-7 text-[var(--champagne)] animate-float" />
            <h2 className="font-serif text-4xl text-[var(--champagne)]">Prochains Événements</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {EVENTS.map((e, i) => (
              <motion.div key={e.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-6 bg-anthracite/40 backdrop-blur border border-[var(--champagne)]/25 hover:border-[var(--champagne)]/60 transition-colors">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--champagne)]/80">{e.date}</p>
                <h3 className="font-serif text-2xl text-[var(--cream)] mt-2">{e.title}</h3>
                <p className="mt-2 text-sm text-[var(--cream)]/75">{e.desc}</p>
                <a href={whatsappUrl(`Bonjour, je souhaite en savoir plus sur l'événement : ${e.title}.`)} target="_blank" rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-[var(--champagne)] text-sm hover:text-white">
                  En savoir plus <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Boutique preview */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <p className="font-display text-gold uppercase tracking-[0.3em] text-xs">Boutique</p>
            <h2 className="font-serif text-5xl mt-3 text-[var(--cream)]">Nos Produits en Ligne</h2>
            <BotanicDivider />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {PREVIEW.map((p) => (
              <div key={p.name} className="group rounded-2xl overflow-hidden bg-[var(--dark-soft)] border border-[var(--gold)]/15 card-lift">
                <img src={u(p.img, 600)} alt={p.name} loading="lazy" className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="p-4">
                  <p className="font-display text-[var(--cream)]">{p.name}</p>
                  <Link to="/boutique" className="mt-2 inline-block text-sm text-gold hover:text-[var(--terracotta)]">Commander →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${u("photo-1517248135467-4c7edcad34c4", 2000)})` }} />
        <div className="absolute inset-0 bg-anthracite/85" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="font-serif text-3xl md:text-5xl italic text-[var(--cream)] leading-tight">
            « Ici, on célèbre les bonnes choses — le goût, le partage, la convivialité. »
          </p>
          <p className="mt-6 font-display text-gold tracking-[0.3em] uppercase text-sm">— La Petite Epicerie, Lomé</p>
        </div>
      </section>

      {/* Split CTA */}
      <section className="grid md:grid-cols-2">
        <div className="bg-[var(--terracotta)] p-16 text-center">
          <h3 className="font-serif text-4xl text-white">Venez Partager un Moment</h3>
          <p className="mt-3 text-white/80">Réservez votre table dès maintenant.</p>
          <Link to="/contact" className="mt-6 inline-flex px-7 py-3 rounded-full bg-white text-[var(--terracotta)] font-medium hover:bg-[var(--champagne)]">
            Réserver une Table
          </Link>
        </div>
        <div className="bg-anthracite p-16 text-center border-l border-[var(--gold)]/20">
          <h3 className="font-serif text-4xl text-[var(--cream)]">Commandez Nos Produits</h3>
          <p className="mt-3 text-[var(--cream)]/70">Épices, vins, charcuterie & fromages.</p>
          <Link to="/boutique" className="mt-6 inline-flex px-7 py-3 rounded-full bg-[var(--gold)] text-anthracite font-medium hover:bg-[var(--champagne)]">
            Découvrir la Boutique
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Leaf, Heart, Users, Compass } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { BotanicDivider } from "@/components/site/BotanicDivider";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Notre Histoire — La Petite Epicerie" },
      { name: "description", content: "L'histoire d'une oasis épicurienne née au cœur du Marché de Cacaveli, Lomé." },
      { property: "og:title", content: "Notre Histoire — La Petite Epicerie" },
      { property: "og:description", content: "Une adresse unique, entre épicerie fine et bistro convivial." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageTransition>
      <section className="relative h-[60vh] flex items-end overflow-hidden grain-overlay">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/80 to-anthracite/30" />
        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pb-14">
          <p className="font-display uppercase tracking-[0.3em] text-gold text-xs">À Propos</p>
          <h1 className="font-serif text-6xl md:text-7xl text-[var(--cream)] mt-3">Notre Histoire</h1>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="font-display text-gold uppercase tracking-[0.3em] text-xs">Origine</p>
            <h2 className="font-serif text-4xl text-[var(--cream)] mt-3">Une oasis au cœur du marché</h2>
            <div className="mt-6 space-y-4 text-[var(--cream)]/75 leading-relaxed">
              <p>Née d'une passion pour les bonnes choses, La Petite Epicerie a ouvert ses portes au cœur du Marché de Cacaveli pour offrir à Lomé une adresse unique — à la croisée du bistro convivial, du bar à vin raffiné et de l'épicerie fine d'exception.</p>
              <p>Chaque produit est choisi avec soin, qu'il vienne d'un producteur local togolais ou d'une maison d'importation française et italienne. Chaque plat raconte une rencontre — entre la générosité africaine et la finesse européenne.</p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[var(--gold)]/25 aspect-[4/5]">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80" alt="Atmosphère du bistro" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <BotanicDivider />

      <section className="py-16 px-6 bg-[var(--dark-soft)]">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-serif text-4xl text-[var(--cream)]">Nos Valeurs</h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { Icon: Leaf, label: "Qualité" },
              { Icon: Heart, label: "Authenticité" },
              { Icon: Users, label: "Convivialité" },
              { Icon: Compass, label: "Découverte" },
            ].map(({ Icon, label }) => (
              <div key={label} className="p-6 rounded-2xl border border-[var(--gold)]/20 hover:border-gold transition-colors">
                <Icon className="h-8 w-8 text-gold mx-auto" />
                <p className="mt-3 font-display text-[var(--cream)]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=2000&q=80)" }} />
        <div className="absolute inset-0 bg-anthracite/80" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="font-display text-gold uppercase tracking-[0.3em] text-xs">L'âme du lieu</p>
          <h2 className="font-serif text-5xl text-[var(--cream)] mt-4">Notre Fresque</h2>
          <p className="mt-6 text-[var(--cream)]/80 max-w-2xl mx-auto leading-relaxed">
            Une fresque botanique colorée habille notre façade — symbole de notre direction artistique :
            la rencontre de la nature tropicale et de l'élégance bistronomique. Une invitation visuelle à entrer dans notre univers sensoriel.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl text-[var(--cream)]">Notre Philosophie</h2>
            <BotanicDivider />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { t: "Produits Locaux", d: "Miel, café, épices et fruits du Togo." },
              { t: "Importations Sélectionnées", d: "Charcuterie, fromages et vins d'exception." },
              { t: "Événements & Soirées", d: "Sushi Night, dégustations, déjeuners thématiques." },
              { t: "Panier Cadeau", d: "Compositions sur mesure pour vos proches." },
            ].map((p) => (
              <div key={p.t} className="p-6 rounded-2xl bg-[var(--dark-soft)] border border-[var(--gold)]/15 card-lift">
                <h3 className="font-display text-xl text-[var(--cream)]">{p.t}</h3>
                <p className="mt-2 text-sm text-[var(--cream)]/65">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

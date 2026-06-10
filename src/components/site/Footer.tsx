import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone, Clock, Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-anthracite border-t border-[var(--gold)]/25 text-[var(--cream)]/85">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Leaf className="h-5 w-5 text-gold" />
            <span className="font-serif text-2xl text-[var(--cream)]">La Petite Epicerie</span>
          </div>
          <p className="font-display italic text-gold/90">L'Oasis des Épicuriens</p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--cream)]/65 max-w-xs">
            Bar à vin, épicerie fine et bistro convivial au cœur du Marché de Cacaveli, Lomé.
          </p>
        </div>

        <div>
          <h4 className="font-display text-gold text-sm uppercase tracking-[0.25em] mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["/", "Accueil"],
              ["/restaurant", "Restaurant"],
              ["/boutique", "Boutique"],
              ["/gallery", "Galerie"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-gold transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-gold text-sm uppercase tracking-[0.25em] mb-4">Nous Trouver</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />Marché de Cacaveli, Agoè-Cacavéli, Lomé, Togo</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" />+228 92 19 77 77</li>
            <li className="flex gap-3"><Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" />Lun–Sam : 12h–22h<br />Dimanche : Fermé</li>
          </ul>
          <div className="flex gap-3 mt-5">
            <a href="https://instagram.com/lapetiteepicerie228" target="_blank" rel="noreferrer" className="h-9 w-9 grid place-items-center rounded-full border border-[var(--gold)]/40 hover:bg-[var(--gold)]/15"><Instagram className="h-4 w-4" /></a>
            <a href="#" className="h-9 w-9 grid place-items-center rounded-full border border-[var(--gold)]/40 hover:bg-[var(--gold)]/15"><Facebook className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--gold)]/15 py-5 text-center text-xs text-[var(--beige)]/60">
        © {new Date().getFullYear()} La Petite Epicerie — Tous droits réservés.
      </div>
    </footer>
  );
}

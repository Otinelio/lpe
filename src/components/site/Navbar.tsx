import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Instagram, MapPin, Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/store/cartStore";

const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/restaurant", label: "Restaurant" },
  { to: "/boutique", label: "Boutique" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const count = useCart((s) => s.count());
  const setOpenCart = useCart((s) => s.setOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1C1C1C]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
          : "bg-[#1C1C1C]/80 backdrop-blur-sm"
      } border-b border-[var(--gold)]/30`}
    >
      {/* Utility row */}
      <div className="hidden md:block border-b border-[var(--gold)]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6 font-body text-[10px] uppercase tracking-[0.22em] text-[var(--cream)]/55">
            <div className="flex items-center gap-2">
              <MapPin className="h-3 w-3 text-gold" strokeWidth={1.5} />
              <span>Marché de Cacaveli, Lomé</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3 w-3 text-gold" strokeWidth={1.5} />
              <span>+228 90 00 00 00</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-[var(--cream)]/45 hover:text-gold transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
            <span className="h-3 w-px bg-[var(--gold)]/20" />
            <button
              onClick={() => setOpenCart(true)}
              className="group flex items-center gap-2"
              aria-label="Panier"
            >
              <span className="font-body text-[10px] uppercase tracking-[0.22em] text-[var(--cream)]/75 group-hover:text-gold transition-colors">
                Panier
              </span>
              <span className="relative">
                <ShoppingBag className="h-3.5 w-3.5 text-gold" strokeWidth={1.5} />
                <span className="absolute -top-1.5 -right-1.5 grid place-items-center h-3 min-w-3 px-[3px] rounded-full bg-[var(--terracotta)] text-white font-semibold text-[8px] leading-none">
                  {count}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main row */}
      <div className="mx-auto max-w-7xl px-5 lg:px-10 h-[72px] md:h-[84px] flex items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" className="flex flex-col group">
          <h1 className="font-display text-[20px] md:text-[24px] leading-none tracking-tight text-gold flex items-center gap-3">
            <span className="hidden md:inline-block w-6 h-px bg-[var(--gold)]/40 transition-all duration-500 group-hover:w-10" />
            La Petite <span className="italic font-medium">Epicerie</span>
          </h1>
          <span className="font-body text-[8px] uppercase tracking-[0.4em] text-[var(--cream)]/45 mt-1.5 md:ml-9">
            Gastronomie &amp; Terroir
          </span>
        </Link>

        {/* Links */}
        <nav className="hidden lg:flex items-center gap-8 font-body text-[10px] uppercase tracking-[0.25em] text-[var(--cream)]/90">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative group hover:text-gold transition-colors duration-300"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {({ isActive }) => (
                <>
                  {n.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </Link>
          ))}
        </nav>

        {/* CTA + mobile */}
        <div className="flex items-center gap-3">
          {/* Mobile cart */}
          <button
            onClick={() => setOpenCart(true)}
            className="md:hidden relative h-10 w-10 grid place-items-center text-[var(--cream)] hover:text-gold transition-colors"
            aria-label="Panier"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute top-1 right-1 grid place-items-center h-4 min-w-4 px-1 rounded-full bg-[var(--terracotta)] text-white text-[9px] font-semibold">
                {count}
              </span>
            )}
          </button>

          <Link
            to="/contact"
            className="hidden md:inline-flex items-center px-6 py-3 bg-[var(--emerald)] text-[var(--cream)] hover:bg-[var(--gold)] hover:text-[var(--anthracite)] font-body text-[10px] uppercase tracking-[0.22em] border border-[var(--gold)]/30 hover:border-[var(--gold)] transition-all duration-500 shadow-[0_0_18px_rgba(44,110,73,0.25)] hover:shadow-[0_0_22px_rgba(212,175,55,0.35)]"
          >
            Réserver une Table
          </Link>

          <button
            className="lg:hidden h-10 w-10 grid place-items-center text-[var(--cream)] hover:text-gold transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#1C1C1C]/98 backdrop-blur-md border-t border-[var(--gold)]/30 animate-fade-up">
          <div className="px-6 py-8 flex flex-col gap-5">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="font-serif text-2xl text-[var(--cream)] hover:text-gold transition-colors"
                activeProps={{ className: "text-gold" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <div className="h-px bg-[var(--gold)]/20 my-2" />
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-5 py-3 bg-[var(--emerald)] text-[var(--cream)] font-body text-[11px] uppercase tracking-[0.22em] border border-[var(--gold)]/30"
            >
              Réserver une Table
            </Link>
            <div className="flex flex-col gap-2 mt-2 font-body text-[10px] uppercase tracking-[0.22em] text-[var(--cream)]/55">
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-gold" strokeWidth={1.5} />
                <span>Marché de Cacaveli, Lomé</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3 w-3 text-gold" strokeWidth={1.5} />
                <span>+228 90 00 00 00</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

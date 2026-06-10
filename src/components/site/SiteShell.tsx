import { Outlet, useRouterState } from "@tanstack/react-router";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { AnimatePresence } from "motion/react";

export function SiteShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isStandalone =
    pathname.startsWith("/table/") ||
    pathname.startsWith("/reception") ||
    pathname.startsWith("/admin");

  if (isStandalone) {
    return (
      <AnimatePresence mode="wait">
        <Outlet />
      </AnimatePresence>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Outlet />
        </AnimatePresence>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

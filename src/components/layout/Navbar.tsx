import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useSettings } from "@/lib/settings";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const settings = useSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const shortName = settings.name.split(" ")[0] || settings.name;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "glass-light shadow-card py-2" : "bg-transparent py-4",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          {settings.logoUrl ? (
            <img
              src={settings.logoUrl}
              alt={settings.name}
              className="h-11 w-11 rounded-full object-cover shadow-gold"
            />
          ) : (
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-gold shadow-gold">
              <span className="font-heading text-xl font-bold">
                {shortName.charAt(0)}
              </span>
            </div>
          )}
          <div className="leading-tight">
            <span className="block font-heading text-lg font-bold text-primary">
              {shortName}
            </span>
            <span className="block text-xs tracking-wide text-muted-foreground">
              {settings.nameUr} · Family Restaurant
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-accent",
                  active ? "text-accent" : "text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="outline" size="sm" className="border-primary/30 text-primary">
            <a href={`tel:${settings.phoneTel}`}>
              <Phone className="h-4 w-4" /> {settings.phone}
            </a>
          </Button>
          <Button asChild variant="hero" size="sm">
            <Link to="/reservation">Reserve Table</Link>
          </Button>
        </div>

        <button
          className="rounded-md p-2 text-primary lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="glass-light mx-4 mt-2 rounded-2xl p-4 shadow-card lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {link.label}
              </Link>
            ))}
            <Button asChild variant="hero" className="mt-2">
              <Link to="/reservation">Reserve Table</Link>
            </Button>
            <Button asChild variant="outline" className="mt-1">
              <a href={`tel:${settings.phoneTel}`}>
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

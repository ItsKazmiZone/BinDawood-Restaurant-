import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CATEGORY_IMAGE, MENU_CATEGORIES, RESTAURANT } from "@/lib/constants";
import { db, type MenuItem } from "@/lib/db";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu | BBQ, Biryani & Pakistani Food | Bindawood Restaurant" },
      {
        name: "description",
        content:
          "Explore the Bindawood Restaurant menu — BBQ, biryani, karahi, handi, Chinese, fast food, salads, desserts and beverages with prices.",
      },
      { property: "og:title", content: "Menu | Bindawood Restaurant" },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: Menu,
});

function Menu() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [active, setActive] = useState<string>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    db.from("menu_items")
      .select("*")
      .eq("is_available", true)
      .order("sort_order", { ascending: true })
      .then(({ data }: { data: MenuItem[] | null }) => setItems(data ?? []));
  }, []);

  const filtered = useMemo(() => {
    return items.filter((it) => {
      const matchCat = active === "All" || it.category === active;
      const matchQ =
        !query ||
        it.name.toLowerCase().includes(query.toLowerCase()) ||
        (it.description ?? "").toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [items, active, query]);

  const tabs = ["All", ...MENU_CATEGORIES];

  return (
    <main className="pt-20">
      <section className="relative overflow-hidden py-20" style={{ background: "var(--gradient-green)" }}>
        <div className="mx-auto max-w-4xl px-4 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl font-bold text-primary-foreground sm:text-6xl">Our Menu</h1>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
              Freshly prepared favourites · {RESTAURANT.priceRange}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sticky top-[68px] z-30 border-b border-border glass-light">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search dishes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  active === t
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/70",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {filtered.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">No dishes found.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((it, i) => (
                <Reveal key={it.id} delay={(i % 6) * 50}>
                  <div className="group flex h-full overflow-hidden rounded-2xl bg-card shadow-card transition-all hover:shadow-elegant">
                    <div className="h-auto w-28 shrink-0 overflow-hidden">
                      <img
                        src={it.image_url || CATEGORY_IMAGE[it.category] || CATEGORY_IMAGE.BBQ}
                        alt={it.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-heading text-lg text-primary">{it.name}</h3>
                          <span className="shrink-0 font-semibold text-accent">Rs. {Number(it.price)}</span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{it.description}</p>
                      </div>
                      <span className="mt-2 text-xs uppercase tracking-wide text-gold">{it.category}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
          <div className="mt-12 text-center">
            <Button asChild variant="hero" size="lg"><Link to="/reservation">Reserve a Table</Link></Button>
          </div>
        </div>
      </section>
    </main>
  );
}

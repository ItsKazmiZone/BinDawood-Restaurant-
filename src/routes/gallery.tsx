import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { images } from "@/lib/constants";
import { db, type GalleryImage } from "@/lib/db";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Bindawood Restaurant Kamra" },
      {
        name: "description",
        content:
          "Browse photos of Bindawood Restaurant — our food, interior, outdoor seating and events in Kamra Kalan.",
      },
      { property: "og:title", content: "Gallery | Bindawood Restaurant" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

type Item = { url: string; category: string; caption?: string };

const STATIC: Item[] = [
  { url: images.heroBbq, category: "Food", caption: "Charcoal BBQ Platter" },
  { url: images.dishMalaiBoti, category: "Food", caption: "Malai Boti" },
  { url: images.dishBiryani, category: "Food", caption: "Hyderabadi Biryani" },
  { url: images.dishHandi, category: "Food", caption: "Chicken Handi" },
  { url: images.dishWings, category: "Food", caption: "Honey Wings" },
  { url: images.dishDessert, category: "Food", caption: "Chocolate Ice Cream" },
  { url: images.interior, category: "Interior", caption: "Family Dining Hall" },
  { url: images.exterior, category: "Exterior", caption: "Outdoor Seating" },
];

const TABS = ["All", "Food", "Interior", "Exterior", "Events"];

function Gallery() {
  const [dbImages, setDbImages] = useState<Item[]>([]);
  const [tab, setTab] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    db.from("gallery_images")
      .select("*")
      .order("sort_order", { ascending: true })
      .then(({ data }: { data: GalleryImage[] | null }) =>
        setDbImages(
          (data ?? []).map((g) => ({
            url: g.image_url,
            category: g.category.charAt(0).toUpperCase() + g.category.slice(1),
            caption: g.caption ?? undefined,
          })),
        ),
      );
  }, []);

  const all = useMemo(() => [...dbImages, ...STATIC], [dbImages]);
  const filtered = tab === "All" ? all : all.filter((i) => i.category === tab);

  return (
    <main className="pt-20">
      <section className="relative overflow-hidden py-20" style={{ background: "var(--gradient-green)" }}>
        <div className="mx-auto max-w-4xl px-4 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl font-bold text-primary-foreground sm:text-6xl">Gallery</h1>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
              A glimpse of our food, ambiance and memorable moments.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-colors",
                  tab === t ? "bg-accent text-accent-foreground" : "bg-secondary text-foreground hover:bg-secondary/70",
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="py-16 text-center text-muted-foreground">No images in this category yet.</p>
          ) : (
            <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
              {filtered.map((img, i) => (
                <Reveal key={i} delay={(i % 8) * 40}>
                  <button
                    onClick={() => setLightbox(img.url)}
                    className="group block w-full overflow-hidden rounded-xl shadow-card"
                  >
                    <img
                      src={img.url}
                      alt={img.caption ?? "Gallery image"}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/90 p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute right-5 top-5 text-primary-foreground" aria-label="Close">
            <X className="h-8 w-8" />
          </button>
          <img src={lightbox} alt="Enlarged" className="max-h-[90vh] max-w-full rounded-xl object-contain" />
        </div>
      )}
    </main>
  );
}

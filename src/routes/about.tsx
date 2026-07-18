import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Eye, Heart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { images } from "@/lib/constants";
import { useSettings } from "@/lib/settings";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Bindawood Restaurant Kamra" },
      {
        name: "description",
        content:
          "Learn the story, mission and vision behind Bindawood Restaurant — a family dining destination serving authentic BBQ, biryani and Pakistani cuisine in Kamra Kalan.",
      },
      { property: "og:title", content: "About Bindawood Restaurant" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const HIGHLIGHTS = [
  "Family Restaurant",
  "Outdoor Seating",
  "Private Dining",
  "Accessibility Support",
  "Great Desserts",
  "Great Tea Selection",
];

function About() {
  const settings = useSettings();


  return (
    <main className="pt-20">
      <section className="relative overflow-hidden py-24" style={{ background: "var(--gradient-green)" }}>
        <div className="mx-auto max-w-4xl px-4 text-center">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              {settings.nameUr}
            </span>
            <h1 className="mt-3 font-heading text-4xl font-bold text-primary-foreground sm:text-6xl">
              Our Story
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-primary-foreground/85">
              {settings.about}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl bg-card p-8 shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-heading text-2xl text-primary">Our Mission</h2>
              <p className="mt-3 text-muted-foreground">
                {settings.mission}
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-2xl bg-card p-8 shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-primary">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-heading text-2xl text-primary">Our Vision</h2>
              <p className="mt-3 text-muted-foreground">
                {settings.vision}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <img src={images.interior} alt="Bindawood interior" loading="lazy" className="rounded-2xl shadow-elegant" />
            </Reveal>
            <Reveal delay={120}>
              <SectionHeading
                center={false}
                eyebrow="What Makes Us Special"
                title="Restaurant Highlights"
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {HIGHLIGHTS.map((h) => (
                  <li key={h} className="flex items-center gap-3 rounded-xl bg-card p-4 shadow-card">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-gold">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="font-medium text-foreground">{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-center gap-2 text-accent">
                <Heart className="h-5 w-5" />
                <span className="font-medium">Serving families with love since day one.</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 text-center">
        <Reveal>
          <h2 className="font-heading text-3xl text-primary">Come Dine With Us</h2>
          <div className="mt-6 flex justify-center gap-3">
            <Button asChild variant="hero" size="lg"><Link to="/reservation">Reserve a Table</Link></Button>
            <Button asChild variant="outline" size="lg"><Link to="/menu">Explore Menu</Link></Button>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

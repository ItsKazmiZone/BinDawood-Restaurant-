import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { Phone, Star, Users, Car, Utensils, ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import {
  RESTAURANT,
  FEATURED_DISHES,
  WHY_CHOOSE_US,
  EXPERIENCES,
  images,
} from "@/lib/constants";
import { useSettings } from "@/lib/settings";
import { getPublicSettings } from "@/lib/settings.functions";
import { db, type Review } from "@/lib/db";

export const Route = createFileRoute("/")({
  loader: () => getPublicSettings(),
  head: ({ loaderData }) => {
    const name = loaderData?.name ?? "Bindawood Restaurant";
    const description = loaderData?.description ??
      "Enjoy premium BBQ, Biryani, Pakistani and Chinese cuisine. Family dining, outdoor seating, reservations and delivery available.";
    return {
      meta: [
        { title: `${name} | Family Dining, BBQ & Biryani in Kamra` },
        { name: "description", content: description },
        { property: "og:title", content: `${name} | Family Dining, BBQ & Biryani in Kamra` },
        { property: "og:description", content: description },
        { property: "og:url", content: "/" },
        ...(loaderData?.ogImage ? [{ property: "og:image", content: loaderData.ogImage }] : []),
      ],
      links: [{ rel: "canonical", href: "/" }],
    };
  },
  component: Home,
});

function TrustBadges() {
  const badges = [
    { icon: Star, label: `${RESTAURANT.rating} Rating` },
    { icon: Users, label: `${RESTAURANT.reviewCount} Reviews` },
    { icon: Car, label: "Free Parking" },
    { icon: Utensils, label: "Family Dining" },
  ];
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-3">
      {badges.map((b) => (
        <div
          key={b.label}
          className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          <b.icon className="h-4 w-4 text-gold" />
          {b.label}
        </div>
      ))}
    </div>
  );
}

function Home() {
  const settings = useSettings();
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    db.from("reviews")
      .select("*")
      .eq("is_approved", true)
      .order("is_featured", { ascending: false })
      .limit(6)
      .then(({ data }: { data: Review[] | null }) => setReviews(data ?? []));
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <img
          src={settings.heroImageUrl || images.heroBbq}
          alt={`${settings.name} signature dishes`}
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 pt-24 text-center">
          <Reveal>
            <span className="inline-block rounded-full glass px-4 py-1.5 text-sm font-medium text-gold">
              {settings.nameUr} · Family Restaurant · Kamra Kalan
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-heading text-4xl font-bold leading-tight text-primary-foreground sm:text-6xl md:text-7xl">
              Authentic BBQ, Biryani & <span className="text-gradient-gold">Family Dining</span> Experience
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/85">
              {settings.description}
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/menu">
                  View Menu <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="gold" size="xl">
                <Link to="/reservation">Reserve Table</Link>
              </Button>
              <Button asChild variant="outlineLight" size="xl">
                <a href={`tel:${settings.phoneTel}`}>
                  <Phone className="h-5 w-5" /> Call Now
                </a>
              </Button>
            </div>
          </Reveal>
          <TrustBadges />
        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Crowd Favorites"
              title="Featured Dishes"
              subtitle="Hand-picked signature plates our guests keep coming back for."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_DISHES.map((dish, i) => (
              <Reveal key={dish.name} delay={i * 80}>
                <div className="group overflow-hidden rounded-2xl bg-card shadow-card transition-all hover:shadow-elegant">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={dish.img}
                      alt={dish.name}
                      loading="lazy"
                      width={800}
                      height={800}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                      {dish.tag}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <h3 className="font-heading text-xl text-primary">{dish.name}</h3>
                    <Link to="/menu" className="text-sm font-medium text-accent hover:underline">
                      Order
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative overflow-hidden py-20" style={{ background: "var(--gradient-green)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              light
              eyebrow="The Bindawood Difference"
              title="Why Choose Us"
              subtitle="Everything you need for a perfect family dining experience."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((f, i) => {
              const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[f.icon] ?? Star;
              return (
                <Reveal key={f.title} delay={i * 60}>
                  <div className="glass h-full rounded-2xl p-6 text-primary-foreground">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg">{f.title}</h3>
                    <p className="mt-2 text-sm text-primary-foreground/80">{f.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* DINING EXPERIENCE */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="grid grid-cols-2 gap-4">
                <img src={images.interior} alt="Restaurant interior" loading="lazy" width={1200} height={800} className="col-span-2 h-56 w-full rounded-2xl object-cover shadow-card" />
                <img src={images.exterior} alt="Outdoor seating" loading="lazy" width={1200} height={800} className="h-44 w-full rounded-2xl object-cover shadow-card" />
                <img src={images.dishBiryani} alt="Biryani" loading="lazy" width={800} height={800} className="h-44 w-full rounded-2xl object-cover shadow-card" />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <SectionHeading
                center={false}
                eyebrow="Memorable Moments"
                title="A Dining Experience for Every Occasion"
                subtitle="From intimate dinners to grand celebrations, we set the scene."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {EXPERIENCES.map((e) => (
                  <div key={e.title} className="rounded-xl border border-border bg-card p-4 shadow-card">
                    <h3 className="font-heading text-lg text-primary">{e.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{e.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Loved by Families"
              title="What Our Guests Say"
              subtitle={`Rated ${RESTAURANT.rating} stars across ${RESTAURANT.reviewCount} Google reviews.`}
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.slice(0, 3).map((r, i) => (
              <Reveal key={r.id} delay={i * 80}>
                <div className="h-full rounded-2xl bg-card p-6 shadow-card">
                  <Quote className="h-8 w-8 text-gold" />
                  <div className="mt-3 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-4 w-4 ${idx < r.rating ? "fill-gold text-gold" : "text-border"}`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">“{r.review_text}”</p>
                  <p className="mt-4 font-heading text-base text-primary">{r.customer_name}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link to="/reviews">Read All Reviews <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading eyebrow="A Feast for the Eyes" title="Gallery" />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[images.dishMalaiBoti, images.dishHandi, images.dishWings, images.interior, images.dishBiryani, images.exterior, images.dishDessert, images.heroBbq].map(
              (src, i) => (
                <Reveal key={i} delay={i * 40}>
                  <div className="group overflow-hidden rounded-xl shadow-card">
                    <img src={src} alt="Gallery" loading="lazy" className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                </Reveal>
              ),
            )}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="hero">
              <Link to="/gallery">View Full Gallery <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <img src={images.exterior} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <Reveal>
            <h2 className="font-heading text-4xl font-bold text-primary-foreground sm:text-5xl">
              Reserve Your Table Today
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
              Secure your spot for an unforgettable family dining experience at {settings.name}.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild variant="gold" size="xl">
                <Link to="/reservation">Book Reservation</Link>
              </Button>
              <Button asChild variant="outlineLight" size="xl">
                <a href={`tel:${settings.phoneTel}`}>
                  <Phone className="h-5 w-5" /> Call Restaurant
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

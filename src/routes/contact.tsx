import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, MapPin, Clock, Navigation, Accessibility, Baby, Car, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { useSettings, useOpeningHours } from "@/lib/settings";
import { sb } from "@/lib/cms";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location | Bindawood Restaurant Kamra" },
      {
        name: "description",
        content:
          "Contact Bindawood Restaurant in Hattian Village, Kamra Kalan. Call 0315 0642111, view opening hours, accessibility, family and parking features, and get directions.",
      },
      { property: "og:title", content: "Contact Bindawood Restaurant" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const FEATURE_GROUPS = [
  {
    icon: Accessibility,
    title: "Accessibility",
    items: ["Wheelchair Accessible Entrance", "Wheelchair Accessible Seating", "Wheelchair Accessible Parking", "Wheelchair Accessible Restroom"],
  },
  {
    icon: Baby,
    title: "Family Friendly",
    items: ["Kids Menu", "High Chairs", "Birthday Friendly", "Family Seating"],
  },
  {
    icon: Car,
    title: "Parking",
    items: ["Free Parking Lot", "Free Street Parking", "Usually Plenty of Parking"],
  },
];

function Contact() {
  const settings = useSettings();
  const openingHours = useOpeningHours();
  const [form, setForm] = useState({ name: "", message: "", phone: "", email: "" });
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.mapsQuery)}`;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await sb.from("contact_submissions").insert({
        name: form.name.trim().slice(0, 120),
        phone: form.phone.trim().slice(0, 40) || null,
        email: form.email.trim().slice(0, 160) || null,
        message: form.message.trim().slice(0, 2000),
      });
    } catch {
      /* still allow WhatsApp fallback */
    }
    const text = `Hi ${settings.name}! My name is ${form.name}. ${form.message}`;
    window.open(`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <main className="pt-20">
      <section className="relative overflow-hidden py-20" style={{ background: "var(--gradient-green)" }}>
        <div className="mx-auto max-w-4xl px-4 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl font-bold text-primary-foreground sm:text-6xl">Get In Touch</h1>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
              We're open daily for dine-in, takeaway and delivery. Reach out anytime.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3">
          <Reveal>
            <div className="rounded-2xl bg-card p-6 shadow-card">
              <Phone className="h-7 w-7 text-accent" />
              <h3 className="mt-3 font-heading text-lg text-primary">Call Us</h3>
              <a href={`tel:${settings.phoneTel}`} className="mt-1 block text-muted-foreground hover:text-accent">{settings.phone}</a>
              {settings.phoneSecondary && (
                <a href={`tel:${settings.phoneSecondary}`} className="mt-1 block text-muted-foreground hover:text-accent">{settings.phoneSecondary}</a>
              )}
              {settings.email && (
                <a href={`mailto:${settings.email}`} className="mt-1 block text-muted-foreground hover:text-accent">{settings.email}</a>
              )}
              <Button asChild variant="hero" size="sm" className="mt-4"><a href={`tel:${settings.phoneTel}`}>Call Now</a></Button>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="rounded-2xl bg-card p-6 shadow-card">
              <MapPin className="h-7 w-7 text-accent" />
              <h3 className="mt-3 font-heading text-lg text-primary">Address</h3>
              <p className="mt-1 text-muted-foreground">{settings.address}</p>
              <Button asChild variant="outline" size="sm" className="mt-4">
                <a href={mapsLink} target="_blank" rel="noopener noreferrer"><Navigation className="h-4 w-4" /> Directions</a>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="rounded-2xl bg-card p-6 shadow-card">
              <Clock className="h-7 w-7 text-accent" />
              <h3 className="mt-3 font-heading text-lg text-primary">Opening Hours</h3>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                {openingHours.map((h) => (
                  <li key={h.day} className="flex justify-between">
                    <span>{h.day}</span><span>{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal><SectionHeading eyebrow="Comfort & Convenience" title="Amenities & Features" /></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {FEATURE_GROUPS.map((g, i) => (
              <Reveal key={g.title} delay={i * 80}>
                <div className="h-full rounded-2xl bg-card p-6 shadow-card">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-gold">
                    <g.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg text-primary">{g.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {g.items.map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl shadow-elegant">
              {settings.mapsEmbed ? (
                <iframe
                  title={`${settings.name} location`}
                  src={settings.mapsEmbed}
                  className="h-[420px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <iframe
                  title={`${settings.name} location`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(settings.mapsQuery)}&output=embed`}
                  className="h-[420px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading center={false} eyebrow="Send a Message" title="Contact Form" />
            <form onSubmit={send} className="mt-8 space-y-5 rounded-2xl bg-card p-6 shadow-card">
              <div>
                <Label htmlFor="cname">Your Name</Label>
                <Input id="cname" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="cmsg">Message</Label>
                <Textarea id="cmsg" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              <Button type="submit" variant="hero" className="w-full"><Send className="h-4 w-4" /> Send via WhatsApp</Button>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

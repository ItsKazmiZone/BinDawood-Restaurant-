import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Star, Quote, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { RESTAURANT } from "@/lib/constants";
import { db, type Review } from "@/lib/db";
import { toast } from "sonner";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews | Bindawood Restaurant Kamra" },
      {
        name: "description",
        content:
          "Read what families say about Bindawood Restaurant — rated 4.0 stars across 596+ reviews for BBQ, biryani and Pakistani cuisine in Kamra.",
      },
      { property: "og:title", content: "Customer Reviews | Bindawood Restaurant" },
      { property: "og:url", content: "/reviews" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: Reviews,
});

function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState({ customer_name: "", rating: 5, review_text: "" });
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    db.from("reviews")
      .select("*")
      .eq("is_approved", true)
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false })
      .then(({ data }: { data: Review[] | null }) => setReviews(data ?? []));
  };
  useEffect(load, []);

  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));
  const total = reviews.length || 1;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customer_name.trim() || !form.review_text.trim()) return;
    setSubmitting(true);
    const { error } = await db.from("reviews").insert({
      customer_name: form.customer_name.trim().slice(0, 100),
      rating: form.rating,
      review_text: form.review_text.trim().slice(0, 1000),
    });
    setSubmitting(false);
    if (error) {
      toast.error("Could not submit review. Please try again.");
      return;
    }
    toast.success("Thank you! Your review will appear after approval.");
    setForm({ customer_name: "", rating: 5, review_text: "" });
  };

  return (
    <main className="pt-20">
      <section className="relative overflow-hidden py-20" style={{ background: "var(--gradient-green)" }}>
        <div className="mx-auto max-w-5xl px-4 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl font-bold text-primary-foreground sm:text-6xl">
              Customer Reviews
            </h1>
            <div className="mt-8 inline-flex flex-col items-center gap-2 rounded-2xl glass px-10 py-6">
              <span className="font-heading text-6xl font-bold text-gold">{RESTAURANT.rating}</span>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-5 w-5 ${i < 4 ? "fill-gold text-gold" : "text-primary-foreground/40"}`} />
                ))}
              </div>
              <span className="text-primary-foreground/85">{RESTAURANT.reviewCount} Google reviews</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <div className="rounded-2xl bg-card p-6 shadow-card">
              <h2 className="font-heading text-xl text-primary">Rating Breakdown</h2>
              <div className="mt-4 space-y-3">
                {breakdown.map((b) => (
                  <div key={b.star} className="flex items-center gap-3">
                    <span className="w-10 text-sm text-muted-foreground">{b.star}★</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-gold" style={{ width: `${(b.count / total) * 100}%` }} />
                    </div>
                    <span className="w-6 text-right text-sm text-muted-foreground">{b.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-2">
            <div className="grid gap-5 sm:grid-cols-2">
              {reviews.map((r, i) => (
                <Reveal key={r.id} delay={i * 50}>
                  <div className="h-full rounded-2xl bg-card p-6 shadow-card">
                    <div className="flex items-center justify-between">
                      <Quote className="h-7 w-7 text-gold" />
                      {r.is_featured && (
                        <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="mt-3 flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className={`h-4 w-4 ${idx < r.rating ? "fill-gold text-gold" : "text-border"}`} />
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/80">“{r.review_text}”</p>
                    <p className="mt-4 font-heading text-base text-primary">{r.customer_name}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading eyebrow="We'd Love Your Feedback" title="Leave a Review" />
            <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl bg-card p-6 shadow-card">
              <div>
                <Label htmlFor="name">Your Name</Label>
                <Input id="name" required value={form.customer_name} maxLength={100}
                  onChange={(e) => setForm({ ...form, customer_name: e.target.value })} />
              </div>
              <div>
                <Label>Rating</Label>
                <div className="mt-2 flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} type="button" onClick={() => setForm({ ...form, rating: s })}>
                      <Star className={`h-7 w-7 ${s <= form.rating ? "fill-gold text-gold" : "text-border"}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="text">Your Review</Label>
                <Textarea id="text" required rows={4} value={form.review_text} maxLength={1000}
                  onChange={(e) => setForm({ ...form, review_text: e.target.value })} />
              </div>
              <Button type="submit" variant="hero" disabled={submitting} className="w-full">
                <ThumbsUp className="h-4 w-4" /> {submitting ? "Submitting..." : "Submit Review"}
              </Button>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

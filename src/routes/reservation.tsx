import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarCheck, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Reveal } from "@/components/Reveal";
import { useSettings } from "@/lib/settings";
import { db } from "@/lib/db";
import { toast } from "sonner";

export const Route = createFileRoute("/reservation")({
  head: () => ({
    meta: [
      { title: "Book a Table | Bindawood Restaurant Kamra" },
      {
        name: "description",
        content:
          "Reserve your table online at Bindawood Restaurant in Kamra Kalan. Family seating, private dining and outdoor seating available.",
      },
      { property: "og:title", content: "Reserve a Table | Bindawood Restaurant" },
      { property: "og:url", content: "/reservation" },
    ],
    links: [{ rel: "canonical", href: "/reservation" }],
  }),
  component: Reservation,
});

const TIMES = ["12:00 PM", "1:00 PM", "2:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM"];
const OCCASIONS = ["Casual Dining", "Birthday", "Anniversary", "Family Gathering", "Business Lunch", "Other"];

function Reservation() {
  const settings = useSettings();
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    reservation_date: "",
    reservation_time: "",
    guests: "2",
    occasion: "Casual Dining",
    special_request: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name || !form.phone || !form.reservation_date || !form.reservation_time) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    const { error } = await db.from("reservations").insert({
      full_name: form.full_name.trim().slice(0, 100),
      phone: form.phone.trim().slice(0, 30),
      reservation_date: form.reservation_date,
      reservation_time: form.reservation_time,
      guests: Number(form.guests),
      occasion: form.occasion,
      special_request: form.special_request.trim().slice(0, 500) || null,
    });
    setLoading(false);
    if (error) {
      toast.error("Could not submit reservation. Please call us directly.");
      return;
    }
    setDone(true);
    toast.success("Reservation request received!");
  };

  return (
    <main className="pt-20">
      <section className="relative overflow-hidden py-20" style={{ background: "var(--gradient-green)" }}>
        <div className="mx-auto max-w-4xl px-4 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl font-bold text-primary-foreground sm:text-6xl">Reserve a Table</h1>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
              Book your spot for an unforgettable family dining experience.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          {done ? (
            <Reveal>
              <div className="rounded-2xl bg-card p-10 text-center shadow-elegant">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="mt-4 font-heading text-2xl text-primary">Reservation Received!</h2>
                <p className="mt-3 text-muted-foreground">
                  Thank you, {form.full_name}. We've received your request for {form.guests} guest(s) on{" "}
                  {form.reservation_date} at {form.reservation_time}. Our team will call you shortly to confirm.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <Button asChild variant="hero"><a href={`tel:${settings.phoneTel}`}><Phone className="h-4 w-4" /> Call Us</a></Button>
                  <Button variant="outline" onClick={() => { setDone(false); setForm({ ...form, full_name: "", phone: "", reservation_date: "", reservation_time: "", special_request: "" }); }}>
                    New Reservation
                  </Button>
                </div>
              </div>
            </Reveal>
          ) : (
            <Reveal>
              <form onSubmit={submit} className="space-y-5 rounded-2xl bg-card p-6 shadow-elegant sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="fn">Full Name *</Label>
                    <Input id="fn" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="ph">Phone Number *</Label>
                    <Input id="ph" required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="dt">Date *</Label>
                    <Input id="dt" required type="date" min={today} value={form.reservation_date} onChange={(e) => setForm({ ...form, reservation_date: e.target.value })} />
                  </div>
                  <div>
                    <Label>Time *</Label>
                    <Select value={form.reservation_time} onValueChange={(v) => setForm({ ...form, reservation_time: v })}>
                      <SelectTrigger><SelectValue placeholder="Select time" /></SelectTrigger>
                      <SelectContent>
                        {TIMES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Number of Guests</Label>
                    <Select value={form.guests} onValueChange={(v) => setForm({ ...form, guests: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 20 }).map((_, i) => (
                          <SelectItem key={i + 1} value={String(i + 1)}>{i + 1} {i === 0 ? "Guest" : "Guests"}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Occasion</Label>
                    <Select value={form.occasion} onValueChange={(v) => setForm({ ...form, occasion: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {OCCASIONS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="sr">Special Request</Label>
                  <Textarea id="sr" rows={3} value={form.special_request} onChange={(e) => setForm({ ...form, special_request: e.target.value })} placeholder="High chair, outdoor seating, allergies..." />
                </div>
                <Button type="submit" variant="hero" size="lg" disabled={loading} className="w-full">
                  <CalendarCheck className="h-5 w-5" /> {loading ? "Submitting..." : "Confirm Reservation"}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  Prefer to call? Dial <a href={`tel:${settings.phoneTel}`} className="font-semibold text-accent">{settings.phone}</a>
                </p>
              </form>
            </Reveal>
          )}
        </div>
      </section>
    </main>
  );
}

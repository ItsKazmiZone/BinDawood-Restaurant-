import { useEffect, useState } from "react";
import {
  CalendarDays, UtensilsCrossed, Images, Star, MailOpen, TrendingUp, Loader2,
} from "lucide-react";
import { sb } from "@/lib/cms";

type Stat = { label: string; value: number | string; icon: typeof Star };

export function Dashboard({ onNavigate }: { onNavigate: (k: string) => void }) {
  const [stats, setStats] = useState<Stat[] | null>(null);
  const [popular, setPopular] = useState<{ name: string; orders?: number }[]>([]);
  const [recent, setRecent] = useState<{ action: string; module: string; user_email: string; created_at: string }[]>([]);

  useEffect(() => {
    (async () => {
      const today = new Date().toISOString().slice(0, 10);
      const counts = async (table: string, filter?: (q: ReturnType<typeof sb.from>) => unknown) => {
        let q = sb.from(table).select("id", { count: "exact", head: true });
        if (filter) q = filter(q);
        const { count } = await q;
        return count ?? 0;
      };
      const [totalRes, todayRes, menu, gallery, reviews, contact] = await Promise.all([
        counts("reservations"),
        counts("reservations", (q) => q.eq("reservation_date", today)),
        counts("menu_items"),
        counts("gallery_images"),
        counts("reviews"),
        counts("contact_submissions", (q) => q.eq("status", "new")),
      ]);
      setStats([
        { label: "Total Reservations", value: totalRes, icon: CalendarDays },
        { label: "Today's Reservations", value: todayRes, icon: CalendarDays },
        { label: "Menu Items", value: menu, icon: UtensilsCrossed },
        { label: "Gallery Images", value: gallery, icon: Images },
        { label: "Reviews", value: reviews, icon: Star },
        { label: "New Messages", value: contact, icon: MailOpen },
      ]);
      const { data: pop } = await sb.from("menu_items").select("name").eq("is_popular", true).limit(6);
      setPopular(pop ?? []);
      const { data: logs } = await sb.from("audit_logs").select("action,module,user_email,created_at").order("created_at", { ascending: false }).limit(8);
      setRecent(logs ?? []);
    })();
  }, []);

  if (!stats) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl">Dashboard</h2>
        <p className="text-sm text-muted-foreground">Overview of your restaurant's activity.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <button key={s.label} onClick={() => onNavigate(s.label.includes("Message") ? "contact" : s.label.includes("Menu") ? "menu_items" : s.label.includes("Gallery") ? "gallery" : s.label.includes("Review") ? "reviews" : "reservations")}
            className="rounded-xl border bg-card p-5 text-left transition hover:shadow-md">
            <s.icon className="mb-3 h-6 w-6 text-primary" />
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <h3 className="mb-3 flex items-center gap-2 font-medium"><TrendingUp className="h-4 w-4 text-primary" /> Popular Dishes</h3>
          {popular.length ? (
            <ul className="space-y-2 text-sm">{popular.map((p, i) => <li key={i} className="flex justify-between border-b pb-1"><span>{p.name}</span></li>)}</ul>
          ) : <p className="text-sm text-muted-foreground">Mark dishes as "Popular" to see them here.</p>}
        </div>
        <div className="rounded-xl border bg-card p-5">
          <h3 className="mb-3 font-medium">Recent Activity</h3>
          {recent.length ? (
            <ul className="space-y-2 text-sm">{recent.map((r, i) => (
              <li key={i} className="flex justify-between border-b pb-1">
                <span><span className="font-medium capitalize">{r.action}</span> {r.module}</span>
                <span className="text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
              </li>
            ))}</ul>
          ) : <p className="text-sm text-muted-foreground">No activity yet.</p>}
        </div>
      </div>
    </div>
  );
}

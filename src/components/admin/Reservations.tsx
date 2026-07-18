import { useCallback, useEffect, useMemo, useState, type ReactElement } from "react";
import { Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { sb, logAction } from "@/lib/cms";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Reservation = {
  id: string; full_name: string; phone: string; reservation_date: string;
  reservation_time: string; guests: number; occasion: string | null;
  special_request: string | null; status: string;
};

const STATUSES = ["pending", "confirmed", "seated", "completed", "cancelled", "no_show"];
const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-blue-100 text-blue-800",
  seated: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  no_show: "bg-gray-200 text-gray-700",
};

export function Reservations() {
  const [rows, setRows] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"list" | "day" | "week" | "month">("list");
  const [cursor, setCursor] = useState(new Date());

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await sb.from("reservations").select("*").order("reservation_date", { ascending: false }).order("reservation_time", { ascending: true });
    if (error) toast.error(error.message);
    setRows(data ?? []);
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  async function setStatus(id: string, status: string) {
    const { error } = await sb.from("reservations").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    await logAction("status: " + status, "Reservations", { id });
    toast.success("Updated");
    load();
  }

  const dateKeys = useMemo(() => {
    const map = new Map<string, Reservation[]>();
    for (const r of rows) {
      if (!map.has(r.reservation_date)) map.set(r.reservation_date, []);
      map.get(r.reservation_date)!.push(r);
    }
    return map;
  }, [rows]);

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  const Row = (r: Reservation) => (
    <div key={r.id} className="rounded-lg border bg-card p-3 text-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="font-medium truncate">{r.full_name} · {r.guests} guests</div>
          <div className="text-muted-foreground break-words">{r.reservation_date} at {r.reservation_time} · {r.phone}</div>
          {r.special_request && <div className="mt-1 text-xs text-muted-foreground break-words">“{r.special_request}”</div>}
        </div>
        <Select value={r.status} onValueChange={(v) => setStatus(r.id, v)}>
          <SelectTrigger className="w-full sm:w-36"><SelectValue /></SelectTrigger>
          <SelectContent>{STATUSES.map((s) => <SelectItem key={s} value={s}>{s.replace("_", " ")}</SelectItem>)}</SelectContent>
        </Select>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-serif text-2xl">Reservations</h2>
        <div className="flex flex-wrap gap-1 rounded-lg border p-1">
          {(["list", "day", "week", "month"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} className={cn("flex-1 rounded px-3 py-1 text-sm capitalize sm:flex-none", view === v ? "bg-primary text-primary-foreground" : "hover:bg-muted")}>{v}</button>
          ))}
        </div>
      </div>

      {view === "list" && <div className="space-y-2">{rows.length ? rows.map(Row) : <p className="text-muted-foreground">No reservations.</p>}</div>}

      {view !== "list" && <CalendarView view={view} cursor={cursor} setCursor={setCursor} dateKeys={dateKeys} Row={Row} />}
    </div>
  );
}

function CalendarView({ view, cursor, setCursor, dateKeys, Row }: {
  view: "day" | "week" | "month"; cursor: Date; setCursor: (d: Date) => void;
  dateKeys: Map<string, Reservation[]>; Row: (r: Reservation) => ReactElement;
}) {
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const shift = (n: number) => {
    const d = new Date(cursor);
    if (view === "day") d.setDate(d.getDate() + n);
    else if (view === "week") d.setDate(d.getDate() + n * 7);
    else d.setMonth(d.getMonth() + n);
    setCursor(d);
  };

  let days: Date[] = [];
  if (view === "day") days = [cursor];
  else if (view === "week") {
    const start = new Date(cursor); start.setDate(start.getDate() - start.getDay());
    days = Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  } else {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const start = new Date(first); start.setDate(1 - first.getDay());
    days = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Button variant="outline" size="icon" onClick={() => shift(-1)}><ChevronLeft className="h-4 w-4" /></Button>
        <span className="font-medium">{cursor.toLocaleDateString(undefined, { month: "long", year: "numeric", ...(view !== "month" ? { day: "numeric" } : {}) })}</span>
        <Button variant="outline" size="icon" onClick={() => shift(1)}><ChevronRight className="h-4 w-4" /></Button>
      </div>
      {view === "month" ? (
        <div className="grid grid-cols-7 gap-1">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i} className="p-1 text-center text-xs text-muted-foreground">{d}</div>)}
          {days.map((d, i) => {
            const items = dateKeys.get(fmt(d)) ?? [];
            const isMonth = d.getMonth() === cursor.getMonth();
            return (
              <div key={i} className={cn("min-h-16 rounded border p-1 text-xs", !isMonth && "opacity-40")}>
                <div className="font-medium">{d.getDate()}</div>
                {items.length > 0 && <Badge variant="secondary" className="mt-1">{items.length}</Badge>}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {days.map((d, i) => {
            const items = dateKeys.get(fmt(d)) ?? [];
            return (
              <div key={i}>
                <h4 className="mb-2 text-sm font-medium">{d.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "short" })}</h4>
                <div className="space-y-2">{items.length ? items.map(Row) : <p className="text-xs text-muted-foreground">No reservations.</p>}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

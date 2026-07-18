import { useCallback, useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { sb, logAction } from "@/lib/cms";
import { toast } from "sonner";

type Hour = { id: string; day_of_week: number; open_time: string | null; close_time: string | null; is_closed: boolean };
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function OpeningHours() {
  const [rows, setRows] = useState<Hour[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await sb.from("opening_hours").select("*").order("day_of_week", { ascending: true });
    setRows(data ?? []);
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  function update(id: string, patch: Partial<Hour>) {
    setRows((p) => p.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  async function saveAll() {
    setSaving(true);
    for (const r of rows) {
      await sb.from("opening_hours").update({ open_time: r.open_time, close_time: r.close_time, is_closed: r.is_closed }).eq("id", r.id);
    }
    await logAction("updated", "Opening Hours", {});
    setSaving(false);
    toast.success("Saved");
  }

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="max-w-2xl space-y-4">
      <h2 className="font-serif text-2xl">Opening Hours</h2>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.id} className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center">
            <span className="w-full font-medium sm:w-28">{DAYS[r.day_of_week]}</span>
            {r.is_closed ? (
              <span className="flex-1 text-muted-foreground">Closed</span>
            ) : (
              <div className="flex flex-1 items-center gap-2">
                <Input type="time" value={r.open_time ?? ""} onChange={(e) => update(r.id, { open_time: e.target.value })} className="w-full min-w-0 sm:w-32" />
                <span>–</span>
                <Input type="time" value={r.close_time ?? ""} onChange={(e) => update(r.id, { close_time: e.target.value })} className="w-full min-w-0 sm:w-32" />
              </div>
            )}
            <div className="flex items-center justify-between gap-2 sm:justify-start">
              <Label className="text-xs">Closed</Label>
              <Switch checked={r.is_closed} onCheckedChange={(v) => update(r.id, { is_closed: v })} />
            </div>
          </div>
        ))}
      </div>
      <Button onClick={saveAll} disabled={saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />} Save Hours</Button>
    </div>
  );
}

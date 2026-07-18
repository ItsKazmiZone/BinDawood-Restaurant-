import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sb, toCSV, downloadFile } from "@/lib/cms";
import { toast } from "sonner";

const EXPORTS = [
  { key: "menu_items", label: "Menu Items" },
  { key: "reservations", label: "Reservations" },
  { key: "reviews", label: "Reviews" },
  { key: "gallery_images", label: "Gallery" },
  { key: "contact_submissions", label: "Contact Messages" },
  { key: "offers", label: "Offers" },
];

export function Backup() {
  const [busy, setBusy] = useState<string | null>(null);

  async function exportTable(table: string, label: string, format: "csv" | "json") {
    setBusy(table + format);
    try {
      const { data, error } = await sb.from(table).select("*");
      if (error) throw error;
      const rows = data ?? [];
      if (format === "csv") downloadFile(toCSV(rows), `${table}.csv`, "text/csv");
      else downloadFile(JSON.stringify(rows, null, 2), `${table}.json`, "application/json");
      toast.success(`Exported ${label}`);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  async function exportAll() {
    setBusy("all");
    try {
      const dump: Record<string, unknown> = {};
      for (const e of EXPORTS) {
        const { data } = await sb.from(e.key).select("*");
        dump[e.key] = data ?? [];
      }
      downloadFile(JSON.stringify(dump, null, 2), `backup-${new Date().toISOString().slice(0, 10)}.json`, "application/json");
      toast.success("Full backup exported");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="font-serif text-2xl">Backup & Export</h2>
        <p className="text-sm text-muted-foreground">Download your data as CSV or JSON. (CSV opens in Excel.)</p>
      </div>
      <Button onClick={exportAll} disabled={busy === "all"}>
        {busy === "all" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />} Export Full Backup (JSON)
      </Button>
      <div className="space-y-2">
        {EXPORTS.map((e) => (
          <div key={e.key} className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-medium">{e.label}</span>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" disabled={busy === e.key + "csv"} onClick={() => exportTable(e.key, e.label, "csv")}>CSV / Excel</Button>
              <Button variant="outline" size="sm" disabled={busy === e.key + "json"} onClick={() => exportTable(e.key, e.label, "json")}>JSON</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

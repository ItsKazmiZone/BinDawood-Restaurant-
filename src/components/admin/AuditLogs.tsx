import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { sb } from "@/lib/cms";

type Log = { id: string; user_email: string | null; action: string; module: string; created_at: string };

export function AuditLogs() {
  const [rows, setRows] = useState<Log[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await sb.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(200);
      setRows(data ?? []);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <h2 className="font-serif text-2xl">Audit Logs</h2>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left"><tr><th className="p-3">When</th><th className="p-3">User</th><th className="p-3">Action</th><th className="p-3">Module</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="p-3 text-muted-foreground">{new Date(r.created_at).toLocaleString()}</td>
                <td className="p-3">{r.user_email ?? "—"}</td>
                <td className="p-3"><Badge variant="secondary" className="capitalize">{r.action}</Badge></td>
                <td className="p-3">{r.module}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={4} className="p-8 text-center text-muted-foreground">No activity logged yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

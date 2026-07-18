import { useCallback, useEffect, useState } from "react";
import { Loader2, Reply } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { sb, logAction } from "@/lib/cms";
import { RESTAURANT } from "@/lib/constants";
import { toast } from "sonner";

type Sub = { id: string; name: string; phone: string | null; email: string | null; message: string; status: string; reply: string | null; created_at: string };
const STATUSES = ["new", "in_progress", "resolved"];

export function ContactInbox() {
  const [rows, setRows] = useState<Sub[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyDraft, setReplyDraft] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await sb.from("contact_submissions").select("*").order("created_at", { ascending: false });
    setRows(data ?? []);
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  async function setStatus(id: string, status: string) {
    await sb.from("contact_submissions").update({ status }).eq("id", id);
    load();
  }
  async function saveReply(s: Sub) {
    const reply = replyDraft[s.id] ?? s.reply ?? "";
    await sb.from("contact_submissions").update({ reply, status: "resolved" }).eq("id", s.id);
    await logAction("replied", "Contact", { id: s.id });
    toast.success("Reply saved");
    load();
  }

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <h2 className="font-serif text-2xl">Contact Inbox</h2>
      {rows.length ? rows.map((s) => (
        <div key={s.id} className="rounded-lg border bg-card p-4 text-sm">
          <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 font-medium break-words">
              {s.name} <span className="font-normal text-muted-foreground break-all">· {s.email ?? ""} {s.phone ?? ""}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{new Date(s.created_at).toLocaleDateString()}</Badge>
              <Select value={s.status} onValueChange={(v) => setStatus(s.id, v)}>
                <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                <SelectContent>{STATUSES.map((x) => <SelectItem key={x} value={x}>{x.replace("_", " ")}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <p className="mb-3 text-muted-foreground break-words">{s.message}</p>
          <Textarea placeholder="Write a reply / note…" defaultValue={s.reply ?? ""} onChange={(e) => setReplyDraft((p) => ({ ...p, [s.id]: e.target.value }))} rows={2} />
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => saveReply(s)}><Reply className="mr-2 h-4 w-4" /> Save Reply</Button>
            {s.email && <Button size="sm" variant="outline" asChild><a href={`mailto:${s.email}`}>Email</a></Button>}
            {s.phone && <Button size="sm" variant="outline" asChild><a href={`https://wa.me/${s.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp</a></Button>}
          </div>
        </div>
      )) : <p className="text-muted-foreground">No messages yet. (Default WhatsApp: {RESTAURANT.whatsapp})</p>}
    </div>
  );
}

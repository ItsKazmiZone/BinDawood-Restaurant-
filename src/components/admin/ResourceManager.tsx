import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Loader2, Plus, Pencil, Trash2, Copy, ArrowUp, ArrowDown, Search, Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { sb, logAction } from "@/lib/cms";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { RichText } from "@/components/admin/RichText";
import type { Field, Resource } from "@/lib/resources";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Row = Record<string, unknown>;

export function ResourceManager({ resource }: { resource: Resource }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Row | null>(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [relOptions, setRelOptions] = useState<Record<string, { value: string; label: string }[]>>({});

  const load = useCallback(async () => {
    setLoading(true);
    let q = sb.from(resource.table).select("*");
    if (resource.orderBy) q = q.order(resource.orderBy.column, { ascending: resource.orderBy.ascending });
    const { data, error } = await q;
    if (error) toast.error(error.message);
    setRows(data ?? []);
    setLoading(false);
  }, [resource]);

  useEffect(() => {
    load();
    // load relational select options
    (async () => {
      const opts: Record<string, { value: string; label: string }[]> = {};
      for (const f of resource.fields) {
        if (f.optionsFrom) {
          const { data } = await sb.from(f.optionsFrom.table).select("*");
          opts[f.name] = (data ?? []).map((r: Row) => ({
            value: String(r[f.optionsFrom!.valueKey]),
            label: String(r[f.optionsFrom!.labelKey]),
          }));
        }
      }
      setRelOptions(opts);
    })();
  }, [load, resource]);

  // Singleton mode: auto-open the single row as a form.
  const singletonRow = resource.singleton ? rows[0] ?? {} : null;

  function newRow(): Row {
    const r: Row = {};
    for (const f of resource.fields) if (f.default !== undefined) r[f.name] = f.default;
    return r;
  }

  async function save(values: Row) {
    setSaving(true);
    try {
      const payload = { ...values };
      delete payload.created_at;
      delete payload.updated_at;
      // normalise empty strings on optional numeric/date fields to null
      for (const f of resource.fields) {
        if ((f.type === "number" || f.type === "date" || f.type === "select") && payload[f.name] === "") {
          payload[f.name] = null;
        }
      }
      if (payload.id) {
        const { error } = await sb.from(resource.table).update(payload).eq("id", payload.id);
        if (error) throw error;
        await logAction("updated", resource.label, { id: payload.id });
      } else {
        const { error } = await sb.from(resource.table).insert(payload);
        if (error) throw error;
        await logAction("created", resource.label, {});
      }
      toast.success("Saved");
      setOpen(false);
      setEditing(null);
      load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this item?")) return;
    const { error } = await sb.from(resource.table).delete().eq("id", id);
    if (error) return toast.error(error.message);
    await logAction("deleted", resource.label, { id });
    toast.success("Deleted");
    load();
  }

  async function duplicate(row: Row) {
    const copy = { ...row };
    delete copy.id;
    delete copy.created_at;
    delete copy.updated_at;
    if ("name" in copy) copy.name = `${copy.name} (copy)`;
    if ("title" in copy) copy.title = `${copy.title} (copy)`;
    const { error } = await sb.from(resource.table).insert(copy);
    if (error) return toast.error(error.message);
    toast.success("Duplicated");
    load();
  }

  async function move(index: number, dir: -1 | 1) {
    const a = rows[index];
    const b = rows[index + dir];
    if (!a || !b) return;
    await sb.from(resource.table).update({ sort_order: b.sort_order }).eq("id", a.id);
    await sb.from(resource.table).update({ sort_order: a.sort_order }).eq("id", b.id);
    load();
  }

  async function toggle(row: Row, key: string) {
    await sb.from(resource.table).update({ [key]: !row[key] }).eq("id", row.id);
    load();
  }

  const filtered = useMemo(() => {
    if (!search || !resource.searchable) return rows;
    const s = search.toLowerCase();
    return rows.filter((r) => resource.searchable!.some((c) => String(r[c] ?? "").toLowerCase().includes(s)));
  }, [rows, search, resource]);

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;
  }

  // ---------- Singleton form ----------
  if (resource.singleton) {
    return (
      <div className="max-w-3xl">
        <h2 className="mb-1 font-serif text-2xl">{resource.label}</h2>
        <p className="mb-6 text-sm text-muted-foreground">Edit your restaurant's core information.</p>
        <SingletonForm resource={resource} initial={singletonRow ?? {}} relOptions={relOptions} onSave={save} saving={saving} />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h2 className="font-serif text-2xl">{resource.label}</h2>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {resource.searchable && (
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search…" className="w-full pl-8 sm:w-48" />
            </div>
          )}
          <Button size="sm" onClick={() => { setEditing(newRow()); setOpen(true); }}>
            <Plus className="mr-2 h-4 w-4" /> Add
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              {resource.reorder && <th className="w-16 p-2" />}
              {resource.columns.map((c) => <th key={c.name} className="p-3 font-medium">{c.label}</th>)}
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={String(row.id)} className="border-t hover:bg-muted/30">
                {resource.reorder && (
                  <td className="p-2">
                    <div className="flex flex-col">
                      <button onClick={() => move(i, -1)} disabled={i === 0} className="disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
                      <button onClick={() => move(i, 1)} disabled={i === filtered.length - 1} className="disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
                    </div>
                  </td>
                )}
                {resource.columns.map((c) => (
                  <td key={c.name} className="p-3">
                    {c.type === "image" ? (
                      row[c.name] ? <img src={String(row[c.name])} alt="" className="h-10 w-10 rounded object-cover" loading="lazy" /> : <span className="text-muted-foreground">—</span>
                    ) : c.type === "boolean" ? (
                      <Switch checked={Boolean(row[c.name])} onCheckedChange={() => toggle(row, c.name)} />
                    ) : c.type === "badge" ? (
                      <Badge variant="secondary">{String(row[c.name] ?? "—")}</Badge>
                    ) : (
                      <span className="line-clamp-1">{String(row[c.name] ?? "—")}</span>
                    )}
                  </td>
                ))}
                <td className="p-3">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => { setEditing(row); setOpen(true); }}><Pencil className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => duplicate(row)}><Copy className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(String(row.id))}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </div>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr><td colSpan={resource.columns.length + 2} className="p-8 text-center text-muted-foreground">No items yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] w-[95vw] max-w-2xl overflow-y-auto sm:w-full">
          <DialogHeader><DialogTitle>{editing?.id ? "Edit" : "Add"} {resource.label}</DialogTitle></DialogHeader>
          {editing && (
            <RowForm
              resource={resource}
              initial={editing}
              relOptions={relOptions}
              onSubmit={save}
              saving={saving}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function FieldInput({ field, value, onChange, relOptions }: { field: Field; value: unknown; onChange: (v: unknown) => void; relOptions: Record<string, { value: string; label: string }[]> }) {
  const common = field.rtl ? { dir: "rtl" as const, className: "text-right" } : {};
  switch (field.type) {
    case "textarea":
      return <Textarea value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} rows={3} {...common} />;
    case "number":
      return <Input type="number" value={value === null || value === undefined ? "" : String(value)} onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))} />;
    case "date":
      return <Input type="date" value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} />;
    case "color":
      return (
        <div className="flex items-center gap-2">
          <input type="color" value={(value as string) || "#000000"} onChange={(e) => onChange(e.target.value)} className="h-9 w-12 rounded border" />
          <Input value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} className="w-32" />
        </div>
      );
    case "boolean":
      return <Switch checked={Boolean(value)} onCheckedChange={onChange} />;
    case "image":
      return <ImageUpload value={value as string} onChange={onChange} folder={field.folder} />;
    case "richtext":
      return <RichText value={typeof value === "object" && value ? (value as { html?: string }).html ?? "" : (value as string) ?? ""} onChange={(html) => onChange({ html })} />;
    case "select": {
      const options = field.options ?? relOptions[field.name] ?? [];
      return (
        <Select value={(value as string) ?? ""} onValueChange={onChange}>
          <SelectTrigger><SelectValue placeholder="Select…" /></SelectTrigger>
          <SelectContent>
            {options.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
          </SelectContent>
        </Select>
      );
    }
    default:
      return <Input value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} {...common} />;
  }
}

function RowForm({ resource, initial, relOptions, onSubmit, saving }: { resource: Resource; initial: Row; relOptions: Record<string, { value: string; label: string }[]>; onSubmit: (v: Row) => void; saving: boolean }) {
  const [values, setValues] = useState<Row>(initial);
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(values); }} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {resource.fields.map((f) => (
        <div key={f.name} className={cn("space-y-1.5", (f.fullWidth || f.type === "richtext" || f.type === "image") && "sm:col-span-2", f.type === "boolean" && "flex items-center justify-between sm:col-span-1")}>
          <Label>{f.label}{f.required && <span className="text-destructive"> *</span>}</Label>
          <FieldInput field={f} value={values[f.name]} onChange={(v) => setValues((p) => ({ ...p, [f.name]: v }))} relOptions={relOptions} />
        </div>
      ))}
      <DialogFooter className="sm:col-span-2">
        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />} Save
        </Button>
      </DialogFooter>
    </form>
  );
}

function SingletonForm({ resource, initial, relOptions, onSave, saving }: { resource: Resource; initial: Row; relOptions: Record<string, { value: string; label: string }[]>; onSave: (v: Row) => void; saving: boolean }) {
  const [values, setValues] = useState<Row>(initial);
  useEffect(() => setValues(initial), [initial]);
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(values); }} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {resource.fields.map((f) => (
        <div key={f.name} className={cn("space-y-1.5", (f.fullWidth || f.type === "richtext" || f.type === "image") && "sm:col-span-2", f.type === "boolean" && "flex items-center justify-between")}>
          <Label>{f.label}{f.required && <span className="text-destructive"> *</span>}</Label>
          <FieldInput field={f} value={values[f.name]} onChange={(v) => setValues((p) => ({ ...p, [f.name]: v }))} relOptions={relOptions} />
        </div>
      ))}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />} Save Changes
        </Button>
      </div>
    </form>
  );
}

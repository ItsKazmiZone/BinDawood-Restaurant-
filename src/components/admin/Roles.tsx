import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, ShieldCheck, UserPlus, Trash2, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { listTeam, setUserRole, createTeamMember, deleteTeamMember } from "@/lib/team.functions";
import { toast } from "sonner";
import { handlePermissionError } from "@/lib/permission-errors";

type Member = { id: string; email: string; name: string; phone: string; created_at: string; roles: string[] };
type AssignableRole = "admin" | "operations_admin" | "manager" | "staff";
const ASSIGNABLE_ROLES: AssignableRole[] = ["admin", "operations_admin", "manager", "staff"];
const ALL_ROLES = [...ASSIGNABLE_ROLES, "none"] as const;

const ROLE_LABELS: Record<string, string> = {
  admin: "Super Admin",
  operations_admin: "Operations Admin",
  manager: "Manager",
  staff: "Staff",
  none: "No Access",
};

export function Roles() {
  const list = useServerFn(listTeam);
  const setRole = useServerFn(setUserRole);
  const createFn = useServerFn(createTeamMember);
  const deleteFn = useServerFn(deleteTeamMember);
  const [rows, setRows] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Member | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    role: "operations_admin" as AssignableRole,
  });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setRows(await list({}));
      setForbidden(false);
    } catch (e) {
      if ((e as Error).message === "Forbidden") setForbidden(true);
      else toast.error((e as Error).message);
    }
    setLoading(false);
  }, [list]);
  useEffect(() => { load(); }, [load]);

  async function change(userId: string, role: string) {
    try {
      await setRole({ data: { userId, role: role as AssignableRole | "none" } });
      toast.success("Role updated");
      load();
    } catch (e) {
      if (!handlePermissionError(e, "update role")) toast.error((e as Error).message);
    }
  }

  async function submitCreate(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createFn({
        data: {
          email: form.email.trim(),
          password: form.password,
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          role: form.role,
        },
      });
      toast.success(`${ROLE_LABELS[form.role]} account created`);
      setOpenCreate(false);
      setForm({ fullName: "", email: "", phone: "", password: "", role: "operations_admin" });
      load();
    } catch (e) {
      if (!handlePermissionError(e, "create user")) toast.error((e as Error).message);
    }
    setSubmitting(false);
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteFn({ data: { userId: deleteTarget.id } });
      toast.success("Account removed");
      setDeleteTarget(null);
      load();
    } catch (e) {
      if (!handlePermissionError(e, "delete user")) toast.error((e as Error).message);
    }
  }

  function generatePassword() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%";
    let out = "";
    for (let i = 0; i < 14; i++) out += chars[Math.floor(Math.random() * chars.length)];
    setForm((f) => ({ ...f, password: out }));
  }

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;
  if (forbidden) {
    return (
      <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-6 text-center">
        <h2 className="font-serif text-xl">Forbidden</h2>
        <p className="text-sm text-muted-foreground">Only Super Admins can manage team members.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 font-serif text-2xl"><ShieldCheck className="h-5 w-5 text-primary" /> Team &amp; Roles</h2>
          <p className="text-sm text-muted-foreground">Create staff accounts and manage access levels.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={load}><RefreshCw className="mr-2 h-4 w-4" />Refresh</Button>
          <Dialog open={openCreate} onOpenChange={setOpenCreate}>
            <DialogTrigger asChild>
              <Button size="sm"><UserPlus className="mr-2 h-4 w-4" />New Account</Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Create Team Member</DialogTitle>
                <DialogDescription>Add a new user and assign their access role. They can sign in immediately with the password you set.</DialogDescription>
              </DialogHeader>
              <form onSubmit={submitCreate} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="tm-name">Full name</Label>
                    <Input id="tm-name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Ali Khan" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="tm-phone">Contact number</Label>
                    <Input id="tm-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+92 300 1234567" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="tm-email">Email *</Label>
                  <Input id="tm-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="user@example.com" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="tm-role">Role *</Label>
                  <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v as AssignableRole })}>
                    <SelectTrigger id="tm-role"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {ASSIGNABLE_ROLES.map((r) => <SelectItem key={r} value={r}>{ROLE_LABELS[r]}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="tm-pass">Password *</Label>
                  <div className="flex gap-2">
                    <Input id="tm-pass" type="text" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" />
                    <Button type="button" variant="outline" onClick={generatePassword}>Generate</Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Share this password with the user securely; they can change it after signing in.</p>
                </div>
                <DialogFooter className="gap-2 sm:gap-0">
                  <Button type="button" variant="outline" onClick={() => setOpenCreate(false)}>Cancel</Button>
                  <Button type="submit" disabled={submitting}>{submitting ? "Creating..." : "Create Account"}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-lg border md:block">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Current Role</th>
              <th className="p-3">Change Role</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => (
              <tr key={m.id} className="border-t">
                <td className="p-3">{m.name || <span className="text-muted-foreground">—</span>}</td>
                <td className="p-3 break-all">{m.email}</td>
                <td className="p-3">{m.phone || <span className="text-muted-foreground">—</span>}</td>
                <td className="p-3">
                  {m.roles.length
                    ? m.roles.map((r) => <Badge key={r} variant="secondary" className="mr-1">{ROLE_LABELS[r] ?? r}</Badge>)
                    : <span className="text-muted-foreground">None</span>}
                </td>
                <td className="p-3">
                  <Select value={m.roles[0] ?? "none"} onValueChange={(v) => change(m.id, v)}>
                    <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
                    <SelectContent>{ALL_ROLES.map((r) => <SelectItem key={r} value={r}>{ROLE_LABELS[r]}</SelectItem>)}</SelectContent>
                  </Select>
                </td>
                <td className="p-3 text-right">
                  <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(m)} title="Delete account">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No team members yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="grid gap-3 md:hidden">
        {rows.map((m) => (
          <div key={m.id} className="rounded-lg border bg-card p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="font-medium truncate">{m.name || m.email}</div>
                <div className="text-xs text-muted-foreground break-all">{m.email}</div>
                {m.phone && <div className="text-xs text-muted-foreground">{m.phone}</div>}
              </div>
              <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(m)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {m.roles.length
                ? m.roles.map((r) => <Badge key={r} variant="secondary">{ROLE_LABELS[r] ?? r}</Badge>)
                : <Badge variant="outline">No Access</Badge>}
            </div>
            <div className="mt-3">
              <Label className="text-xs">Change role</Label>
              <Select value={m.roles[0] ?? "none"} onValueChange={(v) => change(m.id, v)}>
                <SelectTrigger className="mt-1 w-full"><SelectValue /></SelectTrigger>
                <SelectContent>{ALL_ROLES.map((r) => <SelectItem key={r} value={r}>{ROLE_LABELS[r]}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
        ))}
        {!rows.length && <div className="rounded-lg border p-8 text-center text-muted-foreground">No team members yet.</div>}
      </div>

      <AlertDialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this account?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget?.email} will lose access permanently. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

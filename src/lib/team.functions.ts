import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type Role = "admin" | "operations_admin" | "manager" | "staff" | "none";
const ALLOWED_ROLES: Role[] = ["admin", "operations_admin", "manager", "staff", "none"];

async function assertAdmin(context: { supabase: { rpc: (n: string, a: unknown) => Promise<{ data: unknown }> }; userId: string }) {
  const { data } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (!data) throw new Error("Forbidden");
}

/** List all auth users with their roles (admin only). */
export const listTeam = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context as never);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: list, error } = await supabaseAdmin.auth.admin.listUsers();
    if (error) throw error;
    const { data: roles } = await supabaseAdmin.from("user_roles").select("user_id, role");
    const roleMap = new Map<string, string[]>();
    for (const r of roles ?? []) {
      const arr = roleMap.get(r.user_id) ?? [];
      arr.push(r.role);
      roleMap.set(r.user_id, arr);
    }
    return list.users.map((u) => ({
      id: u.id,
      email: u.email ?? "",
      created_at: u.created_at,
      name: (u.user_metadata?.full_name as string | undefined) ?? "",
      phone: (u.user_metadata?.phone as string | undefined) ?? u.phone ?? "",
      roles: roleMap.get(u.id) ?? [],
    }));
  });

/** Set a single role for a user, replacing existing roles (admin only). */
export const setUserRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { userId: string; role: Role }) => {
    if (!ALLOWED_ROLES.includes(d.role)) throw new Error("Invalid role");
    return d;
  })
  .handler(async ({ data, context }) => {
    await assertAdmin(context as never);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("user_roles").delete().eq("user_id", data.userId);
    if (data.role !== "none") {
      const { error } = await supabaseAdmin.from("user_roles").insert({ user_id: data.userId, role: data.role });
      if (error) throw error;
    }
    return { ok: true };
  });

/** Create a new team member with email/password + role (admin only). */
export const createTeamMember = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { email: string; password: string; fullName?: string; phone?: string; role: Exclude<Role, "none"> }) => {
    if (!d.email || !d.email.includes("@")) throw new Error("Valid email required");
    if (!d.password || d.password.length < 8) throw new Error("Password must be at least 8 characters");
    const assignable: Role[] = ["admin", "operations_admin", "manager", "staff"];
    if (!assignable.includes(d.role)) throw new Error("Invalid role");
    return d;
  })
  .handler(async ({ data, context }) => {
    await assertAdmin(context as never);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true,
      user_metadata: { full_name: data.fullName ?? "", phone: data.phone ?? "" },
    });
    if (error) throw error;
    const userId = created.user?.id;
    if (!userId) throw new Error("Failed to create user");
    const { error: rErr } = await supabaseAdmin.from("user_roles").insert({ user_id: userId, role: data.role });
    if (rErr) throw rErr;
    return { ok: true, userId };
  });

/** Delete a team member (admin only). Cannot delete self. */
export const deleteTeamMember = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { userId: string }) => d)
  .handler(async ({ data, context }) => {
    await assertAdmin(context as never);
    if (data.userId === context.userId) throw new Error("You cannot delete your own account");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("user_roles").delete().eq("user_id", data.userId);
    const { error } = await supabaseAdmin.auth.admin.deleteUser(data.userId);
    if (error) throw error;
    return { ok: true };
  });

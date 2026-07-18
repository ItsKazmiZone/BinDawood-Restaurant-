import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { LogOut, Loader2, Menu as MenuIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { claimFirstAdmin, checkIsAdmin } from "@/lib/admin.functions";
import { RESOURCES, SPECIAL_TABS } from "@/lib/resources";
import { ResourceManager } from "@/components/admin/ResourceManager";
import { Dashboard } from "@/components/admin/Dashboard";
import { Reservations } from "@/components/admin/Reservations";
import { ContactInbox } from "@/components/admin/ContactInbox";
import { OpeningHours } from "@/components/admin/OpeningHours";
import { Roles } from "@/components/admin/Roles";
import { AuditLogs } from "@/components/admin/AuditLogs";
import { Backup } from "@/components/admin/Backup";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({ meta: [{ title: "Admin CMS | Bindawood" }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

type NavEntry = { key: string; label: string; icon: typeof MenuIcon; group: string };

function Admin() {
  const navigate = useNavigate();
  const claim = useServerFn(claimFirstAdmin);
  const check = useServerFn(checkIsAdmin);
  const [state, setState] = useState<"loading" | "ok" | "denied">("loading");
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) return navigate({ to: "/auth" });
      try {
        await claim({});
        const res = await check({});
        setState(res.isAdmin ? "ok" : "denied");
      } catch {
        setState("denied");
      }
    })();
  }, [claim, check, navigate]);

  const entries: NavEntry[] = useMemo(() => {
    const list: NavEntry[] = [
      { key: SPECIAL_TABS.dashboard.key, label: SPECIAL_TABS.dashboard.label, icon: SPECIAL_TABS.dashboard.icon, group: SPECIAL_TABS.dashboard.group },
      { key: SPECIAL_TABS.reservations.key, label: SPECIAL_TABS.reservations.label, icon: SPECIAL_TABS.reservations.icon, group: SPECIAL_TABS.reservations.group },
      { key: SPECIAL_TABS.contact.key, label: SPECIAL_TABS.contact.label, icon: SPECIAL_TABS.contact.icon, group: SPECIAL_TABS.contact.group },
      ...RESOURCES.map((r) => ({ key: r.key, label: r.label, icon: r.icon, group: r.group })),
      { key: SPECIAL_TABS.hours.key, label: SPECIAL_TABS.hours.label, icon: SPECIAL_TABS.hours.icon, group: SPECIAL_TABS.hours.group },
      { key: SPECIAL_TABS.roles.key, label: SPECIAL_TABS.roles.label, icon: SPECIAL_TABS.roles.icon, group: SPECIAL_TABS.roles.group },
      { key: SPECIAL_TABS.audit.key, label: SPECIAL_TABS.audit.label, icon: SPECIAL_TABS.audit.icon, group: SPECIAL_TABS.audit.group },
      { key: SPECIAL_TABS.backup.key, label: SPECIAL_TABS.backup.label, icon: SPECIAL_TABS.backup.icon, group: SPECIAL_TABS.backup.group },
    ];
    return list;
  }, []);

  const groups = useMemo(() => {
    const order = ["Overview", "Operations", "Content", "Menu", "Gallery", "Setup"];
    const map = new Map<string, NavEntry[]>();
    for (const e of entries) {
      if (!map.has(e.group)) map.set(e.group, []);
      map.get(e.group)!.push(e);
    }
    return order.filter((g) => map.has(g)).map((g) => ({ group: g, items: map.get(g)! }));
  }, [entries]);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  if (state === "loading") {
    return <div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }
  if (state === "denied") {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="font-serif text-2xl">Access Denied</h1>
        <p className="text-muted-foreground">You don't have permission to access the admin panel.</p>
        <Button onClick={() => navigate({ to: "/" })}>Back to Site</Button>
      </div>
    );
  }

  const resource = RESOURCES.find((r) => r.key === active);

  return (
    <div className="flex min-h-screen w-full bg-muted/20">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 transform overflow-y-auto border-r bg-card transition-transform lg:static lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full",
      )}>
        <div className="flex items-center justify-between border-b p-4">
          <div>
            <div className="font-serif text-lg font-bold text-primary">Bindawood</div>
            <div className="text-xs text-muted-foreground">CMS Admin</div>
          </div>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}><X className="h-5 w-5" /></button>
        </div>
        <nav className="p-2">
          {groups.map((g) => (
            <div key={g.group} className="mb-3">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{g.group}</div>
              {g.items.map((e) => (
                <button
                  key={e.key}
                  onClick={() => { setActive(e.key); setSidebarOpen(false); }}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition",
                    active === e.key ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  )}
                >
                  <e.icon className="h-4 w-4 shrink-0" /> {e.label}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b bg-card px-4 py-3">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}><MenuIcon className="h-5 w-5" /></button>
          <div className="flex-1" />
          <Button variant="outline" size="sm" onClick={signOut}><LogOut className="mr-2 h-4 w-4" /> Sign Out</Button>
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {active === "dashboard" && <Dashboard onNavigate={setActive} />}
          {active === "reservations" && <Reservations />}
          {active === "contact" && <ContactInbox />}
          {active === "hours" && <OpeningHours />}
          {active === "roles" && <Roles />}
          {active === "audit" && <AuditLogs />}
          {active === "backup" && <Backup />}
          {resource && <ResourceManager key={resource.key} resource={resource} />}
        </main>
      </div>
    </div>
  );
}

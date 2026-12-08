import { Menu } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router-dom";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { OrderNotificationCenter } from "@/components/order-notification-center";

function MobileTopbar({ onOpen }) {
  return (
    <div className="mb-5 flex items-center gap-3 lg:hidden">
      <div className="flex items-center gap-3">
        <button
          className="flex h-11 w-11 items-center justify-center workspace-panel text-foreground transition hover:bg-slate-50"
          aria-label="Open navigation"
          onClick={onOpen}
          type="button"
        >
          <Menu className="size-5" />
        </button>
        <span className="text-sm font-semibold text-foreground">KitchenSync</span>
      </div>

    </div>
  );
}

function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="h-dvh overflow-hidden bg-workspace">
      <OrderNotificationCenter />
      <div className="flex h-full w-full overflow-hidden">
        <DashboardSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
            <MobileTopbar onOpen={() => setMobileOpen(true)} />
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export { DashboardLayout };

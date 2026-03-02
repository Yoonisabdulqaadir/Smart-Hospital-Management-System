import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { HeaderBar } from "./HeaderBar";
import { Sidebar } from "./Sidebar";

export function AppShell() {
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar role={user?.role} collapsed={collapsed} />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <HeaderBar
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed((prev) => !prev)}
        />
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

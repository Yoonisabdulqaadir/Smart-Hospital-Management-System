import { MoonStar, SunMedium, PanelLeftClose, PanelLeftOpen, LogOut } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

export function HeaderBar({ collapsed, onToggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur">
      <div className="flex items-center justify-between gap-3 px-5 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="rounded-action border border-border p-2 text-muted transition-all hover:border-brand/40 hover:text-brand"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
          <div>
            <p className="text-sm font-semibold">Operational Dashboard</p>
            <p className="text-xs text-muted">Smart Hospital Management System</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-action border border-border p-2 text-muted transition-all hover:border-brand/40 hover:text-brand"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>
          <div className="hidden rounded-action border border-border px-3 py-2 sm:block">
            <p className="text-xs text-muted">{user?.role?.replaceAll("_", " ")}</p>
            <p className="text-sm font-semibold">{user?.fullName}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-action border border-border p-2 text-muted transition-all hover:border-alert/40 hover:text-alert"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}


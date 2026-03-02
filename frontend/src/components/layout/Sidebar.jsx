import { NavLink } from "react-router-dom";
import {
  Activity,
  CalendarCheck,
  FlaskConical,
  LayoutDashboard,
  Receipt,
  UserRound,
  Users
} from "lucide-react";
import clsx from "clsx";

const roleLinks = {
  super_admin: [
    { to: "/app", label: "Overview", icon: LayoutDashboard },
    { to: "/app/analytics", label: "Global Analytics", icon: Activity },
    { to: "/app/hospitals", label: "Hospitals", icon: Users }
  ],
  hospital_admin: [
    { to: "/app", label: "Dashboard", icon: LayoutDashboard },
    { to: "/app/patients", label: "Patients", icon: UserRound },
    { to: "/app/appointments", label: "Appointments", icon: CalendarCheck },
    { to: "/app/billing", label: "Billing", icon: Receipt },
    { to: "/app/labs", label: "Labs", icon: FlaskConical }
  ],
  doctor: [
    { to: "/app", label: "Today", icon: LayoutDashboard },
    { to: "/app/appointments", label: "Appointments", icon: CalendarCheck },
    { to: "/app/patients", label: "Patients", icon: UserRound },
    { to: "/app/labs", label: "Lab Requests", icon: FlaskConical }
  ],
  patient: [
    { to: "/app", label: "My Portal", icon: LayoutDashboard },
    { to: "/app/timeline", label: "History", icon: Activity }
  ]
};

export function Sidebar({ role, collapsed }) {
  const links = roleLinks[role] || roleLinks.hospital_admin;

  return (
    <aside
      className={clsx(
        "border-r border-border bg-surface px-3 py-4 transition-all duration-200",
        collapsed ? "w-20" : "w-72"
      )}
    >
      <div className="mb-8 px-2">
        <p className={clsx("font-extrabold tracking-tight text-brand", collapsed ? "text-xs" : "text-lg")}>
          {collapsed ? "SHMS" : "Smart Hospital"}
        </p>
        {!collapsed ? <p className="text-xs text-muted">Vigma-grade clinical operations</p> : null}
      </div>

      <nav className="flex flex-col gap-2">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/app"}
              className={({ isActive }) =>
                clsx(
                  "group flex items-center gap-3 rounded-action px-3 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-brand text-white shadow-soft"
                    : "text-muted hover:bg-bg hover:text-text"
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed ? <span>{item.label}</span> : null}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}


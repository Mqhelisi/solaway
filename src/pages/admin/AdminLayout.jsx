import React from "react";
import { Link, NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  FileText,
  Settings,
  LogOut,
  ArrowLeft,
} from "lucide-react";
import Logo from "../../components/Logo";
import { useAdminAuth } from "../../context/AdminAuthContext";
import cx from "clsx";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/quotes", label: "Quotes", icon: FileText },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout() {
  const { user, loading, logout } = useAdminAuth();
  const navigate = useNavigate();

  if (loading) return <div className="p-10 text-grey-500">Loading…</div>;
  if (!user) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen flex bg-grey-50">
      <aside className="w-60 bg-brand-black text-white flex flex-col">
        <div className="p-5">
          <Logo variant="full" tone="light" size="md" />
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                cx(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm",
                  isActive
                    ? "bg-white/10 text-white font-semibold"
                    : "text-grey-400 hover:bg-white/5 hover:text-white"
                )
              }
            >
              <n.icon size={16} />
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 text-sm text-grey-400 hover:text-white"
          >
            <ArrowLeft size={14} /> Back to site
          </Link>
          <button
            onClick={() => {
              logout();
              navigate("/admin/login");
            }}
            className="flex items-center gap-3 px-3 py-2 text-sm text-grey-400 hover:text-white w-full"
          >
            <LogOut size={14} /> Sign out
          </button>
          <div className="px-3 py-2 text-xs text-grey-500 truncate" title={user.email}>
            {user.email}
          </div>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

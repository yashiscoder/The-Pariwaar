import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { navItems } from "./navItems";
import { useTheme } from "../hooks/useTheme";

export function Layout() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const { pathname } = useLocation();
  const items = navItems.filter(
    (n) => !n.adminOnly || user?.role === "SuperAdmin",
  );
  const title = navItems.find((n) => n.path === pathname)?.label ?? "MyRoot";

  return (
    <div className="shell">
      <nav>
        <div className="brand">
          <i>❦</i>MyRoot
        </div>
        {items.map((n) => (
          <NavLink
            key={n.path}
            to={n.path}
            end
            className={({ isActive }) => (isActive ? "on" : "")}
          >
            <span className="ni">{n.icon}</span>
            {n.label}
          </NavLink>
        ))}
      </nav>
      <main>
        <header>
          <div>
            <h1>{title}</h1>
            <p className="mu">{user?.fullName}</p>
          </div>
          <div className="hr">
            <button className="btn ghost" onClick={toggle}>
              {dark ? "Light" : "Dark"} mode
            </button>
            <button className="btn ghost" onClick={logout}>
              Sign out
            </button>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}

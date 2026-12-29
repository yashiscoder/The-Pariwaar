import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { navItems } from './navItems';
import { useTheme } from '../hooks/useTheme';

export function Layout() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const { pathname } = useLocation();

  const items = navItems.filter((n) => !n.adminOnly || user?.role === 'SuperAdmin');

  const activeItem =
    items.find((n) => n.path === pathname) ??
    items.find((n) => n.path !== '/' && pathname.startsWith(n.path));
  const title = activeItem?.label ?? 'MyRoot';

  const initials = (user?.fullName ?? 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  return (
    <div className="shell">
      <nav>
        <div className="brand">
          <i>M</i>
          <span>MyRoot</span>
        </div>

        <div className="nav-links">
          {items.map((n) => (
            <NavLink
              key={n.path}
              to={n.path}
              end={n.path === '/'}
              className={({ isActive }) => (isActive ? 'on' : '')}
            >
              <span className="ni">{n.icon}</span>
              <span>{n.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="nav-foot">
          <div className="user-chip">
            <span className="pic sm">{initials}</span>
            <span className="user-name">{user?.fullName}</span>
          </div>
          <div className="nav-actions">
            <button className="nav-btn" onClick={toggle}>
              {dark ? 'Light mode' : 'Dark mode'}
            </button>
            <button className="nav-btn" onClick={logout}>
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <main>
        <header>
          <h1>{title}</h1>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
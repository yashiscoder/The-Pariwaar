export interface NavItem {
  path: string;
  label: string;
  icon: string;
  adminOnly?: boolean;
}

// One entry per module in the spec. Edit Member is reached from a member card (Phase 2).
export const navItems: NavItem[] = [
  { path: "/", label: "Dashboard", icon: "▦" },
  { path: "/tree", label: "My family tree", icon: "❦" },
  { path: "/members/new", label: "Add new member", icon: "＋" },
  { path: "/directory", label: "Member directory", icon: "☰" },
  { path: "/connections", label: "Connected families", icon: "⛓" },
  { path: "/bulk-upload", label: "Bulk upload", icon: "⇪" },
  { path: "/history", label: "Family history", icon: "❖" },
  { path: "/timeline", label: "Member timeline", icon: "◷" },
  { path: "/profile", label: "My profile", icon: "☺" },
  { path: "/users", label: "User management", icon: "⚇", adminOnly: true },
  { path: "/master", label: "Master management", icon: "⚙", adminOnly: true },
  { path: "/privacy", label: "Privacy and settings", icon: "⚿" },
];

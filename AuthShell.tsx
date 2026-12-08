import type { ReactNode } from "react";
import { useTheme } from "../../hooks/useTheme";

// The centered card shared by the login and sign-up pages.
export function AuthShell({
  subtitle,
  children,
}: {
  subtitle: string;
  children: ReactNode;
}) {
  useTheme();
  return (
    <div className="lg">
      <div className="dlg">
        <h1>MyRoot</h1>
        <p className="mu">{subtitle}</p>
        {children}
      </div>
    </div>
  );
}

import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./Layout";
import { ProtectedRoute } from "./ProtectedRoute";
import { navItems } from "./navItems";
import { LoginPage } from "../features/auth/LoginPage";
import { RegisterPage } from "../features/auth/RegisterPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { ComingSoon } from "../components/ComingSoon";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          { index: true, element: <DashboardPage /> },
          // Every other module is a placeholder until its phase is built.
          ...navItems
            .filter((n) => n.path !== "/")
            .map((n) => ({
              path: n.path.slice(1),
              element: <ComingSoon title={n.label} />,
            })),
        ],
      },
    ],
  },
]);

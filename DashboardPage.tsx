import { useAuth } from "../../app/AuthContext";

export function DashboardPage() {
  const { user } = useAuth();
  return (
    <div className="empty card">
      <h2>Your family workspace is ready</h2>
      <p className="mu">
        Signed in as {user?.username} (
        {user?.role === "SuperAdmin" ? "Super Admin" : "Family user"}). Adding
        members arrives in Phase 2.
      </p>
    </div>
  );
}

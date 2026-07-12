import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const AdminGuard = ({ children }: { children: React.ReactNode }) => {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading…</div>;
  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
      <p className="text-muted-foreground max-w-md">
        Your account is signed in but does not have admin privileges. Ask an existing admin
        to grant you the <code className="px-1 bg-muted rounded">admin</code> role in the
        <code className="px-1 bg-muted rounded">user_roles</code> table.
      </p>
    </div>
  );
  return <>{children}</>;
};

export default AdminGuard;

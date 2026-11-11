import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const AdminGuard = ({ children }: { children: React.ReactNode }) => {
  const { user, isAdmin, loading, authError } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center">Checking admin access…</div>;
  if (authError) return (
    <div role="alert" className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-2xl font-bold mb-2">Unable to check access</h1>
      <p className="text-muted-foreground max-w-md">{authError}</p>
      <button className="mt-4 underline" onClick={() => window.location.reload()}>Retry</button>
    </div>
  );
  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
      <p className="text-muted-foreground max-w-md">
        Your account is signed in but does not have admin privileges. Ask an existing admin
        to grant you the <code className="px-1 bg-muted rounded">admin</code> role in the
        <code className="px-1 bg-muted rounded">user_roles</code> table.
      </p>
      <button className="mt-4 underline" onClick={() => window.location.reload()}>Check access again</button>
    </div>
  );
  return <>{children}</>;
};

export default AdminGuard;

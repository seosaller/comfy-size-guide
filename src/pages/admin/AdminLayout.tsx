import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { FileText, Settings, LogOut, Home, Sliders } from "lucide-react";

const AdminLayout = () => {
  const navigate = useNavigate();
  const signOut = async () => { await supabase.auth.signOut(); navigate("/auth"); };

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm ${isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      <aside className="w-full md:w-64 border-r bg-card p-4 flex flex-col gap-2">
        <Link to="/admin" className="font-serif text-xl font-bold mb-4">Admin</Link>
        <NavLink to="/admin" end className={linkCls}><FileText className="w-4 h-4" /> Blog Posts</NavLink>
        <NavLink to="/admin/drafts" className={linkCls}><FileText className="w-4 h-4" /> Drafts</NavLink>
        <NavLink to="/admin/pages" className={linkCls}><Settings className="w-4 h-4" /> Page SEO</NavLink>
        <NavLink to="/admin/settings" className={linkCls}><Sliders className="w-4 h-4" /> Site Settings</NavLink>
        <Link to="/" className="flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-muted"><Home className="w-4 h-4" /> View Site</Link>
        <div className="mt-auto">
          <Button variant="outline" size="sm" className="w-full" onClick={signOut}>
            <LogOut className="w-4 h-4 mr-2" /> Sign Out
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

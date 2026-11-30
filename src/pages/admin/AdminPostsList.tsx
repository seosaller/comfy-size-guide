import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { repositoryBlogPosts } from "@/data/repositoryBlogPosts";

interface Post {
  id: string; slug: string; title: string; published: boolean; updated_at: string;
}

const AdminPostsList = () => {
  const { pathname } = useLocation();
  const draftsOnly = pathname === "/admin/drafts";
  const [posts, setPosts] = useState<Post[]>([]);
  const [loaded, setLoaded] = useState(false);

  const load = async () => {
    // Ignore existing slugs so a repo deployment never replaces CMS edits.
    if (repositoryBlogPosts.length) {
      try {
        const { error } = await supabase.from("blog_posts").upsert(repositoryBlogPosts.map(post => ({ ...post, published: false, published_at: null })), {
          onConflict: "slug", ignoreDuplicates: true,
        });
        if (error) toast.error("GitHub draft import failed: " + error.message);
      } catch {
        toast.error("Could not import GitHub drafts. Reload to retry.");
      }
    }
    supabase.from("blog_posts").select("id,slug,title,published,updated_at").order("updated_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) { toast.error(error.message); return; }
        setPosts(data || []);
        setLoaded(true);
      });
  };
  useEffect(() => { void load(); }, []);

  const del = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{draftsOnly ? "Drafts" : "Blog Posts"}</h1>
        <Link to="/admin/posts/new"><Button><Plus className="w-4 h-4 mr-2" />New Post</Button></Link>
      </div>
      <nav aria-label="Post status" className="mb-6 flex gap-4"><Link className="underline" to="/admin">All ({posts.length})</Link><Link className="underline" to="/admin/drafts">Drafts ({posts.filter(p => !p.published).length})</Link></nav>
      <div className="space-y-3">
        {loaded && posts.length === 0 && <p className="text-muted-foreground">No posts yet.</p>}
        {posts.filter(p => !draftsOnly || !p.published).map((p) => (
          <Card key={p.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="font-semibold truncate">{p.title}</div>
              <div className="text-xs text-muted-foreground truncate">
                /blog/{p.slug} · {p.published ? <span className="text-green-600">Published</span> : <span>Draft</span>}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              {!p.published && <Link to={`/admin/posts/${p.id}/preview`} target="_blank" rel="noopener noreferrer"><Button size="sm" variant="outline">View Preview</Button></Link>}
              {p.published && <a href={`/blog/${p.slug}`} target="_blank" rel="noopener"><Button size="sm" variant="ghost"><ExternalLink className="w-4 h-4" /></Button></a>}
              <Link to={`/admin/posts/${p.id}`}><Button size="sm" variant="outline"><Pencil className="w-4 h-4" /></Button></Link>
              <Button size="sm" variant="destructive" onClick={() => del(p.id)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminPostsList;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { splitKingSheetsPost } from "@/data/splitKingSheetsPost";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";

interface Post {
  id: string; slug: string; title: string; published: boolean; updated_at: string;
}

const AdminPostsList = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [importing, setImporting] = useState(false);

  const load = () => {
    supabase.from("blog_posts").select("id,slug,title,published,updated_at").order("updated_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) { toast.error(error.message); return; }
        setPosts(data || []);
        setLoaded(true);
      });
  };
  useEffect(load, []);

  const importPost = async () => {
    setImporting(true);
    const { slug, title, excerpt, content, featured_image, meta_title, meta_description,
      canonical_url, force_index, published_at } = splitKingSheetsPost;
    const { error } = await supabase.from("blog_posts").upsert({
      slug, title, excerpt, content, featured_image, meta_title, meta_description,
      canonical_url, force_index, published_at, published: true,
    }, { onConflict: "slug", ignoreDuplicates: true });
    setImporting(false);
    if (error) return toast.error(error.message);
    toast.success("Post available in the editor");
    load();
  };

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
        <h1 className="text-2xl font-bold">Blog Posts</h1>
        <Link to="/admin/posts/new"><Button><Plus className="w-4 h-4 mr-2" />New Post</Button></Link>
      </div>
      {loaded && !posts.some((post) => post.slug === splitKingSheetsPost.slug) && (
        <Button className="mb-4" variant="outline" onClick={importPost} disabled={importing}>
          {importing ? "Importing…" : "Import published split king article"}
        </Button>
      )}
      <div className="space-y-3">
        {posts.length === 0 && <p className="text-muted-foreground">No posts yet.</p>}
        {posts.map((p) => (
          <Card key={p.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="font-semibold truncate">{p.title}</div>
              <div className="text-xs text-muted-foreground truncate">
                /blog/{p.slug} · {p.published ? <span className="text-green-600">Published</span> : <span>Draft</span>}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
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

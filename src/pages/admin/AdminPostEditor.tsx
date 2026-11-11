import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import RichTextEditor from "@/components/RichTextEditor";
import { toast } from "sonner";

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const AdminPostEditor = () => {
  const { id } = useParams<{ id: string }>();
  const isNew = id === "new";
  const navigate = useNavigate();
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [htmlMode, setHtmlMode] = useState(false);

  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "", featured_image: "",
    meta_title: "", meta_description: "", canonical_url: "",
    force_index: true, published: false,
  });

  useEffect(() => {
    if (isNew) return;
    supabase.from("blog_posts").select("*").eq("id", id).maybeSingle().then(({ data }) => {
      if (data) {
        setPublishedAt(data.published_at);
        setHtmlMode(/<table\b/i.test(data.content));
        setForm({
        title: data.title, slug: data.slug, excerpt: data.excerpt || "", content: data.content || "",
        featured_image: data.featured_image || "", meta_title: data.meta_title || "",
        meta_description: data.meta_description || "", canonical_url: data.canonical_url || "",
        force_index: data.force_index, published: data.published,
        });
      }
      setLoading(false);
    });
  }, [id, isNew]);

  const upd = (k: keyof typeof form) => (v: any) => setForm((f) => ({ ...f, [k]: v }));

  const uploadFeatured = async (file: File) => {
    const safeName = file.name.replace(/[^a-z0-9.\-_]/gi, "_");
    const path = `featured/${Date.now()}-${safeName}`;
    const { error } = await supabase.storage.from("blog-images").upload(path, file, { upsert: true });
    if (error) return toast.error(error.message);
    const { data, error: signedError } = await supabase.storage
      .from("blog-images")
      .createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    if (signedError || !data?.signedUrl) return toast.error(signedError?.message || "Image uploaded but preview URL failed");
    upd("featured_image")(data.signedUrl);
    toast.success("Featured image uploaded");
  };

  const save = async () => {
    if (!form.title.trim()) return toast.error("Title required");
    setSaving(true);
    try {
      const slug = form.slug.trim() || slugify(form.title);
      const payload = {
        ...form, slug,
        published_at: form.published ? (publishedAt ?? new Date().toISOString()) : null,
      };
      if (isNew) {
        const { data: { user } } = await supabase.auth.getUser();
        const { data, error } = await supabase.from("blog_posts").insert({ ...payload, author_id: user?.id }).select("id").single();
        if (error) throw error;
        toast.success("Created");
        navigate(`/admin/posts/${data.id}`);
      } else {
        const { error } = await supabase.from("blog_posts").update(payload).eq("id", id);
        if (error) throw error;
        setPublishedAt(payload.published_at);
        toast.success("Saved");
      }
    } catch (e: any) {
      toast.error(e.message);
    } finally { setSaving(false); }
  };

  if (loading) return <p>Loading…</p>;

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">{isNew ? "New Post" : "Edit Post"}</h1>
      <div className="space-y-4">
        <Card className="p-4 space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={form.title} onChange={(e) => { upd("title")(e.target.value); if (isNew && !form.slug) upd("slug")(slugify(e.target.value)); }} />
          </div>
          <div>
            <Label>Slug</Label>
            <Input value={form.slug} onChange={(e) => upd("slug")(slugify(e.target.value))} placeholder="url-friendly-slug" />
            <p className="text-xs text-muted-foreground mt-1">URL: /blog/{form.slug || "..."}</p>
          </div>
          <div>
            <Label>Excerpt</Label>
            <Textarea rows={2} value={form.excerpt} onChange={(e) => upd("excerpt")(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="featured-image-url">Featured Image</Label>
            <Input id="featured-image-url" type="url" value={form.featured_image} onChange={(e) => upd("featured_image")(e.target.value)} placeholder="https://example.com/image.webp" aria-label="Featured image URL" />
            <div className="flex items-center gap-3">
              {form.featured_image && <img src={form.featured_image} className="h-20 w-32 object-cover rounded" alt="" />}
              <Input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && uploadFeatured(e.target.files[0])} />
              {form.featured_image && <Button type="button" size="sm" variant="ghost" onClick={() => upd("featured_image")("")}>Remove</Button>}
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <Label className="mb-2 block">Content</Label>
          <div className="mb-2 flex items-center gap-2">
            <Switch id="html-mode" checked={htmlMode} disabled={/<table\b/i.test(form.content)} onCheckedChange={setHtmlMode} />
            <Label htmlFor="html-mode">Edit HTML</Label>
          </div>
          {htmlMode ? (
            <>
              <p className="mb-2 text-sm text-muted-foreground">Use HTML to preserve and edit table markup.</p>
              <Textarea aria-label="Article HTML" rows={18} className="font-mono" value={form.content} onChange={(e) => upd("content")(e.target.value)} />
            </>
          ) : <RichTextEditor value={form.content} onChange={upd("content")} />}
        </Card>

        <Card className="p-4 space-y-4">
          <h2 className="font-semibold">SEO</h2>
          <div>
            <Label>Meta Title</Label>
            <Input value={form.meta_title} onChange={(e) => upd("meta_title")(e.target.value)} placeholder="Defaults to post title" />
          </div>
          <div>
            <Label>Meta Description</Label>
            <Textarea rows={2} value={form.meta_description} onChange={(e) => upd("meta_description")(e.target.value)} />
          </div>
          <div>
            <Label>Canonical URL</Label>
            <Input value={form.canonical_url} onChange={(e) => upd("canonical_url")(e.target.value)} placeholder="Leave blank to auto-use post URL" />
          </div>
          <div className="flex items-center gap-3">
            <Switch checked={form.force_index} onCheckedChange={upd("force_index")} />
            <Label>Force index (allow search engines)</Label>
          </div>
        </Card>

        <Card className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Switch checked={form.published} onCheckedChange={upd("published")} />
            <Label>Published</Label>
          </div>
          <Button onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
        </Card>
      </div>
    </div>
  );
};

export default AdminPostEditor;

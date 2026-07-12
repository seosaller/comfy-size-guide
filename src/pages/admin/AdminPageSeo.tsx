import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Row {
  id: string; page_key: string; path: string;
  title: string | null; description: string | null; canonical_url: string | null; force_index: boolean;
  og_image: string | null;
}

const AdminPageSeo = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);

  const uploadOg = async (r: Row, file: File) => {
    setUploading(r.id);
    const path = `og/${r.page_key}-${Date.now()}-${file.name.replace(/[^a-z0-9.\-_]/gi, "_")}`;
    const { error: upErr } = await supabase.storage.from("blog-images").upload(path, file, { upsert: true });
    if (upErr) { setUploading(null); return toast.error(upErr.message); }
    const { data, error: sErr } = await supabase.storage.from("blog-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    setUploading(null);
    if (sErr || !data) return toast.error(sErr?.message || "Failed to sign URL");
    update(r.id, "og_image", data.signedUrl);
    toast.success("Image uploaded. Click Save to persist.");
  };

  useEffect(() => {
    supabase.from("page_seo").select("*").order("path").then(({ data }) => setRows((data as Row[]) || []));
  }, []);

  const update = (id: string, k: keyof Row, v: any) =>
    setRows((rs) => rs.map((r) => r.id === id ? { ...r, [k]: v } : r));

  const save = async (r: Row) => {
    setSaving(r.id);
    const { error } = await supabase.from("page_seo").update({
      title: r.title, description: r.description, canonical_url: r.canonical_url,
      force_index: r.force_index, og_image: r.og_image,
    }).eq("id", r.id);
    setSaving(null);
    if (error) return toast.error(error.message);
    toast.success(`Saved ${r.path}`);
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold mb-2">Page SEO Overrides</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Override meta title, description, canonical URL, and indexing for any site page. Overrides are applied on the live site.
      </p>
      <div className="space-y-4">
        {rows.map((r) => (
          <Card key={r.id} className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-semibold">{r.path}</div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Switch checked={r.force_index} onCheckedChange={(v) => update(r.id, "force_index", v)} />
                  <span className="text-sm">{r.force_index ? "Index" : "Noindex"}</span>
                </div>
                <Button size="sm" onClick={() => save(r)} disabled={saving === r.id}>
                  {saving === r.id ? "Saving…" : "Save"}
                </Button>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <Label>Meta Title</Label>
                <Input value={r.title || ""} onChange={(e) => update(r.id, "title", e.target.value)} />
              </div>
              <div>
                <Label>Canonical URL</Label>
                <Input value={r.canonical_url || ""} onChange={(e) => update(r.id, "canonical_url", e.target.value)} placeholder="Blank = no override" />
              </div>
            </div>
            <div>
              <Label>Meta Description</Label>
              <Textarea rows={2} value={r.description || ""} onChange={(e) => update(r.id, "description", e.target.value)} />
            </div>
            <div>
              <Label>Social Sharing Image (upload, 1200×630 recommended)</Label>
              <Input
                type="file"
                accept="image/*"
                disabled={uploading === r.id}
                onChange={(e) => e.target.files?.[0] && uploadOg(r, e.target.files[0])}
              />
              {uploading === r.id && <p className="text-xs text-muted-foreground mt-1">Uploading…</p>}
              {r.og_image && (
                <div className="mt-2 flex items-center gap-3">
                  <img src={r.og_image} alt="OG preview" className="h-24 rounded border object-cover" />
                  <Button type="button" size="sm" variant="outline" onClick={() => update(r.id, "og_image", null)}>
                    Remove
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminPageSeo;

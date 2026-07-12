import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

const saveSetting = async (key: string, value: string) => {
  const { error } = await supabase
    .from("site_settings")
    .upsert({ key, value }, { onConflict: "key" });
  if (error) throw error;
};

const AssetUploader = ({
  label, currentValue, onSave, maxKB = 500, accept = "image/*",
}: {
  label: string; currentValue?: string; onSave: (v: string) => Promise<void>;
  maxKB?: number; accept?: string;
}) => {
  const [busy, setBusy] = useState(false);
  const handle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    if (file.size > maxKB * 1024) { toast.error(`File must be under ${maxKB}KB`); return; }
    setBusy(true);
    try {
      const dataUrl = await fileToDataUrl(file);
      await onSave(dataUrl);
      toast.success(`${label} updated`);
    } catch (err: any) {
      toast.error(err.message || "Upload failed");
    } finally { setBusy(false); e.target.value = ""; }
  };
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {currentValue && (
        <div className="p-3 bg-muted rounded-md inline-block">
          <img src={currentValue} alt={label} className="h-16 w-auto object-contain" />
        </div>
      )}
      <Input type="file" accept={accept} onChange={handle} disabled={busy} />
      <p className="text-xs text-muted-foreground">Max {maxKB}KB. PNG/JPG/SVG/ICO.</p>
    </div>
  );
};

const AdminSettings = () => {
  const { settings, refresh, headerLogoSize } = useSiteSettings();
  const [size, setSize] = useState<number>(headerLogoSize);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const saveSize = async () => {
    setBusy(true);
    try { await saveSetting("header_logo_size", String(size)); await refresh(); toast.success("Logo size saved"); }
    catch (e: any) { toast.error(e.message); } finally { setBusy(false); }
  };

  const changeEmail = async () => {
    if (!email) return;
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ email });
    setBusy(false);
    if (error) toast.error(error.message);
    else { toast.success("Confirmation sent to new email"); setEmail(""); }
  };

  const changePassword = async () => {
    if (password.length < 6) { toast.error("Min 6 chars"); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) toast.error(error.message);
    else { toast.success("Password updated"); setPassword(""); }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold font-serif">Site Settings</h1>

      <Card className="p-6 space-y-6">
        <h2 className="text-lg font-semibold">Branding</h2>

        <AssetUploader
          label="Header Logo"
          currentValue={settings.header_logo}
          onSave={async (v) => { await saveSetting("header_logo", v); await refresh(); }}
        />

        <div className="space-y-2">
          <Label>Header Logo Size: {size}px</Label>
          <Slider min={32} max={160} step={2} value={[size]} onValueChange={(v) => setSize(v[0])} />
          <Button onClick={saveSize} disabled={busy} size="sm">Save Size</Button>
        </div>

        <AssetUploader
          label="Footer Logo"
          currentValue={settings.footer_logo}
          onSave={async (v) => { await saveSetting("footer_logo", v); await refresh(); }}
        />

        <AssetUploader
          label="Favicon"
          currentValue={settings.favicon}
          onSave={async (v) => { await saveSetting("favicon", v); await refresh(); }}
          maxKB={100}
          accept="image/png,image/x-icon,image/svg+xml,image/jpeg"
        />
      </Card>

      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-semibold">Change Email</h2>
        <Input type="email" placeholder="new@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button onClick={changeEmail} disabled={busy || !email}>Update Email</Button>
        <p className="text-xs text-muted-foreground">A confirmation link is sent to the new email.</p>
      </Card>

      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-semibold">Change Password</h2>
        <Input type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button onClick={changePassword} disabled={busy || !password}>Update Password</Button>
      </Card>
    </div>
  );
};

export default AdminSettings;

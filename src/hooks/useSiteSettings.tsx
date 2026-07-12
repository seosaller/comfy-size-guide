import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import defaultHeaderLogo from "@/assets/logo.png";
import defaultFooterLogo from "@/assets/footer-logo.png";

type Settings = {
  header_logo?: string;
  footer_logo?: string;
  favicon?: string;
  header_logo_size?: string; // px number
};

type Ctx = {
  settings: Settings;
  headerLogo: string;
  footerLogo: string;
  favicon: string;
  headerLogoSize: number;
  refresh: () => Promise<void>;
};

const SiteSettingsContext = createContext<Ctx | null>(null);

export const SiteSettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<Settings>({});

  const load = async () => {
    const { data } = await supabase.from("site_settings").select("key,value");
    const map: Settings = {};
    (data ?? []).forEach((r: any) => { (map as any)[r.key] = r.value; });
    setSettings(map);
  };

  useEffect(() => { load(); }, []);

  // Sync favicon into <head>
  useEffect(() => {
    if (!settings.favicon) return;
    const iconSelectors = [
      "link[rel='icon']",
      "link[rel='shortcut icon']",
      "link[rel='apple-touch-icon']",
    ];

    iconSelectors.forEach((selector) => {
      document.querySelectorAll<HTMLLinkElement>(selector).forEach((link) => {
        link.href = settings.favicon as string;
      });
    });
  }, [settings.favicon]);

  const value: Ctx = {
    settings,
    headerLogo: settings.header_logo || defaultHeaderLogo,
    footerLogo: settings.footer_logo || defaultFooterLogo,
    favicon: settings.favicon || "/favicon.png",
    headerLogoSize: Number(settings.header_logo_size) || 80,
    refresh: load,
  };

  return <SiteSettingsContext.Provider value={value}>{children}</SiteSettingsContext.Provider>;
};

export const useSiteSettings = () => {
  const ctx = useContext(SiteSettingsContext);
  if (!ctx) throw new Error("useSiteSettings must be used inside SiteSettingsProvider");
  return ctx;
};

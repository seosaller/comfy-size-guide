import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";

interface Props { pageKey: string }

interface Override {
  title: string | null; description: string | null;
  canonical_url: string | null; force_index: boolean;
  og_image: string | null;
}

/**
 * Applies admin-managed SEO overrides for a given page.
 * Renders nothing if no override row is found, so existing per-page <Helmet> stays authoritative.
 */
const PageSeo = ({ pageKey }: Props) => {
  const [o, setO] = useState<Override | null>(null);

  useEffect(() => {
    supabase.from("page_seo")
      .select("title,description,canonical_url,force_index,og_image")
      .eq("page_key", pageKey).maybeSingle()
      .then(({ data }) => setO(data as Override | null));
  }, [pageKey]);

  if (!o) return null;

  return (
    <Helmet>
      {o.title && <title>{o.title}</title>}
      {o.title && <meta property="og:title" content={o.title} />}
      {o.title && <meta name="twitter:title" content={o.title} />}
      {o.description && <meta name="description" content={o.description} />}
      {o.description && <meta property="og:description" content={o.description} />}
      {o.description && <meta name="twitter:description" content={o.description} />}
      <meta name="robots" content={o.force_index ? "index,follow" : "noindex,nofollow"} />
      {o.canonical_url && <link rel="canonical" href={o.canonical_url} />}
      {o.og_image && <meta property="og:image" content={o.og_image} />}
      {o.og_image && <meta property="og:image:secure_url" content={o.og_image} />}
      {o.og_image && <meta name="twitter:image" content={o.og_image} />}
      {o.og_image && <meta name="twitter:card" content="summary_large_image" />}
    </Helmet>
  );
};

export default PageSeo;

import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";

interface Props { pageKey: string }

interface Override {
  title: string | null; description: string | null;
  canonical_url: string | null; force_index: boolean;
}

/**
 * Applies admin-managed SEO overrides for a given page.
 * Renders nothing if no override row is found, so existing per-page <Helmet> stays authoritative.
 */
const PageSeo = ({ pageKey }: Props) => {
  const [o, setO] = useState<Override | null>(null);

  useEffect(() => {
    supabase.from("page_seo")
      .select("title,description,canonical_url,force_index")
      .eq("page_key", pageKey).maybeSingle()
      .then(({ data }) => setO(data as Override | null));
  }, [pageKey]);

  if (!o) return null;

  return (
    <Helmet>
      {o.title && <title>{o.title}</title>}
      {o.description && <meta name="description" content={o.description} />}
      <meta name="robots" content={o.force_index ? "index,follow" : "noindex,nofollow"} />
      {o.canonical_url && <link rel="canonical" href={o.canonical_url} />}
    </Helmet>
  );
};

export default PageSeo;

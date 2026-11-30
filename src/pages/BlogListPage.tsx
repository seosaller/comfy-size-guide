import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";
import { blogImageAlt } from "@/data/blogImageDescriptions";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";

interface Post {
  id: string; slug: string; title: string; excerpt: string | null;
  featured_image: string | null; published_at: string | null;
}

const BlogListPage = () => {
  const [visibleCount, setVisibleCount] = useState(9);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    supabase.from("blog_posts")
      .select("id,slug,title,excerpt,featured_image,published_at")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .order("id", { ascending: false })
      .then(({ data, error }) => {
        setPosts(data || []);
        setStatus(error ? "error" : "ready");
      });
  }, []);

  const hasMore = visibleCount < posts.length;
  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasMore || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisibleCount((count) => count + 9);
    }, { rootMargin: "200px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, visibleCount]);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/blog" />
        <title>Mattress Size and Bedroom Planning Blog</title>
        <meta name="description" content="Read practical guides on choosing mattress sizes, checking room fit and buying sheets that fit." />
      </Helmet>
      <PageSeo pageKey="blog" />
      <Header />
      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Mattress Size and Bedroom Planning Blog</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start with the <Link to="/" className="underline underline-offset-2">U.S. mattress size chart</Link> if you need measurements. Use the articles below when you have a room layout, frame or bedding question.
          </p>
        </div>

        {status === "loading" && <p className="text-center text-muted-foreground">Loading posts…</p>}
        {status === "error" && <p className="text-center text-muted-foreground">Posts are temporarily unavailable.</p>}
        {status === "ready" && posts.length === 0 && <p className="text-center text-muted-foreground">No posts yet.</p>}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {posts.slice(0, visibleCount).map((p) => (
            <Link key={p.id} to={`/blog/${p.slug}`}>
              <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow">
                {p.featured_image && (
                  <img src={p.featured_image} alt={blogImageAlt(p.featured_image, p.title)} className="w-full h-auto aspect-[6/5] object-contain bg-[#f8f3e9]" loading="lazy" />
                )}
                <div className="p-5">
                  <h2 className="font-serif text-xl font-semibold mb-2 line-clamp-2">{p.title}</h2>
                  {p.excerpt && <p className="text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>}
                  {p.published_at && (
                    <p className="text-xs text-muted-foreground mt-3">
                      {new Date(p.published_at).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
                    </p>
                  )}
                </div>
              </Card>
            </Link>
          ))}
        </div>
        {hasMore && (
          <div ref={loadMoreRef} className="text-center mt-10">
            <button type="button" className="rounded-md border px-5 py-3 hover:bg-muted" onClick={() => setVisibleCount((count) => count + 9)}>
              Load more articles
            </button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default BlogListPage;

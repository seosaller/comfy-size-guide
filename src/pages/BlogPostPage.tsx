import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogImageAlt } from "@/data/blogImageDescriptions";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";

export interface Post {
  id: string; slug: string; title: string; excerpt: string | null; content: string;
  featured_image: string | null; featured_image_alt?: string; meta_title: string | null; meta_description: string | null;
  canonical_url: string | null; force_index: boolean; published_at: string | null;
}

export const BlogArticle = ({ post, preview = false }: { post: Post; preview?: boolean }) => {
  const url = `https://www.kingsizebeddimensions.com/blog/${post.slug}`;
  const title = post.meta_title || post.title;
  const desc = post.meta_description || post.excerpt || "";

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{title}</title>
        {desc && <meta name="description" content={desc} />}
        <meta name="robots" content={!preview && post.force_index ? "index,follow" : "noindex,nofollow"} />
        <link rel="canonical" href={post.canonical_url || url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={post.canonical_url || url} />
        {post.featured_image && <meta property="og:image" content={post.featured_image} />}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: desc,
          image: post.featured_image || undefined,
          datePublished: post.published_at,
          mainEntityOfPage: post.canonical_url || url,
        })}</script>
      </Helmet>
      {preview && <div className="border-b bg-amber-50 p-4 text-center text-amber-950">Private preview — this does not publish the article. <Link className="underline" to={`/admin/posts/${post.id}`}>Back to editor</Link></div>}
      <Header />
      <main className="container mx-auto px-4 py-12 md:py-16 max-w-3xl">
        <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground">← Back to blog</Link>
        <h1 className="font-serif text-3xl md:text-5xl font-bold mt-4 mb-3">{post.title}</h1>
        {post.published_at && (
          <p className="text-sm text-muted-foreground mb-6">
            {new Date(post.published_at).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
          </p>
        )}
        {post.featured_image && (
          <img src={post.featured_image} alt={post.featured_image_alt || blogImageAlt(post.featured_image, post.title)} className="mb-8 h-auto w-full rounded-xl" decoding="async" />
        )}
        <article className="prose prose-slate max-w-none md:prose-lg prose-headings:font-serif prose-a:text-accent"
                 dangerouslySetInnerHTML={{ __html: post.content }} />
      <p className="mx-auto my-6 max-w-3xl px-4 text-muted-foreground">Need the measurements? See the <Link to="/" className="underline underline-offset-2">U.S. mattress size chart</Link>, or try the <Link to="/calculator" className="underline underline-offset-2">bedroom fit calculator</Link> to check the floor space around your bed.</p>
      </main>
      <Footer />
    </div>
  );
};

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    supabase.from("blog_posts").select("*").eq("slug", slug).eq("published", true).maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        setPost(data as Post | null);
        setLoading(false);
      });
    return () => { active = false; };
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading…</div>;
  if (post) return <BlogArticle post={post} />;
  return (
    <div className="min-h-screen bg-background">
      <Helmet><title>Post Not Found</title><meta name="robots" content="noindex,follow" /></Helmet>
      <Header />
      <main className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-accent underline">Back to blog</Link>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPostPage;

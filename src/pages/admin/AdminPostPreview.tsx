import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { BlogArticle, type Post } from "@/pages/BlogPostPage";
const AdminPostPreview = () => {
 const { id } = useParams<{ id: string }>();
 const [post, setPost] = useState<Post | null>(null);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState(false);
 useEffect(() => {
  let active = true; setLoading(true); setError(false);
  supabase.from("blog_posts").select("*").eq("id", id!).maybeSingle().then(({ data, error }) => {
   if (!active) return; setPost(data as Post | null); setError(!!error); setLoading(false);
  });
  return () => { active = false; };
 }, [id]);
 return <><Helmet><meta name="robots" content="noindex,nofollow" /></Helmet>{loading ? <p role="status">Loading preview…</p> : post ? <BlogArticle post={post} preview /> : <div><h1>{error ? "Could not load preview" : "Post not found"}</h1><Link to="/admin/drafts">Back to drafts</Link></div>}</>;
};
export default AdminPostPreview;
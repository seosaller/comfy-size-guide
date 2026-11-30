import { lazy, Suspense, type ComponentProps } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { UnitProvider } from "@/hooks/useUnitToggle";
import { SiteSettingsProvider } from "@/hooks/useSiteSettings";
import Index from "./pages/Index";
import ComparePage from "./pages/ComparePage";
import CalculatorPage from "./pages/CalculatorPage";
import QuizPage from "./pages/QuizPage";
import FAQPage from "./pages/FAQPage";
import HowToUsePage from "./pages/HowToUsePage";
import AboutPage from "./pages/AboutPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import KingSizePage from "./pages/KingSizePage";
import SitemapPage from "./pages/SitemapPage";
import CaliforniaKingSizePage from "./pages/CaliforniaKingSizePage";
import QueenSizePage from "./pages/QueenSizePage";
import FullSizePage from "./pages/FullSizePage";
import TwinSizePage from "./pages/TwinSizePage";
import TwinXLSizePage from "./pages/TwinXLSizePage";
import BlogListPage from "./pages/BlogListPage";
import BlogPostPage from "./pages/BlogPostPage";
import AuthPage from "./pages/AuthPage";
import AdminGuard from "./components/AdminGuard";
import ScrollToTop from "./components/ScrollToTop";
import NotFound from "./pages/NotFound";

const AdminPostPreview = lazy(() => import("./pages/admin/AdminPostPreview"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings"));
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout"));
const AdminPostsList = lazy(() => import("./pages/admin/AdminPostsList"));
const AdminPostEditor = lazy(() => import("./pages/admin/AdminPostEditor"));
const AdminPageSeo = lazy(() => import("./pages/admin/AdminPageSeo"));

export const publicPages = [
  { path: "/", Page: Index },
  { path: "/compare", Page: ComparePage },
  { path: "/calculator", Page: CalculatorPage },
  { path: "/quiz", Page: QuizPage },
  { path: "/faq", Page: FAQPage },
  { path: "/how-to-use", Page: HowToUsePage },
  { path: "/about", Page: AboutPage },
  { path: "/privacy", Page: PrivacyPage },
  { path: "/terms", Page: TermsPage },
  { path: "/king-size-bed-dimensions", Page: KingSizePage },
  { path: "/california-king-size-bed-dimensions", Page: CaliforniaKingSizePage },
  { path: "/queen-size-bed-dimensions", Page: QueenSizePage },
  { path: "/full-size-bed-dimensions", Page: FullSizePage },
  { path: "/twin-size-bed-dimensions", Page: TwinSizePage },
  { path: "/twin-xl-size-bed-dimensions", Page: TwinXLSizePage },
  { path: "/sitemap", Page: SitemapPage },
  { path: "/blog", Page: BlogListPage },
];

const queryClient = new QueryClient();

const App = ({ helmetContext }: { helmetContext?: ComponentProps<typeof HelmetProvider>["context"] }) => (
  <HelmetProvider context={helmetContext}>
    <Helmet>
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="King Size Bed Dimensions" />
      <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
    <QueryClientProvider client={queryClient}>
      <UnitProvider>
       <SiteSettingsProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
            <ScrollToTop />
            <Routes>
              {publicPages.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/admin/posts/:id/preview" element={<AdminGuard><Suspense fallback={<p>Loading preview…</p>}><AdminPostPreview /></Suspense></AdminGuard>} />
              <Route path="/admin" element={<AdminGuard><Suspense fallback={<p>Loading admin…</p>}><AdminLayout /></Suspense></AdminGuard>}>
                <Route index element={<AdminPostsList />} />
                <Route path="drafts" element={<AdminPostsList />} />
                <Route path="posts/:id" element={<AdminPostEditor />} />
                <Route path="pages" element={<AdminPageSeo />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
        </TooltipProvider>
       </SiteSettingsProvider>
      </UnitProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

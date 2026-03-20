import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { UnitProvider } from "@/hooks/useUnitToggle";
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
import ScrollToTop from "./components/ScrollToTop";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <UnitProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/calculator" element={<CalculatorPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/how-to-use" element={<HowToUsePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/king-size-bed-dimensions" element={<KingSizePage />} />
              <Route path="/california-king-size-bed-dimensions" element={<CaliforniaKingSizePage />} />
              <Route path="/queen-size-bed-dimensions" element={<QueenSizePage />} />
              <Route path="/full-size-bed-dimensions" element={<FullSizePage />} />
              <Route path="/twin-size-bed-dimensions" element={<TwinSizePage />} />
              <Route path="/twin-xl-size-bed-dimensions" element={<TwinXLSizePage />} />
              <Route path="/sitemap" element={<SitemapPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </UnitProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

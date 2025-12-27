import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Breadcrumb from "./components/Breadcrumb";
import AppraisalRequestForm from "./components/AppraisalRequestForm";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Appraisals from "./pages/Appraisals";
import Articles from "./pages/Articles";
import MarketInsights from "./pages/MarketInsights";
import TrendsAnalysis from "./pages/TrendsAnalysis";
import Blogs from "./pages/Blogs";
import Education from "./pages/Education";
import TaxAppeals from "./pages/TaxAppeals";
import BlogPost from "./pages/BlogPost";
import BlogDetail from "./pages/BlogDetail";
import Request from "./pages/Request";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import FAQ from "./pages/FAQ";
import FAQDetail from "./pages/FAQDetail";
import NotFound from "./pages/NotFound";
import RealEstateTerminology from "./pages/education/RealEstateTerminology";
import UnderstandingRealEstate from "./pages/education/UnderstandingRealEstate";
import DefiningGoodRealEstate from "./pages/education/DefiningGoodRealEstate";
import Modeling from "./pages/education/Modeling";
import AnalyzeDeal from "./pages/education/AnalyzeDeal";
import HowPropertiesSold from "./pages/education/HowPropertiesSold";
import LearningPrinciples from "./pages/education/LearningPrinciples";
import CapRate from "./pages/education/CapRate";
import ReplacementCost from "./pages/education/ReplacementCost";
import PropertyTaxes from "./pages/education/PropertyTaxes";
import RiskManagement101 from "./pages/education/RiskManagement101";
import RiskManagementExample from "./pages/education/RiskManagementExample";
import ChooseMarketPart1 from "./pages/education/ChooseMarketPart1";
import ChooseMarketPart2 from "./pages/education/ChooseMarketPart2";
import SiteVisit from "./pages/education/SiteVisit";

const queryClient = new QueryClient();

type Crumb = { label: string; href?: string };

const humanizeSegment = (segment: string) =>
  segment
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const routeLabels: Record<string, string> = {
  "/about": "About",
  "/appraisals": "Appraisals",
  "/articles": "Articles",
  "/market-insights": "Market Insights",
  "/education": "Education",
  "/tax-appeals": "Tax Appeals",
  "/faq": "FAQ",
  "/contact": "Contact",
  "/request": "Request Appraisal",
  "/blogs": "Investment Blog",
  "/trends-analysis": "Trends & Analysis",
  "/privacy": "Privacy Policy",

  // Education routes
  "/education/real-estate-terminology": "Real Estate Terminology",
  "/education/understanding-real-estate": "Understanding Real Estate",
  "/education/defining-good-real-estate": "Defining Good Real Estate",
  "/education/modeling": "Modeling",
  "/education/analyze-deal": "Analyze a Deal",
  "/education/how-properties-sold": "How Properties Sold",
  "/education/learning-principles": "Learning Principles",
  "/education/cap-rate": "Cap Rate",
  "/education/replacement-cost": "Replacement Cost",
  "/education/property-taxes": "Property Taxes",
  "/education/risk-management-101": "Risk Management 101",
  "/education/risk-management-example": "Risk Management Example",
  "/education/choose-market-part-1": "Choose Market (Part 1)",
  "/education/choose-market-part-2": "Choose Market (Part 2)",
  "/education/site-visit": "Site Visit",
};

const buildBreadcrumbs = (pathname: string): Crumb[] => {
  if (pathname === "/") return [];

  const segments = pathname.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }];

  let accumulated = "";
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    accumulated += `/${seg}`;

    const isLast = i === segments.length - 1;

    let label = routeLabels[accumulated] ?? humanizeSegment(seg);

    // Make dynamic detail pages human-readable without needing SSR.
    if (segments[0] === "articles" && segments.length > 1 && isLast) label = "Article";
    if (segments[0] === "faq" && segments.length > 1 && isLast) label = "FAQ Answer";
    if (segments[0] === "blog" && segments.length > 1 && isLast) label = "Blog Post";

    crumbs.push(isLast ? { label } : { label, href: accumulated });
  }

  return crumbs;
};

const AppContent = () => {
  const location = useLocation();

  // Used by build-time prerendering to know when the route is fully rendered.
  useEffect(() => {
    document.dispatchEvent(new Event("prerender-ready"));
  }, [location.pathname]);

  const isContactPage = location.pathname === "/contact";
  const crumbs = buildBreadcrumbs(location.pathname);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        {crumbs.length > 0 && <Breadcrumb items={crumbs} />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/appraisals" element={<Appraisals />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/market-insights" element={<MarketInsights />} />
          <Route path="/trends-analysis" element={<TrendsAnalysis />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/education" element={<Education />} />
          <Route
            path="/education/real-estate-terminology"
            element={<RealEstateTerminology />}
          />
          <Route
            path="/education/understanding-real-estate"
            element={<UnderstandingRealEstate />}
          />
          <Route
            path="/education/defining-good-real-estate"
            element={<DefiningGoodRealEstate />}
          />
          <Route path="/education/modeling" element={<Modeling />} />
          <Route path="/education/analyze-deal" element={<AnalyzeDeal />} />
          <Route
            path="/education/how-properties-sold"
            element={<HowPropertiesSold />}
          />
          <Route
            path="/education/learning-principles"
            element={<LearningPrinciples />}
          />
          <Route path="/education/cap-rate" element={<CapRate />} />
          <Route
            path="/education/replacement-cost"
            element={<ReplacementCost />}
          />
          <Route path="/education/property-taxes" element={<PropertyTaxes />} />
          <Route
            path="/education/risk-management-101"
            element={<RiskManagement101 />}
          />
          <Route
            path="/education/risk-management-example"
            element={<RiskManagementExample />}
          />
          <Route
            path="/education/choose-market-part-1"
            element={<ChooseMarketPart1 />}
          />
          <Route
            path="/education/choose-market-part-2"
            element={<ChooseMarketPart2 />}
          />
          <Route path="/education/site-visit" element={<SiteVisit />} />
          <Route path="/tax-appeals" element={<TaxAppeals />} />
          <Route path="/articles/:slug" element={<BlogPost />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/request" element={<Request />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/faq/:slug" element={<FAQDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isContactPage && <AppraisalRequestForm />}
      <Footer />
    </div>
  );
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

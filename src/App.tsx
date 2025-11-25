import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import Header from "./components/Header";
import Footer from "./components/Footer";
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

const AppContent = () => {
  const location = useLocation();
  const isContactPage = location.pathname === "/contact";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/appraisals" element={<Appraisals />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/market-insights" element={<MarketInsights />} />
          <Route path="/trends-analysis" element={<TrendsAnalysis />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/education" element={<Education />} />
          <Route path="/education/real-estate-terminology" element={<RealEstateTerminology />} />
          <Route path="/education/understanding-real-estate" element={<UnderstandingRealEstate />} />
          <Route path="/education/defining-good-real-estate" element={<DefiningGoodRealEstate />} />
          <Route path="/education/modeling" element={<Modeling />} />
          <Route path="/education/analyze-deal" element={<AnalyzeDeal />} />
          <Route path="/education/how-properties-sold" element={<HowPropertiesSold />} />
          <Route path="/education/learning-principles" element={<LearningPrinciples />} />
          <Route path="/education/cap-rate" element={<CapRate />} />
          <Route path="/education/replacement-cost" element={<ReplacementCost />} />
          <Route path="/education/property-taxes" element={<PropertyTaxes />} />
          <Route path="/education/risk-management-101" element={<RiskManagement101 />} />
          <Route path="/education/risk-management-example" element={<RiskManagementExample />} />
          <Route path="/education/choose-market-part-1" element={<ChooseMarketPart1 />} />
          <Route path="/education/choose-market-part-2" element={<ChooseMarketPart2 />} />
          <Route path="/education/site-visit" element={<SiteVisit />} />
          <Route path="/tax-appeals" element={<TaxAppeals />} />
          <Route path="/articles/:slug" element={<BlogPost />} />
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
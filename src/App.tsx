import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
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
                <Route path="/tax-appeals" element={<TaxAppeals />} />
                <Route path="/blog/:id" element={<BlogPost />} />
                <Route path="/request" element={<Request />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <AppraisalRequestForm />
            <Footer />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
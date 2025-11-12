import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import SEO from "@/components/SEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-luxury-cream">
      <SEO
        title="404 - Page Not Found"
        description="The page you are looking for could not be found. Return to GG Appraisals homepage for professional residential appraisals in Pennsylvania."
        canonical={location.pathname}
      />
      <div className="text-center max-w-2xl mx-auto px-4">
        <h1 className="mb-4 text-6xl font-bold text-primary">404</h1>
        <p className="mb-8 text-2xl text-foreground">Oops! Page not found</p>
        <p className="mb-8 text-muted-foreground">The page you're looking for doesn't exist or has been moved. Let us help you find what you need.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/" className="btn-luxury inline-block px-8 py-3 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors">
            Return to Home
          </a>
          <a href="/appraisals" className="btn-luxury-outline inline-block px-8 py-3 border-2 border-primary text-primary rounded hover:bg-primary hover:text-primary-foreground transition-colors">
            View Appraisals
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

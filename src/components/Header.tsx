import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Pages with dark hero sections that need transparent navbar
  const pagesWithDarkHero = ["/", "/about", "/appraisals", "/articles", "/market-insights", "/blogs", "/contact", "/request", "/tax-appeals"];
  const hasDarkHero = pagesWithDarkHero.includes(location.pathname);

  useEffect(() => {
    // If page doesn't have dark hero, always show solid header
    if (!hasDarkHero) {
      setIsScrolled(true);
      return;
    }

    // Reset to transparent on route change for pages with dark hero
    setIsScrolled(false);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname, hasDarkHero]);

  const navItems = [
    { name: "About", path: "/about" },
    { name: "Appraisals", path: "/appraisals" },
    { name: "Articles", path: "/articles" },
    { name: "Market Insights", path: "/market-insights" },
    { name: "Trends & Analysis", path: "/trends-analysis" },
    { name: "Investment Blog", path: "/blogs" },
    { name: "Education", path: "/education" },
    { name: "Tools", path: "/tools" },
    { name: "Tax Appeals", path: "/tax-appeals" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  // Determine if header should show transparent styling
  const showTransparent = hasDarkHero && !isScrolled;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showTransparent 
          ? "bg-transparent backdrop-blur-sm"
          : "bg-background/95 backdrop-blur-sm border-b border-border"
      }`}
    >
      <div className="container-luxury">
        <div className="flex items-center h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2">
            <span className={`heading-md font-bold whitespace-nowrap transition-colors duration-300 ${
              showTransparent ? "text-background drop-shadow-md" : "text-primary"
            }`}>GG Appraisals</span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 ml-8 flex-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-300 hover:opacity-80 ${
                    showTransparent 
                      ? `text-background/90 hover:text-background drop-shadow-sm ${isActive ? "text-background" : ""}` 
                      : `text-foreground ${isActive ? "text-primary" : ""}`
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <div className="ml-auto">
              <NavLink to="/request">
                <Button className={`transition-all duration-300 ${
                  showTransparent ? "bg-background text-primary hover:bg-background/90 shadow-lg" : "btn-luxury"
                }`}>Request Appraisal</Button>
              </NavLink>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 ml-auto transition-colors duration-300 ${
              showTransparent ? "text-background drop-shadow-md" : "text-foreground"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden py-4 border-t transition-colors duration-300 ${
            showTransparent ? "border-background/20 bg-foreground/70 backdrop-blur-md" : "border-border bg-background"
          }`}>
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`text-left px-4 py-2 transition-colors ${
                    showTransparent ? "text-background hover:text-background/80" : "text-foreground hover:text-primary"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
              <NavLink to="/request" onClick={() => setIsMenuOpen(false)} className="px-4">
                <Button className={`w-full ${
                  showTransparent ? "bg-background text-primary hover:bg-background/90" : "btn-luxury"
                }`}>Request Appraisal</Button>
              </NavLink>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

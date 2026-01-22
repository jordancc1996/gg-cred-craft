import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger solid background after scrolling 100px (approximately past hero section start)
      setIsScrolled(window.scrollY > 100);
    };

    // Small delay to ensure proper hydration
    const timeoutId = setTimeout(() => {
      handleScroll();
    }, 50);

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);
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

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-sm border-b border-border" 
          : "bg-transparent backdrop-blur-sm"
      }`}
    >
      <div className="container-luxury">
        <div className="flex items-center h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2">
            <span className={`heading-md font-bold whitespace-nowrap transition-colors duration-300 ${
              isScrolled ? "text-primary" : "text-white"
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
                    isScrolled 
                      ? `text-foreground ${isActive ? "text-primary" : ""}` 
                      : `text-white/90 hover:text-white ${isActive ? "text-white" : ""}`
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <div className="ml-auto">
              <NavLink to="/request">
                <Button className={`transition-all duration-300 ${
                  isScrolled ? "btn-luxury" : "bg-white text-primary hover:bg-white/90"
                }`}>Request Appraisal</Button>
              </NavLink>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 ml-auto transition-colors duration-300 ${
              isScrolled ? "text-foreground" : "text-white"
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
            isScrolled ? "border-border bg-background" : "border-white/20 bg-black/50 backdrop-blur-md"
          }`}>
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`text-left px-4 py-2 transition-colors ${
                    isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
              <NavLink to="/request" onClick={() => setIsMenuOpen(false)} className="px-4">
                <Button className={`w-full ${
                  isScrolled ? "btn-luxury" : "bg-white text-primary hover:bg-white/90"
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
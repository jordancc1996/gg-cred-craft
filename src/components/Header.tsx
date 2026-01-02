import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-luxury">
        <div className="flex items-center h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2">
            <span className="heading-md font-bold text-primary whitespace-nowrap">GG Appraisals</span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 ml-8 flex-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `btn-luxury-ghost text-sm ${isActive ? "border-primary" : ""}`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <div className="ml-auto">
              <NavLink to="/request">
                <Button className="btn-luxury">Request Appraisal</Button>
              </NavLink>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className="btn-luxury-ghost text-left"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
              <NavLink to="/request" onClick={() => setIsMenuOpen(false)}>
                <Button className="btn-luxury w-full">Request Appraisal</Button>
              </NavLink>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
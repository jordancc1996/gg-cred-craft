import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@/assets/gg-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-luxury">
        <div className="flex items-center justify-between h-16">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `btn-luxury-ghost ${isActive ? "border-primary" : ""}`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <NavLink to="/request">
              <Button className="btn-luxury">Request Appraisal</Button>
            </NavLink>
          </nav>

          {/* Logo */}
          <NavLink to="/" className="flex items-center">
            <img 
              src={logoImage} 
              alt="GG Appraisals Logo" 
              className="h-10 w-auto transition-opacity hover:opacity-80"
            />
          </NavLink>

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
            {/* Mobile Logo */}
            <div className="flex justify-center mb-4">
              <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
                <img 
                  src={logoImage} 
                  alt="GG Appraisals Logo" 
                  className="h-8 w-auto"
                />
              </NavLink>
            </div>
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
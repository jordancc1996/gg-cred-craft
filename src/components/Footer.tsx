import { NavLink } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-luxury section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <h3 className="heading-md font-bold">GG Appraisals</h3>
            <p className="body-elegant text-primary-foreground/80">
              Professional residential appraisals in Pennsylvania. 
              Trusted by homeowners, real estate professionals, and investors for 
              fast, accurate property valuations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold">Quick Links</h4>
            <nav className="flex flex-col space-y-3">
              <NavLink to="/" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Home
              </NavLink>
              <NavLink to="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                About Us
              </NavLink>
              <NavLink to="/appraisals" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Appraisals
              </NavLink>
              <NavLink to="/market-insights" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Market Insights
              </NavLink>
              <NavLink to="/tax-appeals" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Tax Appeals
              </NavLink>
              <NavLink to="/request" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Request Appraisal
              </NavLink>
              <NavLink to="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Contact Us
              </NavLink>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-foreground/60" />
                <span className="text-primary-foreground/80">(267) 632-3162</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-foreground/60" />
                <div className="text-primary-foreground/80">
                  <p>jordan@ggappraisals.com</p>
                  <p>jordancchaplin@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary-foreground/60 mt-1" />
                <div className="text-primary-foreground/80">
                  <p>Pennsylvania</p>
                  <p className="text-sm">Licensed Appraiser</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-foreground/60 text-sm">
              © 2025 GG Appraisals. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
              <NavLink to="/privacy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Privacy Policy
              </NavLink>
              <span className="text-primary-foreground/60">Licensed Appraiser</span>
              <span className="text-primary-foreground/60">Insured & Bonded</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
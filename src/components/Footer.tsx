import { NavLink } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-luxury section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <NavLink to="/" className="inline-block">
              <h3 className="heading-md font-bold hover:text-primary-foreground/80 transition-colors">
                GG Appraisals
              </h3>
            </NavLink>
            <p className="body-elegant text-primary-foreground/80">
              Professional residential appraisals in Pennsylvania. 
              Trusted by homeowners, real estate professionals, and investors for 
              fast, accurate property valuations.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-foreground/60" />
                <a href="tel:267-632-3162" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  (267) 632-3162
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-foreground/60" />
                <a href="mailto:jordan@ggappraisals.com" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  jordan@ggappraisals.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary-foreground/60 mt-1" />
                <div className="text-primary-foreground/80">
                  <p>Pennsylvania & Arizona</p>
                  <p className="text-sm">Licensed Appraiser</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold">Our Services</h4>
            <nav className="flex flex-col space-y-3">
              <NavLink to="/appraisals" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Residential Appraisals
              </NavLink>
              <NavLink to="/appraisals" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Divorce & Estate Valuations
              </NavLink>
              <NavLink to="/appraisals" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Pre-Listing Appraisals
              </NavLink>
              <NavLink to="/tax-appeals" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Property Tax Appeals
              </NavLink>
              <NavLink to="/request" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Request Appraisal
              </NavLink>
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold">Resources</h4>
            <nav className="flex flex-col space-y-3">
              <NavLink
                to="/articles"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Articles
              </NavLink>
              <NavLink
                to="/education"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Education Center
              </NavLink>
              <NavLink
                to="/market-insights"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Market Insights
              </NavLink>
              <NavLink
                to="/trends-analysis"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Trends & Analysis
              </NavLink>
              <NavLink
                to="/blogs"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Investment Blog
              </NavLink>
              <NavLink
                to="/faq"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                FAQ
              </NavLink>
              <NavLink
                to="/tools"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Tools & Calculators
              </NavLink>
            </nav>

            <div className="pt-2">
              <h5 className="text-sm font-semibold text-primary-foreground/90">
                External real estate resources
              </h5>
              <div className="mt-3 flex flex-col space-y-3">
                <a
                  href="https://www.inquirer.com/real-estate/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Philadelphia Inquirer Real Estate
                </a>
                <a
                  href="https://www.bizjournals.com/philadelphia/news/real-estate"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Philadelphia Business Journal (Real Estate)
                </a>
                <a
                  href="https://www.inman.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Inman (National Real Estate News)
                </a>
                <a
                  href="https://www.housingwire.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  HousingWire
                </a>
                <a
                  href="https://www.nar.realtor/research-and-statistics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  National Association of Realtors (Research)
                </a>
                <a
                  href="https://www.realtor.com/realestateandhomes-search/Philadelphia_PA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Realtor.com — Philadelphia Listings
                </a>
              </div>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold">Company</h4>
            <nav className="flex flex-col space-y-3">
              <NavLink to="/" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Home
              </NavLink>
              <NavLink to="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                About Us
              </NavLink>
              <NavLink to="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Contact
              </NavLink>
              <NavLink to="/privacy" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Privacy Policy
              </NavLink>
            </nav>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-foreground/60 text-sm">
              © 2025 GG Appraisals. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
              <NavLink to="/about" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                About
              </NavLink>
              <NavLink to="/appraisals" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Services
              </NavLink>
              <NavLink to="/contact" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Contact
              </NavLink>
              <NavLink to="/privacy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Privacy
              </NavLink>
              <span className="text-primary-foreground/60">Licensed & Insured</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
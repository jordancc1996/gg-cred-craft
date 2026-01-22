import { NavLink } from "react-router-dom";
import { CheckCircle, Clock, Shield, Star, ArrowRight, TrendingUp, BarChart3, BookOpen, ClipboardCheck, FileText, GraduationCap, Scale, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/pa-az-hero-background.png";
import SEO from "@/components/SEO";
import InternalLink from "@/components/InternalLink";

const Home = () => {
  const features = [
    {
      icon: Clock,
      title: "Fast Turnaround",
      description: "Most appraisals completed within 2-3 business days"
    },
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Fully licensed appraisers in Pennsylvania"
    },
    {
      icon: CheckCircle,
      title: "Accurate Valuations",
      description: "Comprehensive analysis using latest market data"
    },
    {
      icon: Star,
      title: "Trusted by Professionals",
      description: "Preferred by real estate agents, attorneys, and lenders"
    }
  ];

  const services = [
    "Residential Appraisals",
    "Divorce & Estate Valuations",
    "Pre-Listing Appraisals",
    "Mortgage Support for Investors",
    "Financing Support for Property Renovations"
  ];

  const featuredPosts = [
    {
      id: "1",
      title: "Understanding Property Valuations in Pennsylvania",
      excerpt: "Learn how professional appraisers determine property values and what factors influence your home's worth in the Pennsylvania market.",
      date: "March 15, 2024"
    },
    {
      id: "2",
      title: "When You Need a Property Appraisal",
      excerpt: "Discover the key situations where obtaining a professional appraisal is essential for homeowners and real estate professionals.",
      date: "March 10, 2024"
    },
    {
      id: "3",
      title: "The Appraisal Process Explained",
      excerpt: "A detailed walkthrough of what happens during a property appraisal, from initial inspection to final report delivery.",
      date: "March 5, 2024"
    }
  ];


  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.ggappraisals.com/#webpage",
    "name": "Fast, Credible Property Appraisals in Pennsylvania | GG Appraisals",
    "description": "Professional residential appraisals in Pennsylvania. Trusted by homeowners, real estate agents, and investors for fast, accurate property valuations.",
    "url": "https://www.ggappraisals.com",
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://www.ggappraisals.com/#website",
      "name": "GG Appraisals",
      "url": "https://www.ggappraisals.com"
    },
    "about": {
      "@type": "LocalBusiness",
      "@id": "https://www.ggappraisals.com/#organization",
      "name": "GG Appraisals",
      "telephone": "+1-267-632-3162",
      "email": "jordan@ggappraisals.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Philadelphia",
        "addressRegion": "PA",
        "addressCountry": "US"
      },
      "areaServed": [
        { "@type": "State", "name": "Pennsylvania" },
        { "@type": "State", "name": "Arizona" }
      ]
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", ".body-lg"]
    }
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Residential Property Appraisals PA"
        description="Get accurate home appraisals in 2-3 days from licensed PA appraisers. Trusted by homeowners, agents, and investors for fast property valuations."
        canonical="/"
        ogImage="/og/og-home.jpg"
        schema={schema}
      />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-background.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay absolute inset-0" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="heading-xl mb-6 fade-up">
            Fast, Credible Appraisals
            <br />
            in Pennsylvania
          </h1>
          <p className="body-lg mb-8 fade-up fade-up-delay-1 max-w-2xl mx-auto">
            Professional residential property valuations trusted by homeowners, 
            real estate professionals, and investors. Licensed appraisers 
            delivering accurate results when you need them.
          </p>
          <div className="flex flex-col gap-4 justify-center items-center fade-up fade-up-delay-2">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <NavLink to="/request">
                <Button className="btn-luxury text-2xl px-16 py-8">
                  Request Appraisal
                </Button>
              </NavLink>
              <NavLink to="/contact#renovation-financing">
                <Button className="btn-luxury text-2xl px-16 py-8">
                  Ask About Financing
                </Button>
              </NavLink>
            </div>
            <div className="flex flex-row gap-4 mt-2">
              <NavLink to="/faq">
                <Button className="btn-luxury text-2xl px-16 py-8">
                  FAQ
                </Button>
              </NavLink>
              <NavLink to="/contact">
                <Button className="btn-luxury text-2xl px-16 py-8">
                  Contact
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-12 tracking-wide" style={{ fontFamily: 'var(--heading-font)', color: '#000000' }}>
              WHERE PRECISION MEETS UNWAVERING INTEGRITY
            </h2>
            
            <div className="space-y-8 text-lg md:text-xl leading-relaxed" style={{ color: '#707070' }}>
              <p style={{ fontFamily: 'var(--heading-font)', fontWeight: 300 }}>
                With a focus on accuracy and professionalism, GG Appraisals is recognized as Pennsylvania's trusted partner 
                for residential property valuations. Our licensed appraisers deliver not only the highest standards of technical 
                excellence, but also a fully transparent and client-centered approach, where every appraisal is tailored to meet 
                your specific needs—whether for mortgage support, estate planning, divorce settlements, or pre-listing assessments.
              </p>
              
              <p style={{ fontFamily: 'var(--heading-font)', fontWeight: 300 }}>
                At the heart of GG Appraisals lies an unwavering commitment: to provide property valuations that are as timely 
                as they are credible. Our dedication extends beyond mere numbers; guided by deep local market expertise and 
                rigorous analytical standards, our team transforms complex data into clear, defensible valuations that stand up 
                to scrutiny from lenders, attorneys, and courts across the Commonwealth.
              </p>
            </div>

            <div className="mt-16 pt-12 border-t border-primary/20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                <div className="text-center">
                  <Clock className="w-10 h-10 mx-auto mb-4" style={{ color: '#707070' }} />
                  <h3 className="text-sm uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--heading-font)', color: '#707070' }}>Fast Turnaround</h3>
                  <p className="text-sm" style={{ color: '#808080' }}>2-3 Business Days</p>
                </div>
                
                <div className="text-center">
                  <Shield className="w-10 h-10 mx-auto mb-4" style={{ color: '#707070' }} />
                  <h3 className="text-sm uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--heading-font)', color: '#707070' }}>Certified</h3>
                  <p className="text-sm" style={{ color: '#808080' }}>Pennsylvania Certified</p>
                  <p className="text-sm" style={{ color: '#808080' }}>Arizona Certified</p>
                </div>
                
                <div className="text-center">
                  <CheckCircle className="w-10 h-10 mx-auto mb-4" style={{ color: '#707070' }} />
                  <h3 className="text-sm uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--heading-font)', color: '#707070' }}>Accurate</h3>
                  <p className="text-sm" style={{ color: '#808080' }}>Data-Driven</p>
                </div>
                
                <div className="text-center">
                  <Star className="w-10 h-10 mx-auto mb-4" style={{ color: '#707070' }} />
                  <h3 className="text-sm uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--heading-font)', color: '#707070' }}>Trusted</h3>
                  <p className="text-sm" style={{ color: '#808080' }}>By Professionals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-lg mb-6">
                Comprehensive Appraisal Services
              </h2>
              <p className="body-lg text-muted-foreground mb-8">
                From residential properties to complex <InternalLink to="/appraisals">divorce and estate valuations</InternalLink>, 
                we provide the expertise you need across Pennsylvania markets. Need help with a <InternalLink to="/tax-appeals">property tax appeal</InternalLink>? We've got you covered.
              </p>
              
              <div className="space-y-4 mb-8">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-lg">{service}</span>
                  </div>
                ))}
              </div>

              <NavLink to="/appraisals">
                <Button className="btn-luxury">Learn More</Button>
              </NavLink>
            </div>

            <div className="bg-luxury-cream p-12 rounded-sm">
              <blockquote className="text-center">
                <p className="body-lg italic mb-6">
                  "GG Appraisals provided exactly what we needed - a fast, 
                  accurate valuation that helped close our transaction on time. 
                  Their professionalism and attention to detail are unmatched."
                </p>
                <footer className="text-muted-foreground">
                  <cite>— Sarah M., Real Estate Agent</cite>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">Explore Our Resources</h2>
            <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
              Stay informed with comprehensive market data, expert analysis, and investment insights 
              for Pennsylvania real estate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ClipboardCheck className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-4">Appraisals</h3>
                <p className="body-elegant text-muted-foreground mb-6">
                  Comprehensive appraisal services for residential properties, estates, and more.
                </p>
                <NavLink to="/appraisals">
                  <Button variant="outline" className="group">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </NavLink>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-4">Articles</h3>
                <p className="body-elegant text-muted-foreground mb-6">
                  In-depth articles on property valuations, HELOCs, and real estate topics.
                </p>
                <NavLink to="/articles">
                  <Button variant="outline" className="group">
                    Read Articles
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </NavLink>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-4">Education</h3>
                <p className="body-elegant text-muted-foreground mb-6">
                  Learn real estate fundamentals, valuation metrics, and investment strategies.
                </p>
                <NavLink to="/education">
                  <Button variant="outline" className="group">
                    Start Learning
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </NavLink>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Scale className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-4">Tax Appeals</h3>
                <p className="body-elegant text-muted-foreground mb-6">
                  Expert guidance and resources for property tax appeals in Pennsylvania.
                </p>
                <NavLink to="/tax-appeals">
                  <Button variant="outline" className="group">
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </NavLink>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-4">Market Insights</h3>
                <p className="body-elegant text-muted-foreground mb-6">
                  Current real estate market data, statistics, and key indicators for Pennsylvania.
                </p>
                <NavLink to="/market-insights">
                  <Button variant="outline" className="group">
                    View Data
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </NavLink>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BarChart3 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-4">Trends & Analysis</h3>
                <p className="body-elegant text-muted-foreground mb-6">
                  Expert analysis of market trends, growth patterns, and economic indicators.
                </p>
                <NavLink to="/trends-analysis">
                  <Button variant="outline" className="group">
                    Read Analysis
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </NavLink>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-4">Investment Blog</h3>
                <p className="body-elegant text-muted-foreground mb-6">
                  Expert insights, success stories, and guidance on real estate investment.
                </p>
                <NavLink to="/blogs">
                  <Button variant="outline" className="group">
                    Read Posts
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </NavLink>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HelpCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-4">FAQ</h3>
                <p className="body-elegant text-muted-foreground mb-6">
                  Frequently asked questions about property appraisals and our services.
                </p>
                <NavLink to="/faq">
                  <Button variant="outline" className="group">
                    Get Answers
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </NavLink>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links (Internal + External) */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-4">Quick Links & Real Estate Resources</h2>
            <p className="body-lg text-muted-foreground max-w-3xl mx-auto">
              Explore key pages across GG Appraisals and reference trusted Philadelphia and
              national real estate resources.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="bg-background rounded-sm shadow-elegant p-8">
              <h3 className="heading-md mb-4">Popular pages</h3>
              <nav aria-label="Homepage internal links" className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                <InternalLink to="/about">About GG Appraisals</InternalLink>
                <InternalLink to="/appraisals">Appraisal Services</InternalLink>
                <InternalLink to="/request">Request an Appraisal</InternalLink>
                <InternalLink to="/contact">Contact</InternalLink>
                <InternalLink to="/articles">Articles</InternalLink>
                <InternalLink to="/education">Education Center</InternalLink>
                <InternalLink to="/market-insights">Market Insights</InternalLink>
                <InternalLink to="/trends-analysis">Trends & Analysis</InternalLink>
                <InternalLink to="/blogs">Investment Blog</InternalLink>
                <InternalLink to="/tax-appeals">Tax Appeals</InternalLink>
                <InternalLink to="/faq">FAQ</InternalLink>
                <InternalLink to="/privacy">Privacy Policy</InternalLink>
              </nav>
            </div>

            <div className="bg-background rounded-sm shadow-elegant p-8">
              <h3 className="heading-md mb-4">External real estate resources</h3>
              <p className="body-elegant text-muted-foreground mb-6">
                These publications and data sources help homeowners and investors track market
                conditions and industry updates.
              </p>
              <nav aria-label="Homepage external links" className="grid grid-cols-1 gap-3">
                <a href="https://www.inquirer.com/real-estate/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 underline decoration-primary/30 hover:decoration-primary transition-colors font-medium">
                  Philadelphia Inquirer Real Estate
                </a>
                <a href="https://www.bizjournals.com/philadelphia/news/real-estate" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 underline decoration-primary/30 hover:decoration-primary transition-colors font-medium">
                  Philadelphia Business Journal — Real Estate
                </a>
                <a href="https://www.inman.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 underline decoration-primary/30 hover:decoration-primary transition-colors font-medium">
                  Inman (National Real Estate News)
                </a>
                <a href="https://www.housingwire.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 underline decoration-primary/30 hover:decoration-primary transition-colors font-medium">
                  HousingWire
                </a>
                <a href="https://www.nar.realtor/research-and-statistics" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 underline decoration-primary/30 hover:decoration-primary transition-colors font-medium">
                  National Association of Realtors — Research
                </a>
                <a href="https://www.realtor.com/realestateandhomes-search/Philadelphia_PA" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 underline decoration-primary/30 hover:decoration-primary transition-colors font-medium">
                  Realtor.com — Philadelphia Listings
                </a>
              </nav>
            </div>
          </div>

          <div className="mt-10 text-center">
            <NavLink to="/request">
              <Button className="btn-luxury">Request an Appraisal</Button>
            </NavLink>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
import { NavLink } from "react-router-dom";
import { Home, Scale, TrendingUp, DollarSign, FileText, Clock, CheckCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import servicesHeroBg from "@/assets/services-hero-bg.jpg";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";
import InternalLink from "@/components/InternalLink";

const Appraisals = () => {
  const scenarios = [
    {
      icon: Scale,
      title: "Divorce & Legal Settlements",
      description: "Going through a divorce or estate settlement? Get a court-admissible appraisal that both parties and attorneys can trust. Our detailed reports meet all judicial standards.",
      whyChooseUs: "We understand the sensitivity of legal matters and deliver unbiased, professional valuations accepted in Pennsylvania courts.",
      turnaround: "24-48 hours available"
    },
    {
      icon: Home,
      title: "Buying or Selling Your Home",
      description: "Whether you're a seller pricing your home or a buyer confirming fair market value, our pre-listing appraisals give you confidence and competitive advantage.",
      whyChooseUs: "Price it right the first time. Our appraisals help sellers avoid leaving money on the table and help buyers avoid overpaying.",
      turnaround: "24 hour rush available"
    },
    {
      icon: DollarSign,
      title: "Refinancing & PMI Removal",
      description: "Looking to refinance or eliminate PMI? Our lender-approved appraisals provide the documentation you need to lower your monthly payments and save thousands.",
      whyChooseUs: "Fast turnaround for time-sensitive mortgage applications. We work directly with lenders to ensure compliance.",
      turnaround: "24-48 hours standard"
    },
    {
      icon: TrendingUp,
      title: "Property Tax Appeals",
      description: "Challenging an unfair property tax assessment? Our accurate appraisals provide the evidence you need to successfully appeal and reduce your tax burden.",
      whyChooseUs: "Our valuations have helped Pennsylvania homeowners save thousands in property taxes with compelling evidence.",
      turnaround: "Standard 2-3 days"
    },
    {
      icon: FileText,
      title: "Estate Planning & Probate",
      description: "Settling an estate or planning your legacy? Our comprehensive appraisals provide accurate property values for estate taxes, distributions, and probate proceedings.",
      whyChooseUs: "Sensitive, professional service when you need it most. Our reports meet IRS requirements and executor needs.",
      turnaround: "3-5 business days"
    },
    {
      icon: Home,
      title: "Investment Property Analysis",
      description: "Real estate investors need accurate numbers. Our appraisals support acquisition decisions, portfolio management, and loan applications with data you can trust.",
      whyChooseUs: "We understand investment metrics and provide insights beyond basic valuation for informed decision-making.",
      turnaround: "24-48 hours available"
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: "Quick Request",
      description: "Submit your property details online or call us directly at (267) 632-3162."
    },
    {
      step: 2,
      title: "Same-Day Response", 
      description: "We'll respond within hours with a quote and available inspection times."
    },
    {
      step: 3,
      title: "Fast Inspection",
      description: "Licensed appraiser conducts thorough on-site assessment at your convenience."
    },
    {
      step: 4,
      title: "Expert Analysis",
      description: "Comprehensive market analysis using latest comparable sales and data."
    },
    {
      step: 5,
      title: "24-Hour Delivery",
      description: "Receive your detailed appraisal report via secure email—often within 24 hours."
    }
  ];

  const relatedLinks = [
    {
      title: "About Our Team",
      description: "Meet our licensed appraisers with over 20 years of experience serving Pennsylvania homeowners.",
      href: "/about"
    },
    {
      title: "Request Appraisal",
      description: "Need a fast, accurate appraisal? Start your request now and get your report in 24 hours.",
      href: "/request"
    },
    {
      title: "Tax Appeals",
      description: "Property tax too high? Our accurate appraisals provide the evidence you need to appeal successfully.",
      href: "/tax-appeals"
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.ggappraisals.com/appraisals#service",
    "name": "24 Hour Residential Real Estate Appraisal Services",
    "serviceType": "Residential Property Appraisal",
    "url": "https://www.ggappraisals.com/appraisals",
    "description": "24 hour residential appraisal turnaround for divorce, estate settlement, refinancing, buying, selling, and tax appeals in Pennsylvania.",
    "provider": {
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
      }
    },
    "areaServed": [
      { "@type": "State", "name": "Pennsylvania" },
      { "@type": "State", "name": "Arizona" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Appraisal Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "24 Hour Residential Appraisals",
            "description": "Fast turnaround residential property valuations"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Divorce & Estate Appraisals",
            "description": "Court-admissible valuations for legal proceedings"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Tax Appeal Appraisals",
            "description": "Professional valuations to support property tax appeals"
          }
        }
      ]
    }
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="24 Hour Residential Appraisals - Divorce, Refinancing, Estate & Tax Appeals"
        description="Need a fast, accurate residential appraisal in PA? 24 hour turnaround for divorce, estate settlement, refinancing, home buying/selling, and property tax appeals. Licensed appraisers serving all of Pennsylvania. Call (267) 632-3162."
        canonical="/appraisals"
        schema={schema}
      />
      
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Appraisals" }
      ]} />

      {/* Hero Section */}
      <section 
        className="section-padding relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${servicesHeroBg})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container-luxury relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-primary/90 text-primary-foreground px-4 py-2 rounded-full mb-6">
              <Zap className="w-5 h-5" />
              <span className="font-semibold">24 Hour Residential Appraisal Turnaround</span>
            </div>
            <h1 className="heading-xl mb-6 text-white">Fast, Accurate Appraisals When You Need Them</h1>
            <p className="body-lg text-white/90 mb-8">
              Whether you're navigating a divorce, buying or selling a home, refinancing, or appealing property taxes—
              our <InternalLink to="/" className="text-white underline decoration-white/50 hover:decoration-white">professional residential property valuations</InternalLink> deliver the accurate results you need with Pennsylvania's fastest turnaround.
            </p>
            <NavLink to="/request">
              <Button className="btn-luxury">Get Your 24-Hour Appraisal</Button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* When Do You Need an Appraisal? */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">When Do You Need an Appraisal?</h2>
            <p className="body-lg text-muted-foreground max-w-3xl mx-auto">
              Life events and financial decisions often require a professional property valuation. 
              Here's how we help Pennsylvania homeowners in every situation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {scenarios.map((scenario, index) => (
              <Card key={index} className="border-0 shadow-elegant hover:shadow-xl transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start space-x-4">
                    <scenario.icon className="w-10 h-10 text-primary flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <CardTitle className="heading-md mb-2">{scenario.title}</CardTitle>
                      <div className="flex items-center space-x-2 mb-3">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-sm font-semibold text-primary">{scenario.turnaround}</span>
                      </div>
                    </div>
                  </div>
                  <p className="body-elegant text-muted-foreground">{scenario.description}</p>
                </CardHeader>
                
                <CardContent>
                  <div className="bg-luxury-cream/50 p-4 rounded-sm">
                    <p className="text-sm font-semibold mb-2 text-primary">Why Choose GG Appraisals:</p>
                    <p className="text-sm">{scenario.whyChooseUs}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">Get Your Appraisal in 24 Hours</h2>
            <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
              We've streamlined every step to deliver professional results without the wait. 
              Most residential appraisals are completed within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-semibold">
                  {step.step}
                </div>
                <h3 className="heading-md mb-3">{step.title}</h3>
                <p className="body-elegant text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Speed Matters */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-lg mb-6">Why 24-Hour Turnaround Matters</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="heading-md mb-3">Time-Sensitive Decisions</h3>
                  <p className="body-elegant">
                    Divorce settlements, closing dates, and tax appeal deadlines don't wait. 
                    Our rapid turnaround ensures you have the documentation you need when you need it.
                  </p>
                </div>
                
                <div>
                  <h3 className="heading-md mb-3">No Compromise on Quality</h3>
                  <p className="body-elegant">
                    Fast doesn't mean rushed. Our <InternalLink to="/">accurate valuations</InternalLink> include comprehensive market analysis, 
                    professional inspection, and detailed reporting that meets all lender and legal requirements.
                  </p>
                </div>

                <div>
                  <h3 className="heading-md mb-3">Licensed & Experienced</h3>
                  <p className="body-elegant">
                    Over 20 years of experience serving Pennsylvania homeowners. 
                    Licensed, insured, and trusted by attorneys, lenders, and homeowners across the state.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-luxury-cream p-8 rounded-sm">
              <h3 className="heading-md mb-6 text-center">Every Appraisal Includes</h3>
              <div className="space-y-4">
                {[
                  "Professional on-site inspection",
                  "Comprehensive market analysis", 
                  "Detailed appraisal report",
                  "Recent comparable sales data",
                  "Property photos & documentation",
                  "Professional consultation",
                  "Secure 24-hour digital delivery",
                  "Court & lender acceptable format"
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <RelatedContent links={relatedLinks} title="Learn More" />
    </div>
  );
};

export default Appraisals;

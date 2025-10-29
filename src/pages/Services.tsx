import { NavLink } from "react-router-dom";
import { Home, Scale, TrendingUp, Briefcase, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import servicesHeroBg from "@/assets/services-hero-bg.jpg";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";
import InternalLink from "@/components/InternalLink";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Residential Appraisals",
      description: "Comprehensive property valuations for single-family homes, condominiums, and townhomes. Perfect for refinancing, home purchases, or general valuation needs.",
      features: [
        "Single-family homes",
        "Condominiums & townhomes", 
        "Market value analysis",
        "Comparative market studies",
        "Property condition assessment"
      ],
      turnaround: "2-3 business days"
    },
    {
      icon: Scale,
      title: "Divorce & Estate Valuations",
      description: "Court-admissible appraisals for legal proceedings, estate settlements, and divorce cases. Detailed reports that meet judicial standards and legal requirements.",
      features: [
        "Court-admissible reports",
        "Estate settlement valuations",
        "Divorce property division",
        "Probate support",
        "Detailed market analysis"
      ],
      turnaround: "3-5 business days"
    },
    {
      icon: TrendingUp,
      title: "Pre-Listing Appraisals",
      description: "Strategic property valuations to help sellers price their homes competitively. Gain market insights and positioning advantages before listing your property.",
      features: [
        "Competitive pricing analysis",
        "Market positioning insights",
        "Seller consultation",
        "Property improvement recommendations",
        "Marketing support documentation"
      ],
      turnaround: "1-2 business days"
    },
    {
      icon: Briefcase,
      title: "Mortgage Support for Investors",
      description: "Specialized appraisal services for real estate investors and mortgage professionals. Supporting investment decisions and loan applications with accurate valuations.",
      features: [
        "Investment property analysis",
        "Portfolio valuations",
        "Lender-compliant reports",
        "Cash flow analysis support",
        "Market trend insights"
      ],
      turnaround: "2-4 business days"
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: "Submit Request",
      description: "Complete our simple online form with property details and appraisal requirements."
    },
    {
      step: 2,
      title: "Schedule Inspection", 
      description: "We'll contact you within 24 hours to schedule a convenient inspection time."
    },
    {
      step: 3,
      title: "Property Evaluation",
      description: "Our licensed appraiser conducts a thorough on-site property assessment."
    },
    {
      step: 4,
      title: "Market Analysis",
      description: "Comprehensive analysis using recent comparable sales and market data."
    },
    {
      step: 5,
      title: "Report Delivery",
      description: "Receive your detailed appraisal report via secure email delivery."
    }
  ];

  const relatedLinks = [
    {
      title: "About Our Team",
      description: "Meet our licensed appraisers with over 20 years of experience in residential property valuations.",
      href: "/about"
    },
    {
      title: "Request Appraisal",
      description: "Ready to get started? Request your professional appraisal today with our streamlined process.",
      href: "/request"
    },
    {
      title: "Tax Appeals",
      description: "Property tax too high? Learn how our accurate appraisals can help you appeal your assessment.",
      href: "/tax-appeals"
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Real Estate Appraisal Services",
    "provider": {
      "@type": "LocalBusiness",
      "name": "GG Appraisals",
      "telephone": "(267) 632-3162",
      "email": "jordan@ggappraisals.com"
    },
    "areaServed": [
      {
        "@type": "State",
        "name": "Pennsylvania"
      },
      {
        "@type": "State",
        "name": "Arizona"
      }
    ],
    "offers": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Residential Appraisals",
          "description": "Comprehensive property valuations for single-family homes, condominiums, and townhomes"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Divorce & Estate Valuations",
          "description": "Court-admissible appraisals for legal proceedings and estate settlements"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Pre-Listing Appraisals",
          "description": "Strategic property valuations to help sellers price homes competitively"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Mortgage Support for Investors",
          "description": "Specialized appraisal services for real estate investors and mortgage professionals"
        }
      }
    ]
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Professional Appraisal Services - Residential, Divorce & Estate Valuations"
        description="Expert real estate appraisal services in PA & AZ. Residential appraisals, divorce & estate valuations, pre-listing appraisals, and mortgage support for investors. Fast 2-3 day turnaround. Licensed and insured appraisers."
        canonical="/services"
        schema={schema}
      />
      
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Services" }
      ]} />
      {/* Hero Section */}
      <section 
        className="section-padding relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${servicesHeroBg})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container-luxury relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-xl mb-6 text-white">Professional Appraisal Services</h1>
            <p className="body-lg text-white/90 mb-8">
              Comprehensive residential property valuations across Pennsylvania and Arizona. 
              From standard appraisals to complex legal valuations, we provide the expertise 
              and documentation you need.
            </p>
            <NavLink to="/request">
              <Button className="btn-luxury">Request Your Appraisal</Button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-elegant">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-4 mb-4">
                    <service.icon className="w-10 h-10 text-primary" />
                    <div>
                      <CardTitle className="heading-md">{service.title}</CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{service.turnaround}</span>
                      </div>
                    </div>
                  </div>
                  <p className="body-elegant">{service.description}</p>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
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
            <h2 className="heading-lg mb-6">Our Streamlined Process</h2>
            <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
              We've designed our process to be as efficient and convenient as possible, 
              delivering professional results without unnecessary delays.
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

      {/* Pricing & Turnaround */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-lg mb-6">Transparent Pricing & Fast Turnaround</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="heading-md mb-3">Competitive Rates</h3>
                  <p className="body-elegant">
                    Our pricing is competitive and transparent. We provide detailed quotes 
                    upfront with no hidden fees or surprise charges. Payment is due upon 
                    delivery of your completed appraisal report.
                  </p>
                </div>
                
                <div>
                  <h3 className="heading-md mb-3">Rush Services Available</h3>
                  <p className="body-elegant">
                    Need your appraisal faster? We offer expedited services for time-sensitive 
                    transactions. Most rush appraisals can be completed within 24-48 hours.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-luxury-cream p-8 rounded-sm">
              <h3 className="heading-md mb-6 text-center">What's Included</h3>
              <div className="space-y-4">
                {[
                  "Professional property inspection",
                  "Comprehensive market analysis", 
                  "Detailed appraisal report",
                  "Comparable sales analysis",
                  "Property photos and documentation",
                  "Professional consultation",
                  "Secure digital delivery"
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

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-luxury text-center">
          <h2 className="heading-lg mb-6">Ready to Get Your Property Appraised?</h2>
          <p className="body-lg mb-8 max-w-2xl mx-auto opacity-90">
            Contact us today for a detailed quote and to schedule your professional 
            property appraisal. Fast, accurate, and reliable service guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NavLink to="/request">
              <Button className="btn-luxury-outline text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Request Appraisal
              </Button>
            </NavLink>
            <NavLink to="/contact">
              <Button className="btn-luxury-ghost text-primary-foreground hover:border-primary-foreground">
                Contact Us
              </Button>
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
import { Shield, Award, MapPin, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import aboutHeroBg from "@/assets/about-hero-house.jpg";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";

const About = () => {
  const highlights = [
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Fully licensed appraisers in Pennsylvania with comprehensive insurance coverage"
    },
    {
      icon: Award,
      title: "Years of Experience",
      description: "Decades of combined experience in residential property valuation and market analysis"
    },
    {
      icon: MapPin,
      title: "Local Market Expertise", 
      description: "Deep knowledge of local markets in Philadelphia, Montgomery, Delaware, Chester, and Bucks Counties"
    },
    {
      icon: Users,
      title: "Trusted by Professionals",
      description: "Preferred by real estate agents, attorneys, mortgage lenders, and property investors"
    }
  ];

  const serviceAreas = [
    {
      state: "Pennsylvania",
      counties: ["Philadelphia County", "Montgomery County", "Delaware County", "Chester County", "Bucks County"],
      description: "Serving the Greater Philadelphia metropolitan area with comprehensive residential appraisal services."
    }
  ];

  const relatedLinks = [
    {
      title: "Our Appraisals",
      description: "Explore our comprehensive residential appraisal services including divorce valuations, estate appraisals, and pre-listing assessments.",
      href: "/appraisals"
    },
    {
      title: "Request Appraisal",
      description: "Get started with your professional property appraisal. Fast turnaround and accurate valuations you can trust.",
      href: "/request"
    },
    {
      title: "Contact Us",
      description: "Have questions? Get in touch with our team of licensed appraisers in Pennsylvania.",
      href: "/contact"
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://www.ggappraisals.com/about#webpage",
    "name": "About GG Appraisals - Licensed Property Appraisers in PA",
    "description": "Professional residential appraisers serving Pennsylvania. Licensed, insured, and trusted by homeowners, real estate professionals, attorneys, and investors.",
    "url": "https://www.ggappraisals.com/about",
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://www.ggappraisals.com/#website",
      "name": "GG Appraisals",
      "url": "https://www.ggappraisals.com"
    },
    "mainEntity": {
      "@type": "LocalBusiness",
      "@id": "https://www.ggappraisals.com/#organization",
      "name": "GG Appraisals",
      "telephone": "+1-267-632-3162",
      "email": "jordan@ggappraisals.com",
      "priceRange": "$$",
      "image": "https://www.ggappraisals.com/og-image.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Philadelphia",
        "addressRegion": "PA",
        "addressCountry": "US"
      },
      "areaServed": [
        { "@type": "State", "name": "Pennsylvania" },
        { "@type": "State", "name": "Arizona" }
      ],
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Professional License",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Pennsylvania State Real Estate Commission"
        }
      }
    }
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="About GG Appraisals - Licensed Property Appraisers in PA"
        description="Professional residential appraisers serving Pennsylvania. Licensed, insured, and trusted by homeowners, real estate professionals, attorneys, and investors. Learn about our commitment to accuracy and exceptional service."
        canonical="/about"
        schema={schema}
      />
      
      {/* Hero Section */}
      <section 
        className="section-padding relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${aboutHeroBg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container-luxury relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-xl mb-6 text-white">About GG Appraisals</h1>
            <p className="body-lg text-white/90 mb-8">
              We are professional residential appraisers committed to providing 
              fast, accurate, and credible property valuations across Pennsylvania. 
              Our expertise serves homeowners, real estate professionals, 
              attorneys, and investors who demand precision and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-lg mb-6">Our Commitment to Excellence</h2>
              <div className="space-y-6 body-elegant">
                <p>
                  Founded on the principles of accuracy, integrity, and exceptional service, 
                  GG Appraisals has built a reputation as the trusted choice for property 
                  valuations in competitive real estate markets.
                </p>
                <p>
                  Our team combines traditional appraisal expertise with modern technology 
                  and comprehensive market analysis to deliver valuations that stand up to 
                  scrutiny from lenders, courts, and real estate professionals.
                </p>
                <p>
                  Whether you're a homeowner seeking a pre-listing appraisal, an attorney 
                  handling a divorce settlement, or an investor needing mortgage support, 
                  we provide the thorough documentation and professional service you require.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {highlights.map((highlight, index) => (
                <Card key={index} className="border-l-4 border-l-primary border-t-0 border-r-0 border-b-0 rounded-none shadow-none">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <highlight.icon className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="heading-md mb-2">{highlight.title}</h3>
                        <p className="body-elegant">{highlight.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">Our Service Areas</h2>
            <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
              We provide comprehensive residential appraisal services across key 
              markets in Pennsylvania, bringing local expertise to 
              every valuation.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {serviceAreas.map((area, index) => (
              <Card key={index} className="border-0 bg-background shadow-elegant">
                <CardContent className="p-8">
                  <h3 className="heading-md mb-4 text-primary">{area.state}</h3>
                  <div className="space-y-3 mb-6">
                    {area.counties.map((county, countyIndex) => (
                      <div key={countyIndex} className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-lg">{county}</span>
                      </div>
                    ))}
                  </div>
                  <p className="body-elegant">{area.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Standards */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-lg mb-8">Professional Standards & Credentials</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="heading-md mb-2">Licensed</h3>
                <p className="body-elegant">
                  Fully licensed residential appraisers in Pennsylvania
                </p>
              </div>
              
              <div className="text-center">
                <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="heading-md mb-2">Certified</h3>
                <p className="body-elegant">
                  Adherence to USPAP standards and continuing education requirements
                </p>
              </div>
              
              <div className="text-center">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="heading-md mb-2">Insured</h3>
                <p className="body-elegant">
                  Comprehensive professional liability and errors & omissions coverage
                </p>
              </div>
            </div>

            <div className="bg-luxury-cream p-8 rounded-sm">
              <p className="body-lg italic">
                "Our commitment to professional excellence ensures that every appraisal 
                meets the highest industry standards while delivering the speed and 
                accuracy our clients demand in today's fast-moving real estate markets."
              </p>
            </div>
          </div>
        </div>
      </section>

      <RelatedContent links={relatedLinks} title="Explore More" />
    </div>
  );
};

export default About;
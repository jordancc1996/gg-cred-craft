import { NavLink } from "react-router-dom";
import { CheckCircle, Clock, Shield, Star } from "lucide-react";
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
      description: "Fully licensed appraisers in Pennsylvania and Arizona"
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
    "Mortgage Support for Investors"
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "GG Appraisals",
    "description": "Professional residential property appraisals in Pennsylvania and Arizona",
    "url": "https://www.ggappraisals.com",
    "telephone": "(267) 632-3162",
    "email": "jordan@ggappraisals.com",
    "address": {
      "@type": "PostalAddress",
      "addressRegion": ["PA", "AZ"]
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
    "priceRange": "$$",
    "serviceType": ["Residential Property Appraisal", "Real Estate Valuation", "Estate Appraisal", "Divorce Appraisal"],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "47"
    }
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Fast, Credible Property Appraisals in PA & AZ"
        description="Professional residential appraisals in Pennsylvania and Arizona. Trusted by homeowners, real estate agents, and investors for fast, accurate property valuations. Licensed appraisers delivering 2-3 day turnaround."
        canonical="/"
        schema={schema}
      />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="hero-overlay absolute inset-0" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="heading-xl mb-6 fade-up">
            Fast, Credible Appraisals
            <br />
            in PA & AZ
          </h1>
          <p className="body-lg mb-8 fade-up fade-up-delay-1 max-w-2xl mx-auto">
            Professional residential property valuations trusted by homeowners, 
            real estate professionals, and investors. Licensed appraisers 
            delivering accurate results when you need them.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-up fade-up-delay-2">
            <NavLink to="/request">
              <Button className="btn-luxury text-lg px-10 py-5">
                Request Appraisal
              </Button>
            </NavLink>
            <NavLink to="/services">
              <Button className="btn-luxury-outline text-lg px-10 py-5 text-white border-white hover:bg-white hover:text-primary">
                View Services
              </Button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">Why Choose GG Appraisals</h2>
            <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
              We combine years of experience with cutting-edge technology to deliver 
              the most accurate and timely property valuations in the industry. <InternalLink to="/about">Learn more about our team</InternalLink>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 bg-background shadow-elegant">
                <CardContent className="p-8 text-center">
                  <feature.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="heading-md mb-3">{feature.title}</h3>
                  <p className="body-elegant">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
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
                From residential properties to complex <InternalLink to="/services">divorce and estate valuations</InternalLink>, 
                we provide the expertise you need across Pennsylvania and Arizona markets. Need help with a <InternalLink to="/tax-appeals">property tax appeal</InternalLink>? We've got you covered.
              </p>
              
              <div className="space-y-4 mb-8">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-lg">{service}</span>
                  </div>
                ))}
              </div>

              <NavLink to="/services">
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

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-luxury text-center">
          <h2 className="heading-lg mb-6">Ready to Get Started?</h2>
          <p className="body-lg mb-8 max-w-2xl mx-auto opacity-90">
            Get your professional property appraisal today. Our streamlined process 
            makes it easy to request and receive your valuation quickly.
          </p>
          <NavLink to="/request">
            <Button className="btn-luxury-outline text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Request Your Appraisal
            </Button>
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Home;
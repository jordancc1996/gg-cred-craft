import { NavLink } from "react-router-dom";
import { CheckCircle, Clock, Shield, Star, ArrowRight, TrendingUp, BarChart3, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
    "Mortgage Support for Investors"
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

  const faqs = [
    {
      question: "How long does an appraisal take?",
      answer: "Most residential appraisals are completed within 2-3 business days from the time of inspection. The inspection itself typically takes 30-60 minutes, depending on the size and complexity of the property. Rush services are available for time-sensitive needs."
    },
    {
      question: "What does an appraisal cost?",
      answer: "Appraisal fees vary based on property type, size, and location. Residential appraisals in Pennsylvania typically range from $400-$600. Complex properties or unique situations may require additional time and expertise. Contact us for a specific quote for your property."
    },
    {
      question: "What's the difference between an appraisal and a home inspection?",
      answer: "An appraisal determines the market value of a property for financial purposes, while a home inspection evaluates the physical condition of the property. Appraisals are required by lenders for mortgages, while inspections are typically optional but recommended for buyers."
    },
    {
      question: "Do I need to be present during the appraisal?",
      answer: "While not required, it's helpful if someone is available to provide access to all areas of the property, including attic, basement, and garage. You're welcome to be present and can point out recent improvements or unique features that may affect value."
    },
    {
      question: "What factors affect my property's appraised value?",
      answer: "Key factors include location, property size, condition, age, recent comparable sales, local market trends, improvements and upgrades, lot size, and neighborhood characteristics. Our appraisers conduct thorough research to ensure accurate valuations."
    },
    {
      question: "Are your appraisals accepted by all lenders?",
      answer: "Yes, our licensed and certified appraisers meet all Pennsylvania state requirements and USPAP standards. Our appraisals are accepted by all major lenders, banks, credit unions, and mortgage companies throughout Pennsylvania."
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "GG Appraisals",
    "description": "Professional residential property appraisals in Pennsylvania",
    "url": "https://www.ggappraisals.com",
    "telephone": "(267) 632-3162",
    "email": "jordan@ggappraisals.com",
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "PA"
    },
    "areaServed": {
      "@type": "State",
      "name": "Pennsylvania"
    },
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
        title="Fast, Credible Property Appraisals in PA"
        description="Professional residential appraisals in Pennsylvania. Trusted by homeowners, real estate agents, and investors for fast, accurate property valuations. Licensed appraisers delivering 2-3 day turnaround."
        canonical="/"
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-up fade-up-delay-2">
            <NavLink to="/request">
              <Button className="btn-luxury text-lg px-10 py-5">
                Request Appraisal
              </Button>
            </NavLink>
            <NavLink to="/appraisals">
              <Button className="btn-luxury-outline text-lg px-10 py-5 text-white border-white hover:bg-white hover:text-primary">
                View Appraisals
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-4">Market Insights</h3>
                <p className="body-elegant text-muted-foreground mb-6">
                  Current real estate market data, statistics, and key indicators for Philadelphia and Pennsylvania.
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
                  Expert analysis of market trends, growth patterns, and economic indicators affecting property values.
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
                  Expert insights, success stories, and guidance on real estate investment in Pennsylvania.
                </p>
                <NavLink to="/blogs">
                  <Button variant="outline" className="group">
                    Read Posts
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </NavLink>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="heading-lg mb-6">Frequently Asked Questions</h2>
              <p className="body-lg text-muted-foreground">
                Get answers to common questions about property appraisals in Pennsylvania.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-background rounded-sm shadow-elegant px-6"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-6">
                    <span className="heading-sm">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="body-elegant pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="text-center mt-12">
              <p className="body-lg mb-6">Still have questions?</p>
              <NavLink to="/contact">
                <Button className="btn-luxury">
                  Contact Us
                </Button>
              </NavLink>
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
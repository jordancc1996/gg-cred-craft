import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, TrendingUp, Shield, MapPin, Search } from "lucide-react";
import { NavLink } from "react-router-dom";
import educationHeroBg from "@/assets/services-hero-bg.jpg";

const Education = () => {
  const coreConcepts = [
    { title: "Real Estate Terminology", path: "/education/real-estate-terminology" },
    { title: "Understanding Real Estate", path: "/education/understanding-real-estate" },
    { title: "Defining Good Real Estate", path: "/education/defining-good-real-estate" },
    { title: "Modeling", path: "/education/modeling" },
    { title: "How to Analyze a Deal in 5 Minutes", path: "/education/analyze-deal" },
    { title: "How Are Real Estate Properties Sold", path: "/education/how-properties-sold" },
    { title: "Learning the Principles", path: "/education/learning-principles" }
  ];

  const valuationMetrics = [
    { title: "Cap Rate", path: "/education/cap-rate" },
    { title: "Replacement Cost", path: "/education/replacement-cost" },
    { title: "Property Taxes", path: "/education/property-taxes" }
  ];

  const riskManagement = [
    { title: "Risk Management 101", path: "/education/risk-management-101" },
    { title: "Risk Management Example", path: "/education/risk-management-example" }
  ];

  const marketSelection = [
    { title: "Market and Submarket Selection Part 1", path: "/education/choose-market-part-1" },
    { title: "Market and Submarket Selection Part 2", path: "/education/choose-market-part-2" }
  ];

  const dueDiligence = [
    { title: "What to Look For in a Site Visit", path: "/education/site-visit" }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Real Estate Appraisal Education",
    "description": "Comprehensive educational resources covering real estate valuation, risk management, and market analysis for Pennsylvania residential properties.",
    "url": "https://www.ggappraisals.com/education",
    "provider": {
      "@type": "Organization",
      "name": "GG Appraisals",
      "url": "https://www.ggappraisals.com"
    }
  };

  return (
    <>
      <SEO
        title="Real Estate Education - Valuation Guides"
        description="Master property valuation with guides on cap rates, replacement costs, risk management, and market analysis. Free educational resources for PA investors."
        canonical="/education"
        ogImage="/og/og-education.jpg"
        schema={schema}
      />

      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Education", href: "/education" }
          ]}
        />

        {/* Hero Section */}
        <section 
          className="relative py-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${educationHeroBg})` }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="container-luxury relative z-10">
            <div className="max-w-3xl">
              <h1 className="heading-hero text-white mb-6">
                Real Estate Appraisal Education
              </h1>
              <p className="body-hero text-white/90">
                Master the fundamentals of residential property valuation, risk assessment, and market analysis. Our comprehensive educational resources help you understand the appraisal process.
              </p>
            </div>
          </div>
        </section>

        {/* Core Concepts Section */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-8 h-8 text-primary" />
              <h2 className="heading-lg">Core Concepts</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreConcepts.map((concept, index) => (
                <NavLink key={index} to={concept.path} className="block">
                  <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                    <CardHeader>
                      <CardTitle className="text-xl">{concept.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Essential knowledge for understanding residential property valuation and appraisal fundamentals.
                      </p>
                    </CardContent>
                  </Card>
                </NavLink>
              ))}
            </div>
          </div>
        </section>

        {/* Valuation Metrics Section */}
        <section className="section-padding bg-luxury-cream">
          <div className="container-luxury">
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="w-8 h-8 text-primary" />
              <h2 className="heading-lg">Valuation Metrics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {valuationMetrics.map((metric, index) => (
                <NavLink key={index} to={metric.path} className="block">
                  <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                    <CardHeader>
                      <CardTitle className="text-xl">{metric.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Key metrics used in determining accurate property values and investment returns.
                      </p>
                    </CardContent>
                  </Card>
                </NavLink>
              ))}
            </div>
          </div>
        </section>

        {/* Risk Management Section */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="flex items-center gap-3 mb-8">
              <Shield className="w-8 h-8 text-primary" />
              <h2 className="heading-lg">Risk Management</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {riskManagement.map((topic, index) => (
                <NavLink key={index} to={topic.path} className="block">
                  <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                    <CardHeader>
                      <CardTitle className="text-xl">{topic.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Learn strategies to identify and mitigate risks in residential real estate transactions.
                      </p>
                    </CardContent>
                  </Card>
                </NavLink>
              ))}
            </div>
          </div>
        </section>

        {/* Market Selection Section */}
        <section className="section-padding bg-luxury-cream">
          <div className="container-luxury">
            <div className="flex items-center gap-3 mb-8">
              <MapPin className="w-8 h-8 text-primary" />
              <h2 className="heading-lg">Market Selection</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {marketSelection.map((topic, index) => (
                <NavLink key={index} to={topic.path} className="block">
                  <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                    <CardHeader>
                      <CardTitle className="text-xl">{topic.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Understand how to evaluate and select the right real estate markets in Pennsylvania.
                      </p>
                    </CardContent>
                  </Card>
                </NavLink>
              ))}
            </div>
          </div>
        </section>

        {/* Due Diligence Section */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="flex items-center gap-3 mb-8">
              <Search className="w-8 h-8 text-primary" />
              <h2 className="heading-lg">Due Diligence</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 max-w-2xl">
              {dueDiligence.map((topic, index) => (
                <NavLink key={index} to={topic.path} className="block">
                  <Card className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                    <CardHeader>
                      <CardTitle className="text-xl">{topic.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Critical factors to examine during property inspections and site evaluations.
                      </p>
                    </CardContent>
                  </Card>
                </NavLink>
              ))}
            </div>
          </div>
        </section>

        <RelatedContent
          title="Continue Learning"
          links={[
            {
              title: "Read Our Articles",
              description: "In-depth articles on property valuations, HELOCs, tax appeals, and real estate insights.",
              href: "/articles"
            },
            {
              title: "Market Insights",
              description: "Current real estate market data and trends for Philadelphia and Pennsylvania.",
              href: "/market-insights"
            },
            {
              title: "Request Appraisal",
              description: "Put your knowledge to work - get a professional property appraisal with fast turnaround.",
              href: "/request"
            }
          ]}
        />
      </article>
    </>
  );
};

export default Education;

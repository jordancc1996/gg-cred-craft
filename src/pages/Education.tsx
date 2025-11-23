import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, TrendingUp, Shield, MapPin, Search } from "lucide-react";
import educationHeroBg from "@/assets/services-hero-bg.jpg";

const Education = () => {
  const coreConcepts = [
    "Real Estate Terminology",
    "Understanding Real Estate",
    "Modeling",
    "How to Analyze a Deal in 5 Minutes",
    "How Are Real Estate Properties Sold",
    "Learning the Principles"
  ];

  const valuationMetrics = [
    "Cap Rate",
    "Replacement Cost",
    "Property Taxes"
  ];

  const riskManagement = [
    "Risk Management 101",
    "Risk Management Example"
  ];

  const marketSelection = [
    "How to Choose a Market Part 1",
    "How to Choose a Market Part 2"
  ];

  const dueDiligence = [
    "What to Look For in a Site Visit"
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
        title="Real Estate Appraisal Education"
        description="Learn essential real estate valuation concepts, risk management strategies, and market analysis techniques for Pennsylvania residential properties."
        canonical="/education"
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
                <Card key={index} className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl">{concept}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Essential knowledge for understanding residential property valuation and appraisal fundamentals.
                    </p>
                  </CardContent>
                </Card>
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
                <Card key={index} className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl">{metric}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Key metrics used in determining accurate property values and investment returns.
                    </p>
                  </CardContent>
                </Card>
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
                <Card key={index} className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl">{topic}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Learn strategies to identify and mitigate risks in residential real estate transactions.
                    </p>
                  </CardContent>
                </Card>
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
                <Card key={index} className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl">{topic}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Understand how to evaluate and select the right real estate markets in Pennsylvania.
                    </p>
                  </CardContent>
                </Card>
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
                <Card key={index} className="border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl">{topic}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Critical factors to examine during property inspections and site evaluations.
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default Education;

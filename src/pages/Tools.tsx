import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Calculator, TrendingUp, FileText, Home, DollarSign, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Tools = () => {
  const tools = [
    {
      title: "Property Value Estimator",
      description: "Get an instant estimate of your property's current market value based on comparable sales and market trends.",
      icon: Home,
      status: "coming-soon",
    },
    {
      title: "Cap Rate Calculator",
      description: "Calculate the capitalization rate for investment properties to evaluate potential returns.",
      icon: Calculator,
      link: "/education/cap-rate",
      status: "available",
    },
    {
      title: "Market Trend Analyzer",
      description: "Analyze real estate market trends in your area with historical data and projections.",
      icon: TrendingUp,
      link: "/trends-analysis",
      status: "available",
    },
    {
      title: "Appraisal Cost Estimator",
      description: "Estimate the cost of a professional appraisal based on property type and complexity.",
      icon: DollarSign,
      status: "coming-soon",
    },
    {
      title: "Tax Appeal ROI Calculator",
      description: "Calculate the potential savings from a property tax appeal based on your current assessment.",
      icon: BarChart3,
      link: "/tax-appeals",
      status: "available",
    },
    {
      title: "Appraisal Report Guide",
      description: "Interactive guide to understanding your appraisal report and what each section means.",
      icon: FileText,
      link: "/education",
      status: "available",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Free Appraisal Tools & Calculators | GG Appraisals</title>
        <meta
          name="description"
          content="Use free calculators for cap rates, tax appeal ROI, and market trends. Interactive tools to help you understand property values before your appraisal."
        />
        <link rel="canonical" href="https://www.ggappraisals.com/tools" />
        <meta property="og:image" content="https://www.ggappraisals.com/og/og-tools.jpg" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container-luxury text-center">
          <h1 className="heading-xl mb-6">Appraisal Tools & Calculators</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Free tools to help you understand property values, analyze investments, and make informed real estate decisions.
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16">
        <div className="container-luxury">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <Card key={tool.title} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <tool.icon className="h-6 w-6" />
                    </div>
                    {tool.status === "coming-soon" && (
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-muted text-muted-foreground">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <CardTitle className="heading-sm">{tool.title}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {tool.status === "available" && tool.link ? (
                    <Link to={tool.link}>
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        Use Tool
                      </Button>
                    </Link>
                  ) : (
                    <Button variant="outline" className="w-full" disabled>
                      Coming Soon
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/50">
        <div className="container-luxury text-center">
          <h2 className="heading-lg mb-4">Need a Professional Appraisal?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            While our tools provide helpful estimates, nothing replaces a certified appraisal from a licensed professional.
          </p>
          <Link to="/request">
            <Button className="btn-luxury">Request an Appraisal</Button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Tools;

import { TrendingUp, TrendingDown, Home, MapPin, DollarSign, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import marketInsightsHeroBg from "@/assets/market-insights-hero-bg.jpg";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";

const MarketInsights = () => {
  const philadelphiaData = {
    medianPrice: "$325,000",
    priceChange: "+4.5%",
    daysOnMarket: "62 days", 
    marketTrend: "up",
    inventory: "Moderate",
    activeListings: "8,750"
  };

  const MarketCard = ({ title, data, location }: any) => (
    <Card className="border-0 bg-background shadow-elegant">
      <CardHeader>
        <CardTitle className="heading-md flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Median Price</span>
            </div>
            <p className="text-2xl font-bold text-primary">{data.medianPrice}</p>
            <div className="flex items-center justify-center gap-1 mt-1">
              {data.marketTrend === "up" ? (
                <TrendingUp className="w-4 h-4 text-green-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <span className={`text-sm font-medium ${data.marketTrend === "up" ? "text-green-600" : "text-red-600"}`}>
                {data.priceChange}
              </span>
            </div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Days on Market</span>
            </div>
            <p className="text-2xl font-bold">{data.daysOnMarket}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Inventory Level</p>
            <Badge variant={data.inventory === "Low" ? "destructive" : "secondary"}>
              {data.inventory}
            </Badge>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Active Listings</p>
            <p className="font-semibold">{data.activeListings}</p>
          </div>
        </div>

        {location === "philadelphia" && (
          <div className="pt-4 border-t border-border">
            <h4 className="font-semibold mb-2">Philadelphia Market Highlights</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Steady appreciation in established neighborhoods</li>
              <li>• Strong rental market supporting investors</li>
              <li>• Historic properties maintaining value</li>
              <li>• Healthcare and education sectors driving stability</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const relatedLinks = [
    {
      title: "Trends & Analysis",
      description: "Expert analysis of market trends and economic indicators affecting property values.",
      href: "/trends-analysis"
    },
    {
      title: "Blogs",
      description: "Expert insights, success stories, and guidance on real estate investment.",
      href: "/blogs"
    },
    {
      title: "Request Appraisal",
      description: "Get an accurate property valuation based on current market trends and data.",
      href: "/request"
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Real Estate Market Insights - PA",
    "description": "Latest real estate market data, trends, and analysis for Philadelphia, Pennsylvania",
    "publisher": {
      "@type": "Organization",
      "name": "GG Appraisals",
      "telephone": "(267) 632-3162",
      "email": "jordan@ggappraisals.com"
    },
    "about": {
      "@type": "Place",
      "name": "Philadelphia, Pennsylvania"
    }
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Real Estate Market Insights - Philadelphia PA"
        description="Current real estate market data and trends for Philadelphia, Pennsylvania. Expert market analysis, price forecasts, and investment insights from certified appraisers. Stay informed about property values and market conditions."
        canonical="/market-insights"
        schema={schema}
      />
      
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Market Insights" }
      ]} />

      {/* Hero Section */}
      <section 
        className="section-padding relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${marketInsightsHeroBg})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container-luxury relative z-10">
          <div className="text-center mb-12">
            <h1 className="heading-xl mb-6 text-white">Market Insights</h1>
            <p className="body-lg text-white/90 max-w-3xl mx-auto">
              Stay informed with the latest real estate market data and trends in Philadelphia, Pennsylvania. 
              Our market insights help you make informed decisions 
              about property valuations and investments.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-lg mb-4">Philadelphia Market Overview</h2>
              <p className="body-lg text-muted-foreground">
                Current real estate market statistics and key indicators for the Philadelphia metropolitan area.
              </p>
            </div>
            <MarketCard 
              title="Philadelphia, Pennsylvania" 
              data={philadelphiaData}
              location="philadelphia"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-lg mb-4">Need an Accurate Property Valuation?</h2>
            <p className="body-lg text-muted-foreground mb-8">
              Our certified appraisers provide comprehensive valuations based on current market data and trends. 
              Get your professional appraisal report with a 24-hour turnaround.
            </p>
            <a href="/request" className="btn-luxury inline-block">
              Request Appraisal
            </a>
          </div>
        </div>
      </section>

      <RelatedContent links={relatedLinks} title="Explore More Resources" />
    </div>
  );
};

export default MarketInsights;

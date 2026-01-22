import { TrendingUp, TrendingDown, Home, MapPin, DollarSign, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import marketInsightsHeroBg from "@/assets/market-insights-hero-bg.jpg";
import SEO from "@/components/SEO";
import RelatedContent from "@/components/RelatedContent";
import ExternalResources from "@/components/ExternalResources";
import InternalLink from "@/components/InternalLink";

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
      title: "Investment Blog",
      description: "Expert insights, success stories, and guidance on real estate investment.",
      href: "/blogs"
    },
    {
      title: "Education",
      description: "Learn real estate fundamentals, valuation metrics, and investment strategies.",
      href: "/education"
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
    "name": "Real Estate Market Insights & Trends - PA",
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
        title="PA Real Estate Market Data & Trends"
        description="View Philadelphia real estate statistics: median prices, days on market, inventory levels, and expert trend analysis. Make informed property decisions."
        canonical="/market-insights"
        ogImage="/og/og-market-insights.jpg"
        schema={schema}
      />

      {/* Hero Section */}
      <section 
        className="section-padding relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${marketInsightsHeroBg})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container-luxury relative z-10">
          <div className="text-center mb-12">
            <h1 className="heading-xl mb-6 text-white">Market Insights & Trends</h1>
            <p className="body-lg text-white/90 max-w-3xl mx-auto">
              Stay informed with the latest real estate market data, trends, and expert analysis for Philadelphia, Pennsylvania. 
              Our insights help you make informed decisions about property valuations and investments. For <InternalLink to="/" className="text-white underline decoration-white/50 hover:decoration-white">fast, credible appraisals</InternalLink> based on current market conditions, our certified team delivers 24-hour results.
            </p>
          </div>
        </div>
      </section>

      {/* Market Overview Section */}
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

      {/* Trends & Analysis Section */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center mb-12">
              <h2 className="heading-lg mb-4">Trends & Analysis</h2>
              <p className="body-lg text-muted-foreground">
                In-depth analysis of real estate market trends and economic indicators affecting property values.
              </p>
            </div>

            {/* Philadelphia Market Trends */}
            <Card className="border-0 bg-background shadow-elegant">
              <CardHeader>
                <CardTitle className="heading-md flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  Philadelphia Market Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-4 bg-luxury-cream rounded-sm">
                    <span className="text-sm font-medium">Price Growth (YoY)</span>
                    <span className="font-semibold text-green-600">+4.5%</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-luxury-cream rounded-sm">
                    <span className="text-sm font-medium">Population Growth</span>
                    <span className="font-semibold">+0.8%</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-luxury-cream rounded-sm">
                    <span className="text-sm font-medium">Job Market Growth</span>
                    <span className="font-semibold text-green-600">+2.1%</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-luxury-cream rounded-sm">
                    <span className="text-sm font-medium">New Construction Permits</span>
                    <span className="font-semibold">+12%</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-luxury-cream rounded-sm">
                    <span className="text-sm font-medium">Market Stability</span>
                    <span className="font-semibold text-green-600">High</span>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="heading-sm mb-4">Market Analysis</h3>
                  <div className="space-y-4 body-elegant text-muted-foreground">
                    <p>
                      The Philadelphia real estate market continues to demonstrate resilience and steady growth. 
                      Year-over-year price appreciation of 4.5% reflects sustained demand and limited inventory, 
                      particularly in desirable neighborhoods like Rittenhouse Square, Old City, and Fishtown.
                    </p>
                    <p>
                      Population growth, while modest at 0.8%, is concentrated in key demographics driving housing demand. 
                      Young professionals and families are increasingly attracted to Philadelphia's combination of urban 
                      amenities, historic charm, and relative affordability compared to nearby metros like New York and Washington DC.
                    </p>
                    <p>
                      Job market growth of 2.1% surpasses the national average, bolstered by healthcare, education, 
                      and technology sectors. This economic expansion supports housing demand and underpins market stability.
                    </p>
                    <p>
                      The 12% increase in new construction permits signals developer confidence but remains insufficient 
                      to significantly impact the inventory shortage. This supply-demand imbalance continues to support 
                      property values and creates opportunities for strategic investors.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Investment Outlook */}
            <Card className="border-0 bg-background shadow-elegant">
              <CardHeader>
                <CardTitle className="heading-md">Investment Outlook</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 body-elegant text-muted-foreground">
                <p>
                  <strong className="text-foreground">Short-term (1-2 years):</strong> Continued moderate appreciation 
                  expected as inventory constraints persist. Best opportunities exist in emerging neighborhoods experiencing 
                  revitalization and infrastructure improvements.
                </p>
                <p>
                  <strong className="text-foreground">Medium-term (3-5 years):</strong> Market fundamentals remain strong 
                  with Philadelphia's affordability advantage attracting both residents and investors. Multi-family properties 
                  and value-add opportunities should outperform.
                </p>
                <p>
                  <strong className="text-foreground">Long-term (5+ years):</strong> Philadelphia's position as a major 
                  East Coast city with strong institutional anchors (universities, hospitals, government) provides long-term 
                  stability. Demographic trends favor continued urban growth and housing demand.
                </p>
              </CardContent>
            </Card>

            {/* Risk Factors */}
            <Card className="border-0 bg-background shadow-elegant">
              <CardHeader>
                <CardTitle className="heading-md">Key Risk Factors to Monitor</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 body-elegant text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Interest Rate Changes:</strong> Mortgage rate fluctuations 
                    can impact affordability and buyer demand</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Property Tax Policy:</strong> Changes in assessment practices 
                    or tax rates could affect property values</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Economic Shifts:</strong> Local employment trends and business 
                    relocations can impact market dynamics</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">New Supply:</strong> Large-scale development projects could 
                    alter neighborhood supply-demand balance</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <ExternalResources />

      <RelatedContent links={relatedLinks} title="Explore More Resources" />
    </div>
  );
};

export default MarketInsights;

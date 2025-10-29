import { TrendingUp, TrendingDown, Home, MapPin, DollarSign, Calendar, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import marketInsightsHeroBg from "@/assets/market-insights-hero-bg.jpg";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";

const MarketInsights = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Phoenix Market Outlook: Strong Growth Expected Through 2024",
      excerpt: "Comprehensive analysis of Phoenix real estate trends, population growth drivers, and investment opportunities in the Arizona market.",
      content: "The Phoenix real estate market continues to show remarkable resilience and growth potential. With strong job market expansion in the tech sector and continued population influx from other states, we expect sustained demand through 2024. Key factors include limited housing inventory, new construction permits increasing by 15%, and corporate relocations driving high-end property demand...",
      date: "December 15, 2024",
      readTime: "8 min read",
      author: "Market Analysis Team",
      featured: true,
      image: "/api/placeholder/600/400"
    },
    {
      id: 2,
      title: "Philadelphia Investment Properties: Historic Neighborhoods Show Strong Returns",
      excerpt: "Analysis of rental yields and appreciation rates in Philadelphia's most sought-after historic districts.",
      content: "Philadelphia's historic neighborhoods continue to attract both local and out-of-state investors, with properties in areas like Rittenhouse Square and Society Hill showing consistent 6-8% annual appreciation...",
      date: "December 10, 2024",
      readTime: "6 min read",
      author: "Investment Research Team",
      featured: false,
      image: "/api/placeholder/400/300"
    },
    {
      id: 3,
      title: "Interest Rate Impact: What Rising Rates Mean for Real Estate Investments",
      excerpt: "Expert analysis on how changing interest rates affect property valuations and investment strategies in today's market.",
      content: "As interest rates continue to fluctuate, real estate investors must adapt their strategies to maintain profitability. Recent data shows that while higher rates initially slow market activity, they also create opportunities for cash buyers and long-term investors...",
      date: "December 8, 2024",
      readTime: "7 min read",
      author: "Financial Analysis Team",
      featured: false,
      image: "/api/placeholder/400/300"
    },
    {
      id: 4,
      title: "Home Appraisal Process: What Every Homeowner Should Know",
      excerpt: "Complete guide to residential appraisals, from preparation to understanding your appraisal report and factors that affect home value.",
      content: "Understanding the home appraisal process is crucial for homeowners, whether you're buying, selling, refinancing, or simply curious about your property's value...",
      date: "December 5, 2024",
      readTime: "7 min read",
      author: "Residential Appraisal Team",
      featured: false,
      image: "/api/placeholder/400/300"
    },
    {
      id: 5,
      title: "First-Time Buyer Programs: Navigating Government Assistance in 2024",
      excerpt: "Complete guide to federal and state programs helping first-time homebuyers enter the market.",
      content: "First-time homebuyer programs continue to evolve, with new initiatives launched in 2024 to help address affordability concerns. From down payment assistance to favorable loan terms, these programs are making homeownership more accessible...",
      date: "December 3, 2024",
      readTime: "5 min read",
      author: "Policy Research Team",
      featured: false,
      image: "/api/placeholder/400/300"
    },
    {
      id: 6,
      title: "Luxury Market Insights: High-End Properties Maintain Resilience",
      excerpt: "Analysis of the luxury real estate segment and why premium properties continue to attract investors.",
      content: "The luxury real estate market has shown remarkable resilience despite economic uncertainties. Properties above the $1 million threshold continue to see strong demand, particularly from international buyers and high-net-worth individuals seeking tangible assets...",
      date: "November 30, 2024",
      readTime: "8 min read",
      author: "Luxury Market Team",
      featured: false,
      image: "/api/placeholder/400/300"
    }
  ];
  const phoenixData = {
    medianPrice: "$485,000",
    priceChange: "+8.2%",
    daysOnMarket: "45 days",
    marketTrend: "up",
    inventory: "Low",
    activeListings: "12,450"
  };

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

        {location === "phoenix" && (
          <div className="pt-4 border-t border-border">
            <h4 className="font-semibold mb-2">Phoenix Market Highlights</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Strong population growth driving demand</li>
              <li>• Tech industry expansion boosting employment</li>
              <li>• Limited new construction vs. demand</li>
              <li>• Popular with remote workers and retirees</li>
            </ul>
          </div>
        )}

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
      title: "Our Services",
      description: "Discover how our professional appraisal services can help you make informed real estate decisions.",
      href: "/services"
    },
    {
      title: "Request Appraisal",
      description: "Get an accurate property valuation based on current market trends and data.",
      href: "/request"
    },
    {
      title: "About Us",
      description: "Learn about our team of licensed appraisers and their expertise in PA and AZ markets.",
      href: "/about"
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Real Estate Market Insights - PA & AZ",
    "description": "Latest real estate market data, trends, and analysis for Phoenix, Arizona and Philadelphia, Pennsylvania",
    "publisher": {
      "@type": "Organization",
      "name": "GG Appraisals",
      "telephone": "(267) 632-3162",
      "email": "jordan@ggappraisals.com"
    },
    "about": [
      {
        "@type": "Place",
        "name": "Phoenix, Arizona"
      },
      {
        "@type": "Place",
        "name": "Philadelphia, Pennsylvania"
      }
    ]
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Real Estate Market Insights - Phoenix AZ & Philadelphia PA"
        description="Current real estate market data and trends for Phoenix, Arizona and Philadelphia, Pennsylvania. Expert market analysis, price forecasts, and investment insights from certified appraisers. Stay informed about property values and market conditions."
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
              Stay informed with the latest real estate market data and trends in Phoenix, Arizona 
              and Philadelphia, Pennsylvania. Our market insights help you make informed decisions 
              about property valuations and investments.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="overview">Market Overview</TabsTrigger>
              <TabsTrigger value="trends">Trends & Analysis</TabsTrigger>
              <TabsTrigger value="forecast">Forecast</TabsTrigger>
              <TabsTrigger value="blog">Blog Posts</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <MarketCard 
                  title="Phoenix, Arizona"
                  data={phoenixData}
                  location="phoenix"
                />
                <MarketCard 
                  title="Philadelphia, Pennsylvania" 
                  data={philadelphiaData}
                  location="philadelphia"
                />
              </div>
            </TabsContent>

            <TabsContent value="trends">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-0 bg-background shadow-elegant">
                  <CardHeader>
                    <CardTitle className="heading-md">Phoenix Market Trends</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Price Growth (YoY)</span>
                        <span className="font-semibold text-green-600">+8.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Population Growth</span>
                        <span className="font-semibold">+2.1%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Job Market Growth</span>
                        <span className="font-semibold text-green-600">+3.4%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">New Construction</span>
                        <span className="font-semibold text-orange-600">Below Demand</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-background shadow-elegant">
                  <CardHeader>
                    <CardTitle className="heading-md">Philadelphia Market Trends</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Price Growth (YoY)</span>
                        <span className="font-semibold text-green-600">+4.5%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Population Growth</span>
                        <span className="font-semibold">+0.8%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Job Market Growth</span>
                        <span className="font-semibold">+1.9%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Market Stability</span>
                        <span className="font-semibold text-green-600">High</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="forecast">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-0 bg-background shadow-elegant">
                  <CardHeader>
                    <CardTitle className="heading-md">Phoenix Forecast (Next 12 Months)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="p-4 bg-luxury-cream rounded-sm">
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          Expected Price Growth: 5-7%
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Continued population influx and limited inventory expected to drive moderate price appreciation.
                        </p>
                      </div>
                      <div className="space-y-2">
                        <h5 className="font-medium">Key Factors:</h5>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Tech sector expansion continuing</li>
                          <li>• New construction permits increasing</li>
                          <li>• Interest rate sensitivity moderate</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-background shadow-elegant">
                  <CardHeader>
                    <CardTitle className="heading-md">Philadelphia Forecast (Next 12 Months)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="p-4 bg-luxury-cream rounded-sm">
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          Expected Price Growth: 3-5%
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Steady, sustainable growth expected with strong fundamentals supporting the market.
                        </p>
                      </div>
                      <div className="space-y-2">
                        <h5 className="font-medium">Key Factors:</h5>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Healthcare sector stability</li>
                          <li>• University presence supporting demand</li>
                          <li>• Historic neighborhood appreciation</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="blog">
              <div className="space-y-8">
                <div className="text-center mb-12">
                  <h2 className="heading-lg mb-4">Market Insights & Resources</h2>
                  <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
                    Stay informed with the latest insights, success stories, and expert guidance on 
                    your real estate investment journey.
                  </p>
                </div>

                {/* Featured Post */}
                {blogPosts.find(post => post.featured) && (
                  <div className="mb-12">
                    {(() => {
                      const featuredPost = blogPosts.find(post => post.featured);
                      return (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                          <div className="relative h-96 rounded-sm overflow-hidden">
                            <img 
                              src={featuredPost?.image} 
                              alt={featuredPost?.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-4">
                            <Badge variant="secondary" className="text-xs font-medium">
                              Featured Post
                            </Badge>
                            <h3 className="heading-lg">{featuredPost?.title}</h3>
                            <p className="body-elegant text-muted-foreground">
                              {featuredPost?.excerpt}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>{featuredPost?.date}</span>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{featuredPost?.readTime}</span>
                              </div>
                            </div>
                            <Link to={`/blog/${featuredPost?.id}`}>
                              <Button variant="outline" className="group">
                                Read More
                                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* Other Posts */}
                <div className="space-y-6">
                  <h3 className="heading-md">Latest Posts</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {blogPosts.filter(post => !post.featured).map((post) => (
                      <Card key={post.id} className="border-0 bg-background shadow-elegant group hover:shadow-xl transition-shadow">
                        <div className="relative h-48 overflow-hidden rounded-t-sm">
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <CardContent className="p-6 space-y-4">
                          <h4 className="heading-sm group-hover:text-primary transition-colors">
                            {post.title}
                          </h4>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{post.date}</span>
                              <span>•</span>
                              <span>{post.readTime}</span>
                            </div>
                            <Link to={`/blog/${post.id}`}>
                              <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark">
                                Read More <ArrowRight className="w-3 h-3 ml-1" />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-12 text-center bg-background p-8 rounded-sm shadow-elegant">
            <h3 className="heading-md mb-4">Need Professional Market Analysis?</h3>
            <p className="body-elegant mb-6 max-w-2xl mx-auto">
              Our licensed appraisers provide detailed market analysis and comparative market analysis (CMA) 
              reports tailored to your specific property and investment goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-luxury">Contact Our Team</a>
              <a href="/request" className="btn-luxury-outline">Request Analysis</a>
            </div>
          </div>
        </div>
      </section>

      <RelatedContent links={relatedLinks} title="Learn More" />

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-luxury text-center">
          <h2 className="heading-lg mb-6">Need a Professional Appraisal?</h2>
          <p className="body-lg mb-8 max-w-2xl mx-auto opacity-90">
            Get expert property valuation insights backed by current market data 
            and years of experience.
          </p>
          <Link to="/request">
            <Button className="btn-luxury-outline text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Request Appraisal
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default MarketInsights;
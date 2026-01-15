import { Link, NavLink } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";
import ExternalResources from "@/components/ExternalResources";
import articlePlaceholder from "@/assets/article-placeholder.jpg";
import helocHeroImage from "@/assets/heloc-hero-home.jpg";
import taxAppealsHero from "@/assets/tax-appeals-hero-bg.jpg";

const Articles = () => {
  // Article Schema:
  // - imageUrl: Supports Unsplash URLs, uploaded images, or stock photo URLs
  // - slug: Generated from title for SEO-friendly URLs
  //   Examples:
  //   1. Unsplash: "https://images.unsplash.com/photo-123456?w=1200&h=600"
  //   2. Imported image: helocHeroImage (from @/assets/filename.jpg)
  //   3. Default placeholder: articlePlaceholder
  const articles = [
    {
      id: 1,
      slug: "understanding-property-valuations-in-pennsylvania",
      title: "Understanding Property Valuations in Pennsylvania",
      excerpt: "Learn the key factors that influence residential property valuations in PA and how professional appraisals provide accurate market values.",
      date: "March 15, 2024",
      category: "Valuations",
      readTime: "5 min read",
      imageUrl: articlePlaceholder // Can be replaced with Unsplash URL or custom image
    },
    {
      id: 2,
      slug: "when-do-you-need-a-home-appraisal",
      title: "When Do You Need a Home Appraisal?",
      excerpt: "Discover the common scenarios requiring a professional home appraisal, from refinancing to estate planning.",
      date: "March 10, 2024",
      category: "Homeowners",
      readTime: "4 min read",
      imageUrl: articlePlaceholder // Can be replaced with Unsplash URL or custom image
    },
    {
      id: 3,
      slug: "the-appraisal-process-what-to-expect",
      title: "The Appraisal Process: What to Expect",
      excerpt: "A comprehensive guide to the residential appraisal process, from initial contact to final report delivery.",
      date: "March 5, 2024",
      category: "Process",
      readTime: "6 min read",
      imageUrl: articlePlaceholder // Can be replaced with Unsplash URL or custom image
    },
    {
      id: 4,
      slug: "common-appraisal-myths-debunked",
      title: "Common Appraisal Myths Debunked",
      excerpt: "Separating fact from fiction about property appraisals and understanding what really affects your home's value.",
      date: "February 28, 2024",
      category: "Education",
      readTime: "5 min read",
      imageUrl: articlePlaceholder // Can be replaced with Unsplash URL or custom image
    },
    {
      id: 5,
      slug: "preparing-your-home-for-an-appraisal",
      title: "Preparing Your Home for an Appraisal",
      excerpt: "Simple steps homeowners can take to ensure their property is ready for a professional appraisal inspection.",
      date: "February 20, 2024",
      category: "Homeowners",
      readTime: "4 min read",
      imageUrl: articlePlaceholder // Can be replaced with Unsplash URL or custom image
    },
    {
      id: 6,
      slug: "how-location-impacts-property-value",
      title: "How Location Impacts Property Value",
      excerpt: "Understanding the critical role of location in property valuations and what makes Pennsylvania neighborhoods desirable.",
      date: "February 15, 2024",
      category: "Valuations",
      readTime: "5 min read",
      imageUrl: articlePlaceholder // Can be replaced with Unsplash URL or custom image
    },
    {
      id: 7,
      slug: "getting-heloc-with-bad-credit",
      title: "Getting a HELOC with bad credit",
      excerpt: "Learn the requirements, strategies, and alternatives for securing a Home Equity Line of Credit even with a low credit score.",
      date: "November 24, 2025",
      category: "Financing",
      readTime: "8 min read",
      imageUrl: helocHeroImage // Custom hero image for this article
    },
    {
      id: 8,
      slug: "everything-you-need-to-know-about-property-taxes",
      title: "Everything You Need to Know About Property Taxes",
      excerpt: "Comprehensive guide to understanding, appealing, and reducing your property taxes with expert insights on exemptions, assessments, and tax-saving strategies.",
      date: "November 25, 2025",
      category: "Tax Appeals",
      readTime: "12 min read",
      imageUrl: taxAppealsHero
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Articles - GG Appraisals",
    "description": "Educational articles about residential property appraisals, valuations, and real estate insights in Pennsylvania.",
    "url": "https://www.ggappraisals.com/articles",
    "publisher": {
      "@type": "LocalBusiness",
      "name": "GG Appraisals",
      "telephone": "(267) 632-3162",
      "email": ["jordan@ggappraisals.com", "jordancchaplin@gmail.com"]
    }
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Home Appraisal Articles & Guides"
        description="Explore articles on property valuations, HELOCs, tax appeals, and the appraisal process. Written by licensed PA appraisers with real-world insights."
        canonical="/articles"
        ogImage="/og/og-articles.jpg"
        schema={schema}
      />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Articles", href: "/articles" }
        ]}
      />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-xl mb-6">Appraisal Articles</h1>
            <p className="body-lg text-muted-foreground">
              Educational content about residential property appraisals, valuations, and the appraisal process in Pennsylvania.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-luxury">
        <div className="container-luxury">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Card key={article.id} className="card-luxury group hover:shadow-lg transition-all duration-300 overflow-hidden">
                {/* Article Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={article.imageUrl} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 text-xs font-semibold text-white bg-primary/90 backdrop-blur-sm uppercase tracking-wider rounded-sm">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">{article.readTime}</span>
                  </div>
                  <CardTitle className="heading-sm group-hover:text-primary transition-colors">
                    {article.title}
                  </CardTitle>
                  <CardDescription className="body-base">
                    {article.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar size={16} />
                      <span>{article.date}</span>
                    </div>
                    <Link to={`/articles/${article.slug}`}>
                      <Button variant="ghost" size="sm" className="group-hover:text-primary">
                        Read More
                        <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ExternalResources />

      <RelatedContent
        title="Explore More Resources"
        links={[
          {
            title: "Education Center",
            description: "Learn real estate fundamentals, valuation metrics, and investment strategies through our comprehensive guides.",
            href: "/education"
          },
          {
            title: "Market Insights",
            description: "Stay informed with the latest real estate market data and trends for Philadelphia and Pennsylvania.",
            href: "/market-insights"
          },
          {
            title: "Request Appraisal",
            description: "Ready to get started? Request a professional property appraisal with fast 24-48 hour turnaround.",
            href: "/request"
          }
        ]}
      />
    </div>
  );
};

export default Articles;

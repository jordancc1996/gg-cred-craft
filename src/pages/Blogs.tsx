import { Clock, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import marketInsightsHeroBg from "@/assets/market-insights-hero-bg.jpg";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";
import InternalLink from "@/components/InternalLink";
import ExternalResources from "@/components/ExternalResources";
import { investmentBlogPosts } from "@/data/investmentBlogData";

const Blogs = () => {
  const blogPosts = investmentBlogPosts;

  const relatedLinks = [
    {
      title: "Market Insights",
      description: "Current real estate market data and statistics for Philadelphia, Pennsylvania.",
      href: "/market-insights"
    },
    {
      title: "Trends & Analysis",
      description: "Expert analysis of market trends and economic indicators affecting property values.",
      href: "/trends-analysis"
    },
    {
      title: "Appraisal Articles",
      description: "Educational articles about property appraisals and real estate valuations.",
      href: "/articles"
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Real Estate Investment Blog - GG Appraisals",
    "description": "Expert insights, market analysis, and investment guidance for real estate investors in Pennsylvania",
    "publisher": {
      "@type": "Organization",
      "name": "GG Appraisals",
      "telephone": "(267) 632-3162",
      "email": "jordan@ggappraisals.com"
    }
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Real Estate Investment Blog - Philadelphia PA"
        description="Expert insights, success stories, and guidance on real estate investment in Philadelphia, Pennsylvania. Stay informed with market analysis, investment strategies, and professional advice from certified appraisers."
        canonical="/blogs"
        schema={schema}
      />
      
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Blogs" }
      ]} />

      {/* Hero Section */}
      <section 
        className="section-padding relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${marketInsightsHeroBg})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container-luxury relative z-10">
          <div className="text-center mb-12">
            <h1 className="heading-xl mb-6 text-white">Real Estate Investment Blog</h1>
            <p className="body-lg text-white/90 max-w-3xl mx-auto">
              Stay informed with the latest insights, success stories, and expert guidance on 
              your real estate investment journey in Philadelphia and throughout Pennsylvania. Need <InternalLink to="/" className="text-white underline decoration-white/50 hover:decoration-white">professional residential property valuations</InternalLink>? We deliver accurate appraisals with 24-hour turnaround.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">
          <div className="space-y-8">
            {/* Featured Post */}
            {blogPosts.find(post => post.featured) && (
              <div className="mb-12">
                {(() => {
                  const featuredPost = blogPosts.find(post => post.featured);
                  return (
                    <Card className="border-0 bg-background shadow-elegant overflow-hidden">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                        <div className="relative h-96 lg:h-auto">
                          <img 
                            src={featuredPost?.image} 
                            alt={featuredPost?.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-8 lg:p-12 flex flex-col justify-center space-y-6">
                          <Badge variant="secondary" className="text-xs font-medium w-fit">
                            Featured Post
                          </Badge>
                          <h2 className="heading-lg">{featuredPost?.title}</h2>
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
                    </Card>
                  );
                })()}
              </div>
            )}

            {/* Other Posts */}
            <div className="space-y-6">
              <h2 className="heading-lg">Latest Posts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogPosts.filter(post => !post.featured).map((post) => (
                  <Card key={post.id} className="border-0 bg-background shadow-elegant group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="relative h-48 overflow-hidden rounded-t-sm">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="heading-sm group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="body-elegant text-muted-foreground line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{post.date}</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <Link to={`/blog/${post.id}`}>
                        <Button variant="ghost" className="group/btn p-0 h-auto">
                          Read More
                          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExternalResources />

      <RelatedContent links={relatedLinks} title="Explore More Resources" />
    </div>
  );
};

export default Blogs;

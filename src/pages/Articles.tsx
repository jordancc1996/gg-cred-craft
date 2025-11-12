import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";

const Articles = () => {
  const articles = [
    {
      id: 1,
      title: "Understanding Property Valuations in Pennsylvania",
      excerpt: "Learn the key factors that influence residential property valuations in PA and how professional appraisals provide accurate market values.",
      date: "March 15, 2024",
      category: "Valuations",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "When Do You Need a Home Appraisal?",
      excerpt: "Discover the common scenarios requiring a professional home appraisal, from refinancing to estate planning.",
      date: "March 10, 2024",
      category: "Homeowners",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "The Appraisal Process: What to Expect",
      excerpt: "A comprehensive guide to the residential appraisal process, from initial contact to final report delivery.",
      date: "March 5, 2024",
      category: "Process",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Common Appraisal Myths Debunked",
      excerpt: "Separating fact from fiction about property appraisals and understanding what really affects your home's value.",
      date: "February 28, 2024",
      category: "Education",
      readTime: "5 min read"
    },
    {
      id: 5,
      title: "Preparing Your Home for an Appraisal",
      excerpt: "Simple steps homeowners can take to ensure their property is ready for a professional appraisal inspection.",
      date: "February 20, 2024",
      category: "Homeowners",
      readTime: "4 min read"
    },
    {
      id: 6,
      title: "How Location Impacts Property Value",
      excerpt: "Understanding the critical role of location in property valuations and what makes Pennsylvania neighborhoods desirable.",
      date: "February 15, 2024",
      category: "Valuations",
      readTime: "5 min read"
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
        title="Articles - Property Appraisal Insights | GG Appraisals"
        description="Read educational articles about residential property appraisals, home valuations, and real estate insights from licensed Pennsylvania appraisers."
        canonical="/articles"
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
            <h1 className="heading-xl mb-6">Appraisal Articles & Insights</h1>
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
              <Card key={article.id} className="card-luxury group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      {article.category}
                    </span>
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
                    <Link to={`/blog/${article.id}`}>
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

      {/* CTA Section */}
      <section className="section-luxury bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-lg mb-6">Need a Professional Appraisal?</h2>
            <p className="body-lg text-muted-foreground mb-8">
              Get accurate property valuations from licensed Pennsylvania appraisers with 24-hour turnaround time.
            </p>
            <Link to="/request">
              <Button size="lg" className="btn-luxury">
                Request an Appraisal
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Articles;

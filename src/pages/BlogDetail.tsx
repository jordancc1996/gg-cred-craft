import { useMemo } from "react";
import { Link, Navigate, useParams, useLocation } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";
import ExternalResources from "@/components/ExternalResources";
import ShareButtons from "@/components/ShareButtons";
import { investmentBlogPosts } from "@/data/investmentBlogData";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";
import InternalLink from "@/components/InternalLink";

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

  const post = useMemo(() => {
    const numericId = Number(id);
    if (!Number.isFinite(numericId)) return undefined;
    return investmentBlogPosts.find((p) => p.id === numericId);
  }, [id]);

  if (!post) return <Navigate to="/blogs" replace />;

  const canonicalUrl = `https://www.ggappraisals.com/blog/${post.id}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "GG Appraisals",
    },
  };

  return (
    <article>
      <SEO
        title={post.title}
        description={post.excerpt}
        canonical={`/blog/${post.id}`}
        schema={schema}
      />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blogs", href: "/blogs" },
          { label: post.title },
        ]}
      />

      <section className="section-padding">
        <div className="container-luxury max-w-4xl">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <header className="space-y-5">
            <h1 className="heading-hero">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </span>
            </div>
          </header>

          <div className="mt-8 bg-card border border-border/50 rounded-lg p-8 shadow-sm">
            <p className="text-lg leading-relaxed text-foreground m-0">{post.content}</p>
          </div>

          {/* Share Buttons */}
          <ShareButtons
            url={canonicalUrl}
            title={post.title}
            excerpt={post.excerpt}
          />

          <div className="mt-12 p-6 bg-primary/5 rounded-lg border border-primary/20">
            <h2 className="text-xl font-bold mb-2">Need a valuation for your next deal?</h2>
            <p className="text-muted-foreground mb-4">
              Get a fast, credible appraisal to support underwriting, refinancing, or an acquisition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/request"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-medium"
              >
                Request Appraisal
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors font-medium"
              >
                Contact Us
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              See our <InternalLink to="/market-insights">Market Insights</InternalLink> and
              <span className="mx-1" />
              <InternalLink to="/trends-analysis">Trends & Analysis</InternalLink> for additional context.
            </p>
          </div>
        </div>
      </section>

      <ExternalResources title="Industry & Market Resources" />

      <RelatedContent
        title="You Might Also Like"
        links={[
          {
            title: "Market Insights",
            description:
              "Current market data and indicators for Philadelphia and Pennsylvania.",
            href: "/market-insights",
          },
          {
            title: "Trends & Analysis",
            description:
              "Expert analysis of market trends and economic indicators affecting values.",
            href: "/trends-analysis",
          },
          {
            title: "Appraisal Articles",
            description:
              "Educational articles about appraisals, valuations, and the appraisal process.",
            href: "/articles",
          },
        ]}
      />
    </article>
  );
};

export default BlogDetail;

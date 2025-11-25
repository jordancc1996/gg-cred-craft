import { useParams, Link, Navigate } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { faqData } from "@/data/faqData";
import { ArrowLeft } from "lucide-react";
import RelatedContent from "@/components/RelatedContent";

const FAQDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const faq = faqData.find(f => f.slug === slug);

  if (!faq) {
    return <Navigate to="/faq" replace />;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": {
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }
  };

  // Get related FAQs from the same category
  const relatedFAQs = faqData
    .filter(f => f.category === faq.category && f.id !== faq.id)
    .slice(0, 3);

  return (
    <>
      <SEO
        title={faq.question}
        description={faq.answer.substring(0, 155) + "..."}
        canonical={`/faq/${faq.slug}`}
        schema={schema}
      />
      
      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "FAQ", href: "/faq" },
            { label: faq.question, href: `/faq/${faq.slug}` }
          ]}
        />
        
        <section className="section-padding">
          <div className="container-luxury max-w-4xl">
            <Link 
              to="/faq" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to FAQs
            </Link>

            {faq.category && (
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  {faq.category}
                </span>
              </div>
            )}

            <h1 className="heading-hero mb-8">{faq.question}</h1>
            
            <div className="prose prose-lg max-w-none">
              <div className="bg-card border border-border/50 rounded-lg p-8 shadow-sm">
                <p className="text-lg leading-relaxed text-foreground m-0">
                  {faq.answer}
                </p>
              </div>
            </div>

            {relatedFAQs.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold mb-6">Related Questions</h2>
                <div className="space-y-4">
                  {relatedFAQs.map((relatedFaq) => (
                    <Link
                      key={relatedFaq.id}
                      to={`/faq/${relatedFaq.slug}`}
                      className="block p-6 bg-card border border-border/50 rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                    >
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                        {relatedFaq.question}
                      </h3>
                      <p className="text-muted-foreground line-clamp-2">
                        {relatedFaq.answer}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-12 p-6 bg-primary/5 rounded-lg border border-primary/20">
              <h2 className="text-xl font-bold mb-2">Still have questions?</h2>
              <p className="text-muted-foreground mb-4">
                Contact us for personalized assistance with your appraisal needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:267-632-3162"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-medium"
                >
                  Call 267-632-3162
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors font-medium"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>

        <RelatedContent 
          links={[
            {
              title: "Understanding Residential Appraisals",
              description: "Learn about the appraisal process, what appraisers look for, and how property values are determined.",
              href: "/education"
            },
            {
              title: "Property Tax Appeals",
              description: "Discover how accurate appraisals can support your property tax appeal and potentially lower your assessment.",
              href: "/tax-appeals"
            },
            {
              title: "Market Insights",
              description: "Stay informed about real estate trends and market conditions in Pennsylvania and Arizona.",
              href: "/market-insights"
            }
          ]}
        />
      </article>
    </>
  );
};

export default FAQDetail;

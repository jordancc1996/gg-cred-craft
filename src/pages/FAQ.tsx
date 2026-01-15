import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";
import { Link, NavLink } from "react-router-dom";
import { faqData } from "@/data/faqData";
import { ChevronRight } from "lucide-react";

const FAQ = () => {
  // Group FAQs by category
  const groupedFAQs = faqData.reduce((acc, faq) => {
    const category = faq.category || "General";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(faq);
    return acc;
  }, {} as Record<string, typeof faqData>);

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.ggappraisals.com/faq#webpage",
    "name": "Frequently Asked Questions - GG Appraisals",
    "description": "Find answers to common questions about residential appraisals, our service areas, turnaround times, pricing, and more.",
    "url": "https://www.ggappraisals.com/faq",
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://www.ggappraisals.com/#website",
      "name": "GG Appraisals",
      "url": "https://www.ggappraisals.com"
    },
    "mainEntity": faqData.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <SEO
        title="Appraisal FAQs - Common Questions Answered"
        description="Find answers to common questions about residential appraisals, our service areas, turnaround times, pricing, and more. GG Appraisals provides fast, accurate property valuations in Pennsylvania and Arizona."
        canonical="/faq"
        schema={schema}
      />
      
      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "FAQ", href: "/faq" }
          ]}
        />
        
        <section className="section-padding bg-gradient-to-b from-background to-muted/20">
          <div className="container-luxury max-w-4xl">
            <div className="text-center mb-12">
              <h1 className="heading-hero mb-4">Frequently Asked Questions</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get answers to the most common questions about our residential appraisal services, 
                process, and expertise.
              </p>
            </div>

            <div className="space-y-8">
              {Object.entries(groupedFAQs).map(([category, faqs]) => (
                <div key={category} className="bg-card rounded-lg shadow-sm border border-border/50 p-6">
                  <h2 className="text-2xl font-bold mb-6 text-foreground border-b border-border/50 pb-3">
                    {category}
                  </h2>
                  <ul className="space-y-4">
                    {faqs.map((faq) => (
                      <li key={faq.id}>
                        <Link
                          to={`/faq/${faq.slug}`}
                          className="group flex items-start gap-3 p-4 rounded-md hover:bg-muted/50 transition-colors"
                        >
                          <ChevronRight className="w-5 h-5 text-primary mt-0.5 group-hover:translate-x-1 transition-transform" />
                          <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                            {faq.question}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-primary/5 rounded-lg border border-primary/20">
              <h2 className="text-xl font-bold mb-2">Didn't find your answer?</h2>
              <p className="text-muted-foreground mb-4">
                We're here to help! Contact us directly for personalized assistance.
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
          title="Learn More"
          links={[
            {
              title: "Our Services",
              description: "Explore our comprehensive appraisal services including residential, divorce, and estate valuations.",
              href: "/appraisals"
            },
            {
              title: "Articles",
              description: "In-depth educational articles about property valuations and the appraisal process.",
              href: "/articles"
            },
            {
              title: "About Us",
              description: "Learn about our team of licensed appraisers and our commitment to accuracy and service.",
              href: "/about"
            }
          ]}
        />
      </article>
    </>
  );
};

export default FAQ;

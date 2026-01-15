import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface EducationDetailPageProps {
  title: string;
  description: string;
  content: ReactNode;
  /** Optional: provide explicit canonical if different from current route */
  canonical?: string;
  /** Optional: provide custom OG image */
  ogImage?: string;
}

const EducationDetailPage = ({ title, description, content, canonical, ogImage }: EducationDetailPageProps) => {
  const location = useLocation();
  const canonicalUrl = canonical || location.pathname;

  return (
    <>
      <SEO
        title={title}
        description={description}
        canonical={canonicalUrl}
        ogImage={ogImage}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Education", href: "/education" },
            { label: title }
          ]}
        />
        <section className="section-padding">
          <div className="container-luxury max-w-4xl">
            <Link 
              to="/education" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Education
            </Link>
            <h1 className="heading-hero mb-8">{title}</h1>
            <div className="space-y-6 body-text">
              {content}
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default EducationDetailPage;

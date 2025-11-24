import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface EducationDetailPageProps {
  title: string;
  description: string;
  content: ReactNode;
}

const EducationDetailPage = ({ title, description, content }: EducationDetailPageProps) => {
  return (
    <>
      <SEO
        title={title}
        description={description}
        canonical={`/education/${title.toLowerCase().replace(/\s+/g, '-')}`}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Education", href: "/education" },
            { label: title, href: `/education/${title.toLowerCase().replace(/\s+/g, '-')}` }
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

import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { ReactNode } from "react";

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

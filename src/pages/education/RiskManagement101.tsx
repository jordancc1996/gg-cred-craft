import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import InternalLink from "@/components/InternalLink";

const RiskManagement101 = () => {
  return (
    <>
      <SEO
        title="Real Estate Risk Management 101 - Investment Guide | GG Appraisals"
        description="Learn essential risk management strategies for residential real estate. Identify market, financial, and property condition risks before buying in Pennsylvania."
        canonical="/education/risk-management-101"
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Education", href: "/education" },
            { label: "Risk Management 101", href: "/education/risk-management-101" }
          ]}
        />
        <section className="section-padding">
          <div className="container-luxury max-w-4xl">
            <h1 className="heading-hero mb-8">Risk Management 101</h1>
            <div className="space-y-6 body-text">
              <p>Comprehensive educational content about identifying, assessing, and mitigating risks in residential real estate transactions including market risks, financial risks, property condition risks, and legal considerations specific to Pennsylvania properties. <InternalLink to="/">Professional residential property valuations</InternalLink> from certified appraisers provide critical risk assessment data for informed decision-making.</p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default RiskManagement101;

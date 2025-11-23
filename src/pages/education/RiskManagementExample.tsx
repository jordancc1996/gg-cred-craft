import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";

const RiskManagementExample = () => {
  return (
    <>
      <SEO
        title="Risk Management Example"
        description="Real-world case studies demonstrating effective risk management strategies in residential real estate."
        canonical="/education/risk-management-example"
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Education", href: "/education" },
            { label: "Risk Management Example", href: "/education/risk-management-example" }
          ]}
        />
        <section className="section-padding">
          <div className="container-luxury max-w-4xl">
            <h1 className="heading-hero mb-8">Risk Management Example</h1>
            <div className="space-y-6 body-text">
              <p>Practical examples and case studies showing how to apply risk management principles to real Pennsylvania property transactions, including due diligence checklists and decision frameworks.</p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default RiskManagementExample;

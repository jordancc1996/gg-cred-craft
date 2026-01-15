import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import InternalLink from "@/components/InternalLink";

const SiteVisit = () => {
  return (
    <>
      <SEO
        title="Property Site Visit & Inspection Checklist"
        description="Use this inspection checklist when visiting properties. Evaluate structural elements, HVAC, plumbing, electrical, and neighborhood factors before buying."
        canonical="/education/site-visit"
        ogImage="/og/og-site-visit.jpg"
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Education", href: "/education" },
            { label: "Site Visit", href: "/education/site-visit" }
          ]}
        />
        <section className="section-padding">
          <div className="container-luxury max-w-4xl">
            <h1 className="heading-hero mb-8">What to Look For in a Site Visit</h1>
            <div className="space-y-6 body-text">
              <p>Detailed guide on conducting property inspections including structural elements, systems evaluation, neighborhood assessment, and red flags to identify during Pennsylvania property site visits. For <InternalLink to="/">professional residential property valuations</InternalLink> that include thorough site inspections, our certified appraisers deliver comprehensive assessments.</p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default SiteVisit;

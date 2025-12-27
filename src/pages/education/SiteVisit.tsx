import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import InternalLink from "@/components/InternalLink";

const SiteVisit = () => {
  return (
    <>
      <SEO
        title="Property Site Visit Checklist - What to Look For | GG Appraisals"
        description="Complete property inspection checklist for buyers and investors. Learn what to evaluate during site visits including structure, systems, and neighborhood factors."
        canonical="/education/site-visit"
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

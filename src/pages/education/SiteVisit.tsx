import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";

const SiteVisit = () => {
  return (
    <>
      <SEO
        title="What to Look For in a Site Visit"
        description="Comprehensive checklist and guidance for conducting thorough property site visits and inspections."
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
              <p>Detailed guide on conducting property inspections including structural elements, systems evaluation, neighborhood assessment, and red flags to identify during Pennsylvania property site visits.</p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default SiteVisit;

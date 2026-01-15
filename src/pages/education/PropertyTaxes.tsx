import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import InternalLink from "@/components/InternalLink";

const PropertyTaxes = () => {
  return (
    <>
      <SEO
        title="PA Property Tax Guide - Rates & Appeals"
        description="Understand PA property tax calculations using assessed value and millage rates. Learn when to appeal and why assessment often differs from market value."
        canonical="/education/property-taxes"
        ogImage="/og/og-property-taxes.jpg"
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Education", href: "/education" },
            { label: "Property Taxes", href: "/education/property-taxes" }
          ]}
        />
        <section className="section-padding">
          <div className="container-luxury max-w-4xl">
            <h1 className="heading-hero mb-8">Understanding Property Taxes</h1>
            <div className="space-y-6 body-text">
              <p>Property taxes are a significant ongoing cost of homeownership in Pennsylvania. Understanding how they're calculated and their relationship to property value helps homeowners budget effectively and identify potential assessment issues.</p>
              
              <h2 className="heading-md mt-8 mb-4">How Property Taxes Work</h2>
              <p>Pennsylvania property taxes are based on the assessed value of your property multiplied by the local millage rate (tax rate).</p>

              <div className="bg-luxury-cream p-6 rounded-lg my-6">
                <p className="font-semibold mb-2">Basic Formula:</p>
                <p className="font-mono">Annual Property Tax = Assessed Value × Millage Rate</p>
                <p className="text-sm mt-3">Example: A property assessed at $200,000 with a 25 mill rate pays $5,000 annually (200,000 × 0.025)</p>
              </div>

              <h3 className="heading-sm mt-6 mb-3">Key Terms</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Assessed Value:</strong> The value assigned by the local tax assessor, which may differ from market value</li>
                <li><strong>Millage Rate:</strong> Tax rate expressed as dollars per $1,000 of assessed value</li>
                <li><strong>Market Value:</strong> The actual selling price a property would command in the current market</li>
              </ul>

              <h3 className="heading-sm mt-6 mb-3">Pennsylvania Tax Rates</h3>
              <p>Pennsylvania has some of the highest property tax rates in the nation, averaging 1.5% of home value annually, though rates vary significantly by county and municipality.</p>

              <h3 className="heading-sm mt-6 mb-3">Assessment vs. Market Value</h3>
              <p>Assessed values don't always equal market value. Many Pennsylvania properties have assessed values based on outdated assessments, sometimes decades old, creating disparities between similar properties.</p>

              <h3 className="heading-sm mt-6 mb-3">Tax Appeals</h3>
              <p>If you believe your assessment is too high relative to your property's market value, you can appeal. <InternalLink to="/">Fast, credible appraisals</InternalLink> provide the objective evidence needed to support successful tax appeals and potentially save thousands in annual property taxes.</p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default PropertyTaxes;

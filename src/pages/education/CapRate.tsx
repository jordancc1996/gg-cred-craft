import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import InternalLink from "@/components/InternalLink";

const CapRate = () => {
  return (
    <>
      <SEO
        title="Cap Rate Explained - Real Estate Valuation Metrics | GG Appraisals"
        description="Master the capitalization rate (cap rate) formula for real estate investing. Learn how to calculate, interpret, and compare cap rates for Pennsylvania investment properties."
        canonical="/education/cap-rate"
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Education", href: "/education" },
            { label: "Cap Rate", href: "/education/cap-rate" }
          ]}
        />
        <section className="section-padding">
          <div className="container-luxury max-w-4xl">
            <h1 className="heading-hero mb-8">Capitalization Rate (Cap Rate)</h1>
            <div className="space-y-6 body-text">
              <p>The capitalization rate (cap rate) is a fundamental metric used in real estate valuation to estimate the potential return on an investment property. While primarily used for income-producing properties, understanding cap rates is valuable for all property owners.</p>
              
              <h2 className="heading-md mt-8 mb-4">Understanding Cap Rate</h2>
              <p>Cap rate is calculated by dividing the property's net operating income (NOI) by its current market value or purchase price, expressed as a percentage.</p>
              
              <div className="bg-luxury-cream p-6 rounded-lg my-6">
                <p className="font-semibold mb-2">Formula:</p>
                <p className="font-mono">Cap Rate = Net Operating Income ÷ Property Value × 100</p>
              </div>

              <h3 className="heading-sm mt-6 mb-3">Key Components</h3>
              <p><strong>Net Operating Income (NOI):</strong> Annual rental income minus operating expenses (excluding mortgage payments). This represents the property's income-generating potential.</p>
              
              <p><strong>Property Value:</strong> Current market value or purchase price of the property.</p>

              <h3 className="heading-sm mt-6 mb-3">Interpreting Cap Rates</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Higher Cap Rate (7-10%+):</strong> Potentially higher returns but often indicates higher risk, older properties, or less desirable locations</li>
                <li><strong>Lower Cap Rate (4-6%):</strong> Lower returns but typically indicates stable, desirable properties in prime locations with lower risk</li>
                <li><strong>Pennsylvania Average:</strong> Residential investment properties typically range from 5-8% depending on location and property type</li>
              </ul>

              <h3 className="heading-sm mt-6 mb-3">Practical Applications</h3>
              <p>Investors use cap rates to compare different investment opportunities, evaluate whether asking prices are reasonable, and estimate potential returns before detailed analysis. For <InternalLink to="/">professional residential property valuations</InternalLink> that consider cap rates and other investment metrics, our certified appraisers provide comprehensive assessments.</p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default CapRate;

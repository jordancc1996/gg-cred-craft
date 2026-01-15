import EducationDetailPage from "@/components/EducationDetailPage";
import InternalLink from "@/components/InternalLink";

const UnderstandingRealEstate = () => {
  const content = (
    <div className="space-y-8">
      <section>
        <h2 className="heading-md mb-4">The Fundamentals of Real Estate</h2>
        <p className="body-text mb-6">
          Real estate is more than just property—it's a complex asset class involving legal rights, financial considerations, and market dynamics. Understanding these fundamentals is essential for making informed decisions about buying, selling, or appraising residential property.
        </p>
      </section>

      <section>
        <h3 className="heading-sm mb-3">What is Real Estate?</h3>
        <p className="body-text mb-4">
          Real estate encompasses land and anything permanently attached to it, including buildings, structures, and natural resources. It differs from personal property in that it cannot be moved.
        </p>
        <div className="bg-luxury-cream p-6 rounded-lg">
          <h4 className="font-semibold text-lg mb-3">Bundle of Rights</h4>
          <p className="body-text mb-3">Real estate ownership includes five fundamental rights:</p>
          <ul className="list-disc pl-6 space-y-2 body-text">
            <li><strong>Right of Possession:</strong> The right to occupy the property</li>
            <li><strong>Right of Control:</strong> The right to determine how the property is used (within legal limits)</li>
            <li><strong>Right of Exclusion:</strong> The right to prevent others from entering</li>
            <li><strong>Right of Enjoyment:</strong> The right to use the property in any legal manner</li>
            <li><strong>Right of Disposition:</strong> The right to sell, lease, or transfer the property</li>
          </ul>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Types of Residential Real Estate</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Single-Family Homes</h4>
            <p className="body-text">
              Detached structures designed for one family, representing the most common form of residential property in Pennsylvania. These offer complete ownership of both structure and land.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Townhouses</h4>
            <p className="body-text">
              Multi-story homes sharing one or more walls with adjacent properties. Owners typically own the interior and may share common areas through an HOA.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Condominiums</h4>
            <p className="body-text">
              Individual units within a larger building or complex. Owners hold title to their unit and share ownership of common areas with other unit owners.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Multi-Family Properties</h4>
            <p className="body-text">
              Residential buildings designed to house multiple separate families, such as duplexes, triplexes, and apartment buildings.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Key Factors Affecting Property Value</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Location</h4>
            <p className="body-text">
              Often the most significant value determinant. Factors include neighborhood quality, school districts, proximity to amenities, employment centers, and transportation.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Physical Characteristics</h4>
            <p className="body-text">
              Square footage, number of bedrooms and bathrooms, lot size, architectural style, age, condition, and quality of construction all impact value.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Market Conditions</h4>
            <p className="body-text">
              Supply and demand dynamics, interest rates, economic conditions, and seasonal factors influence what buyers are willing to pay.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">External Factors</h4>
            <p className="body-text">
              Zoning regulations, property taxes, environmental concerns, and neighborhood trends can significantly affect property values.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">The Appraisal Process</h3>
        <p className="body-text mb-4">
          Professional appraisers follow a systematic approach to determine property value:
        </p>
        <ol className="list-decimal pl-6 space-y-3 body-text">
          <li><strong>Property Inspection:</strong> Physical examination of the property, including measurements, photographs, and condition assessment</li>
          <li><strong>Data Collection:</strong> Gathering information about comparable sales, market trends, and property characteristics</li>
          <li><strong>Analysis:</strong> Applying appropriate valuation methods (sales comparison, cost, income approaches)</li>
          <li><strong>Adjustment:</strong> Accounting for differences between the subject property and comparable sales</li>
          <li><strong>Reconciliation:</strong> Reviewing all data to arrive at a final opinion of value</li>
        </ol>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Understanding Market Cycles</h3>
        <div className="bg-luxury-cream p-6 rounded-lg space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Buyer's Market</h4>
            <p className="body-text">
              When supply exceeds demand, giving buyers negotiating power. Properties may sit longer, and sellers may need to reduce prices.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Seller's Market</h4>
            <p className="body-text">
              When demand exceeds supply, giving sellers leverage. Properties sell quickly, often with multiple offers above asking price.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Balanced Market</h4>
            <p className="body-text">
              When supply and demand are relatively equal, creating stable conditions with reasonable negotiation for both parties.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Important Considerations for Pennsylvania Properties</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Climate and Maintenance</h4>
            <p className="body-text">
              Pennsylvania's four-season climate requires particular attention to heating systems, insulation, and weather-related maintenance.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Historical Properties</h4>
            <p className="body-text">
              Many Pennsylvania homes have historical significance, which can affect renovation options, value, and marketability.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Local Regulations</h4>
            <p className="body-text">
              Property values and usability can be significantly impacted by local zoning laws, historical preservation requirements, and municipal regulations.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Why Professional Appraisals Matter</h3>
        <p className="body-text mb-4">
          While online estimates and comparative market analyses provide helpful information, professional appraisals offer:
        </p>
          <ul className="list-disc pl-6 space-y-2 body-text">
            <li>Unbiased, objective property valuations based on systematic analysis</li>
            <li>Compliance with industry standards and regulations</li>
            <li>Detailed documentation supporting the value conclusion</li>
            <li>Professional expertise in identifying value-affecting factors</li>
            <li>Recognition by lenders, courts, and government agencies</li>
          </ul>
          <p className="body-text mt-4">
            For <InternalLink to="/">fast, credible appraisals</InternalLink> with 24-hour turnaround, our Pennsylvania-licensed team provides comprehensive residential property valuations for all purposes.
          </p>
      </section>
    </div>
  );

  return (
    <EducationDetailPage
      title="Real Estate Fundamentals for Homeowners"
      description="Explore property types, bundle of rights, and market dynamics in PA. Essential knowledge for buying, selling, or investing in residential real estate."
      content={content}
    />
  );
};

export default UnderstandingRealEstate;

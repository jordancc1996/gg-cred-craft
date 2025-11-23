import EducationDetailPage from "@/components/EducationDetailPage";

const RealEstateTerminology = () => {
  const content = (
    <div className="space-y-8">
      <section>
        <h2 className="heading-md mb-4">Essential Real Estate Terms</h2>
        <p className="body-text mb-6">
          Understanding real estate terminology is crucial for navigating property transactions, appraisals, and market analysis. This guide covers the fundamental terms every homeowner and prospective buyer should know.
        </p>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Property Valuation Terms</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Market Value</h4>
            <p className="body-text">
              The most probable price a property should bring in a competitive and open market under all conditions requisite to a fair sale, with both buyer and seller acting prudently and knowledgeably.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Appraised Value</h4>
            <p className="body-text">
              An opinion of value determined by a licensed appraiser through systematic analysis of property characteristics, comparable sales, and market conditions.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Assessed Value</h4>
            <p className="body-text">
              The value placed on a property by a public tax assessor for taxation purposes. This may differ significantly from market value.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Appraisal Approaches</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Sales Comparison Approach</h4>
            <p className="body-text">
              The most common method for residential appraisals, comparing the subject property to recently sold similar properties (comparables or "comps") in the area.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Cost Approach</h4>
            <p className="body-text">
              Determines value based on the cost to replace or reproduce the structure, minus depreciation, plus land value. Often used for newer properties or unique homes.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Income Approach</h4>
            <p className="body-text">
              Primarily used for investment properties, this method values property based on the income it generates or could potentially generate.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Property Characteristics</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Gross Living Area (GLA)</h4>
            <p className="body-text">
              The total finished and habitable above-grade square footage of a home. This excludes basements, garages, and unfinished areas.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Effective Age</h4>
            <p className="body-text">
              An estimate of the physical condition of a structure, which may differ from actual age based on maintenance, updates, and overall condition.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Functional Obsolescence</h4>
            <p className="body-text">
              A loss in value due to outdated features, poor design, or characteristics that make the property less desirable compared to newer homes.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Comparative Analysis Terms</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Comparable Sales (Comps)</h4>
            <p className="body-text">
              Recently sold properties similar in size, condition, location, and features to the subject property, used to estimate market value.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Adjustment</h4>
            <p className="body-text">
              Dollar amounts added or subtracted from comparable sales to account for differences between the comp and subject property.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Net Adjustment</h4>
            <p className="body-text">
              The total dollar amount of all adjustments applied to a comparable sale, used to gauge similarity to the subject property.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Financial Terms</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Loan-to-Value Ratio (LTV)</h4>
            <p className="body-text">
              The ratio of a mortgage loan to the appraised value or purchase price of the property, whichever is lower. A key factor in lending decisions.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Equity</h4>
            <p className="body-text">
              The difference between the property's current market value and the outstanding mortgage balance. Represents the owner's actual ownership stake.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Refinance Appraisal</h4>
            <p className="body-text">
              An appraisal conducted to determine current property value when a homeowner is refinancing their mortgage, crucial for loan approval.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Market Conditions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Days on Market (DOM)</h4>
            <p className="body-text">
              The number of days a property is listed for sale before going under contract. A key indicator of market demand and pricing accuracy.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Appreciation</h4>
            <p className="body-text">
              The increase in property value over time due to market conditions, improvements, or other factors.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Depreciation</h4>
            <p className="body-text">
              The decrease in property value over time due to wear and tear, market conditions, or external factors.
            </p>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <EducationDetailPage
      title="Real Estate Terminology"
      description="Master essential real estate terms and concepts for understanding property valuation, appraisals, and market analysis in Pennsylvania."
      content={content}
    />
  );
};

export default RealEstateTerminology;

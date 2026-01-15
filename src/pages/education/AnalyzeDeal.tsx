import EducationDetailPage from "@/components/EducationDetailPage";
import InternalLink from "@/components/InternalLink";

const AnalyzeDeal = () => {
  const content = (
    <div className="space-y-8">
      <section>
        <h2 className="heading-md mb-4">How to Analyze a Deal in 5 Minutes</h2>
        <p className="body-text mb-6">
          Whether you're buying, selling, or refinancing, the ability to quickly assess whether a property deal makes financial sense is invaluable. This guide provides a streamlined framework for rapid property analysis.
        </p>
      </section>

      <section>
        <h3 className="heading-sm mb-3">The 5-Minute Framework</h3>
        <div className="bg-luxury-cream p-6 rounded-lg">
          <p className="body-text mb-4">
            Follow this systematic approach to quickly evaluate any residential property deal:
          </p>
          <ol className="list-decimal pl-6 space-y-3 body-text">
            <li><strong>Price Per Square Foot (1 minute):</strong> Compare asking price divided by square footage against neighborhood averages</li>
            <li><strong>Comparable Check (1 minute):</strong> Review 2-3 recent sales of similar properties</li>
            <li><strong>Condition Assessment (1 minute):</strong> Evaluate major systems and visible condition issues</li>
            <li><strong>Location Factors (1 minute):</strong> Consider schools, amenities, and neighborhood trajectory</li>
            <li><strong>Financial Feasibility (1 minute):</strong> Quick calculation of monthly costs versus value</li>
          </ol>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Step 1: Quick Price Analysis</h3>
        <div className="space-y-4">
          <div className="bg-background/50 p-4 rounded border border-border">
            <p className="font-semibold mb-2">Basic Formula:</p>
            <p className="font-mono text-sm mb-3">
              Price Per Sq Ft = Asking Price ÷ Gross Living Area
            </p>
            <p className="body-text text-sm">
              <strong>Example:</strong> $300,000 home with 2,000 sq ft = $150/sq ft
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Quick Benchmarks for Pennsylvania:</h4>
            <ul className="list-disc pl-6 space-y-1 body-text">
              <li>Philadelphia suburbs: $150-$250/sq ft</li>
              <li>Pittsburgh metro: $120-$180/sq ft</li>
              <li>Rural Pennsylvania: $80-$130/sq ft</li>
              <li>Luxury markets: $250-$400+/sq ft</li>
            </ul>
            <p className="body-text mt-3 text-sm text-muted-foreground">
              If the property's price per square foot is more than 10% above the neighborhood average, proceed with caution and deeper analysis.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Step 2: The 3-Comp Quick Check</h3>
        <p className="body-text mb-4">
          Find three comparable sales that meet these criteria:
        </p>
        <ul className="list-disc pl-6 space-y-2 body-text mb-4">
          <li>Sold within the last 6 months</li>
          <li>Within 1 mile of subject property</li>
          <li>Similar square footage (within 20%)</li>
          <li>Same number of bedrooms and bathrooms</li>
        </ul>
        <div className="bg-luxury-cream p-4 rounded-lg">
          <p className="font-semibold mb-2">Quick Assessment:</p>
          <p className="body-text">
            If the asking price is more than 5-10% above the average of your three comps, the property may be overpriced. If it's significantly below, investigate why—there may be undisclosed issues.
          </p>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Step 3: Rapid Condition Evaluation</h3>
        <p className="body-text mb-4">
          Focus on these high-impact items that significantly affect value:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-background/50 p-4 rounded border border-border">
            <h4 className="font-semibold mb-2">Critical Systems (20-30 year lifespan):</h4>
            <ul className="list-disc pl-6 space-y-1 text-sm body-text">
              <li>Roof condition and age</li>
              <li>HVAC system age and function</li>
              <li>Water heater condition</li>
              <li>Foundation integrity</li>
            </ul>
          </div>
          <div className="bg-background/50 p-4 rounded border border-border">
            <h4 className="font-semibold mb-2">Value Drivers:</h4>
            <ul className="list-disc pl-6 space-y-1 text-sm body-text">
              <li>Kitchen updates (last 10 years?)</li>
              <li>Bathroom renovations</li>
              <li>Flooring condition</li>
              <li>Paint and cosmetic condition</li>
            </ul>
          </div>
        </div>
        <div className="bg-primary/10 p-4 rounded-lg mt-4">
          <p className="body-text text-sm">
            <strong>Rule of Thumb:</strong> Budget $5,000-$10,000 for each major system near end-of-life, and $15,000-$30,000 for dated kitchens or bathrooms requiring renovation.
          </p>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Step 4: Location Quick Score</h3>
        <p className="body-text mb-4">
          Rate the following factors on a 1-5 scale (5 being best):
        </p>
        <div className="space-y-2 body-text">
          <div className="flex justify-between items-center p-2 bg-background/50 rounded">
            <span>School district quality</span>
            <span className="text-sm text-muted-foreground">Check GreatSchools.org ratings</span>
          </div>
          <div className="flex justify-between items-center p-2 bg-background/50 rounded">
            <span>Proximity to employment centers</span>
            <span className="text-sm text-muted-foreground">Within 30 min commute?</span>
          </div>
          <div className="flex justify-between items-center p-2 bg-background/50 rounded">
            <span>Neighborhood condition/trajectory</span>
            <span className="text-sm text-muted-foreground">Improving or declining?</span>
          </div>
          <div className="flex justify-between items-center p-2 bg-background/50 rounded">
            <span>Safety and crime rates</span>
            <span className="text-sm text-muted-foreground">Check local crime statistics</span>
          </div>
          <div className="flex justify-between items-center p-2 bg-background/50 rounded">
            <span>Amenities and convenience</span>
            <span className="text-sm text-muted-foreground">Shopping, dining, recreation</span>
          </div>
        </div>
        <p className="body-text mt-4 text-sm">
          <strong>Total Score Guide:</strong> 20-25 = Excellent location; 15-19 = Good; 10-14 = Average; Below 10 = Consider carefully
        </p>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Step 5: Financial Feasibility Check</h3>
        <div className="bg-luxury-cream p-6 rounded-lg space-y-4">
          <h4 className="font-semibold text-lg mb-3">Quick Monthly Cost Calculation:</h4>
          <div className="space-y-3 body-text">
            <div>
              <p className="font-semibold">Mortgage Payment (PITI):</p>
              <ul className="list-disc pl-6 text-sm space-y-1">
                <li>Use online calculator for principal & interest</li>
                <li>Add estimated property tax (PA average: 1.5% of home value annually)</li>
                <li>Add homeowners insurance (~$100-200/month)</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold">Additional Costs:</p>
              <ul className="list-disc pl-6 text-sm space-y-1">
                <li>HOA fees (if applicable)</li>
                <li>Utilities estimate ($200-400/month)</li>
                <li>Maintenance reserve (1% of home value annually)</li>
              </ul>
            </div>
          </div>
          <div className="bg-background p-4 rounded border border-border mt-4">
            <p className="font-semibold mb-2">The 28/36 Rule:</p>
            <p className="text-sm body-text">
              Your housing payment should not exceed 28% of gross monthly income, and total debt payments should not exceed 36% of gross monthly income.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Red Flags to Watch For</h3>
        <div className="space-y-3 body-text">
          <div className="bg-destructive/10 p-4 rounded-lg">
            <p className="font-semibold mb-2">Immediate Deal-Breakers:</p>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>Price 15%+ above comparable sales with no justification</li>
              <li>Major structural issues (foundation cracks, roof collapse)</li>
              <li>Location in declining neighborhood with negative trends</li>
              <li>Monthly costs exceeding 35% of your gross income</li>
              <li>Multiple price reductions suggesting overpricing or hidden problems</li>
            </ul>
          </div>
          <div className="bg-warning/10 p-4 rounded-lg">
            <p className="font-semibold mb-2">Caution Flags (Warrant Further Investigation):</p>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>Property on market for 90+ days in active market</li>
              <li>Unusual layout or features limiting buyer pool</li>
              <li>Deferred maintenance on multiple systems</li>
              <li>Proximity to commercial properties or busy roads</li>
              <li>Disclosure of past issues (water damage, pest problems)</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">Making Your Decision</h3>
        <p className="body-text mb-4">
          After your 5-minute analysis, you should be able to categorize the deal:
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
            <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Strong Deal ✓</h4>
            <p className="text-sm body-text">Priced at/below comps, good condition, excellent location, affordable monthly costs</p>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <h4 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">Maybe ⚠</h4>
            <p className="text-sm body-text">Fair price, some concerns, needs negotiation or deeper analysis</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
            <h4 className="font-semibold text-red-900 dark:text-red-100 mb-2">Pass ✗</h4>
            <p className="text-sm body-text">Overpriced, major issues, poor location, or financial stretch</p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="heading-sm mb-3">When to Go Deeper</h3>
        <p className="body-text mb-4">
          A 5-minute analysis is a screening tool, not a replacement for due diligence. Always obtain:
        </p>
        <ul className="list-disc pl-6 space-y-2 body-text">
          <li>Professional home inspection before making offers</li>
          <li><InternalLink to="/">Professional residential property valuations</InternalLink> for lending purposes and investment decisions</li>
          <li>Title search and insurance</li>
          <li>Detailed review of all property disclosures</li>
          <li>Consultation with real estate professionals</li>
        </ul>
        <div className="bg-primary/10 p-4 rounded-lg mt-4">
          <p className="body-text">
            <strong>Remember:</strong> The goal of quick analysis is to identify obviously good or bad deals quickly, allowing you to focus your time and resources on properties worth deeper investigation.
          </p>
        </div>
      </section>
    </div>
  );

  return (
    <EducationDetailPage
      title="Quick Property Deal Analysis Framework"
      description="Learn the rapid property analysis framework to quickly evaluate residential real estate deals and identify opportunities worth pursuing in Pennsylvania."
      content={content}
    />
  );
};

export default AnalyzeDeal;

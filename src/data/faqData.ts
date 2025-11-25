export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  slug: string;
  category?: string;
}

export const faqData: FAQItem[] = [
  {
    id: "1",
    question: "How long does a residential appraisal take?",
    answer: "At GG Appraisals, we pride ourselves on our 24-hour turnaround time for residential appraisals. This rapid service ensures you can move forward with your real estate transaction, refinancing, or other needs without unnecessary delays. Our efficient process doesn't compromise on accuracy or thoroughness—we deliver fast, credible appraisals that meet all industry standards and regulatory requirements.",
    slug: "how-long-does-residential-appraisal-take",
    category: "Appraisal Process"
  },
  {
    id: "2",
    question: "What areas do you serve?",
    answer: "GG Appraisals provides professional residential appraisal services across Pennsylvania and Arizona. In Pennsylvania, we serve Philadelphia, Delaware County, Chester County, and Bucks County. Our Arizona service areas cover key residential markets throughout the state. As Pennsylvania Certified and Arizona Certified appraisers, we bring local market expertise and regulatory compliance to every appraisal.",
    slug: "what-areas-do-you-serve",
    category: "Service Areas"
  },
  {
    id: "3",
    question: "What types of properties do you appraise?",
    answer: "We specialize exclusively in residential real estate appraisals. This includes single-family homes, condominiums, townhouses, multi-family properties (2-4 units), and residential land. Whether you're buying, selling, refinancing, settling an estate, or need an appraisal for tax appeal purposes, we provide accurate valuations tailored to your specific needs.",
    slug: "what-types-of-properties-do-you-appraise",
    category: "Services"
  },
  {
    id: "4",
    question: "How much does an appraisal cost?",
    answer: "Appraisal costs vary depending on the property type, size, location, and complexity of the assignment. During your initial consultation, we'll provide a transparent quote based on your specific needs. Our pricing is competitive and reflects our commitment to delivering fast, accurate, and credible appraisals. Contact us at 267-632-3162 or jordan@ggappraisals.com for a personalized quote.",
    slug: "how-much-does-appraisal-cost",
    category: "Pricing"
  },
  {
    id: "5",
    question: "What information do I need to provide for an appraisal?",
    answer: "To ensure an accurate and efficient appraisal, please provide: property address, square footage, number of bedrooms and bathrooms, lot size, year built, recent renovations or improvements, and any relevant property documentation (such as previous appraisals, surveys, or inspection reports). If you're refinancing, information about your current mortgage can also be helpful. Our team will guide you through the process and let you know exactly what's needed.",
    slug: "what-information-needed-for-appraisal",
    category: "Appraisal Process"
  },
  {
    id: "6",
    question: "Can you help with property tax appeals?",
    answer: "Yes! We provide specialized appraisal services for property tax appeals. Our accurate, detailed appraisals can support your case when you believe your property has been over-assessed. We have particular expertise with Philadelphia tax appeals and can provide the documentation needed to challenge unfair assessments. Visit our Tax Appeals page to learn more and access our free Philadelphia tax appeal guide.",
    slug: "can-you-help-with-property-tax-appeals",
    category: "Tax Appeals"
  },
  {
    id: "7",
    question: "Do you provide appraisals for estate settlement?",
    answer: "Absolutely. Estate settlement appraisals require precision and compliance with IRS regulations. We provide date-of-death valuations and retrospective appraisals that meet all legal requirements for estate tax purposes, probate proceedings, and equitable distribution among heirs. Our reports are thorough, defensible, and accepted by courts and tax authorities.",
    slug: "do-you-provide-estate-settlement-appraisals",
    category: "Services"
  },
  {
    id: "8",
    question: "What's the difference between an appraisal and a home inspection?",
    answer: "An appraisal determines the market value of a property based on comparable sales, market conditions, and property characteristics. A home inspection evaluates the physical condition of the property, identifying potential issues with systems, structure, and components. While both are important in real estate transactions, they serve different purposes. Appraisals are typically required by lenders, while inspections are usually optional but highly recommended for buyers.",
    slug: "difference-between-appraisal-and-inspection",
    category: "Appraisal Process"
  },
  {
    id: "9",
    question: "Can I be present during the appraisal?",
    answer: "While you're welcome to be available to provide access to the property and answer any questions about recent improvements or unique features, appraisers typically conduct their inspection independently to maintain objectivity. If you have specific information about renovations, upgrades, or property features that might affect value, feel free to provide this documentation in advance or leave it for the appraiser during the inspection.",
    slug: "can-i-be-present-during-appraisal",
    category: "Appraisal Process"
  },
  {
    id: "10",
    question: "Do you offer renovation financing referrals?",
    answer: "Yes! In addition to our appraisal services, we can connect you with renovation financing options for fix-and-flip projects, rental property rehabs, and primary residence renovations. Whether you're an investor or homeowner planning improvements, we can help you find the right financing solution. Visit our Contact page and fill out the renovation financing inquiry form to get started.",
    slug: "do-you-offer-renovation-financing-referrals",
    category: "Additional Services"
  }
];

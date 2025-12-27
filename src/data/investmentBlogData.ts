export interface InvestmentBlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
  image: string;
}

export const investmentBlogPosts: InvestmentBlogPost[] = [
  {
    id: 2,
    title: "Philadelphia Investment Properties: Historic Neighborhoods Show Strong Returns",
    excerpt:
      "Analysis of rental yields and appreciation rates in Philadelphia's most sought-after historic districts.",
    content:
      "Philadelphia's historic neighborhoods continue to attract both local and out-of-state investors, with properties in areas like Rittenhouse Square and Society Hill showing consistent 6-8% annual appreciation...",
    date: "December 10, 2024",
    readTime: "6 min read",
    author: "Investment Research Team",
    featured: true,
    image: "/api/placeholder/600/400",
  },
  {
    id: 3,
    title: "Interest Rate Impact: What Rising Rates Mean for Real Estate Investments",
    excerpt:
      "Expert analysis on how changing interest rates affect property valuations and investment strategies in today's market.",
    content:
      "As interest rates continue to fluctuate, real estate investors must adapt their strategies to maintain profitability. Recent data shows that while higher rates initially slow market activity, they also create opportunities for cash buyers and long-term investors...",
    date: "December 8, 2024",
    readTime: "7 min read",
    author: "Financial Analysis Team",
    featured: false,
    image: "/api/placeholder/400/300",
  },
  {
    id: 4,
    title: "Home Appraisal Process: What Every Homeowner Should Know",
    excerpt:
      "Complete guide to residential appraisals, from preparation to understanding your appraisal report and factors that affect home value.",
    content:
      "Understanding the home appraisal process is crucial for homeowners, whether you're buying, selling, refinancing, or simply curious about your property's value...",
    date: "December 5, 2024",
    readTime: "7 min read",
    author: "Residential Appraisal Team",
    featured: false,
    image: "/api/placeholder/400/300",
  },
  {
    id: 5,
    title: "First-Time Buyer Programs: Navigating Government Assistance in 2024",
    excerpt:
      "Complete guide to federal and state programs helping first-time homebuyers enter the market.",
    content:
      "First-time homebuyer programs continue to evolve, with new initiatives launched in 2024 to help address affordability concerns. From down payment assistance to favorable loan terms, these programs are making homeownership more accessible...",
    date: "December 3, 2024",
    readTime: "5 min read",
    author: "Policy Research Team",
    featured: false,
    image: "/api/placeholder/400/300",
  },
  {
    id: 6,
    title: "Luxury Market Insights: High-End Properties Maintain Resilience",
    excerpt:
      "Analysis of the luxury real estate segment and why premium properties continue to attract investors.",
    content:
      "The luxury real estate market has shown remarkable resilience despite economic uncertainties. Properties above the $1 million threshold continue to see strong demand, particularly from international buyers and high-net-worth individuals seeking tangible assets...",
    date: "November 30, 2024",
    readTime: "8 min read",
    author: "Luxury Market Team",
    featured: false,
    image: "/api/placeholder/400/300",
  },
];

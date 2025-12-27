import { ExternalLink } from "lucide-react";

interface Resource {
  title: string;
  href: string;
}

interface ExternalResourcesProps {
  title?: string;
  resources?: Resource[];
}

const defaultResources: Resource[] = [
  { title: "Philadelphia Inquirer Real Estate", href: "https://www.inquirer.com/real-estate/" },
  { title: "Philadelphia Business Journal — Real Estate", href: "https://www.bizjournals.com/philadelphia/news/real-estate" },
  { title: "Inman (National Real Estate News)", href: "https://www.inman.com/" },
  { title: "HousingWire", href: "https://www.housingwire.com/" },
  { title: "NAR Research & Statistics", href: "https://www.nar.realtor/research-and-statistics" },
  { title: "Realtor.com — Philadelphia", href: "https://www.realtor.com/realestateandhomes-search/Philadelphia_PA" },
];

const ExternalResources = ({
  title = "External Real Estate Resources",
  resources = defaultResources,
}: ExternalResourcesProps) => {
  return (
    <section className="bg-background py-10">
      <div className="container-luxury">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        <p className="text-muted-foreground mb-6">
          Authoritative industry publications and data sources for market news, research, and listings.
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
          {resources.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 underline decoration-primary/30 hover:decoration-primary transition-colors font-medium"
              >
                {r.title}
                <ExternalLink className="w-4 h-4 flex-shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ExternalResources;

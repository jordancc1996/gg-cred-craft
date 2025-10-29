import { NavLink } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface RelatedLink {
  title: string;
  description: string;
  href: string;
}

interface RelatedContentProps {
  title?: string;
  links: RelatedLink[];
}

const RelatedContent = ({ title = "Related Pages", links }: RelatedContentProps) => {
  return (
    <section className="bg-luxury-cream py-12">
      <div className="container-luxury">
        <h2 className="heading-lg mb-8 text-center">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((link, index) => (
            <NavLink key={index} to={link.href} className="group">
              <Card className="h-full border-0 shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between group-hover:text-primary transition-colors">
                    {link.title}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="body-elegant text-muted-foreground">
                    {link.description}
                  </p>
                </CardContent>
              </Card>
            </NavLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedContent;

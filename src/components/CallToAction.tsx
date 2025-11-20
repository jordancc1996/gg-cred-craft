import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="bg-background py-16 px-4 border-t">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Need a Professional Appraisal?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Get accurate property valuations from licensed Pennsylvania appraisers with 24-hour turnaround time.
        </p>
        <Link to="/request">
          <Button 
            size="lg" 
            className="text-base px-8 py-6 bg-foreground text-background hover:bg-foreground/90"
          >
            Request an Appraisal
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CallToAction;

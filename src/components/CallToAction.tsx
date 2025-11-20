import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="bg-primary py-16 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Ready to Get Your Property Appraised?
        </h2>
        <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Get accurate residential appraisals with our 24-hour turnaround time. 
          Request your appraisal today and experience professional service you can trust.
        </p>
        <Link to="/request">
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8 py-6 hover:scale-105 transition-transform"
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

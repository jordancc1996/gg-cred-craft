import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NavLink } from "react-router-dom";
import { Calculator, FileText, TrendingDown, Clock, CheckCircle, DollarSign, Download } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import taxAppealsHeroBg from "@/assets/tax-appeals-hero-bg.jpg";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";
import InternalLink from "@/components/InternalLink";

const TaxAppeals = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Error",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://formcarry.com/s/kTs2MVrCcU9", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          form_type: "Philadelphia Tax Appeal Guide Download",
          page: "Tax Appeals",
        }),
      });

      if (response.ok) {
        toast({
          title: "Success!",
          description: "Redirecting you to the Philadelphia Tax Appeal Guide...",
        });
        
        // Redirect to the guide after a short delay
        setTimeout(() => {
          window.open("https://philly-tax-appeal-guide.lovable.app/", "_blank");
        }, 1000);
        
        setEmail("");
      } else {
        throw new Error("Failed to submit");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const relatedLinks = [
    {
      title: "Our Services",
      description: "Explore our full range of appraisal services including residential, estate, and divorce valuations.",
      href: "/services"
    },
    {
      title: "Request Appraisal",
      description: "Ready to appeal your property taxes? Request a professional appraisal to support your case.",
      href: "/request"
    },
    {
      title: "Contact Us",
      description: "Have questions about the tax appeal process? Our experienced team is here to help.",
      href: "/contact"
    }
  ];

  const appealProcess = [
    {
      step: "1",
      title: "Property Assessment Review",
      description: "We analyze your current property tax assessment and compare it to similar properties in your area."
    },
    {
      step: "2", 
      title: "Market Analysis",
      description: "Our certified appraisers conduct a comprehensive market analysis to determine your property's true value."
    },
    {
      step: "3",
      title: "Appeal Preparation",
      description: "We prepare all necessary documentation and evidence to support your tax appeal case."
    },
    {
      step: "4",
      title: "Filing & Representation",
      description: "We file your appeal and provide professional representation throughout the process."
    }
  ];

  const benefits = [
    {
      icon: <DollarSign className="w-8 h-8 text-primary" />,
      title: "Potential Tax Savings",
      description: "Reduce your annual property tax burden with a successful appeal"
    },
    {
      icon: <Calculator className="w-8 h-8 text-primary" />,
      title: "Accurate Valuation",
      description: "Ensure your property is assessed at its fair market value"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-primary" />,
      title: "Professional Expertise",
      description: "Certified appraisers with extensive tax appeal experience"
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "Timely Process",
      description: "We handle all deadlines and ensure timely filing of your appeal"
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Property Tax Appeal Services",
    "provider": {
      "@type": "LocalBusiness",
      "name": "GG Appraisals",
      "telephone": "(267) 632-3162",
      "email": "jordan@ggappraisals.com"
    },
    "areaServed": [
      {
        "@type": "State",
        "name": "Pennsylvania"
      },
      {
        "@type": "State",
        "name": "Arizona"
      }
    ],
    "description": "Professional property appraisal services for real estate tax appeals. Certified appraisers help property owners reduce their tax burden through accurate valuations and expert representation."
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Real Estate Tax Appeals - Property Tax Assessment Services PA & AZ"
        description="Challenge your property tax assessment with professional appraisal support. Certified appraisers in Pennsylvania and Arizona help reduce your tax burden through accurate valuations. 75% success rate. Free Philadelphia tax appeal guide available."
        canonical="/tax-appeals"
        schema={schema}
      />
      
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Tax Appeals" }
      ]} />
      {/* Hero Section */}
      <section 
        className="py-20 relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${taxAppealsHeroBg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container-luxury relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-xl mb-6 text-white">
              Real Estate Tax Appeals
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Challenge your property tax assessment with professional appraisal support. 
              Our certified appraisers help property owners reduce their tax burden through 
              accurate valuations and expert representation.
            </p>
            <div className="flex justify-center">
              <NavLink to="/request">
                <Button size="lg" className="btn-luxury">
                  Start Your Appeal
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4">Why Appeal Your Property Tax Assessment?</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Property tax assessments don't always reflect true market value. Our expert appraisers 
              help you challenge overvaluations and potentially save thousands annually.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4">Our Tax Appeal Process</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We handle every aspect of your property tax appeal, from initial assessment 
              to final resolution.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {appealProcess.map((process, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    {process.step}
                  </div>
                  <CardTitle className="text-lg">{process.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{process.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Email Capture Section for Philadelphia Guide */}
      <section className="py-20 bg-primary/5">
        <div className="container-luxury">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <Download className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="heading-lg mb-4">Free Philadelphia Tax Appeal Guide</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Get our comprehensive guide specifically for Philadelphia property owners. 
                Learn the local process, deadlines, and strategies for successful tax appeals.
              </p>
            </div>
            
            <Card className="max-w-md mx-auto">
              <CardHeader>
                <CardTitle>Download Your Free Guide</CardTitle>
                <CardDescription>
                  Enter your email to instantly access the Philadelphia Tax Appeal Guide
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Button 
                    type="submit" 
                    className="w-full btn-luxury" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Get Free Guide"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* When to Appeal Section */}
      <section className="py-20 bg-background">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">When Should You Consider a Tax Appeal?</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <TrendingDown className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">Property Values Have Declined</h3>
                    <p className="text-muted-foreground">If market conditions have caused property values in your area to decrease since your last assessment.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <FileText className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">Assessment Seems High</h3>
                    <p className="text-muted-foreground">Your assessed value appears higher than similar properties in your neighborhood.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Calculator className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">Property Condition Issues</h3>
                    <p className="text-muted-foreground">Physical damage, outdated systems, or other factors that negatively impact your property's value.</p>
                  </div>
                </div>
              </div>
            </div>
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-primary">Success Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">75%</div>
                  <p className="text-sm text-muted-foreground">Success rate for our tax appeals</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">$2,500</div>
                  <p className="text-sm text-muted-foreground">Average annual savings</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">24-48 Hours</div>
                  <p className="text-sm text-muted-foreground">Appraisal turnaround time</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <RelatedContent links={relatedLinks} title="Next Steps" />

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container-luxury text-center">
          <h2 className="heading-lg mb-4">Ready to Challenge Your Property Tax Assessment?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Don't overpay on property taxes. Let our certified appraisers help you get 
            the fair assessment you deserve.
          </p>
          <div className="flex justify-center">
            <NavLink to="/request">
              <Button size="lg" variant="secondary">
                Request Tax Appeal Appraisal
              </Button>
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TaxAppeals;
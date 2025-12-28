import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import contactHeroBg from "@/assets/contact-hero-bg.jpg";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";

const renovationFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().optional(),
  projectType: z.string().min(1, "Please select a project type"),
  message: z.string().trim().max(1000, "Message must be less than 1000 characters").optional(),
});

type RenovationFormData = z.infer<typeof renovationFormSchema>;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#renovation-financing') {
      const element = document.getElementById('renovation-financing');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location]);

  const renovationForm = useForm<RenovationFormData>({
    resolver: zodResolver(renovationFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: "",
    },
  });

  const onRenovationSubmit = async (data: RenovationFormData) => {
    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('email', data.email);
      formData.append('phone', data.phone || '');
      formData.append('projectType', data.projectType);
      formData.append('message', data.message || '');
      formData.append('subject', 'Renovation Financing Inquiry');

      const response = await fetch('https://formcarry.com/s/kTs2MVrCcU9', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        toast({
          title: "Inquiry Submitted!",
          description: "We'll get back to you soon about your renovation financing options.",
        });
        
        renovationForm.reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      toast({
        title: "Submission Error",
        description: "Please try again or email us directly at jordan@ggappraisals.com.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const contactMethods = [
    {
      icon: Phone,
      title: "Phone",
      primary: "(267) 632-3162",
      secondary: "Call for immediate assistance",
      description: "Speak directly with our appraisal team for questions about your property valuation needs."
    },
    {
      icon: Mail,
      title: "Email",
      primary: "jordan@ggappraisals.com",
      secondary: "jordancchaplin@gmail.com",
      description: "Send us detailed information about your appraisal requirements for a comprehensive response."
    },
    {
      icon: MessageCircle,
      title: "Request Form",
      primary: "Online Appraisal Request",
      secondary: "Fastest way to get started",
      description: "Complete our streamlined form to request your property appraisal and receive a quote."
    }
  ];

  const serviceAreas = [
    {
      state: "Pennsylvania",
      counties: ["Philadelphia County", "Montgomery County", "Delaware County"],
      coverage: "Greater Philadelphia metropolitan area"
    }
  ];

  const relatedLinks = [
    {
      title: "Request Appraisal",
      description: "Ready to get started? Fill out our appraisal request form for a quick quote and fast turnaround.",
      href: "/request"
    },
    {
      title: "Our Appraisals",
      description: "Learn about our comprehensive appraisal services including residential, divorce, and estate valuations.",
      href: "/appraisals"
    },
    {
      title: "Market Insights",
      description: "Stay informed with the latest real estate market trends and property valuation insights.",
      href: "/market-insights"
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://www.ggappraisals.com/contact#webpage",
    "name": "Contact GG Appraisals - Property Appraisal Services in PA",
    "description": "Contact GG Appraisals for professional property appraisal services in Pennsylvania.",
    "url": "https://www.ggappraisals.com/contact",
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://www.ggappraisals.com/#website",
      "name": "GG Appraisals",
      "url": "https://www.ggappraisals.com"
    },
    "mainEntity": {
      "@type": "LocalBusiness",
      "@id": "https://www.ggappraisals.com/#organization",
      "name": "GG Appraisals",
      "telephone": "+1-267-632-3162",
      "email": "jordan@ggappraisals.com",
      "image": "https://www.ggappraisals.com/og-image.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Philadelphia",
        "addressRegion": "PA",
        "addressCountry": "US"
      },
      "areaServed": [
        { "@type": "AdministrativeArea", "name": "Philadelphia County" },
        { "@type": "AdministrativeArea", "name": "Montgomery County" },
        { "@type": "AdministrativeArea", "name": "Delaware County" },
        { "@type": "AdministrativeArea", "name": "Chester County" },
        { "@type": "AdministrativeArea", "name": "Bucks County" }
      ]
    }
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Contact GG Appraisals - Property Appraisal Services in PA"
        description="Contact GG Appraisals for professional property appraisal services in Pennsylvania. Call (267) 632-3162 or email jordan@ggappraisals.com or jordancchaplin@gmail.com. Fast turnaround, licensed appraisers serving Philadelphia, Montgomery, and Delaware counties."
        canonical="/contact"
        schema={schema}
      />
      
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Contact Us" }
      ]} />
      {/* Header Section */}
      <section 
        className="section-padding relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${contactHeroBg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container-luxury relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-xl mb-6 text-white">Contact GG Appraisals</h1>
            <p className="body-lg text-white/90 mb-8">
              Ready to get your property appraised? Contact our professional team today. 
              We're here to answer your questions and provide expert guidance on all 
              your appraisal needs.
            </p>
            <NavLink to="/request">
              <Button className="btn-luxury">Request Appraisal Now</Button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <Card key={index} className="border-0 shadow-elegant text-center">
                <CardHeader>
                  <method.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <CardTitle className="heading-md">{method.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-lg font-semibold">{method.primary}</p>
                  <p className="text-sm text-muted-foreground">{method.secondary}</p>
                  <p className="body-elegant">{method.description}</p>
                  {method.title === "Request Form" && (
                    <NavLink to="/request">
                      <Button className="btn-luxury-outline mt-4">Get Started</Button>
                    </NavLink>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detailed Contact Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Service Areas */}
            <div className="space-y-8">
              <Card className="border-0 shadow-elegant">
                <CardHeader>
                  <CardTitle className="heading-md flex items-center space-x-3">
                    <MapPin className="w-6 h-6 text-primary" />
                    <span>Service Areas</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {serviceAreas.map((area, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-lg mb-2">{area.state}</h4>
                      <p className="text-muted-foreground mb-2">{area.coverage}</p>
                      <div className="space-y-1">
                        {area.counties.map((county, countyIndex) => (
                          <div key={countyIndex} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="text-sm">{county}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Professional Information */}
            <div className="space-y-8">
              <Card className="border-0 shadow-elegant">
                <CardHeader>
                  <CardTitle className="heading-md">Professional Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">Licensing & Credentials</h4>
                    <p className="body-elegant">
                      Licensed residential appraisers in Pennsylvania. 
                      All appraisals comply with USPAP (Uniform Standards of Professional 
                      Appraisal Practice) guidelines.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Insurance Coverage</h4>
                    <p className="body-elegant">
                      Fully insured with comprehensive professional liability and 
                      errors & omissions coverage for your peace of mind.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Professional Associations</h4>
                    <p className="body-elegant">
                      Active members of professional appraisal organizations, 
                      maintaining continuing education requirements and industry standards.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-elegant bg-luxury-cream">
                <CardHeader>
                  <CardTitle className="heading-md">Common Questions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-1">How long does an appraisal take?</h4>
                    <p className="body-elegant text-sm">
                      Most residential appraisals are completed within 2-3 business days 
                      from the inspection date.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-1">Do you offer rush services?</h4>
                    <p className="body-elegant text-sm">
                      Yes, expedited services are available for time-sensitive transactions. 
                      Contact us for rush pricing and availability.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-1">What payment methods do you accept?</h4>
                    <p className="body-elegant text-sm">
                      We accept all major credit cards, checks, and electronic transfers. 
                      Payment is due upon delivery of the completed appraisal report.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Renovation Financing Section */}
      <section id="renovation-financing" className="py-12 bg-muted/20">
        <div className="container-luxury max-w-2xl">
          <Card className="border-0 shadow-md">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl font-bold text-foreground">
                Got a Renovation Project in Mind?
              </CardTitle>
              <p className="text-base text-muted-foreground mt-3 leading-relaxed">
                Great! I help folks find the right financing to make their projects happen. Whether it's a flip, 
                a rental rehab, or your dream home makeover, let's chat about loan options that could work for you.
              </p>
            </CardHeader>
            <CardContent>
              <Form {...renovationForm}>
                <form onSubmit={renovationForm.handleSubmit(onRenovationSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={renovationForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={renovationForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={renovationForm.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone (Optional)</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="(555) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={renovationForm.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Type *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select project type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Fix & Flip">Fix & Flip</SelectItem>
                            <SelectItem value="Rental Property Rehab">Rental Property Rehab</SelectItem>
                            <SelectItem value="Primary Residence Renovation">Primary Residence Renovation</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={renovationForm.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Brief Message (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about your project..."
                            className="min-h-[80px] resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Ask About Financing"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </section>

      <RelatedContent links={relatedLinks} title="Next Steps" />
    </div>
  );
};

export default Contact;
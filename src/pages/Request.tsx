import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Clock, Shield, CheckCircle } from "lucide-react";
import requestHeroBg from "@/assets/request-hero-bg.jpg";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  propertyAddress: z.string().min(5, "Please enter the complete property address"),
  propertyType: z.string().min(1, "Please select a property type"),
  appraisalPurpose: z.string().min(1, "Please select the purpose of appraisal"),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const Request = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      propertyAddress: "",
      propertyType: "",
      appraisalPurpose: "",
      notes: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('email', data.email);
      formData.append('phone', data.phone);
      formData.append('propertyAddress', data.propertyAddress);
      formData.append('propertyType', data.propertyType);
      formData.append('appraisalPurpose', data.appraisalPurpose);
      formData.append('notes', data.notes || '');

      const response = await fetch('https://formcarry.com/s/kTs2MVrCcU9', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        toast({
          title: "Request Submitted Successfully!",
          description: "We'll contact you within 24 hours to schedule your appraisal.",
        });
        
        form.reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      toast({
        title: "Submission Error",
        description: "Please try again or call us directly at (267) 632-3162.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const propertyTypes = [
    "Single Family Home",
    "Condominium",
    "Townhome",
    "Multi-Family (2-4 units)",
    "Manufactured Home",
    "Other"
  ];

  const appraisalPurposes = [
    "Refinancing",
    "Home Purchase",
    "Pre-Listing/Sale",
    "Divorce Settlement",
    "Estate Settlement", 
    "Tax Assessment Appeal",
    "Insurance Claim",
    "Investment Analysis",
    "Other"
  ];

  const relatedLinks = [
    {
      title: "Our Appraisals",
      description: "Explore all of our appraisal services including residential, divorce, estate, and pre-listing valuations.",
      href: "/appraisals"
    },
    {
      title: "Contact Us",
      description: "Have questions before requesting? Get in touch with our team for personalized assistance.",
      href: "/contact"
    },
    {
      title: "About Our Process",
      description: "Learn about our streamlined appraisal process and what to expect from start to finish.",
      href: "/about"
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Fast Turnaround",
      description: "Most appraisals completed in 2-3 business days"
    },
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Fully licensed appraisers with comprehensive coverage"
    },
    {
      icon: CheckCircle,
      title: "Accurate Valuations",
      description: "Thorough analysis using latest market data"
    }
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Request a Home Appraisal - Fast PA Service"
        description="Submit your appraisal request online and get a quote within 24 hours. Professional inspections scheduled at your convenience with 2-3 day report delivery."
        canonical="/request"
        ogImage="/og/og-request.jpg"
      />
      
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Request Appraisal" }
      ]} />
      {/* Header Section */}
      <section 
        className="section-padding relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${requestHeroBg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container-luxury relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-xl mb-6 text-white">Request Your Professional Appraisal</h1>
            <p className="body-lg text-white/90 mb-8">
              Complete the form below to request your property appraisal. We'll contact you 
              within 24 hours to discuss your needs and schedule the inspection.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-elegant">
                <CardHeader>
                  <CardTitle className="heading-md">Appraisal Request Form</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      {/* Personal Information */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="John Smith" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address *</FormLabel>
                              <FormControl>
                                <Input placeholder="john@example.com" type="email" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="(555) 123-4567" type="tel" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Property Information */}
                      <div className="border-t pt-6">
                        <h3 className="heading-md mb-4">Property Information</h3>
                        
                        <FormField
                          control={form.control}
                          name="propertyAddress"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Property Address *</FormLabel>
                              <FormControl>
                                <Input placeholder="123 Main Street, Philadelphia, PA 19101" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                          <FormField
                            control={form.control}
                            name="propertyType"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Property Type *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select property type" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {propertyTypes.map((type) => (
                                      <SelectItem key={type} value={type}>
                                        {type}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="appraisalPurpose"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Purpose of Appraisal *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select purpose" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {appraisalPurposes.map((purpose) => (
                                      <SelectItem key={purpose} value={purpose}>
                                        {purpose}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>

                      {/* Additional Information */}
                      <div className="border-t pt-6">
                        <FormField
                          control={form.control}
                          name="notes"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Additional Notes (Optional)</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Any additional information about the property or special requirements..."
                                  className="min-h-[100px]"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button
                        type="submit"
                        className="btn-luxury w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Submitting Request..." : "Submit Appraisal Request"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Benefits */}
              <Card className="border-0 shadow-elegant">
                <CardHeader>
                  <CardTitle className="heading-md">Why Choose GG Appraisals</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <benefit.icon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold mb-1">{benefit.title}</h4>
                        <p className="body-elegant text-sm">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Process Timeline */}
              <Card className="border-0 shadow-elegant">
                <CardHeader>
                  <CardTitle className="heading-md">What Happens Next?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                      1
                    </div>
                    <span className="text-sm">We review your request within 24 hours</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                      2
                    </div>
                    <span className="text-sm">Schedule property inspection at your convenience</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                      3
                    </div>
                    <span className="text-sm">Receive detailed appraisal report in 2-3 days</span>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="border-0 shadow-elegant bg-luxury-cream">
                <CardHeader>
                  <CardTitle className="heading-md">Need Help?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="body-elegant mb-4">
                    Have questions about our services? Contact us directly:
                  </p>
                  <div className="space-y-2 text-sm">
                    <p><strong>Phone:</strong> (267) 632-3162</p>
                    <p><strong>Email:</strong> jordan@ggappraisals.com</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <RelatedContent links={relatedLinks} title="Learn More" />
    </div>
  );
};

export default Request;
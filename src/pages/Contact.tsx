import { NavLink } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Phone",
      primary: "(555) 123-4567",
      secondary: "Call for immediate assistance",
      description: "Speak directly with our appraisal team for questions about your property valuation needs."
    },
    {
      icon: Mail,
      title: "Email",
      primary: "info@ggappraisals.com",
      secondary: "Professional inquiries welcome",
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
    },
    {
      state: "Arizona",
      counties: ["Maricopa County"], 
      coverage: "Phoenix metropolitan area"
    }
  ];

  const businessHours = [
    { days: "Monday - Friday", hours: "8:00 AM - 6:00 PM" },
    { days: "Saturday", hours: "9:00 AM - 3:00 PM" },
    { days: "Sunday", hours: "By appointment only" }
  ];

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="section-padding bg-luxury-cream">
        <div className="container-luxury">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-xl mb-6">Contact GG Appraisals</h1>
            <p className="body-lg text-muted-foreground mb-8">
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
            {/* Business Hours & Service Areas */}
            <div className="space-y-8">
              <Card className="border-0 shadow-elegant">
                <CardHeader>
                  <CardTitle className="heading-md flex items-center space-x-3">
                    <Clock className="w-6 h-6 text-primary" />
                    <span>Business Hours</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-medium">{schedule.days}</span>
                      <span className="text-muted-foreground">{schedule.hours}</span>
                    </div>
                  ))}
                  <div className="border-t pt-4 mt-4">
                    <p className="body-elegant text-sm">
                      <strong>Emergency/Rush Services:</strong> Available by special arrangement. 
                      Contact us for expedited appraisal needs.
                    </p>
                  </div>
                </CardContent>
              </Card>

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
                      Licensed residential appraisers in Pennsylvania and Arizona. 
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

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-luxury text-center">
          <h2 className="heading-lg mb-6">Ready to Get Started?</h2>
          <p className="body-lg mb-8 max-w-2xl mx-auto opacity-90">
            Contact us today to discuss your appraisal needs. Our professional team 
            is ready to provide fast, accurate, and reliable property valuations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NavLink to="/request">
              <Button className="btn-luxury-outline text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Request Appraisal
              </Button>
            </NavLink>
            <Button className="btn-luxury-ghost text-primary-foreground hover:border-primary-foreground">
              <Phone className="w-4 h-4 mr-2" />
              Call (555) 123-4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
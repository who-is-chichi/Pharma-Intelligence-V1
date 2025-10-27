import { Button } from "../../ui/button";
import { Card } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you within 24 hours.");
  };

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-semibold mb-4 text-gradient">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground font-medium">
              We'd love to hear from you. Our team is here to help.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="p-8 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
              <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="font-semibold">First Name</Label>
                    <Input id="firstName" required className="font-medium" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="font-semibold">Last Name</Label>
                    <Input id="lastName" required className="font-medium" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="font-semibold">Email</Label>
                  <Input id="email" type="email" required className="font-medium" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="font-semibold">Company</Label>
                  <Input id="company" required className="font-medium" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-semibold">Message</Label>
                  <Textarea 
                    id="message" 
                    rows={5} 
                    required 
                    className="font-medium resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium"
                  style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}
                >
                  Send Message
                </Button>
              </form>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0072B1] to-[#00BFA5] flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-sm text-muted-foreground font-medium">support@pharmaintelligence.com</p>
                      <p className="text-sm text-muted-foreground font-medium">sales@pharmaintelligence.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0072B1] to-[#00BFA5] flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-sm text-muted-foreground font-medium">1-800-PHARMA-AI</p>
                      <p className="text-sm text-muted-foreground font-medium">Mon-Fri 9am-6pm EST</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0072B1] to-[#00BFA5] flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Office</h3>
                      <p className="text-sm text-muted-foreground font-medium">123 Innovation Drive</p>
                      <p className="text-sm text-muted-foreground font-medium">Boston, MA 02134</p>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="p-6 border border-border/50 bg-gradient-to-br from-[#0072B1]/5 to-[#00BFA5]/5">
                <h3 className="font-semibold mb-2">Enterprise Sales</h3>
                <p className="text-sm text-muted-foreground font-medium mb-4">
                  Looking for a custom solution? Our enterprise team can help you design the perfect plan.
                </p>
                <Button variant="outline" className="w-full font-medium hover:border-[#0072B1]/50">
                  Schedule a Demo
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

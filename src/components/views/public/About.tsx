import { Link } from "react-router-dom";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";
import { Target, Users, Zap, ArrowRight } from "lucide-react";

export function About() {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Empowering pharmaceutical leaders to make faster, smarter decisions that improve patient outcomes.",
    },
    {
      icon: Users,
      title: "Customer-First",
      description: "Every feature we build is designed with our users' strategic needs at the forefront.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Leveraging cutting-edge AI and data science to solve complex pharmaceutical challenges.",
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-semibold mb-4 text-gradient">
            About Pharma Intelligence
          </h1>
          <p className="text-lg text-muted-foreground font-medium">
            We're on a mission to transform how pharmaceutical executives make strategic decisions.
          </p>
        </div>

        {/* Story */}
        <div className="max-w-4xl mx-auto mb-20">
          <Card className="p-8 md:p-12 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
            <h2 className="text-2xl font-semibold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground font-medium">
              <p>
                Founded in 2023 by a team of pharmaceutical executives and AI researchers, Pharma Intelligence was born from a simple observation: the pharmaceutical industry generates massive amounts of data, but executives lack the tools to turn that data into actionable insights quickly.
              </p>
              <p>
                Traditional market research takes weeks or months to deliver answers. In today's fast-paced market, that's simply too slow. We built Pharma Intelligence to give C-suite leaders the power to get instant, AI-powered answers to their most critical strategic questions.
              </p>
              <p>
                Today, we're trusted by over 500 pharmaceutical executives at 20 of the world's largest pharma companies. We're helping them make faster decisions, identify opportunities earlier, and stay ahead of the competition.
              </p>
            </div>
          </Card>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <Card key={idx} className="p-6 border border-border/50 text-center" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[#0072B1] to-[#00BFA5] mb-4">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground font-medium">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <Card className="p-12 text-center border border-border/50 bg-gradient-to-br from-[#0072B1]/5 to-[#00BFA5]/5" style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)' }}>
          <h2 className="text-3xl font-semibold mb-4">Join Us on Our Mission</h2>
          <p className="text-lg text-muted-foreground font-medium mb-8 max-w-2xl mx-auto">
            See how Pharma Intelligence can transform your strategic decision-making process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium h-12 px-8" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
              <Link to="/signup">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-medium h-12 px-8 hover:border-[#0072B1]/50">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

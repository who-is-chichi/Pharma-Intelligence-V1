import { Link } from "react-router-dom";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";
import { CheckCircle2, BarChart3, Brain, Zap, Shield, Globe, ArrowRight } from "lucide-react";

export function Homepage() {
  const features = [
    {
      icon: BarChart3,
      title: "Real-Time Market Signals",
      description: "Track competitor moves, regulatory changes, and market trends as they happen",
    },
    {
      icon: Brain,
      title: "AI-Powered Copilot",
      description: "Get instant answers to complex strategic questions with our intelligent Q&A system",
    },
    {
      icon: Zap,
      title: "Scenario Planning",
      description: "Model multiple strategic scenarios and understand potential outcomes before committing",
    },
    {
      icon: Globe,
      title: "Competitive Benchmarks",
      description: "Compare your performance against industry peers with comprehensive analytics",
    },
    {
      icon: Shield,
      title: "Strategic Dossiers",
      description: "Build comprehensive competitive profiles and market intelligence reports",
    },
    {
      icon: CheckCircle2,
      title: "Smart Alerts",
      description: "Never miss critical market events with customizable notifications",
    },
  ];

  const stats = [
    { value: "500+", label: "Pharmaceutical Executives" },
    { value: "50M+", label: "Data Points Analyzed" },
    { value: "99.9%", label: "Uptime Guarantee" },
    { value: "24/7", label: "Expert Support" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0072B1]/10 via-transparent to-[#00BFA5]/10" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glass border border-border/50 text-sm font-medium">
              <Zap className="h-4 w-4 text-[#00BFA5]" />
              <span>Trusted by Top 20 Pharma Companies</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-semibold text-gradient">
              Strategic Intelligence for Pharmaceutical Leaders
            </h1>
            
            <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
              Make faster, smarter decisions with AI-powered market insights, competitive intelligence, and scenario planning tools built for the C-suite.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium h-12 px-8" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
                <Link to="/signup">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-medium h-12 px-8 hover:border-[#0072B1]/50">
                <Link to="/pricing">View Pricing</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-3xl font-semibold text-gradient">{stat.value}</div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background-elevated">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              Everything You Need to Stay Ahead
            </h2>
            <p className="text-lg text-muted-foreground font-medium">
              Comprehensive tools designed specifically for pharmaceutical executives making strategic decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card key={idx} className="p-6 border border-border/50 hover:border-border transition-all" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-[#0072B1] to-[#00BFA5] mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground font-medium">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-12 text-center border border-border/50 bg-gradient-to-br from-[#0072B1]/5 to-[#00BFA5]/5" style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)' }}>
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              Ready to Transform Your Strategy?
            </h2>
            <p className="text-lg text-muted-foreground font-medium mb-8 max-w-2xl mx-auto">
              Join hundreds of pharmaceutical executives who trust Pharma Intelligence for their strategic decision-making.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium h-12 px-8" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
                <Link to="/signup">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-medium h-12 px-8 hover:border-[#0072B1]/50">
                <Link to="/contact">Contact Sales</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

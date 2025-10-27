import { Link } from "react-router-dom";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { 
  BarChart3, 
  Brain, 
  Zap, 
  Globe, 
  Shield, 
  Users, 
  Bell, 
  FileText,
  TrendingUp,
  Target,
  Lock,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export function Features() {
  const coreFeatures = [
    {
      icon: BarChart3,
      title: "Signals Feed",
      description: "Monitor real-time market intelligence across competitors, regulations, and industry trends",
      benefits: [
        "AI-powered signal detection",
        "Custom filters and tags",
        "Confidence scoring",
        "Impact analysis",
      ],
    },
    {
      icon: Brain,
      title: "AI Copilot",
      description: "Get instant answers to complex strategic questions with context-aware AI",
      benefits: [
        "Natural language queries",
        "Multi-source analysis",
        "Citation tracking",
        "Export capabilities",
      ],
    },
    {
      icon: Zap,
      title: "Scenario Lab",
      description: "Model and compare multiple strategic scenarios before making decisions",
      benefits: [
        "Interactive modeling",
        "Risk assessment",
        "Outcome predictions",
        "Side-by-side comparison",
      ],
    },
    {
      icon: Globe,
      title: "Competitive Benchmarks",
      description: "Compare your performance against industry peers with comprehensive analytics",
      benefits: [
        "Real-time data updates",
        "Custom peer groups",
        "Interactive visualizations",
        "Trend analysis",
      ],
    },
    {
      icon: FileText,
      title: "Strategic Dossiers",
      description: "Build and maintain comprehensive competitive intelligence profiles",
      benefits: [
        "Automated updates",
        "Multi-format export",
        "Collaboration tools",
        "Version history",
      ],
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Never miss critical events with intelligent, customizable notifications",
      benefits: [
        "Priority-based alerts",
        "Multi-channel delivery",
        "Smart filtering",
        "Scheduled digests",
      ],
    },
  ];

  const enterpriseFeatures = [
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "SOC 2 Type II, GDPR, HIPAA compliant with advanced encryption",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Shared workspaces, role-based access, and real-time collaboration",
    },
    {
      icon: Target,
      title: "Custom Integrations",
      description: "Connect with your existing tools via REST API and webhooks",
    },
    {
      icon: TrendingUp,
      title: "Advanced Analytics",
      description: "Deep insights with predictive modeling and machine learning",
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium">
            Comprehensive Platform
          </Badge>
          <h1 className="text-4xl md:text-5xl font-semibold mb-4 text-gradient">
            Everything You Need for Strategic Intelligence
          </h1>
          <p className="text-lg text-muted-foreground font-medium">
            A complete suite of tools designed specifically for pharmaceutical executives making critical decisions.
          </p>
        </div>

        {/* Core Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {coreFeatures.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card
                key={idx}
                className="p-6 border border-border/50 hover:border-border transition-all group"
                style={{ boxShadow: "0 4px 8px -2px rgba(0, 0, 0, 0.4)" }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-[#0072B1] to-[#00BFA5] mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground font-medium mb-4">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIdx) => (
                    <li
                      key={benefitIdx}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#66BB6A]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Enterprise Features */}
        <div className="bg-gradient-to-br from-background-elevated to-background-section rounded-xl p-8 md:p-12 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold mb-4">Enterprise-Grade Features</h2>
            <p className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto">
              Built for security, scalability, and seamless integration with your existing infrastructure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {enterpriseFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[#0072B1]/20 to-[#00BFA5]/20 mb-4">
                    <Icon className="h-7 w-7 text-[#00BFA5]" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground font-medium">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <Card
          className="p-12 text-center border border-border/50 bg-gradient-to-br from-[#0072B1]/5 to-[#00BFA5]/5"
          style={{ boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)" }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Ready to See It in Action?
          </h2>
          <p className="text-lg text-muted-foreground font-medium mb-8 max-w-2xl mx-auto">
            Start your 14-day free trial and experience the power of Pharma Intelligence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium h-12 px-8"
              style={{ boxShadow: "0 4px 12px rgba(0, 114, 177, 0.3)" }}
            >
              <Link to="/signup">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="font-medium h-12 px-8 hover:border-[#0072B1]/50"
            >
              <Link to="/pricing">View Pricing</Link>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

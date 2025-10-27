import { Link } from "react-router-dom";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { CheckCircle2, Zap, Building2, Crown } from "lucide-react";

export function Pricing() {
  const plans = [
    {
      name: "Starter",
      icon: Zap,
      price: "$499",
      period: "per month",
      description: "Perfect for individual executives and small teams",
      features: [
        "Up to 5 team members",
        "50,000 API calls/month",
        "100 scenario runs/month",
        "Real-time market signals",
        "AI Copilot Q&A",
        "Basic benchmarks",
        "Email support",
        "50 GB storage",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Professional",
      icon: Building2,
      price: "$1,999",
      period: "per month",
      description: "For growing teams that need advanced analytics",
      features: [
        "Up to 25 team members",
        "250,000 API calls/month",
        "500 scenario runs/month",
        "Everything in Starter, plus:",
        "Advanced scenario planning",
        "Competitive dossiers",
        "Custom alerts & workflows",
        "Priority support",
        "250 GB storage",
        "SSO integration",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      icon: Crown,
      price: "$4,999",
      period: "per month",
      description: "For large organizations with complex needs",
      features: [
        "Up to 50 team members",
        "500,000 API calls/month",
        "1,000 scenario runs/month",
        "Everything in Professional, plus:",
        "Dedicated account manager",
        "Custom integrations",
        "Advanced security & compliance",
        "24/7 phone support",
        "500 GB storage",
        "On-premise deployment option",
        "Custom training",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  const faqs = [
    {
      question: "Can I try before I buy?",
      answer: "Yes! We offer a 14-day free trial on all plans. No credit card required.",
    },
    {
      question: "What happens when I exceed my limits?",
      answer: "We'll notify you when you're approaching your limits. You can upgrade your plan anytime or purchase additional capacity.",
    },
    {
      question: "Can I change plans later?",
      answer: "Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect immediately.",
    },
    {
      question: "Do you offer discounts for annual billing?",
      answer: "Yes, save 20% when you pay annually instead of monthly.",
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-semibold mb-4 text-gradient">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-muted-foreground font-medium">
            Choose the plan that fits your needs. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, idx) => {
            const Icon = plan.icon;
            return (
              <Card
                key={idx}
                className={`p-8 border transition-all ${
                  plan.popular
                    ? "border-[#0072B1] shadow-xl scale-105"
                    : "border-border/50 hover:border-border"
                }`}
                style={{
                  boxShadow: plan.popular
                    ? "0 12px 32px rgba(0, 114, 177, 0.3)"
                    : "0 4px 8px -2px rgba(0, 0, 0, 0.4)",
                }}
              >
                {plan.popular && (
                  <Badge className="mb-4 bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium">
                    Most Popular
                  </Badge>
                )}

                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-[#0072B1] to-[#00BFA5] mb-4">
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground font-medium mb-6">
                  {plan.description}
                </p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-semibold text-gradient">{plan.price}</span>
                    <span className="text-sm text-muted-foreground font-medium">{plan.period}</span>
                  </div>
                </div>

                <Button
                  asChild
                  className={`w-full mb-6 font-medium ${
                    plan.popular
                      ? "bg-gradient-to-r from-[#0072B1] to-[#00BFA5]"
                      : ""
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                  style={
                    plan.popular
                      ? { boxShadow: "0 4px 12px rgba(0, 114, 177, 0.3)" }
                      : {}
                  }
                >
                  <Link to={plan.cta === "Contact Sales" ? "/contact" : "/signup"}>
                    {plan.cta}
                  </Link>
                </Button>

                <ul className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <li
                      key={featureIdx}
                      className="flex items-start gap-3 text-sm font-medium"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#66BB6A] flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <Card key={idx} className="p-6 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground font-medium">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <h3 className="text-2xl font-semibold mb-4">Still have questions?</h3>
          <p className="text-muted-foreground font-medium mb-6">
            Our team is here to help you find the right plan for your needs.
          </p>
          <Button asChild size="lg" variant="outline" className="font-medium hover:border-[#0072B1]/50">
            <Link to="/contact">Contact Sales</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

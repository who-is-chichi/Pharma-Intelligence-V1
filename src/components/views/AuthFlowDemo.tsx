import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Auth } from "./Auth";
import { PasswordReset } from "./PasswordReset";
import { EmailVerification } from "./EmailVerification";
import { ArrowRight, Mail, Lock, CheckCircle2, RotateCcw } from "lucide-react";

type DemoFlow = "selector" | "auth" | "password-reset" | "email-verification";
type VerificationMode = "sent" | "verifying" | "verified" | "error";

export function AuthFlowDemo() {
  const [currentFlow, setCurrentFlow] = useState<DemoFlow>("selector");
  const [verificationMode, setVerificationMode] = useState<VerificationMode>("sent");

  const flows = [
    {
      id: "auth" as DemoFlow,
      title: "Login & Signup",
      description: "Unified authentication with tabbed interface",
      icon: Lock,
      color: "from-[#0072B1] to-[#00BFA5]",
      features: ["Email/password login", "New account creation", "Terms acceptance", "SSO option (enterprise)"]
    },
    {
      id: "password-reset" as DemoFlow,
      title: "Password Reset",
      description: "3-step password recovery flow",
      icon: RotateCcw,
      color: "from-[#FB8C00] to-[#FFA726]",
      features: ["Email validation", "Confirmation screen", "New password setup", "Success state"]
    },
    {
      id: "email-verification" as DemoFlow,
      title: "Email Verification",
      description: "Account activation and verification",
      icon: Mail,
      color: "from-[#43A047] to-[#66BB6A]",
      features: ["Verification email sent", "Resend capability", "Success confirmation", "Error handling"]
    }
  ];

  if (currentFlow === "selector") {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-background via-background to-background-section/30 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl bg-gradient-to-br from-[#0072B1] to-[#00BFA5] mb-6" style={{ boxShadow: '0 0 32px rgba(0, 191, 165, 0.4)' }}>
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h1 className="text-4xl font-semibold text-gradient mb-3">
              Pharma Intelligence
            </h1>
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Authentication Flow Demo
            </h2>
            <p className="text-muted-foreground font-medium max-w-2xl mx-auto">
              Explore the complete authentication experience including login, password reset, and email verification flows
            </p>
          </div>

          {/* Flow Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {flows.map((flow) => {
              const Icon = flow.icon;
              return (
                <Card
                  key={flow.id}
                  className="p-6 border border-border/50 hover:border-border transition-all cursor-pointer group"
                  style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}
                  onClick={() => setCurrentFlow(flow.id)}
                >
                  <div className="space-y-4">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${flow.color} group-hover:scale-110 transition-transform`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    
                    <div>
                      <h3 className="font-semibold mb-2">{flow.title}</h3>
                      <p className="text-sm text-muted-foreground font-medium mb-4">
                        {flow.description}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {flow.features.map((feature, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground font-medium flex items-center gap-2">
                          <CheckCircle2 className="h-3 w-3 text-[#66BB6A]" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full bg-gradient-to-r ${flow.color} font-medium group-hover:shadow-lg transition-all`}
                      onClick={() => setCurrentFlow(flow.id)}
                    >
                      View Demo
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Email Verification Mode Selector */}
          <Card className="p-6 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
            <h3 className="font-semibold mb-4">Email Verification Modes</h3>
            <p className="text-sm text-muted-foreground font-medium mb-4">
              Choose which state of the email verification flow you'd like to preview:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Button
                onClick={() => {
                  setVerificationMode("sent");
                  setCurrentFlow("email-verification");
                }}
                variant={verificationMode === "sent" ? "default" : "outline"}
                className={verificationMode === "sent" ? "bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium" : "font-medium"}
              >
                <Mail className="h-4 w-4 mr-2" />
                Email Sent
              </Button>
              <Button
                onClick={() => {
                  setVerificationMode("verifying");
                  setCurrentFlow("email-verification");
                }}
                variant={verificationMode === "verifying" ? "default" : "outline"}
                className={verificationMode === "verifying" ? "bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium" : "font-medium"}
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Verifying
              </Button>
              <Button
                onClick={() => {
                  setVerificationMode("verified");
                  setCurrentFlow("email-verification");
                }}
                variant={verificationMode === "verified" ? "default" : "outline"}
                className={verificationMode === "verified" ? "bg-gradient-to-r from-[#43A047] to-[#66BB6A] font-medium" : "font-medium"}
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Verified
              </Button>
              <Button
                onClick={() => {
                  setVerificationMode("error");
                  setCurrentFlow("email-verification");
                }}
                variant={verificationMode === "error" ? "default" : "outline"}
                className={verificationMode === "error" ? "bg-gradient-to-r from-[#E53935] to-[#EF5350] font-medium" : "font-medium"}
              >
                Error State
              </Button>
            </div>
          </Card>

          {/* Features */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0072B1]/20 mb-4">
                <CheckCircle2 className="h-6 w-6 text-[#00BFA5]" />
              </div>
              <h3 className="font-semibold mb-2">Pharma Design System</h3>
              <p className="text-sm text-muted-foreground font-medium">
                Consistent colors (#0072B1, #00BFA5), Inter font, and executive-grade shadows
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0072B1]/20 mb-4">
                <CheckCircle2 className="h-6 w-6 text-[#00BFA5]" />
              </div>
              <h3 className="font-semibold mb-2">Mobile Responsive</h3>
              <p className="text-sm text-muted-foreground font-medium">
                Optimized for all devices from 320px mobile to desktop displays
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0072B1]/20 mb-4">
                <CheckCircle2 className="h-6 w-6 text-[#00BFA5]" />
              </div>
              <h3 className="font-semibold mb-2">Toast Notifications</h3>
              <p className="text-sm text-muted-foreground font-medium">
                Success and error states with elegant toast notifications
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show selected flow
  return (
    <div className="relative">
      {/* Back Button */}
      <div className="absolute top-4 left-4 z-50">
        <Button
          onClick={() => setCurrentFlow("selector")}
          variant="outline"
          className="font-medium hover:border-[#0072B1]/50 bg-background/80 backdrop-blur-sm"
        >
          <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
          Back to Menu
        </Button>
      </div>

      {/* Flow Content */}
      {currentFlow === "auth" && (
        <Auth 
          onAuthSuccess={() => setCurrentFlow("selector")}
          onForgotPassword={() => setCurrentFlow("password-reset")}
        />
      )}
      
      {currentFlow === "password-reset" && (
        <PasswordReset
          onBackToLogin={() => setCurrentFlow("auth")}
          onResetSuccess={() => setCurrentFlow("auth")}
        />
      )}
      
      {currentFlow === "email-verification" && (
        <EmailVerification
          email="demo.user@pharmaintelligence.com"
          mode={verificationMode}
          onContinue={() => setCurrentFlow("selector")}
          onResendEmail={() => {}}
        />
      )}
    </div>
  );
}

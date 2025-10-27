import { useState, useEffect } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Mail, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface EmailVerificationProps {
  email?: string;
  onContinue: () => void;
  onResendEmail?: () => void;
  mode?: "sent" | "verifying" | "verified" | "error";
}

export function EmailVerification({ 
  email = "user@company.com", 
  onContinue,
  onResendEmail,
  mode: initialMode = "sent"
}: EmailVerificationProps) {
  const [mode, setMode] = useState<"sent" | "verifying" | "verified" | "error">(initialMode);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // Countdown timer for resend button
  useEffect(() => {
    if (mode === "sent" && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setCanResend(true);
    }
  }, [countdown, mode]);

  const handleResendEmail = () => {
    if (onResendEmail) {
      onResendEmail();
    }
    
    toast.success("Verification email sent!");
    setCountdown(60);
    setCanResend(false);
  };

  const handleVerify = () => {
    setMode("verifying");
    
    // Simulate verification process
    setTimeout(() => {
      const isSuccess = Math.random() > 0.1; // 90% success rate for demo
      
      if (isSuccess) {
        setMode("verified");
        toast.success("Email verified successfully!");
      } else {
        setMode("error");
        toast.error("Verification failed. Please try again.");
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-background via-background to-background-section/30 p-4">
      <Card 
        className="w-full max-w-md border border-border/50 transition-all duration-300 hover:shadow-2xl"
        style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)' }}
      >
        <div className="p-8">
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-[#0072B1] to-[#00BFA5] mb-4" style={{ boxShadow: '0 0 24px rgba(0, 191, 165, 0.4)' }}>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h1 className="text-2xl font-semibold text-gradient">Pharma Intelligence</h1>
            <p className="text-sm text-muted-foreground mt-2">
              {mode === "sent" && "Verify your email"}
              {mode === "verifying" && "Verifying email..."}
              {mode === "verified" && "Email verified"}
              {mode === "error" && "Verification failed"}
            </p>
          </div>

          {/* Verification Email Sent */}
          {mode === "sent" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#0072B1]/20 to-[#00BFA5]/20 mb-4 animate-pulse">
                <Mail className="h-10 w-10 text-[#00BFA5]" />
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">Check your inbox</h3>
                <p className="text-sm text-muted-foreground font-medium">
                  We've sent a verification link to
                </p>
                <p className="text-sm font-semibold text-[#00BFA5] break-all">
                  {email}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-glass border border-border/50 space-y-3 text-left">
                <p className="text-xs font-semibold text-foreground">
                  📧 Next steps:
                </p>
                <ol className="text-xs text-muted-foreground font-medium space-y-2 list-decimal list-inside">
                  <li>Open the email from Pharma Intelligence</li>
                  <li>Click the verification link</li>
                  <li>Return here to continue</li>
                </ol>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleVerify}
                  className="w-full bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium"
                  style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}
                >
                  I've Verified My Email
                </Button>

                <div className="text-center">
                  <p className="text-xs text-muted-foreground font-medium mb-2">
                    Didn't receive the email?
                  </p>
                  <Button
                    onClick={handleResendEmail}
                    variant="outline"
                    className="font-medium hover:border-[#0072B1]/50"
                    disabled={!canResend}
                  >
                    {canResend ? (
                      "Resend Email"
                    ) : (
                      `Resend in ${countdown}s`
                    )}
                  </Button>
                </div>
              </div>

              <div className="pt-4 p-4 rounded-lg bg-[#FB8C00]/10 border border-[#FB8C00]/20">
                <p className="text-xs text-[#FFA726] font-medium">
                  ⚠️ Check your spam folder if you don't see the email within 5 minutes
                </p>
              </div>
            </div>
          )}

          {/* Verifying State */}
          {mode === "verifying" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#0072B1]/20 to-[#00BFA5]/20 mb-4">
                <Loader2 className="h-10 w-10 text-[#00BFA5] animate-spin" />
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">Verifying your email...</h3>
                <p className="text-sm text-muted-foreground font-medium">
                  Please wait while we confirm your email address
                </p>
              </div>

              <div className="flex justify-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#00BFA5] animate-pulse" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#00BFA5] animate-pulse" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#00BFA5] animate-pulse" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          {/* Email Verified Success */}
          {mode === "verified" && (
            <div className="space-y-6 text-center">
              <div 
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#43A047]/20 to-[#66BB6A]/20 mb-4 animate-bounce"
                style={{ animationDuration: '0.6s', animationIterationCount: '2' }}
              >
                <CheckCircle2 className="h-10 w-10 text-[#66BB6A]" />
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-[#66BB6A]">Email Verified!</h3>
                <p className="text-sm text-muted-foreground font-medium">
                  Your email has been successfully verified.
                </p>
                <p className="text-xs text-muted-foreground font-medium">
                  You can now access all features of Pharma Intelligence.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#43A047]/10 border border-[#43A047]/20">
                <div className="flex items-start gap-3 text-left">
                  <CheckCircle2 className="h-5 w-5 text-[#66BB6A] mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#66BB6A]">
                      Welcome to Pharma Intelligence!
                    </p>
                    <p className="text-xs text-muted-foreground font-medium">
                      Your account is now fully activated and ready to use.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={onContinue}
                className="w-full bg-gradient-to-r from-[#43A047] to-[#66BB6A] font-medium"
                style={{ boxShadow: '0 4px 12px rgba(67, 160, 71, 0.3)' }}
              >
                Continue to Dashboard
              </Button>

              <p className="text-xs text-muted-foreground font-medium">
                Get started by exploring your personalized dashboard
              </p>
            </div>
          )}

          {/* Verification Error */}
          {mode === "error" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#E53935]/20 to-[#EF5350]/20 mb-4">
                <AlertCircle className="h-10 w-10 text-[#EF5350]" />
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-[#EF5350]">Verification Failed</h3>
                <p className="text-sm text-muted-foreground font-medium">
                  We couldn't verify your email address.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#E53935]/10 border border-[#E53935]/20 text-left">
                <p className="text-xs font-semibold text-[#EF5350] mb-2">
                  Common issues:
                </p>
                <ul className="text-xs text-muted-foreground font-medium space-y-1 list-disc list-inside">
                  <li>The verification link may have expired</li>
                  <li>The link may have already been used</li>
                  <li>There may be a connectivity issue</li>
                </ul>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => setMode("sent")}
                  className="w-full bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium"
                  style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}
                >
                  Request New Verification Email
                </Button>

                <Button
                  onClick={handleVerify}
                  variant="outline"
                  className="w-full font-medium hover:border-[#0072B1]/50"
                >
                  Try Verifying Again
                </Button>
              </div>

              <p className="text-xs text-muted-foreground font-medium">
                Need help? Contact{" "}
                <a href="mailto:support@pharmaintelligence.com" className="text-[#00BFA5] hover:underline">
                  support@pharmaintelligence.com
                </a>
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

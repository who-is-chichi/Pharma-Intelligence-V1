import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { auth } from "../../lib/firebase";
import { reload } from "firebase/auth";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Mail, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function EmailVerification() {
  const navigate = useNavigate();
  const { userEmail, sendVerificationEmail, user } = useAuth();
  const email = userEmail || "user@company.com";
  const [mode, setMode] = useState<"sent" | "verifying" | "verified" | "error">("sent");
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [verifyError, setVerifyError] = useState("");

  // If already verified on mount, go to dashboard
  useEffect(() => {
    if (user?.emailVerified) {
      navigate("/app/dashboard");
    }
  }, [user, navigate]);

  useEffect(() => {
    if (mode === "sent" && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setCanResend(true);
    }
  }, [countdown, mode]);

  const handleResendEmail = async () => {
    try {
      await sendVerificationEmail();
      toast.success("Verification email sent!");
      setCountdown(60);
      setCanResend(false);
    } catch {
      toast.error("Failed to resend. Please try again.");
    }
  };

  const handleVerify = async () => {
    setMode("verifying");
    setVerifyError("");
    try {
      if (auth.currentUser) {
        await reload(auth.currentUser);
        if (auth.currentUser.emailVerified) {
          setMode("verified");
          toast.success("Email verified successfully!");
        } else {
          setMode("sent");
          setVerifyError("Email not yet verified. Please click the link in your inbox first.");
        }
      }
    } catch {
      setMode("error");
      toast.error("Verification check failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-background via-background to-background-section/30 p-4">
      <Card
        className="w-full max-w-md border border-border/50 transition-all duration-300 hover:shadow-2xl"
        style={{ boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)" }}
      >
        <div className="p-8">
          <div className="text-center mb-8">
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-[#0072B1] to-[#00BFA5] mb-4"
              style={{ boxShadow: "0 0 24px rgba(0, 191, 165, 0.4)" }}
            >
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

          {mode === "sent" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#0072B1]/20 to-[#00BFA5]/20 mb-4 animate-pulse">
                <Mail className="h-10 w-10 text-[#00BFA5]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Check your inbox</h3>
                <p className="text-sm text-muted-foreground font-medium">We sent a verification link to</p>
                <p className="text-sm font-semibold text-[#00BFA5] break-all">{email}</p>
              </div>
              <div className="p-4 rounded-lg bg-glass border border-border/50 space-y-3 text-left">
                <p className="text-xs font-semibold text-foreground">Next steps:</p>
                <ol className="text-xs text-muted-foreground font-medium space-y-2 list-decimal list-inside">
                  <li>Open the email from Pharma Intelligence</li>
                  <li>Click the verification link</li>
                  <li>Return here and click the button below</li>
                </ol>
              </div>
              {verifyError && <p className="text-sm text-red-400 font-medium">{verifyError}</p>}
              <div className="space-y-3">
                <Button onClick={handleVerify} className="w-full bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium" style={{ boxShadow: "0 4px 12px rgba(0, 114, 177, 0.3)" }}>
                  I&apos;ve Verified My Email
                </Button>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground font-medium mb-2">Didn&apos;t receive the email?</p>
                  <Button onClick={handleResendEmail} variant="outline" className="font-medium hover:border-[#0072B1]/50" disabled={!canResend}>
                    {canResend ? "Resend Email" : `Resend in ${countdown}s`}
                  </Button>
                </div>
              </div>
              <div className="pt-4 p-4 rounded-lg bg-[#FB8C00]/10 border border-[#FB8C00]/20">
                <p className="text-xs text-[#FFA726] font-medium">Check your spam folder if you don&apos;t see the email within 5 minutes</p>
              </div>
            </div>
          )}

          {mode === "verifying" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#0072B1]/20 to-[#00BFA5]/20 mb-4">
                <Loader2 className="h-10 w-10 text-[#00BFA5] animate-spin" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Checking verification...</h3>
                <p className="text-sm text-muted-foreground font-medium">Please wait while we confirm your email address</p>
              </div>
            </div>
          )}

          {mode === "verified" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#43A047]/20 to-[#66BB6A]/20 mb-4">
                <CheckCircle2 className="h-10 w-10 text-[#66BB6A]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-[#66BB6A]">Email Verified!</h3>
                <p className="text-sm text-muted-foreground font-medium">Your email has been successfully verified.</p>
              </div>
              <Button onClick={() => navigate("/app/dashboard")} className="w-full bg-gradient-to-r from-[#43A047] to-[#66BB6A] font-medium" style={{ boxShadow: "0 4px 12px rgba(67, 160, 71, 0.3)" }}>
                Continue to Dashboard
              </Button>
            </div>
          )}

          {mode === "error" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#E53935]/20 to-[#EF5350]/20 mb-4">
                <AlertCircle className="h-10 w-10 text-[#EF5350]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-[#EF5350]">Verification Failed</h3>
                <p className="text-sm text-muted-foreground font-medium">We couldn&apos;t check your verification status.</p>
              </div>
              <Button onClick={() => setMode("sent")} className="w-full bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium">Try Again</Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { getFirebaseErrorMessage } from "../../lib/firebase";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Progress } from "../ui/progress";
import { Mail, ArrowLeft } from "lucide-react";
import { toast } from "sonner@2.0.3";

type ResetStep = "request" | "check-email";

export function PasswordReset() {
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  const [currentStep, setCurrentStep] = useState<ResetStep>("request");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    setError("");
    setIsLoading(true);
    try {
      await resetPassword(email);
      setCurrentStep("check-email");
      toast.success("Password reset email sent");
    } catch (err) {
      setError(getFirebaseErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await resetPassword(email);
      toast.success("Reset email resent");
    } catch (err) {
      toast.error(getFirebaseErrorMessage(err));
    } finally {
      setIsLoading(false);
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
              {currentStep === "request" ? "Reset your password" : "Check your email"}
            </p>
          </div>

          <div className="mb-8">
            <Progress value={currentStep === "request" ? 50 : 100} className="h-2 bg-glass" style={{ background: "rgba(255, 255, 255, 0.05)" }} />
            <div className="flex justify-between mt-2 text-xs text-muted-foreground font-medium">
              <span className={currentStep === "request" ? "text-[#00BFA5]" : ""}>Request</span>
              <span className={currentStep === "check-email" ? "text-[#00BFA5]" : ""}>Check Email</span>
            </div>
          </div>

          {currentStep === "request" && (
            <form onSubmit={handleRequestReset} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#00BFA5]" />
                  Email Address
                </Label>
                <Input id="email" type="email" placeholder="your.email@company.com" value={email} onChange={(e) => setEmail(e.target.value)} className="font-medium bg-glass border-border/50 focus:border-[#0072B1]/50" required disabled={isLoading} />
                <p className="text-xs text-muted-foreground font-medium">We will send you a link to reset your password</p>
              </div>
              {error && <p className="text-sm text-red-400 font-medium">{error}</p>}
              <Button type="submit" className="w-full bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium" style={{ boxShadow: "0 4px 12px rgba(0, 114, 177, 0.3)" }} disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </div>
                ) : "Send Reset Link"}
              </Button>
              <div className="text-center">
                <button type="button" onClick={() => navigate("/login")} className="text-sm text-muted-foreground hover:text-[#00BFA5] font-medium inline-flex items-center gap-2 transition-colors">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Login
                </button>
              </div>
            </form>
          )}

          {currentStep === "check-email" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#0072B1]/20 to-[#00BFA5]/20 mb-4">
                <Mail className="h-10 w-10 text-[#00BFA5]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Check your inbox</h3>
                <p className="text-sm text-muted-foreground font-medium">We sent a password reset link to</p>
                <p className="text-sm font-semibold text-[#00BFA5]">{email}</p>
              </div>
              <div className="p-4 rounded-lg bg-glass border border-border/50 space-y-2 text-left">
                <p className="text-xs text-muted-foreground font-medium">
                  Click the link in the email to set a new password. After resetting, return to the login page.
                </p>
              </div>
              <Button onClick={handleResend} variant="outline" className="w-full font-medium hover:border-[#0072B1]/50" disabled={isLoading}>
                {isLoading ? "Resending..." : "Resend Email"}
              </Button>
              <div className="text-center pt-2">
                <button type="button" onClick={() => navigate("/login")} className="text-sm text-muted-foreground hover:text-[#00BFA5] font-medium inline-flex items-center gap-2 transition-colors">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Login
                </button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

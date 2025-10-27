import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Progress } from "../ui/progress";
import { Mail, ArrowLeft, Lock, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface PasswordResetProps {
  onBackToLogin: () => void;
  onResetSuccess?: () => void;
}

type ResetStep = "request" | "check-email" | "new-password" | "success";

export function PasswordReset({ onBackToLogin, onResetSuccess }: PasswordResetProps) {
  const [currentStep, setCurrentStep] = useState<ResetStep>("request");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRequestReset = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep("check-email");
      toast.success("Reset link sent to your email");
    }, 1500);
  };

  const handleSetNewPassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep("success");
      toast.success("Password reset successfully");
      
      // Auto redirect to login after 3 seconds
      setTimeout(() => {
        if (onResetSuccess) {
          onResetSuccess();
        } else {
          onBackToLogin();
        }
      }, 3000);
    }, 1500);
  };

  const getProgressValue = () => {
    switch (currentStep) {
      case "request":
        return 33;
      case "check-email":
        return 66;
      case "new-password":
        return 90;
      case "success":
        return 100;
      default:
        return 0;
    }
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
              {currentStep === "request" && "Reset your password"}
              {currentStep === "check-email" && "Check your email"}
              {currentStep === "new-password" && "Set new password"}
              {currentStep === "success" && "Password updated"}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <Progress 
              value={getProgressValue()} 
              className="h-2 bg-glass"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
              }}
            />
            <div className="flex justify-between mt-2 text-xs text-muted-foreground font-medium">
              <span className={currentStep === "request" ? "text-[#00BFA5]" : ""}>Request</span>
              <span className={currentStep === "check-email" ? "text-[#00BFA5]" : ""}>Verify</span>
              <span className={currentStep === "new-password" || currentStep === "success" ? "text-[#00BFA5]" : ""}>Reset</span>
            </div>
          </div>

          {/* Step 1: Request Reset */}
          {currentStep === "request" && (
            <form onSubmit={handleRequestReset} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#00BFA5]" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="font-medium bg-glass border-border/50 focus:border-[#0072B1]/50"
                  required
                />
                <p className="text-xs text-muted-foreground font-medium">
                  We'll send you a link to reset your password
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium"
                style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </div>
                ) : (
                  "Send Reset Link"
                )}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="text-sm text-muted-foreground hover:text-[#00BFA5] font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Login
                </button>
              </div>
            </form>
          )}

          {/* Step 2: Check Email */}
          {currentStep === "check-email" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#0072B1]/20 to-[#00BFA5]/20 mb-4">
                <Mail className="h-10 w-10 text-[#00BFA5]" />
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">Check your inbox</h3>
                <p className="text-sm text-muted-foreground font-medium">
                  We've sent a password reset link to
                </p>
                <p className="text-sm font-semibold text-[#00BFA5]">
                  {email}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-glass border border-border/50 space-y-2">
                <p className="text-xs text-muted-foreground font-medium text-left">
                  <strong className="text-foreground">Didn't receive the email?</strong>
                </p>
                <ul className="text-xs text-muted-foreground font-medium space-y-1 text-left list-disc list-inside">
                  <li>Check your spam or junk folder</li>
                  <li>Make sure the email address is correct</li>
                  <li>Wait a few minutes and try again</li>
                </ul>
              </div>

              <Button
                onClick={() => handleRequestReset(new Event("click") as any)}
                variant="outline"
                className="w-full font-medium hover:border-[#0072B1]/50"
                disabled={isLoading}
              >
                {isLoading ? "Resending..." : "Resend Email"}
              </Button>

              {/* Simulate "I received the link" button that goes to next step */}
              <Button
                onClick={() => setCurrentStep("new-password")}
                variant="ghost"
                className="w-full font-medium text-[#00BFA5] hover:text-[#00BFA5] hover:bg-[#00BFA5]/10"
              >
                I received the link →
              </Button>

              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="text-sm text-muted-foreground hover:text-[#00BFA5] font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Login
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Set New Password */}
          {currentStep === "new-password" && (
            <form onSubmit={handleSetNewPassword} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="font-semibold flex items-center gap-2">
                    <Lock className="h-4 w-4 text-[#00BFA5]" />
                    New Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="font-medium bg-glass border-border/50 focus:border-[#0072B1]/50 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="font-semibold flex items-center gap-2">
                    <Lock className="h-4 w-4 text-[#00BFA5]" />
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="font-medium bg-glass border-border/50 focus:border-[#0072B1]/50 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Password requirements */}
                <div className="p-4 rounded-lg bg-glass border border-border/50 space-y-2">
                  <p className="text-xs font-semibold">Password requirements:</p>
                  <ul className="text-xs text-muted-foreground font-medium space-y-1">
                    <li className={newPassword.length >= 8 ? "text-[#43A047]" : ""}>
                      • At least 8 characters
                    </li>
                    <li className={/[A-Z]/.test(newPassword) ? "text-[#43A047]" : ""}>
                      • One uppercase letter
                    </li>
                    <li className={/[0-9]/.test(newPassword) ? "text-[#43A047]" : ""}>
                      • One number
                    </li>
                    <li className={newPassword === confirmPassword && newPassword.length > 0 ? "text-[#43A047]" : ""}>
                      • Passwords match
                    </li>
                  </ul>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium"
                style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Resetting Password...
                  </div>
                ) : (
                  "Reset Password"
                )}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="text-sm text-muted-foreground hover:text-[#00BFA5] font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Login
                </button>
              </div>
            </form>
          )}

          {/* Step 4: Success */}
          {currentStep === "success" && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#43A047]/20 to-[#66BB6A]/20 mb-4">
                <CheckCircle2 className="h-10 w-10 text-[#66BB6A]" />
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-[#66BB6A]">Password Reset Successful!</h3>
                <p className="text-sm text-muted-foreground font-medium">
                  Your password has been successfully updated.
                </p>
                <p className="text-xs text-muted-foreground font-medium">
                  Redirecting you to login in 3 seconds...
                </p>
              </div>

              <Button
                onClick={onBackToLogin}
                className="w-full bg-gradient-to-r from-[#43A047] to-[#66BB6A] font-medium"
                style={{ boxShadow: '0 4px 12px rgba(67, 160, 71, 0.3)' }}
              >
                Continue to Login
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

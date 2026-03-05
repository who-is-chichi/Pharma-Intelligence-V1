import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { getFirebaseErrorMessage } from "../../lib/firebase";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Checkbox } from "../ui/checkbox";
import { Loader2 } from "lucide-react";

export function Auth() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [activeTab, setActiveTab] = useState("login");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const [signupError, setSignupError] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);

  useEffect(() => {
    setActiveTab(location.pathname === "/signup" ? "signup" : "login");
  }, [location.pathname]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      await login(loginEmail, loginPassword);
      navigate("/app/dashboard");
    } catch (err) {
      setLoginError(getFirebaseErrorMessage(err));
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) return;
    if (signupPassword !== signupConfirm) {
      setSignupError("Passwords do not match");
      return;
    }
    setSignupError("");
    setSignupLoading(true);
    try {
      await signup(signupEmail, signupPassword, signupName);
      navigate("/verify-email");
    } catch (err) {
      setSignupError(getFirebaseErrorMessage(err));
    } finally {
      setSignupLoading(false);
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-semibold text-gradient">Pharma Intelligence</h1>
            <p className="text-sm text-muted-foreground mt-2">Strategic insights for pharmaceutical executives</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-glass border border-border/50 mb-6">
              <TabsTrigger value="login" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white font-medium transition-all">Login</TabsTrigger>
              <TabsTrigger value="signup" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white font-medium transition-all">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email" className="font-semibold">Email</Label>
                  <Input id="login-email" type="email" placeholder="your.email@pharma.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required disabled={loginLoading} className="h-11 transition-all focus:border-[#0072B1]/50 focus:shadow-md" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="login-password" className="font-semibold">Password</Label>
                    <button type="button" onClick={() => navigate("/reset-password")} className="text-xs text-[#0072B1] hover:text-[#00BFA5] font-medium transition-colors">Forgot password?</button>
                  </div>
                  <Input id="login-password" type="password" placeholder="Enter your password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required disabled={loginLoading} className="h-11 transition-all focus:border-[#0072B1]/50 focus:shadow-md" />
                </div>
                {loginError && <p className="text-sm text-red-400 font-medium">{loginError}</p>}
                <Button type="submit" disabled={loginLoading} className="w-full h-11 bg-gradient-to-r from-[#0072B1] to-[#00BFA5] hover:shadow-lg transition-all font-medium" style={{ boxShadow: "0 4px 12px rgba(0, 114, 177, 0.3)" }}>
                  {loginLoading ? <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Signing in...</span> : "Login"}
                </Button>
                <div className="text-center">
                  <button type="button" onClick={() => setActiveTab("signup")} className="text-sm text-muted-foreground hover:text-foreground font-medium transition-colors">
                    Don&apos;t have an account? <span className="text-[#0072B1] hover:text-[#00BFA5]">Create an account</span>
                  </button>
                </div>
              </form>
            </TabsContent>

            <TabsContent value="signup" className="space-y-4">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name" className="font-semibold">Full Name</Label>
                  <Input id="signup-name" type="text" placeholder="John Doe" value={signupName} onChange={(e) => setSignupName(e.target.value)} required disabled={signupLoading} className="h-11 transition-all focus:border-[#0072B1]/50 focus:shadow-md" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email" className="font-semibold">Work Email</Label>
                  <Input id="signup-email" type="email" placeholder="your.email@pharma.com" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} required disabled={signupLoading} className="h-11 transition-all focus:border-[#0072B1]/50 focus:shadow-md" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="signup-password" className="font-semibold">Password</Label>
                    <Input id="signup-password" type="password" placeholder="••••••••" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} required disabled={signupLoading} className="h-11 transition-all focus:border-[#0072B1]/50 focus:shadow-md" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-confirm" className="font-semibold">Confirm</Label>
                    <Input id="signup-confirm" type="password" placeholder="••••••••" value={signupConfirm} onChange={(e) => setSignupConfirm(e.target.value)} required disabled={signupLoading} className="h-11 transition-all focus:border-[#0072B1]/50 focus:shadow-md" />
                  </div>
                </div>
                <div className="flex items-center space-x-2 py-2">
                  <Checkbox id="terms" checked={agreedToTerms} onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)} />
                  <label htmlFor="terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    I agree to the <a href="#" className="text-[#0072B1] hover:text-[#00BFA5]">Terms of Service</a> and <a href="#" className="text-[#0072B1] hover:text-[#00BFA5]">Privacy Policy</a>
                  </label>
                </div>
                {signupError && <p className="text-sm text-red-400 font-medium">{signupError}</p>}
                <Button type="submit" disabled={!agreedToTerms || signupLoading} className="w-full h-11 bg-gradient-to-r from-[#0072B1] to-[#00BFA5] hover:shadow-lg transition-all disabled:opacity-50 font-medium" style={{ boxShadow: "0 4px 12px rgba(0, 114, 177, 0.3)" }}>
                  {signupLoading ? <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Creating account...</span> : "Create Account"}
                </Button>
                <div className="text-center">
                  <button type="button" onClick={() => setActiveTab("login")} className="text-sm text-muted-foreground hover:text-foreground font-medium transition-colors">
                    Already have an account? <span className="text-[#0072B1] hover:text-[#00BFA5]">Login</span>
                  </button>
                </div>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-6 pt-6 border-t border-border/50">
            <Button variant="outline" className="w-full h-11 font-medium hover:border-[#0072B1]/50 hover:bg-[#0072B1]/5" disabled>
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
              Continue with SSO
            </Button>
            <p className="text-xs text-center text-muted-foreground mt-2 font-medium">SSO available for enterprise customers</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

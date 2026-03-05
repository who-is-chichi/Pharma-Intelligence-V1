import { useState, useEffect } from "react";
import { PageLoadingState } from "../PageLoadingState";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { CreditCard, Download, CheckCircle2, Zap, Building2, Users, TrendingUp, Receipt, AlertCircle } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function Billing() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPlan, setCurrentPlan] = useState("enterprise");
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <PageLoadingState variant="cards" />;
  }

  const handleDownloadInvoice = (invoiceId: string) => {
    toast.success(`Downloading invoice ${invoiceId}...`);
  };

  const handleUpdatePayment = () => {
    toast.success("Payment method updated successfully");
    setIsUpgradeOpen(false);
  };

  const invoices = [
    { id: "INV-2025-10", date: "Oct 1, 2025", amount: "$4,999", status: "paid", period: "Oct 2025 - Nov 2025" },
    { id: "INV-2025-09", date: "Sep 1, 2025", amount: "$4,999", status: "paid", period: "Sep 2025 - Oct 2025" },
    { id: "INV-2025-08", date: "Aug 1, 2025", amount: "$4,999", status: "paid", period: "Aug 2025 - Sep 2025" },
    { id: "INV-2025-07", date: "Jul 1, 2025", amount: "$4,999", status: "paid", period: "Jul 2025 - Aug 2025" },
    { id: "INV-2025-06", date: "Jun 1, 2025", amount: "$4,999", status: "paid", period: "Jun 2025 - Jul 2025" },
  ];

  const usageMetrics = [
    { label: "Team Members", current: 6, limit: 50, unit: "users" },
    { label: "API Calls", current: 125000, limit: 500000, unit: "calls" },
    { label: "Scenario Runs", current: 340, limit: 1000, unit: "runs" },
    { label: "Storage", current: 42, limit: 500, unit: "GB" },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 md:p-6 border-b border-border/50 flex-shrink-0 bg-background-elevated" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
        <h2 className="text-xl font-semibold text-gradient">Billing & Usage</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Manage subscription, payment methods, and view usage
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-2 sm:p-3 md:p-6 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="max-w-6xl space-y-3 sm:space-y-4 md:space-y-6">
          {/* Current Plan */}
          <Card className="bg-gradient-to-br from-primary/5 via-purple-500/5 to-background border-primary/20 p-3 sm:p-4 md:p-6">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4 flex-1 w-full">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                      <h2 className="text-lg sm:text-xl md:text-2xl truncate">Enterprise Plan</h2>
                      <Badge className="bg-gradient-to-r from-primary to-purple-600 text-white border-0 w-fit text-[10px] sm:text-xs">
                        Current Plan
                      </Badge>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Advanced intelligence for executive teams
                    </p>
                  </div>
                </div>

                <div className="flex items-baseline gap-1 sm:gap-2">
                  <span className="text-2xl sm:text-3xl md:text-4xl">$4,999</span>
                  <span className="text-xs sm:text-sm text-muted-foreground">/month</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Up to 50 team members</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Unlimited scenarios</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Advanced analytics</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Priority support</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Custom integrations</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>SSO & advanced security</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 w-full lg:w-auto">
                <Button variant="outline" size="sm" className="flex-1 lg:flex-initial">Change Plan</Button>
                <Button variant="ghost" size="sm" className="flex-1 lg:flex-initial">Cancel</Button>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="text-sm text-muted-foreground">Next billing date</div>
                <div className="text-lg">November 1, 2025</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Amount due</div>
                <div className="text-lg">$4,999.00</div>
              </div>
            </div>
          </Card>

          {/* Usage Metrics */}
          <div>
            <h3 className="text-lg mb-4">Current Usage</h3>
            <div className="grid grid-cols-2 gap-4">
              {usageMetrics.map((metric, i) => {
                const percentage = (metric.current / metric.limit) * 100;
                const isNearLimit = percentage > 80;
                
                return (
                  <Card key={i} className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-sm text-muted-foreground">{metric.label}</div>
                        <div className="text-2xl mt-1">
                          {metric.current.toLocaleString()}
                          <span className="text-sm text-muted-foreground ml-1">
                            / {metric.limit.toLocaleString()} {metric.unit}
                          </span>
                        </div>
                      </div>
                      {isNearLimit && (
                        <AlertCircle className="h-5 w-5 text-amber-400" />
                      )}
                    </div>
                    <Progress 
                      value={percentage} 
                      className="h-2"
                    />
                    <div className="text-xs text-muted-foreground mt-2">
                      {percentage.toFixed(0)}% used
                      {isNearLimit && <span className="text-amber-400 ml-1">• Approaching limit</span>}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Payment Method */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 p-4 md:p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg">Payment Method</h3>
              <Dialog open={isUpgradeOpen} onOpenChange={setIsUpgradeOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">Update</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-card border-border/50">
                  <DialogHeader>
                    <DialogTitle>Update Payment Method</DialogTitle>
                    <DialogDescription>
                      Enter your new payment details
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input id="expiry" placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <Input id="cvc" placeholder="123" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="name">Cardholder Name</Label>
                      <Input id="name" placeholder="John Doe" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsUpgradeOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleUpdatePayment} className="bg-gradient-to-r from-primary to-purple-600 hover:opacity-90">
                      Update Payment
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 p-4 border border-border/50 rounded-lg bg-background/50">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span>Visa ending in 4242</span>
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
                    Default
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">Expires 12/2027</div>
              </div>
              <div className="text-sm text-muted-foreground">
                Added Jan 2024
              </div>
            </div>
          </Card>

          {/* Billing History */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <div className="p-4 md:p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg flex items-center gap-2">
                  <Receipt className="h-5 w-5" />
                  Billing History
                </h3>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export All
                </Button>
              </div>

              <div className="space-y-3">
                {invoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 p-3 md:p-4 border border-border/50 rounded-lg bg-background/50 hover:bg-background/80 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span>{invoice.id}</span>
                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          {invoice.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">{invoice.period}</div>
                    </div>

                    <div className="text-sm text-muted-foreground min-w-[100px]">
                      {invoice.date}
                    </div>

                    <div className="text-lg min-w-[100px] text-right">
                      {invoice.amount}
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownloadInvoice(invoice.id)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Available Plans */}
          <div>
            <h3 className="text-lg mb-4">Available Plans</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Professional Plan */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <h4 className="text-lg">Professional</h4>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl">$999</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Up to 10 members
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      100 scenarios/month
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Standard support
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      100GB storage
                    </li>
                  </ul>
                  <Button variant="outline" className="w-full">
                    Downgrade
                  </Button>
                </div>
              </Card>

              {/* Enterprise Plan */}
              <Card className="p-6 bg-gradient-to-br from-primary/10 via-purple-500/10 to-background border-primary/50 relative">
                <Badge className="absolute top-4 right-4 bg-gradient-to-r from-primary to-purple-600 text-white border-0">
                  Current
                </Badge>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <h4 className="text-lg">Enterprise</h4>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl">$4,999</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Up to 50 members
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Unlimited scenarios
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Priority support
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      500GB storage
                    </li>
                  </ul>
                  <Button disabled className="w-full">
                    Current Plan
                  </Button>
                </div>
              </Card>

              {/* Custom Plan */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <h4 className="text-lg">Custom</h4>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl">Let's talk</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Unlimited members
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Unlimited everything
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Dedicated support
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Custom features
                    </li>
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-primary to-purple-600 hover:opacity-90">
                    Contact Sales
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

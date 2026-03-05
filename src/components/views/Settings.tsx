import { useState, useEffect } from "react";
import { PageLoadingState } from "../PageLoadingState";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Plus, Trash2, Edit } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";

export function Settings() {
  const [isLoading, setIsLoading] = useState(true);
  const [sources, setSources] = useState([
    { id: "1", name: "ClinicalTrials.gov", type: "API", status: "active", lastSync: "2m ago" },
    { id: "2", name: "FDA CDER", type: "RSS", status: "active", lastSync: "15m ago" },
    { id: "3", name: "Reuters Health", type: "Web Scraping", status: "active", lastSync: "1h ago" },
    { id: "4", name: "Medscape", type: "API", status: "error", lastSync: "Failed" },
  ]);
  const [alertRules, setAlertRules] = useState([
    { id: "1", category: "Competitive Launch", threshold: "Any", delivery: "Slack + Email", cadence: "Immediate" },
    { id: "2", category: "Payer Policy", threshold: "Major changes", delivery: "Email", cadence: "Daily digest" },
    { id: "3", category: "Clinical Data", threshold: "Phase III+", delivery: "Slack", cadence: "Immediate" },
    { id: "4", category: "Market Share", threshold: "> 2pts change", delivery: "Slack + Email", cadence: "Weekly digest" },
  ]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <PageLoadingState variant="table" />;
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 md:p-6 border-b border-border/50 flex-shrink-0 bg-background-elevated" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
        <h2 className="text-xl font-semibold text-gradient">Settings</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Manage workspace configuration
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gradient-to-b from-background via-background to-background-section/30">
        <Tabs defaultValue="sources" className="h-full flex flex-col">
          <TabsList className="bg-glass border border-border/50 grid grid-cols-2 md:grid-cols-4">
            <TabsTrigger value="sources" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white font-medium">Sources</TabsTrigger>
            <TabsTrigger value="alerts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white font-medium">Alerts</TabsTrigger>
            <TabsTrigger value="roles" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white font-medium">Roles</TabsTrigger>
            <TabsTrigger value="exports" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0072B1] data-[state=active]:to-[#00BFA5] data-[state=active]:text-white font-medium">Exports</TabsTrigger>
          </TabsList>

          <div className="mt-6">
            {/* Data Sources Tab */}
            <TabsContent value="sources" className="space-y-4 mt-0">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="text-sm text-muted-foreground font-medium">
                  Manage data connections and sync schedules
                </div>
                <Button size="sm" className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] hover:shadow-lg transition-all w-full sm:w-auto font-medium" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Source
                </Button>
              </div>

              <div className="space-y-3">
                {sources.map((source, idx) => (
                  <Card 
                    key={source.id} 
                    className="p-4 border border-border/50 animate-in fade-in slide-in-from-bottom-4"
                    style={{ 
                      animationDelay: `${idx * 50}ms`, 
                      animationFillMode: 'backwards',
                      boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)'
                    }}
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="text-sm font-semibold truncate">{source.name}</div>
                          <Badge variant="outline" className="font-medium border-[#0072B1]/30 bg-[#0072B1]/10 text-[#0072B1]">
                            {source.type}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={`font-medium ${
                              source.status === "active"
                                ? "bg-[#43A047]/10 text-[#66BB6A] border-[#43A047]/30"
                                : "bg-[#E53935]/10 text-[#EF5350] border-[#E53935]/30"
                            }`}
                          >
                            {source.status === "active" && <div className="h-1.5 w-1.5 rounded-full bg-[#66BB6A] mr-1.5 animate-pulse" />}
                            {source.status}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1.5 font-medium">
                          Last sync: {source.lastSync}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="hover:bg-[#0072B1]/10 hover:text-[#0072B1] transition-all h-8 w-8 p-0">
                          <Edit className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="sm" className="hover:bg-[#E53935]/10 hover:text-[#EF5350] transition-all h-8 w-8 p-0">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="p-5 bg-gradient-to-br from-[#0072B1]/10 to-[#00BFA5]/10 border-[#0072B1]/30" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-lg bg-[#0072B1]/20">
                    <span className="text-base">💡</span>
                  </div>
                  <div className="text-sm font-semibold text-[#0072B1]">Tip</div>
                </div>
                <div className="text-sm text-muted-foreground leading-relaxed">
                  Connect additional data sources to improve signal coverage and reduce blind spots in your competitive intelligence.
                </div>
              </Card>
            </TabsContent>

            {/* Alert Rules Tab */}
            <TabsContent value="alerts" className="space-y-4 mt-0">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <div className="text-sm text-muted-foreground font-medium">
                  Configure alert triggers and delivery preferences
                </div>
                <Button size="sm" className="w-full md:w-auto bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Rule
                </Button>
              </div>

              <div className="space-y-3">
                {alertRules.map((rule) => (
                  <Card key={rule.id} className="p-4 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-semibold">{rule.category}</div>
                          <Badge variant="secondary" className="font-medium">
                            {rule.cadence}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="text-muted-foreground font-medium">Threshold: </span>
                            <span className="font-medium">{rule.threshold}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground font-medium">Delivery: </span>
                            <span className="font-medium">{rule.delivery}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="hover:bg-[#0072B1]/10 hover:text-[#0072B1]">
                          <Edit className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="sm" className="hover:bg-[#E53935]/10 hover:text-[#EF5350]">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Roles & Access Tab */}
            <TabsContent value="roles" className="space-y-4 mt-0">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <div className="text-sm text-muted-foreground">
                  Manage team members and permissions
                </div>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-1" />
                  Invite User
                </Button>
              </div>

              <div className="space-y-3">
                {[
                  { name: "John Doe", email: "john.doe@pharma.com", role: "Admin", status: "Active" },
                  { name: "Sarah Chen", email: "sarah.chen@pharma.com", role: "Analyst", status: "Active" },
                  { name: "Mike Johnson", email: "mike.j@pharma.com", role: "Analyst", status: "Active" },
                  { name: "Lisa Wang", email: "lisa.wang@pharma.com", role: "Viewer", status: "Active" },
                  { name: "David Lee", email: "david.lee@pharma.com", role: "Analyst", status: "Pending" },
                ].map((user) => (
                  <Card key={user.email} className="p-4">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs">
                            {user.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div>
                            <div className="text-sm">{user.name}</div>
                            <div className="text-xs text-muted-foreground">{user.email}</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto">
                        <Select defaultValue={user.role.toLowerCase()}>
                          <SelectTrigger className="w-28 md:w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="analyst">Analyst</SelectItem>
                            <SelectItem value="viewer">Viewer</SelectItem>
                          </SelectContent>
                        </Select>
                        <Badge
                          className={
                            user.status === "Active"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-amber-500/10 text-amber-400"
                          }
                        >
                          {user.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Export Settings Tab */}
            <TabsContent value="exports" className="space-y-4 mt-0">
              <div className="text-sm text-muted-foreground mb-4">
                Configure default templates and branding
              </div>

              <Card className="p-6 space-y-6">
                <div className="space-y-3">
                  <Label>Default PowerPoint Template</Label>
                  <Select defaultValue="exec">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exec">Executive Summary</SelectItem>
                      <SelectItem value="detailed">Detailed Analysis</SelectItem>
                      <SelectItem value="custom">Custom Template</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Company Logo</Label>
                  <div className="flex gap-2">
                    <Input type="file" className="flex-1" />
                    <Button variant="outline">Upload</Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Brand Colors</Label>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Primary</div>
                      <Input type="color" defaultValue="#3b82f6" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Secondary</div>
                      <Input type="color" defaultValue="#10b981" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Accent</div>
                      <Input type="color" defaultValue="#f59e0b" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Include Confidence Scores</Label>
                    <div className="text-xs text-muted-foreground">
                      Show data confidence in exported reports
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-generate Citations</Label>
                    <div className="text-xs text-muted-foreground">
                      Add source references to exported content
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex justify-end">
                  <Button>Save Changes</Button>
                </div>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}

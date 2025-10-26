import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { User, Mail, Building2, Phone, Globe, Bell, Lock, Shield, Activity } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function Profile() {
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySlack, setNotifySlack] = useState(true);
  const [notifyWeekly, setNotifyWeekly] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const handleSaveProfile = () => {
    toast.success("Profile updated successfully");
  };

  const handleSaveNotifications = () => {
    toast.success("Notification preferences saved");
  };

  const handleSaveSecurity = () => {
    toast.success("Security settings updated");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-2 sm:p-3 md:p-6 border-b border-border/50 flex-shrink-0 bg-background/50 backdrop-blur-sm">
        <h1 className="text-gradient">Profile</h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Manage your personal information and preferences
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-2 sm:p-3 md:p-6 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="max-w-4xl">
          <Tabs defaultValue="general" className="space-y-3 sm:space-y-4 md:space-y-6">
            <TabsList className="bg-card/50 backdrop-blur-sm border border-border/50 grid grid-cols-2 sm:grid-cols-4 w-full">
              <TabsTrigger value="general" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-purple-600 data-[state=active]:text-white text-[10px] sm:text-xs md:text-sm">
                General
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-purple-600 data-[state=active]:text-white text-[10px] sm:text-xs md:text-sm">
                Notifications
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-purple-600 data-[state=active]:text-white text-[10px] sm:text-xs md:text-sm">
                Security
              </TabsTrigger>
              <TabsTrigger value="activity" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-purple-600 data-[state=active]:text-white text-[10px] sm:text-xs md:text-sm">
                Activity
              </TabsTrigger>
            </TabsList>

            {/* General Tab */}
            <TabsContent value="general" className="space-y-3 sm:space-y-4 md:space-y-6">
              <Card className="p-3 sm:p-4 md:p-6 bg-card/50 backdrop-blur-sm border-border/50">
                <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 md:gap-6">
                  <Avatar className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 ring-4 ring-primary/20">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-purple-600 text-primary-foreground text-lg sm:text-xl md:text-2xl">
                      JD
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2 sm:space-y-3 md:space-y-4 text-center sm:text-left">
                    <div>
                      <h3 className="text-base sm:text-lg">Profile Photo</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">Update your profile picture</p>
                    </div>
                    <div className="flex gap-2 justify-center sm:justify-start">
                      <Button size="sm" variant="outline" className="text-xs">Upload New</Button>
                      <Button size="sm" variant="ghost" className="text-xs">Remove</Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-4 md:p-6 bg-card/50 backdrop-blur-sm border-border/50 space-y-6">
                <div>
                  <h3 className="text-lg mb-4">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        First Name
                      </Label>
                      <Input id="firstName" defaultValue="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        Last Name
                      </Label>
                      <Input id="lastName" defaultValue="Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        Email
                      </Label>
                      <Input id="email" type="email" defaultValue="john.doe@pharma.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        Phone
                      </Label>
                      <Input id="phone" defaultValue="+1 (555) 123-4567" />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-lg mb-4">Work Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title" className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        Job Title
                      </Label>
                      <Input id="title" defaultValue="Chief Strategy Officer" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department" className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        Department
                      </Label>
                      <Input id="department" defaultValue="Executive Leadership" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        Company
                      </Label>
                      <Input id="company" defaultValue="Pharma Corp" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location" className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        Location
                      </Label>
                      <Input id="location" defaultValue="New York, NY" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSaveProfile} className="bg-gradient-to-r from-primary to-purple-600 hover:opacity-90">
                    Save Changes
                  </Button>
                </div>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="p-4 md:p-6 bg-card/50 backdrop-blur-sm border-border/50 space-y-6">
                <div>
                  <h3 className="text-lg mb-2">Email Notifications</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Receive notifications via email
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm">Signal Alerts</div>
                        <div className="text-xs text-muted-foreground">Get notified about new high-impact signals</div>
                      </div>
                      <Switch checked={notifyEmail} onCheckedChange={setNotifyEmail} />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm">Weekly Digest</div>
                        <div className="text-xs text-muted-foreground">Summary of insights and activity</div>
                      </div>
                      <Switch checked={notifyWeekly} onCheckedChange={setNotifyWeekly} />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm">Scenario Updates</div>
                        <div className="text-xs text-muted-foreground">Changes to your saved scenarios</div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-4 md:p-6 bg-card/50 backdrop-blur-sm border-border/50 space-y-6">
                <div>
                  <h3 className="text-lg mb-2">Slack Integration</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Receive notifications in Slack
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm">Slack Notifications</div>
                        <div className="text-xs text-muted-foreground">Send alerts to #pharma-intelligence</div>
                      </div>
                      <Switch checked={notifySlack} onCheckedChange={setNotifySlack} />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm">DM for Urgent Signals</div>
                        <div className="text-xs text-muted-foreground">Direct message for critical alerts</div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSaveNotifications} className="bg-gradient-to-r from-primary to-purple-600 hover:opacity-90">
                    Save Preferences
                  </Button>
                </div>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <Card className="p-4 md:p-6 bg-card/50 backdrop-blur-sm border-border/50 space-y-6">
                <div>
                  <h3 className="text-lg mb-2 flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Password
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Update your password
                  </p>
                  <div className="space-y-4 max-w-md">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <Input id="currentPassword" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input id="newPassword" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <Input id="confirmPassword" type="password" />
                    </div>
                    <Button variant="outline" size="sm">Update Password</Button>
                  </div>
                </div>
              </Card>

              <Card className="p-4 md:p-6 bg-card/50 backdrop-blur-sm border-border/50 space-y-6">
                <div>
                  <h3 className="text-lg mb-2 flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Two-Factor Authentication
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Add an extra layer of security to your account
                  </p>
                  <div className="flex items-center justify-between max-w-md">
                    <div>
                      <div className="text-sm">Enable 2FA</div>
                      <div className="text-xs text-muted-foreground">Use authenticator app for login</div>
                    </div>
                    <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
                  </div>
                  {twoFactorEnabled && (
                    <div className="mt-4 p-4 border border-emerald-500/30 bg-emerald-500/10 rounded-lg max-w-md">
                      <p className="text-sm text-emerald-400">
                        Two-factor authentication is enabled. Your account is more secure.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSaveSecurity} className="bg-gradient-to-r from-primary to-purple-600 hover:opacity-90">
                    Save Security Settings
                  </Button>
                </div>
              </Card>

              <Card className="p-4 md:p-6 bg-card/50 backdrop-blur-sm border-border/50">
                <div>
                  <h3 className="text-lg mb-2">Active Sessions</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Manage your active sessions across devices
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-border/50 rounded-lg bg-background/50">
                      <div>
                        <div className="text-sm">MacBook Pro - Chrome</div>
                        <div className="text-xs text-muted-foreground">New York, NY • Current session</div>
                      </div>
                      <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-border/50 rounded-lg bg-background/50">
                      <div>
                        <div className="text-sm">iPad Pro - Safari</div>
                        <div className="text-xs text-muted-foreground">New York, NY • 2 hours ago</div>
                      </div>
                      <Button variant="ghost" size="sm">Revoke</Button>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity" className="space-y-6">
              <Card className="p-4 md:p-6 bg-card/50 backdrop-blur-sm border-border/50">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="h-5 w-5" />
                  <h3 className="text-lg">Recent Activity</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { action: "Created scenario", detail: "Competitor Launch Response", time: "2 hours ago" },
                    { action: "Exported dossier", detail: "Q4 2025 Market Analysis", time: "5 hours ago" },
                    { action: "Updated profile", detail: "Changed notification preferences", time: "1 day ago" },
                    { action: "Logged in", detail: "MacBook Pro - Chrome", time: "2 days ago" },
                    { action: "Created alert rule", detail: "Phase III trials for Oncology", time: "3 days ago" },
                    { action: "Shared dossier", detail: "Shared with Strategy Team", time: "4 days ago" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 border border-border/50 rounded-lg bg-background/50">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                      <div className="flex-1">
                        <div className="text-sm">{item.action}</div>
                        <div className="text-xs text-muted-foreground">{item.detail}</div>
                      </div>
                      <div className="text-xs text-muted-foreground">{item.time}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

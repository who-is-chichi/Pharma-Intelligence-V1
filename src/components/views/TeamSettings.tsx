import { useState, useEffect } from "react";
import { PageLoadingState } from "../PageLoadingState";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog";
import { Users, UserPlus, Mail, Shield, Trash2, MoreVertical, Crown, CheckCircle2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { toast } from "sonner@2.0.3";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "owner" | "admin" | "member" | "viewer";
  department: string;
  status: "active" | "pending";
  joinedDate: string;
}

export function TeamSettings() {
  const [isLoading, setIsLoading] = useState(true);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: "1", name: "John Doe", email: "john.doe@pharma.com", role: "owner", department: "Executive", status: "active", joinedDate: "Jan 2024" },
    { id: "2", name: "Sarah Johnson", email: "sarah.j@pharma.com", role: "admin", department: "Strategy", status: "active", joinedDate: "Feb 2024" },
    { id: "3", name: "Michael Chen", email: "m.chen@pharma.com", role: "member", department: "Market Access", status: "active", joinedDate: "Mar 2024" },
    { id: "4", name: "Emily Rodriguez", email: "emily.r@pharma.com", role: "member", department: "Medical Affairs", status: "active", joinedDate: "Apr 2024" },
    { id: "5", name: "David Park", email: "d.park@pharma.com", role: "viewer", department: "Finance", status: "active", joinedDate: "May 2024" },
    { id: "6", name: "Lisa Anderson", email: "lisa.a@pharma.com", role: "member", department: "R&D", status: "pending", joinedDate: "Oct 2025" },
  ]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("member");
  const [inviteDepartment, setInviteDepartment] = useState("");
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <PageLoadingState variant="table" />;
  }

  const handleInvite = () => {
    if (!inviteEmail || !inviteDepartment) {
      toast.error("Please fill in all fields");
      return;
    }

    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: inviteEmail.split("@")[0],
      email: inviteEmail,
      role: inviteRole as any,
      department: inviteDepartment,
      status: "pending",
      joinedDate: "Oct 2025",
    };

    setTeamMembers([...teamMembers, newMember]);
    toast.success(`Invitation sent to ${inviteEmail}`);
    setInviteEmail("");
    setInviteDepartment("");
    setInviteRole("member");
    setIsInviteOpen(false);
  };

  const handleRemoveMember = (id: string, name: string) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id));
    toast.success(`${name} removed from team`);
  };

  const handleRoleChange = (id: string, newRole: string) => {
    setTeamMembers(teamMembers.map(m => 
      m.id === id ? { ...m, role: newRole as any } : m
    ));
    toast.success("Role updated successfully");
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "owner": return "default";
      case "admin": return "secondary";
      case "member": return "outline";
      case "viewer": return "outline";
      default: return "outline";
    }
  };

  const getRoleIcon = (role: string) => {
    if (role === "owner") return <Crown className="h-3 w-3" />;
    if (role === "admin") return <Shield className="h-3 w-3" />;
    return null;
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 md:p-6 border-b border-border/50 flex-shrink-0 bg-background-elevated" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gradient">Team Settings</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage team members, roles, and permissions
            </p>
          </div>
          <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] gap-2 font-medium w-full sm:w-auto" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
                <UserPlus className="h-4 w-4" />
                Invite Member
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-card border-border/50">
              <DialogHeader>
                <DialogTitle>Invite Team Member</DialogTitle>
                <DialogDescription>
                  Send an invitation to join your workspace
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="colleague@pharma.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    placeholder="e.g., Market Access"
                    value={inviteDepartment}
                    onChange={(e) => setInviteDepartment(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select value={inviteRole} onValueChange={setInviteRole}>
                    <SelectTrigger id="role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin - Full access</SelectItem>
                      <SelectItem value="member">Member - Can create & edit</SelectItem>
                      <SelectItem value="viewer">Viewer - Read only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsInviteOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleInvite} className="bg-gradient-to-r from-primary to-purple-600 hover:opacity-90">
                  Send Invitation
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 md:p-6 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="max-w-6xl space-y-6">
          {/* Team Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl">{teamMembers.length}</div>
                  <div className="text-xs text-muted-foreground">Total Members</div>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-2xl">{teamMembers.filter(m => m.status === "active").length}</div>
                  <div className="text-xs text-muted-foreground">Active</div>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-2xl">{teamMembers.filter(m => m.status === "pending").length}</div>
                  <div className="text-xs text-muted-foreground">Pending</div>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <div className="text-2xl">{teamMembers.filter(m => m.role === "admin" || m.role === "owner").length}</div>
                  <div className="text-xs text-muted-foreground">Admins</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Team Members List */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <div className="p-4 md:p-6">
              <h3 className="text-lg mb-4">Team Members</h3>
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 p-3 md:p-4 border border-border/50 rounded-lg bg-background/50 hover:bg-background/80 transition-colors"
                  >
                    <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                      <AvatarFallback className="bg-gradient-to-br from-primary to-purple-600 text-primary-foreground text-sm">
                        {member.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <div className="truncate">{member.name}</div>
                        {member.status === "pending" && (
                          <Badge variant="outline" className="text-xs bg-amber-500/10 text-amber-400 border-amber-500/30">
                            Pending
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground truncate">{member.email}</div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 md:gap-4 w-full md:w-auto">
                      <div className="text-sm text-muted-foreground">
                        {member.department}
                      </div>

                      <Select
                        value={member.role}
                        onValueChange={(value) => handleRoleChange(member.id, value)}
                        disabled={member.role === "owner"}
                      >
                        <SelectTrigger className="w-[140px]">
                          <SelectValue>
                            <div className="flex items-center gap-2">
                              {getRoleIcon(member.role)}
                              <span className="capitalize">{member.role}</span>
                            </div>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">
                            <div className="flex items-center gap-2">
                              <Shield className="h-3 w-3" />
                              Admin
                            </div>
                          </SelectItem>
                          <SelectItem value="member">Member</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>

                      <div className="text-sm text-muted-foreground min-w-[80px]">
                        {member.joinedDate}
                      </div>

                      {member.role !== "owner" && (
                        <AlertDialog>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>View Activity</DropdownMenuItem>
                              <DropdownMenuItem>Edit Permissions</DropdownMenuItem>
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem className="text-red-400">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Remove Member
                                </DropdownMenuItem>
                              </AlertDialogTrigger>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <AlertDialogContent className="bg-card border-border/50">
                            <AlertDialogHeader>
                              <AlertDialogTitle>Remove Team Member</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to remove {member.name} from the team? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleRemoveMember(member.id, member.name)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Remove
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Permissions Guide */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 p-6">
            <h3 className="text-lg mb-4">Role Permissions</h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-primary" />
                  <span className="text-sm">Owner</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Full access, billing, team management
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-purple-400" />
                  <span className="text-sm">Admin</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Manage content, invite members, configure settings
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm">Member</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Create scenarios, dossiers, and analyze data
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Viewer</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Read-only access to all content
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

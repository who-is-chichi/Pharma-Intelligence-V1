import { useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { ScrollArea } from "../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../ui/dialog";
import {
  Bell,
  BellOff,
  Eye,
  X,
  Plus,
  Trash2,
  AlertCircle,
  Loader2,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";
import { useAlerts } from "../../hooks/useAlerts";
import { useAlertRules } from "../../hooks/useAlertRules";
import { api } from "../../lib/api/client";
import {
  SEVERITY_DISPLAY,
  type AlertRuleApiRow,
} from "../../types/alert";

// ── Severity badge ─────────────────────────────────────────────────
function SeverityBadge({ severity }: { severity: "success" | "warn" | "danger" }) {
  const cfg = SEVERITY_DISPLAY[severity];
  return (
    <Badge variant="outline" className={`text-xs px-1.5 py-0 border ${cfg.className}`}>
      {cfg.label}
    </Badge>
  );
}

// ── Create rule dialog ─────────────────────────────────────────────
interface CreateRuleForm {
  name: string;
  keywords: string;
  severities: string[];
  categories: string;
}

interface CreateRuleDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: (alertsCreated: number) => void;
}

function CreateRuleDialog({ open, onClose, onCreated }: CreateRuleDialogProps) {
  const [form, setForm] = useState<CreateRuleForm>({
    name: "",
    keywords: "",
    severities: [],
    categories: "",
  });
  const [saving, setSaving] = useState(false);

  function toggleSeverity(sev: string) {
    setForm((f) => ({
      ...f,
      severities: f.severities.includes(sev)
        ? f.severities.filter((s) => s !== sev)
        : [...f.severities, sev],
    }));
  }

  async function handleSubmit() {
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      const keywords = form.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean);
      const categories = form.categories
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);

      const res = await api.post<{ data: AlertRuleApiRow; alertsCreated: number }>(
        "/alert-rules",
        { name: form.name.trim(), keywords, severities: form.severities, categories }
      );

      onCreated(res.alertsCreated);
      setForm({ name: "", keywords: "", severities: [], categories: "" });
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-md bg-card border-border/50">
        <DialogHeader>
          <DialogTitle className="text-gradient">Create Alert Rule</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>Name <span className="text-red-400">*</span></Label>
            <Input
              placeholder="e.g. FDA Critical Signals"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              onKeyDown={(e) => { if (e.key === "Enter") handleSubmit(); }}
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <Label>Keywords <span className="text-muted-foreground text-xs">(match any)</span></Label>
            <Input
              placeholder="FDA, payer, Phase III, Teva"
              value={form.keywords}
              onChange={(e) => setForm((f) => ({ ...f, keywords: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground/70">
              Alerts fire when a signal title or summary contains any keyword
            </p>
          </div>

          <div className="space-y-2">
            <Label>Signal Severity <span className="text-muted-foreground text-xs">(match any)</span></Label>
            <div className="space-y-2">
              {(["danger", "warn", "success"] as const).map((sev) => (
                <div key={sev} className="flex items-center gap-2">
                  <Checkbox
                    id={`sev-${sev}`}
                    checked={form.severities.includes(sev)}
                    onCheckedChange={() => toggleSeverity(sev)}
                  />
                  <label htmlFor={`sev-${sev}`} className="text-sm cursor-pointer">
                    {SEVERITY_DISPLAY[sev].label}
                  </label>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground/70">Leave unchecked to match all severities</p>
          </div>

          <div className="space-y-1.5">
            <Label>Categories <span className="text-muted-foreground text-xs">(match any)</span></Label>
            <Input
              placeholder="regulatory, payer, clinical"
              value={form.categories}
              onChange={(e) => setForm((f) => ({ ...f, categories: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground/70">Leave blank to match all categories</p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={saving}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            disabled={!form.name.trim() || saving}
            className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium"
          >
            {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Create Rule
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── Main view ──────────────────────────────────────────────────────
export function Alerts() {
  const [activeTab, setActiveTab] = useState<"inbox" | "rules">("inbox");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string[]>(["unread", "read"]);
  const [severityFilter, setSeverityFilter] = useState<string[]>([]);

  const { alerts, isLoading: alertsLoading, error: alertsError, refetch: refetchAlerts } =
    useAlerts({ status: statusFilter, severity: severityFilter.length ? severityFilter : undefined });

  const { rules, isLoading: rulesLoading, error: rulesError, refetch: refetchRules } =
    useAlertRules();

  const unreadCount = alerts.filter((a) => a.status === "unread").length;
  const dangerCount = alerts.filter((a) => a.signalSeverity === "danger").length;
  const warnCount = alerts.filter((a) => a.signalSeverity === "warn").length;

  function toggleStatus(s: string) {
    setStatusFilter((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  }

  function toggleSeverityFilter(s: string) {
    setSeverityFilter((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  }

  async function handleMarkRead(id: string) {
    await api.patch(`/alerts/${id}/status`, { status: "read" });
    refetchAlerts();
  }

  async function handleDismiss(id: string) {
    await api.patch(`/alerts/${id}/status`, { status: "dismissed" });
    refetchAlerts();
    toast.success("Alert dismissed");
  }

  async function handleDeleteRule(id: string) {
    await api.delete(`/alert-rules/${id}`);
    refetchRules();
    refetchAlerts();
    toast.success("Rule deleted");
  }

  function handleRuleCreated(alertsCreated: number) {
    refetchRules();
    refetchAlerts();
    setActiveTab("inbox");
    toast.success(`Rule created — ${alertsCreated} alert${alertsCreated !== 1 ? "s" : ""} generated`);
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div
        className="p-4 md:p-6 border-b border-border/50 flex-shrink-0 bg-background-elevated flex items-center justify-between"
        style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }}
      >
        <div>
          <h2 className="text-base font-semibold text-gradient">Alerts</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Automated signal monitoring</p>
        </div>
        <Button
          size="sm"
          onClick={() => setShowCreateDialog(true)}
          className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] h-8 px-3 text-xs font-medium"
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Create Rule
        </Button>
      </div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as "inbox" | "rules")}
        className="flex-1 flex flex-col overflow-hidden"
      >
        <div className="px-4 md:px-6 pt-4 flex-shrink-0">
          <TabsList className="bg-muted/40">
            <TabsTrigger value="inbox" className="gap-1.5">
              <Bell className="h-3.5 w-3.5" />
              Inbox
              {unreadCount > 0 && (
                <Badge className="h-4 min-w-4 px-1 text-xs bg-[#0072B1] text-white ml-0.5">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="rules" className="gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5" />
              Rules
              <Badge variant="secondary" className="h-4 min-w-4 px-1 text-xs ml-0.5">
                {rules.length}
              </Badge>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Inbox */}
        <TabsContent value="inbox" className="flex-1 flex flex-col overflow-hidden mt-0">
          <div className="px-4 md:px-6 py-3 flex-shrink-0 space-y-3">
            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="p-3 border border-border/50 bg-card/60">
                <p className="text-xs text-muted-foreground mb-1">Unread</p>
                <p className="text-xl font-bold text-[#0072B1]">{unreadCount}</p>
              </Card>
              <Card className="p-3 border border-border/50 bg-card/60">
                <p className="text-xs text-muted-foreground mb-1">Critical</p>
                <p className="text-xl font-bold text-red-400">{dangerCount}</p>
              </Card>
              <Card className="p-3 border border-border/50 bg-card/60">
                <p className="text-xs text-muted-foreground mb-1">Warning</p>
                <p className="text-xl font-bold text-amber-400">{warnCount}</p>
              </Card>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-muted-foreground">Status:</span>
              {(["unread", "read", "dismissed"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => toggleStatus(s)}
                  className={`text-xs px-2 py-0.5 rounded-full border transition-colors capitalize ${
                    statusFilter.includes(s)
                      ? "bg-[#0072B1]/20 border-[#0072B1]/50 text-[#0072B1]"
                      : "border-border/40 text-muted-foreground hover:border-border"
                  }`}
                >
                  {s}
                </button>
              ))}
              <span className="text-xs text-muted-foreground ml-2">Severity:</span>
              {(["danger", "warn", "success"] as const).map((sev) => (
                <button
                  key={sev}
                  onClick={() => toggleSeverityFilter(sev)}
                  className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${
                    severityFilter.includes(sev)
                      ? `${SEVERITY_DISPLAY[sev].className}`
                      : "border-border/40 text-muted-foreground hover:border-border"
                  }`}
                >
                  {SEVERITY_DISPLAY[sev].label}
                </button>
              ))}
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="px-4 md:px-6 pb-6 space-y-2">
              {alertsLoading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : alertsError ? (
                <div className="text-center py-12">
                  <AlertCircle className="h-6 w-6 text-red-400 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">{alertsError}</p>
                  <Button variant="link" size="sm" onClick={refetchAlerts} className="mt-1">Retry</Button>
                </div>
              ) : alerts.length === 0 ? (
                <div className="text-center py-16">
                  <BellOff className="h-12 w-12 text-muted-foreground/20 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">No alerts match your filters</p>
                  <p className="text-xs text-muted-foreground/60 mt-1">
                    Create a rule to start monitoring signals
                  </p>
                </div>
              ) : (
                alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`flex items-start gap-3 p-3 rounded-lg border bg-card/60 transition-colors ${
                      alert.status === "unread"
                        ? "border-l-2 border-l-[#0072B1] border-border/30"
                        : "border-border/20 opacity-75"
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <SeverityBadge severity={alert.signalSeverity} />
                        <span className="text-xs text-muted-foreground">Rule: {alert.ruleName}</span>
                        <span className="text-xs text-muted-foreground tabular-nums ml-auto">{alert.time}</span>
                      </div>
                      <p className="text-sm font-medium leading-snug">{alert.signalTitle}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {alert.status === "unread" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleMarkRead(alert.id)}
                          className="h-7 w-7 p-0 text-muted-foreground hover:text-[#0072B1]"
                          title="Mark as read"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDismiss(alert.id)}
                        className="h-7 w-7 p-0 text-muted-foreground hover:text-red-400"
                        title="Dismiss"
                      >
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Rules */}
        <TabsContent value="rules" className="flex-1 flex flex-col overflow-hidden mt-0">
          <ScrollArea className="flex-1">
            <div className="px-4 md:px-6 py-4 space-y-3">
              {rulesLoading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : rulesError ? (
                <div className="text-center py-12">
                  <AlertCircle className="h-6 w-6 text-red-400 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">{rulesError}</p>
                  <Button variant="link" size="sm" onClick={refetchRules} className="mt-1">Retry</Button>
                </div>
              ) : rules.length === 0 ? (
                <div className="text-center py-16">
                  <ShieldAlert className="h-12 w-12 text-muted-foreground/20 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">No alert rules yet</p>
                  <p className="text-xs text-muted-foreground/60 mt-1">
                    Create a rule to automatically monitor signals
                  </p>
                  <Button
                    size="sm"
                    onClick={() => setShowCreateDialog(true)}
                    className="mt-3 bg-gradient-to-r from-[#0072B1] to-[#00BFA5] text-xs"
                  >
                    <Plus className="h-3.5 w-3.5 mr-1.5" />
                    Create First Rule
                  </Button>
                </div>
              ) : (
                rules.map((rule) => (
                  <Card key={rule.id} className="p-4 border border-border/50 bg-card/80">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold mb-2">{rule.name}</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {rule.keywords.map((kw) => (
                            <Badge key={kw} variant="secondary" className="text-xs px-1.5 py-0 h-5">
                              {kw}
                            </Badge>
                          ))}
                          {rule.severities.map((sev) => (
                            <Badge
                              key={sev}
                              variant="outline"
                              className={`text-xs px-1.5 py-0 h-5 border ${SEVERITY_DISPLAY[sev as "success" | "warn" | "danger"].className}`}
                            >
                              {SEVERITY_DISPLAY[sev as "success" | "warn" | "danger"].label}
                            </Badge>
                          ))}
                          {rule.categories.map((cat) => (
                            <Badge key={cat} variant="outline" className="text-xs px-1.5 py-0 h-5 border-border/50 text-muted-foreground">
                              {cat}
                            </Badge>
                          ))}
                          {rule.keywords.length === 0 && rule.severities.length === 0 && rule.categories.length === 0 && (
                            <span className="text-xs text-muted-foreground italic">Matches all signals</span>
                          )}
                        </div>
                        {rule.lastEvaluated && (
                          <p className="text-xs text-muted-foreground/60 mt-2">
                            Last evaluated: {new Date(rule.lastEvaluated).toLocaleString()}
                          </p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteRule(rule.id)}
                        className="h-7 w-7 p-0 text-muted-foreground hover:text-red-400 flex-shrink-0"
                        title="Delete rule"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>

      <CreateRuleDialog
        open={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        onCreated={handleRuleCreated}
      />
    </div>
  );
}

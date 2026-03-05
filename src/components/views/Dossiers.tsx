import { useState, useRef, useCallback } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../ui/dialog";
import { ScrollArea } from "../ui/scroll-area";
import {
  FolderOpen,
  FolderPlus,
  Trash2,
  X,
  Pencil,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useDossiers, useDossier } from "../../hooks/useDossiers";
import { api } from "../../lib/api/client";
import type { Dossier, DossierEntry } from "../../types/dossier";

// ── Severity helpers ───────────────────────────────────────────────
function severityColor(severity: string) {
  if (severity === "danger") return "bg-red-500/15 text-red-400 border-red-500/30";
  if (severity === "warn") return "bg-amber-500/15 text-amber-400 border-amber-500/30";
  return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
}

// ── Dossier form dialog ────────────────────────────────────────────
interface DossierDialogProps {
  open: boolean;
  onClose: () => void;
  initialName?: string;
  initialDescription?: string;
  title: string;
  onSubmit: (name: string, description: string) => Promise<void>;
}

function DossierDialog({ open, onClose, initialName = "", initialDescription = "", title, onSubmit }: DossierDialogProps) {
  const [name, setName] = useState(initialName);
  const [description, setDescription] = useState(initialDescription);
  const [saving, setSaving] = useState(false);

  const prevOpen = useRef(false);
  if (open && !prevOpen.current) {
    if (name !== initialName) setName(initialName);
    if (description !== initialDescription) setDescription(initialDescription);
  }
  prevOpen.current = open;

  async function handleSubmit() {
    if (!name.trim()) return;
    setSaving(true);
    try {
      await onSubmit(name, description);
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-md bg-card border-border/50">
        <DialogHeader>
          <DialogTitle className="text-gradient">{title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>Name</Label>
            <Input
              placeholder="e.g. Competitor B — Q1 2026 Watch"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSubmit(); }}
              autoFocus
            />
          </div>
          <div className="space-y-1.5">
            <Label>Description <span className="text-muted-foreground text-xs">(optional)</span></Label>
            <Textarea
              placeholder="What are you tracking in this dossier?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={saving}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            disabled={!name.trim() || saving}
            className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] font-medium"
          >
            {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── Signal entry card ──────────────────────────────────────────────
interface SignalEntryCardProps {
  entry: DossierEntry;
  dossierId: string;
  onRemoved: () => void;
  onRestored: (entry: DossierEntry) => void;
}

function SignalEntryCard({ entry, dossierId, onRemoved, onRestored }: SignalEntryCardProps) {
  const [notes, setNotes] = useState(entry.notes);
  const [removing, setRemoving] = useState(false);

  async function handleNotesBlur() {
    if (notes === entry.notes) return;
    await api.patch(`/dossiers/${dossierId}/signals/${entry.signal.id}`, { notes });
  }

  async function handleRemove() {
    setRemoving(true);
    onRemoved(); // optimistic: remove immediately
    try {
      await api.delete(`/dossiers/${dossierId}/signals/${entry.signal.id}`);
    } catch {
      onRestored(entry); // rollback on failure
      setRemoving(false);
    }
  }

  const { signal } = entry;

  return (
    <Card className="p-4 border border-border/50 bg-card/80">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold leading-snug mb-1.5">{signal.title}</h4>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className={`text-xs px-1.5 py-0 ${severityColor(signal.impact.severity)}`}>
              {signal.impact.severity}
            </Badge>
            <span className="text-xs text-muted-foreground">{signal.impact.metric}</span>
            <span className="text-xs text-muted-foreground tabular-nums">{Math.round(signal.confidence * 100)}% confidence</span>
            <span className="text-xs text-muted-foreground">{signal.time}</span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRemove}
          disabled={removing}
          className="text-muted-foreground hover:text-red-400 h-7 w-7 p-0 flex-shrink-0"
        >
          {removing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <X className="h-3.5 w-3.5" />}
        </Button>
      </div>
      <Textarea
        placeholder="Add notes about this signal..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        onBlur={handleNotesBlur}
        rows={2}
        className="resize-none text-xs bg-muted/20 border-border/30 placeholder:text-muted-foreground/50"
      />
    </Card>
  );
}

// ── Main view ─────────────────────────────────────────────────────
export function Dossiers() {
  const { dossiers, isLoading: listLoading, error: listError, refetch: refetchList } = useDossiers();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { dossier, isLoading: detailLoading, error: detailError, refetch: refetchDetail } = useDossier(selectedId);

  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [hiddenSignalIds, setHiddenSignalIds] = useState<Set<string>>(new Set());

  function selectDossier(id: string) {
    setSelectedId(id);
    setHiddenSignalIds(new Set());
  }

  const handleSignalRemoved = useCallback((signalId: string) => {
    setHiddenSignalIds((prev) => new Set(prev).add(signalId));
    refetchList();
  }, [refetchList]);

  const handleSignalRestored = useCallback((_entry: DossierEntry) => {
    setHiddenSignalIds((prev) => {
      const next = new Set(prev);
      next.delete(_entry.signal.id);
      return next;
    });
  }, []);

  async function handleCreate(name: string, description: string) {
    const res = await api.post<{ data: { id: string } }>("/dossiers", { name, description });
    refetchList();
    selectDossier(res.data.id);
  }

  async function handleEdit(name: string, description: string) {
    if (!selectedId) return;
    await api.patch(`/dossiers/${selectedId}`, { name, description });
    refetchList();
    refetchDetail();
  }

  async function handleDelete(d: Dossier) {
    if (!confirm(`Delete "${d.name}"? This cannot be undone.`)) return;
    await api.delete(`/dossiers/${d.id}`);
    if (selectedId === d.id) setSelectedId(null);
    refetchList();
  }

  const selected = dossiers.find((d) => d.id === selectedId) ?? null;

  return (
    <div className="flex h-full overflow-hidden">
      {/* ── Left panel: dossier list ── */}
      <div className="w-72 flex-shrink-0 border-r border-border/50 flex flex-col bg-background-elevated">
        <div
          className="p-4 border-b border-border/50 flex items-center justify-between flex-shrink-0"
          style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }}
        >
          <div>
            <h2 className="text-base font-semibold text-gradient">Dossiers</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Curated signal collections</p>
          </div>
          <Button
            size="sm"
            onClick={() => setCreateOpen(true)}
            className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] h-8 px-3 text-xs font-medium"
          >
            <FolderPlus className="h-3.5 w-3.5 mr-1.5" />
            New
          </Button>
        </div>

        <ScrollArea className="flex-1">
          {listLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : listError ? (
            <div className="p-4 text-center">
              <AlertCircle className="h-5 w-5 text-red-400 mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">{listError}</p>
              <Button variant="link" size="sm" onClick={refetchList} className="text-xs mt-1">Retry</Button>
            </div>
          ) : dossiers.length === 0 ? (
            <div className="p-6 text-center">
              <FolderOpen className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">No dossiers yet</p>
              <p className="text-xs text-muted-foreground/60 mt-1">Create one to start curating signals</p>
            </div>
          ) : (
            <div className="p-2 space-y-1">
              {dossiers.map((d) => (
                <div
                  key={d.id}
                  onClick={() => selectDossier(d.id)}
                  className={`group flex items-start gap-2 p-3 rounded-lg cursor-pointer transition-all border ${
                    selectedId === d.id
                      ? "bg-muted/50 border-l-2 border-l-[#0072B1] border-border/30"
                      : "border-transparent hover:bg-muted/30 hover:border-border/20"
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-medium truncate">{d.name}</span>
                      <Badge variant="secondary" className="text-xs px-1.5 py-0 h-4 tabular-nums flex-shrink-0">
                        {d.signalCount}
                      </Badge>
                    </div>
                    {d.description && (
                      <p className="text-xs text-muted-foreground truncate">{d.description}</p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => { e.stopPropagation(); handleDelete(d); }}
                    className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-red-400 flex-shrink-0 transition-opacity"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* ── Right panel: dossier detail ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {!selectedId ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <FolderOpen className="h-16 w-16 text-muted-foreground/20 mx-auto mb-4" />
              <p className="text-muted-foreground">Select a dossier to view its signals</p>
              <p className="text-xs text-muted-foreground/60 mt-1">or create a new one</p>
            </div>
          </div>
        ) : (
          <>
            {/* Detail header */}
            <div
              className="p-4 md:p-6 border-b border-border/50 flex-shrink-0 bg-background-elevated"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }}
            >
              {selected ? (
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gradient">{selected.name}</h3>
                    {selected.description && (
                      <p className="text-sm text-muted-foreground mt-0.5">{selected.description}</p>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="text-xs">
                        {dossier?.signals.length ?? selected.signalCount} signals
                      </Badge>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditOpen(true)}
                    className="flex-shrink-0 hover:border-[#0072B1]/50"
                  >
                    <Pencil className="h-3.5 w-3.5 mr-1.5" />
                    Edit
                  </Button>
                </div>
              ) : (
                <div className="h-12 flex items-center">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                </div>
              )}
            </div>

            {/* Signal list */}
            <ScrollArea className="flex-1">
              <div className="p-4 md:p-6 max-w-3xl space-y-4">
                {detailLoading ? (
                  <div className="flex items-center justify-center py-16">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : detailError ? (
                  <div className="text-center py-12">
                    <AlertCircle className="h-6 w-6 text-red-400 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">{detailError}</p>
                    <Button variant="link" size="sm" onClick={refetchDetail} className="mt-1">Retry</Button>
                  </div>
                ) : dossier && dossier.signals.length === 0 ? (
                  <div className="text-center py-16">
                    <FolderOpen className="h-12 w-12 text-muted-foreground/20 mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">No signals in this dossier yet</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">
                      Add signals from the Signals Feed
                    </p>
                  </div>
                ) : dossier ? (
                  dossier.signals
                    .filter((entry) => !hiddenSignalIds.has(entry.signal.id))
                    .map((entry) => (
                      <SignalEntryCard
                        key={entry.signalId}
                        entry={entry}
                        dossierId={selectedId}
                        onRemoved={() => handleSignalRemoved(entry.signal.id)}
                        onRestored={handleSignalRestored}
                      />
                    ))
                ) : null}
              </div>
            </ScrollArea>
          </>
        )}
      </div>

      {/* Dialogs */}
      <DossierDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="New Dossier"
        onSubmit={handleCreate}
      />
      <DossierDialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Dossier"
        initialName={selected?.name ?? ""}
        initialDescription={selected?.description ?? ""}
        onSubmit={handleEdit}
      />
    </div>
  );
}

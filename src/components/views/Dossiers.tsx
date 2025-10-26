import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { FileText, Download, Eye } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";

export function Dossiers() {
  const [step, setStep] = useState(1);
  const [competitor, setCompetitor] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [sections, setSections] = useState({
    pipeline: true,
    access: true,
    evidence: true,
    sentiment: true,
    pricing: false,
    promotional: false,
  });

  const thumbnails = [
    { page: 1, title: "Executive Summary" },
    { page: 2, title: "Pipeline Overview" },
    { page: 3, title: "Phase III Assets" },
    { page: 4, title: "Market Access Analysis" },
    { page: 5, title: "Coverage Trends" },
    { page: 6, title: "Clinical Evidence" },
    { page: 7, title: "KOL Sentiment" },
    { page: 8, title: "Recommendations" },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 md:p-6 border-b border-border/50 flex-shrink-0 bg-background-elevated" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
        <h2 className="text-xl font-semibold text-gradient">Dossier Builder</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Generate comprehensive competitive intelligence reports
        </p>
      </div>

      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-background via-background to-background-section/30">
        <div className="p-4 md:p-6 max-w-4xl mx-auto">
          {/* Progress Indicator */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    s <= step 
                      ? "bg-gradient-to-br from-[#0072B1] to-[#00BFA5] text-white scale-110" 
                      : "bg-muted/50 text-muted-foreground"
                  }`}
                  style={s <= step ? { boxShadow: '0 4px 12px rgba(0, 114, 177, 0.4)' } : {}}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div className="flex-1 h-1 mx-2 rounded-full overflow-hidden bg-muted/30">
                    <div 
                      className={`h-full transition-all duration-500 ${
                        s < step ? "bg-gradient-to-r from-[#0072B1] to-[#00BFA5] w-full" : "w-0"
                      }`} 
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Select Target */}
          {step === 1 && (
            <Card className="p-8 space-y-6 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
              <div className="pb-4 border-b border-border/50">
                <h3 className="font-semibold text-gradient">Select Target</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Choose competitor or therapeutic area
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="font-semibold">Competitor</Label>
                  <Select value={competitor} onValueChange={setCompetitor}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select competitor..." />
                    </SelectTrigger>
                    <SelectContent className="bg-glass">
                      <SelectItem value="compb">Competitor B</SelectItem>
                      <SelectItem value="compc">Competitor C</SelectItem>
                      <SelectItem value="compd">Competitor D</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="font-semibold">Therapeutic Area</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Oncology (current)" />
                    </SelectTrigger>
                    <SelectContent className="bg-glass">
                      <SelectItem value="onc">Oncology</SelectItem>
                      <SelectItem value="cv">Cardiovascular</SelectItem>
                      <SelectItem value="cns">CNS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="font-semibold">Timeframe</Label>
                  <Select value={timeframe} onValueChange={setTimeframe}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select timeframe..." />
                    </SelectTrigger>
                    <SelectContent className="bg-glass">
                      <SelectItem value="q4">Q4 2025</SelectItem>
                      <SelectItem value="2025">Full Year 2025</SelectItem>
                      <SelectItem value="ytd">YTD 2025</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end">
                <Button 
                  onClick={() => setStep(2)} 
                  disabled={!competitor || !timeframe}
                  className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] hover:shadow-lg transition-all disabled:opacity-50 font-medium"
                  style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}
                >
                  Next: Select Sections
                </Button>
              </div>
            </Card>
          )}

          {/* Step 2: Select Sections */}
          {step === 2 && (
            <Card className="p-8 space-y-6 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
              <div className="pb-4 border-b border-border/50">
                <h3 className="font-semibold text-gradient">Select Sections</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Choose content to include in the dossier
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { key: "pipeline", label: "Pipeline Analysis", desc: "Development programs and clinical trials" },
                  { key: "access", label: "Market Access", desc: "Payer coverage and reimbursement" },
                  { key: "evidence", label: "Clinical Evidence", desc: "Efficacy and safety data" },
                  { key: "sentiment", label: "KOL Sentiment", desc: "Opinion leader perspectives" },
                  { key: "pricing", label: "Pricing & Contracting", desc: "List price and rebate trends" },
                  { key: "promotional", label: "Promotional Activity", desc: "Marketing and sales tactics" },
                ].map((section) => (
                  <div key={section.key} className="flex items-start gap-3 p-4 bg-muted/20 hover:bg-[#0072B1]/10 rounded-lg border border-border/30 hover:border-[#0072B1]/30 transition-all cursor-pointer">
                    <Checkbox
                      id={section.key}
                      checked={sections[section.key as keyof typeof sections]}
                      onCheckedChange={(checked) =>
                        setSections({ ...sections, [section.key]: checked })
                      }
                      className="mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <label htmlFor={section.key} className="text-sm font-semibold cursor-pointer block">
                        {section.label}
                      </label>
                      <div className="text-xs text-muted-foreground mt-1">{section.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-2">
                <Button variant="outline" onClick={() => setStep(1)} className="transition-all hover:shadow-md hover:border-[#0072B1]/50 font-medium">
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] hover:shadow-lg transition-all font-medium" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
                  Next: Preview
                </Button>
              </div>
            </Card>
          )}

          {/* Step 3: Preview */}
          {step === 3 && (
            <Card className="p-8 space-y-6 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
              <div className="pb-4 border-b border-border/50">
                <h3 className="font-semibold text-gradient">Preview Dossier</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Review content before export
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {thumbnails.map((thumb, idx) => (
                  <div
                    key={thumb.page}
                    className="aspect-[8.5/11] bg-muted/20 rounded-lg p-3 border border-border/30 hover:border-[#0072B1]/50 hover:bg-[#0072B1]/10 cursor-pointer transition-all hover:scale-105 animate-in fade-in slide-in-from-bottom-4"
                    style={{ 
                      animationDelay: `${idx * 30}ms`, 
                      animationFillMode: 'backwards',
                      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                    }}
                  >
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <FileText className="h-8 w-8 mx-auto mb-2 text-muted-foreground transition-colors" />
                        <div className="text-xs font-semibold">Page {thumb.page}</div>
                        <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{thumb.title}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-0 pt-4 border-t border-border/50">
                <Button variant="outline" onClick={() => setStep(2)} className="transition-all hover:shadow-md hover:border-[#0072B1]/50 font-medium">
                  Back
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" className="transition-all hover:shadow-md hover:border-[#0072B1]/50 font-medium">
                    <Eye className="h-4 w-4 sm:mr-2" />
                    <span className="hidden sm:inline">Full Preview</span>
                    <span className="sm:hidden">Preview</span>
                  </Button>
                  <Button onClick={() => setStep(4)} className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5] hover:shadow-lg transition-all font-medium whitespace-nowrap" style={{ boxShadow: '0 4px 12px rgba(0, 114, 177, 0.3)' }}>
                    Next: Export
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Step 4: Export */}
          {step === 4 && (
            <Card className="p-8 space-y-6 border border-border/50" style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}>
              <div className="pb-4 border-b border-border/50">
                <h3 className="font-semibold text-gradient">Export Dossier</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Choose format and destination
                </p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label>File Name</Label>
                  <Input
                    placeholder="Competitor_B_Dossier_Q4_2025"
                    defaultValue="Competitor_B_Dossier_Q4_2025"
                    className="transition-all focus:shadow-md focus:border-primary/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Format</Label>
                  <Select defaultValue="pptx">
                    <SelectTrigger className="transition-all focus:shadow-md focus:border-primary/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pptx">PowerPoint (.pptx)</SelectItem>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="docx">Word (.docx)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Template</Label>
                  <Select defaultValue="exec">
                    <SelectTrigger className="transition-all focus:shadow-md focus:border-primary/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exec">Executive Summary</SelectItem>
                      <SelectItem value="detailed">Detailed Analysis</SelectItem>
                      <SelectItem value="custom">Custom Template</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-5 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-border/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <div className="text-sm">Dossier Summary</div>
                  </div>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                      <span>Target: <span className="text-foreground">Competitor B</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                      <span>Timeframe: <span className="text-foreground">Q4 2025</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                      <span>Sections: <span className="text-foreground tabular-nums">{Object.values(sections).filter(Boolean).length} of 6</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                      <span>Estimated pages: <span className="text-foreground tabular-nums">{thumbnails.length}</span></span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-border/50">
                <Button variant="outline" onClick={() => setStep(3)} className="transition-all hover:shadow-md hover:border-primary/50">
                  Back
                </Button>
                <Button className="bg-gradient-to-r from-primary to-purple-600 hover:shadow-lg transition-all">
                  <Download className="h-4 w-4 mr-2" />
                  Download Dossier
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, BookmarkPlus } from "lucide-react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { ScrollArea } from "../ui/scroll-area";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: Array<{ title: string; source: string }>;
}

const quickChips = [
  "Summarize last week's competitive signals",
  "Compare our access vs. Competitor B",
  "Make slide deck on market trends",
  "What's driving share loss in Q4?",
];

export function Copilot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your strategic intelligence copilot. I can help you analyze market signals, compare competitive positioning, generate briefing materials, and answer questions about your therapeutic area. What would you like to explore?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Based on your question about "${currentInput}", here's what the data shows:\n\n**Key Findings:**\n• Market share declined 2.3pts in Q4 driven by increased PA requirements from major payers\n• Competitor B's launch captured 1.8pts share in overlapping patient segment\n• KOL sentiment shifted toward safety concerns following ESMO presentations\n\n**Recommended Actions:**\n1. Update payer engagement strategy to address access barriers\n2. Develop counter-messaging on safety profile\n3. Consider pricing adjustments in competitive markets\n\nWould you like me to generate a detailed analysis or create briefing slides?`,
        citations: [
          { title: "Q4 2025 Market Share Report", source: "Internal Analytics" },
          { title: "Payer Policy Tracker", source: "Market Access Team" },
          { title: "ESMO 2025 KOL Sentiment Analysis", source: "Medical Affairs" },
        ],
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1500);
  };

  const handleQuickChip = (chip: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: chip,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    const responses: Record<string, { content: string; citations: Array<{ title: string; source: string }> }> = {
      "Summarize last week's competitive signals": {
        content: "**Last Week's Competitive Intelligence Summary (Oct 18-24, 2025)**\n\n**Major Developments:**\n• Competitor B accelerated Phase III enrollment (N=847) - 6 months ahead of schedule\n• Anthem added prior auth for our 1L indication (effective Jan 1, 2026)\n• Positive RWE published in The Lancet showing 18% better PFS\n\n**Impact Assessment:**\n• Net share risk: -2.5pts to -3.2pts by Q2 2026\n• Access exposure: 8-12pts coverage reduction\n• Upside opportunity: +2-4pts from RWE supporting label expansion\n\n**Recommended Focus Areas:**\n1. Accelerate payer negotiations ahead of Anthem policy\n2. Leverage RWE data for label expansion application\n3. Monitor Competitor B's regulatory timeline",
        citations: [
          { title: "Weekly Signal Digest", source: "Strategic Intelligence" },
          { title: "Competitive Tracker", source: "Market Research" },
        ]
      },
      "Compare our access vs. Competitor B": {
        content: "**Market Access Comparison: Drug A vs. Competitor B**\n\n**Overall Coverage:**\n• Our Drug A: 82% of covered lives\n• Competitor B: 85% of covered lives\n• Gap: -3 percentage points\n\n**Unrestricted Access:**\n• Our Drug A: 64%\n• Competitor B: 68%\n• Gap: -4 percentage points\n\n**Restrictions:**\n• Prior Auth Required: We 42% vs. Comp B 35%\n• Step Therapy: We 28% vs. Comp B 22%\n\n**Key Takeaway:** Competitor B has superior access position across all metrics, particularly in unrestricted coverage. Consider targeted payer engagement to close the gap.",
        citations: [
          { title: "Access Benchmarking Report", source: "Market Access Team" },
          { title: "Payer Policy Database", source: "Internal Analytics" },
        ]
      },
      "Make slide deck on market trends": {
        content: "I'll create a strategic briefing deck on current market trends:\n\n**Slide 1: Executive Summary**\n• Market dynamics shifting toward value-based contracts\n• Payer consolidation increasing negotiation leverage\n• KOL sentiment emphasizing safety vs. efficacy trade-offs\n\n**Slide 2: Competitive Landscape**\n• 4 major players in therapeutic area\n• Competitor B gaining momentum with accelerated development\n\n**Slide 3: Access Trends**\n• Prior auth requirements up 15% YoY\n• Step therapy mandates increasing\n\n**Slide 4: Recommendations**\n• Enhance value narrative with RWE\n• Proactive payer engagement\n\nWould you like me to add specific data visualizations or export this to PowerPoint?",
        citations: [
          { title: "Market Trends Dashboard", source: "Strategy Team" },
          { title: "Quarterly Business Review Q4", source: "Commercial Analytics" },
        ]
      },
      "What's driving share loss in Q4?": {
        content: "**Q4 Share Loss Root Cause Analysis**\n\n**Primary Drivers (Ranked by Impact):**\n\n1. **Payer Access Restrictions** (-1.2pts share)\n   • Anthem prior auth implementation\n   • UnitedHealth step therapy additions\n   • Impact concentrated in commercial segment\n\n2. **Competitive Pressure** (-0.8pts share)\n   • Competitor B promotional activity increased 35%\n   • New sales force deployment in key markets\n   • Aggressive contracting with IDNs\n\n3. **KOL Sentiment Shift** (-0.3pts share)\n   • Safety concerns amplified at ESMO\n   • Prescriber hesitation in 1L setting\n   • Social media amplification\n\n**Total Q4 Impact: -2.3pts share**\n\n**Mitigation Strategy:** Focus on payer negotiations (highest ROI) while developing counter-messaging on safety profile.",
        citations: [
          { title: "Share Loss Analysis Q4 2025", source: "Analytics Team" },
          { title: "Root Cause Investigation", source: "Strategy & Insights" },
        ]
      }
    };

    setTimeout(() => {
      setIsTyping(false);
      const response = responses[chip] || {
        content: `I'll help you with "${chip}". Analyzing the latest data...\n\n**Analysis Complete:**\n• Key insights identified from recent market signals\n• Competitive positioning data retrieved\n• Strategic recommendations generated\n\nWould you like me to provide more detailed information on any specific aspect?`,
        citations: [
          { title: "Strategic Intelligence Dashboard", source: "Internal Analytics" },
          { title: "Market Trends Q4 2025", source: "Strategy Team" },
        ]
      };

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.content,
        citations: response.citations,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-full">
      {/* Chat Thread */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="p-2 sm:p-3 md:p-6 border-b border-border/50 flex-shrink-0 bg-background/50 backdrop-blur-sm">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-br from-primary to-purple-600 shadow-lg">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <div>
              <h1 className="text-gradient">Strategic Copilot</h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                AI-powered insights and analysis
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-2 sm:p-3 md:p-6 space-y-3 sm:space-y-4 md:space-y-6 bg-gradient-to-b from-background via-background to-muted/20"
        >
          {messages.map((msg, idx) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-4`}
              style={{ animationDelay: `${idx * 30}ms`, animationFillMode: 'backwards' }}
            >
              <div
                className={`max-w-3xl rounded-xl sm:rounded-2xl p-3 sm:p-4 ${
                  msg.role === "user"
                    ? "bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg"
                    : "bg-card/80 backdrop-blur-sm border border-border/50 shadow-md"
                }`}
              >
                <div className="prose prose-xs sm:prose-sm max-w-none prose-invert whitespace-pre-wrap text-sm sm:text-base">
                  {msg.content}
                </div>
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-border/30 space-y-2">
                    <div className="text-xs text-muted-foreground">Sources:</div>
                    {msg.citations.map((citation, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs hover:bg-muted/30 p-2 rounded-lg transition-all cursor-pointer"
                      >
                        <BookmarkPlus className="h-3 w-3 text-primary" />
                        <div>
                          <div className="font-medium">{citation.title}</div>
                          <div className="text-muted-foreground text-xs">{citation.source}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-4 shadow-md">
                <div className="flex gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0ms" }} />
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "150ms" }} />
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-2 sm:p-3 md:p-6 border-t border-border/50 flex-shrink-0 bg-background/80 backdrop-blur-sm">
          {messages.length === 1 && (
            <div className="mb-3 sm:mb-4 flex flex-wrap gap-1.5 sm:gap-2">
              {quickChips.map((chip) => (
                <Button
                  key={chip}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickChip(chip)}
                  className="text-[10px] sm:text-xs hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-all px-2 py-1"
                >
                  {chip}
                </Button>
              ))}
            </div>
          )}
          
          <div className="flex items-end gap-1.5 sm:gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about market trends, competitive analysis, or request briefing materials..."
              className="min-h-[50px] sm:min-h-[60px] resize-none transition-all focus:shadow-md focus:border-primary/50 text-sm"
              disabled={isTyping}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="h-[50px] sm:h-[60px] px-3 sm:px-4 bg-gradient-to-r from-primary to-purple-600 hover:shadow-lg transition-all"
            >
              <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Button>
          </div>
          <div className="text-xs text-muted-foreground mt-1.5 sm:mt-2 hidden sm:block">
            Press Enter to send, Shift+Enter for new line
          </div>
        </div>
      </div>

      {/* Suggested Prompts Sidebar - Hidden on mobile */}
      <div className="hidden lg:block w-80 border-l border-border/50 flex-shrink-0 overflow-y-auto bg-muted/20">
        <div className="p-6 space-y-6">
          <div>
            <h3 className="mb-3">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: "Generate Executive Brief", icon: "📊" },
                { label: "Compare Competitors", icon: "⚖️" },
                { label: "Analyze Recent Signals", icon: "🔍" },
                { label: "Create Presentation", icon: "📽️" },
              ].map((action) => (
                <Button
                  key={action.label}
                  variant="ghost"
                  className="w-full justify-start hover:bg-muted/50 transition-all"
                  onClick={() => handleQuickChip(action.label)}
                >
                  <span className="mr-2">{action.icon}</span>
                  {action.label}
                </Button>
              ))}
            </div>
          </div>

          <Separator className="bg-border/50" />

          <div>
            <h3 className="mb-3">Recent Queries</h3>
            <div className="space-y-3">
              {[
                { query: "Market share trends", time: "2h ago" },
                { query: "Competitor B pipeline", time: "Yesterday" },
                { query: "Payer policy changes", time: "3d ago" },
              ].map((item, idx) => (
                <Card
                  key={idx}
                  className="p-3 cursor-pointer hover:bg-muted/50 transition-all card-elevated"
                  onClick={() => setInput(item.query)}
                >
                  <div className="text-sm">{item.query}</div>
                  <div className="text-xs text-muted-foreground mt-1">{item.time}</div>
                </Card>
              ))}
            </div>
          </div>

          <Separator className="bg-border/50" />

          <div>
            <h3 className="mb-3">Suggested Topics</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Access Trends",
                "KOL Sentiment",
                "Pricing",
                "Pipeline",
                "Clinical Data",
                "Real World Evidence",
              ].map((topic) => (
                <Badge
                  key={topic}
                  variant="outline"
                  className="cursor-pointer hover:bg-primary/10 hover:border-primary/50 transition-all"
                  onClick={() => setInput(`Tell me about ${topic}`)}
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

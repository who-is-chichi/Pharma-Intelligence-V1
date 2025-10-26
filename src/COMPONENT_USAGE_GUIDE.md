# Component Usage Guide — Executive-Grade Pharma Dashboard

## 🚀 Quick Start

This guide shows you how to use the enhanced pharma-grade components across your dashboard.

---

## 🎯 Core Components

### 1. KPIStrip

**Purpose:** Top-level focal anchor with key metrics

**Usage:**
```tsx
import { KPIStrip } from "../KPIStrip";

// In any view component
<div className="p-4 md:p-6 border-b border-border/50 bg-background-elevated">
  <KPIStrip />
</div>
```

**Features:**
- 3-column responsive grid (1 col mobile, 3 col desktop)
- Teal, blue, and gray color variants
- Sparkline mini-charts
- Trend indicators with deltas
- Hover glow effects

**When to Use:**
- At the top of main views (Signals Feed, Benchmarks, Scenario Lab)
- As a summary header showing key metrics
- When you need 2-3 high-level KPIs

---

### 2. KPITile

**Purpose:** Individual metric display with trend

**Usage:**
```tsx
import { KPITile } from "../KPITile";

<KPITile 
  title="New Signals (7d)"
  value="24"
  trend="up"
  trendValue="+12%"
  range="18-28"  // Optional
/>
```

**Props:**
- `title` (string) — Metric label, shown in uppercase
- `value` (string) — Main metric value
- `trend` ("up" | "down" | "neutral") — Trend direction
- `trendValue` (string) — Trend delta (e.g., "+12%", "-3pts")
- `range` (string, optional) — Expected range

**Color Mapping:**
- Trend up → Green (#66BB6A)
- Trend down → Red (#EF5350)
- Trend neutral → Muted gray

**When to Use:**
- Individual KPI displays
- Dashboard summary cards
- Metric tracking

---

### 3. ConfidenceMeter

**Purpose:** Visual confidence level indicator with color grammar

**Usage:**
```tsx
import { ConfidenceMeter } from "../ConfidenceMeter";

<ConfidenceMeter value={0.85} showLabel={true} />
```

**Props:**
- `value` (number) — Confidence level (0-1)
- `showLabel` (boolean) — Show label and percentage (default: true)

**Color Grammar:**
- **High** (≥0.8) → Green (#43A047)
- **Medium** (0.5-0.79) → Orange (#FB8C00)
- **Low** (<0.5) → Red (#E53935)

**Features:**
- Segmented background (red/orange/green zones)
- Shimmer animation effect
- Glow dot indicator
- Smooth transitions

**When to Use:**
- Signal cards
- Data quality indicators
- AI prediction confidence
- Analysis reliability scores

---

### 4. SourceChip

**Purpose:** Filled badge for data sources with type indicators

**Usage:**
```tsx
import { SourceChip } from "../SourceChip";

<SourceChip 
  domain="FDA.gov" 
  type="document"
  count={3}  // Optional
  onClick={(e) => e?.stopPropagation()}
/>
```

**Props:**
- `domain` (string) — Source domain or name
- `type` ("article" | "document" | "social" | "other") — Source type
- `count` (number, optional) — Badge count
- `onClick` (function, optional) — Click handler

**Color Mapping:**
- Article → Clinical Blue (#0072B1)
- Document → Purple (#8E24AA)
- Social → Teal (#00BFA5)
- Other → Slate gray

**Features:**
- Solid filled background (90% opacity)
- Icon indicators
- Glow shadow on hover
- Lift and scale animation
- Optional count badge

**When to Use:**
- Signal source attribution
- Data provenance display
- Filter chips
- Reference tags

---

### 5. ImpactPill

**Purpose:** Metric impact display with severity levels

**Usage:**
```tsx
import { ImpactPill } from "../ImpactPill";

<ImpactPill 
  metric="Share"
  delta="-3pts"
  impact="$120M risk"
  trend="down"
  severity="danger"
/>
```

**Props:**
- `metric` (string) — Metric type (e.g., "Share", "Access")
- `delta` (string) — Change amount (e.g., "-3pts", "+12%")
- `impact` (string) — Business impact (e.g., "$120M risk")
- `trend` ("up" | "down") — Direction indicator
- `severity` ("success" | "warn" | "danger" | "neutral") — Color coding

**Severity Colors:**
- Success → Green (#43A047)
- Warning → Orange (#FB8C00)
- Danger → Red (#E53935)
- Neutral → Blue (#0072B1)

**Features:**
- Icon with colored background
- Semibold delta values
- Glow shadows
- Lift on hover

**When to Use:**
- Signal impact display
- Business metric changes
- Risk indicators
- Opportunity highlights

---

### 6. InsightCard

**Purpose:** Main signal/insight display card

**Usage:**
```tsx
import { InsightCard } from "../InsightCard";

<InsightCard
  id="signal-1"
  title="Competitor announces Phase III enrollment"
  summary="Enrollment completed 6 months ahead..."
  impact={{
    metric: "Share",
    delta: "-3pts",
    impact: "$120M risk",
    trend: "down",
    severity: "danger"
  }}
  confidence={0.82}
  sources={[
    { domain: "clinicaltrials.gov", type: "document" },
    { domain: "Reuters", type: "article" }
  ]}
  time="12m ago"
  onClick={() => handleCardClick()}
/>
```

**Features:**
- 4px colored left border (severity-based)
- Header with title and timestamp
- Summary text
- ImpactPill integration
- ConfidenceMeter integration
- SourceChip array
- Action buttons
- Hover lift and glow

**When to Use:**
- Signals feed
- Insight displays
- Alert cards
- News items

---

### 7. ChartBlock

**Purpose:** Wrapper for charts with title and help text

**Usage:**
```tsx
import { ChartBlock } from "../ChartBlock";

<ChartBlock
  title="Pipeline Depth by Phase"
  helpText="Number of active programs by development phase"
>
  <ResponsiveContainer width="100%" height={250}>
    {/* Your chart component */}
  </ResponsiveContainer>
</ChartBlock>
```

**Props:**
- `title` (string) — Chart title
- `helpText` (string, optional) — Tooltip help text
- `children` (ReactNode) — Chart component

**Features:**
- Enhanced shadows and borders
- Lift on hover
- Help icon with glass tooltip
- Semibold title
- Clinical blue hover color

**When to Use:**
- All chart displays
- Data visualization wrappers
- Analytics sections

---

### 8. LoadingProgress

**Purpose:** Global loading indicator with gradient bar

**Usage:**
```tsx
import { LoadingProgress } from "../LoadingProgress";

function MyView() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <LoadingProgress isLoading={isLoading} />
      {/* Your view content */}
    </>
  );
}
```

**Props:**
- `isLoading` (boolean) — Loading state

**Features:**
- Gradient bar (blue → teal → blue)
- Teal glow shadow
- Shimmer overlay
- Smart progress (0-90% fast, 90-100% instant)
- Auto-hide on complete
- Fixed positioning at top

**When to Use:**
- Page-level loading
- Data refresh operations
- Any async operation feedback

---

## 🎨 Utility Classes

### Background Zones
```tsx
className="bg-background"          // #0a0a0f - Main background
className="bg-background-elevated" // #0f0f14 - Sidebar, headers
className="bg-background-section"  // #141419 - Cards, panels
```

### Glass Morphism
```tsx
className="bg-glass"  // Frosted glass effect with blur
```

### Card Elevation
```tsx
className="card-elevated"  // Enhanced shadow and border
```

### Interactive Effects
```tsx
className="lift-effect"       // Hover lift
className="glow-on-hover"     // Hover glow
className="hover:-translate-y-1"  // Manual lift
className="hover:scale-105"   // Scale up
```

### Text Gradients
```tsx
className="text-gradient"  // Blue to teal gradient
```

### Animations
```tsx
className="animate-in fade-in slide-in-from-bottom-4"
style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'backwards' }}
```

---

## 📐 Layout Patterns

### Standard View Structure
```tsx
<div className="flex flex-col h-full">
  {/* KPI Strip */}
  <div className="p-4 md:p-6 border-b border-border/50 bg-background-elevated">
    <KPIStrip />
  </div>

  {/* Header */}
  <div className="p-4 md:p-6 border-b border-border/50 bg-background/50">
    <h2 className="text-xl font-semibold text-gradient">View Title</h2>
    <p className="text-sm text-muted-foreground mt-1">Description</p>
  </div>

  {/* Content */}
  <div className="flex-1 overflow-y-auto p-4 md:p-6">
    {/* Your content */}
  </div>
</div>
```

### Card List with Stagger
```tsx
{signals.map((signal, idx) => (
  <div 
    key={signal.id}
    className="animate-in fade-in slide-in-from-bottom-4"
    style={{ 
      animationDelay: `${idx * 50}ms`, 
      animationFillMode: 'backwards' 
    }}
  >
    <InsightCard {...signal} />
  </div>
))}
```

### Glass Modal/Drawer
```tsx
<Drawer open={isOpen} onOpenChange={setIsOpen}>
  <DrawerContent className="bg-glass border-t border-border/50">
    <DrawerHeader>
      <DrawerTitle className="text-xl text-gradient">Title</DrawerTitle>
      <DrawerDescription className="text-sm">Description</DrawerDescription>
    </DrawerHeader>
    {/* Content */}
  </DrawerContent>
</Drawer>
```

---

## 🎯 Color Quick Reference

### Status Colors (Use for confidence, trends, severity)
```tsx
// High / Success
text-[#66BB6A]  bg-[#43A047]/10  border-[#43A047]/40

// Medium / Warning
text-[#FFA726]  bg-[#FB8C00]/10  border-[#FB8C00]/40

// Low / Danger
text-[#EF5350]  bg-[#E53935]/10  border-[#E53935]/40
```

### Brand Colors
```tsx
// Clinical Blue (primary)
text-[#0072B1]  bg-[#0072B1]  border-[#0072B1]

// Accent Teal
text-[#00BFA5]  bg-[#00BFA5]  border-[#00BFA5]
```

### Interactive States
```tsx
hover:border-[#0072B1]/50
hover:text-[#0072B1]
group-hover:text-[#0072B1]
```

---

## 📏 Spacing Standards

### Container Padding
```tsx
className="p-4 md:p-6"  // 16px mobile, 24px desktop
```

### Card Internal
```tsx
className="p-4"  // Standard card padding
```

### Gaps
```tsx
className="gap-3 md:gap-4"    // Component gaps
className="space-y-4"          // Vertical rhythm
className="space-y-8"          // Section spacing
```

---

## ✅ Best Practices

### 1. Always Use Pharma Colors
```tsx
// ❌ Don't use
className="text-blue-500"

// ✅ Do use
className="text-[#0072B1]"
```

### 2. Maintain Typography Hierarchy
```tsx
// Section headers
<h2 className="text-xl font-semibold text-gradient">

// Card titles
<h3 className="text-base font-semibold">

// Body text
<p className="text-sm text-muted-foreground">

// Metadata
<span className="text-sm font-medium">
```

### 3. Add Hover States
```tsx
className="transition-all hover:-translate-y-1 hover:shadow-xl"
```

### 4. Use Consistent Shadows
```tsx
style={{ boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)' }}
```

### 5. Implement Stagger Animations
```tsx
style={{ 
  animationDelay: `${idx * 50}ms`, 
  animationFillMode: 'backwards' 
}}
```

---

## 🔧 Common Patterns

### Loading State
```tsx
const [isLoading, setIsLoading] = useState(false);

<LoadingProgress isLoading={isLoading} />
<Button onClick={handleRefresh} disabled={isLoading}>
  <RefreshCw className={isLoading ? "animate-spin" : ""} />
</Button>
```

### Filter Dropdown
```tsx
<Button 
  variant="outline" 
  size="sm" 
  className="hover:border-[#0072B1]/50 font-medium"
>
  <Filter className="h-4 w-4 mr-2" />
  Filter {activeCount > 0 && `(${activeCount})`}
</Button>
```

### Active Sidebar Item
```tsx
<Button
  variant={isActive ? "secondary" : "ghost"}
  className={`transition-all ${
    isActive 
      ? "bg-sidebar-accent border-l-2 border-[#0072B1]" 
      : "hover:bg-sidebar-accent/50"
  }`}
>
  <Icon className={isActive ? "text-[#0072B1]" : ""} />
  <span className={isActive ? "font-semibold" : ""}>{label}</span>
</Button>
```

---

## 📚 Related Documentation

- **COLOR_SYSTEM_MAPPING.md** — Complete color reference
- **VISUAL_ENHANCEMENTS_APPLIED.md** — All enhancements explained
- **globals.css** — Utility classes and tokens

---

*Guide updated: October 26, 2025*  
*Dashboard: Pharma Strategic Intelligence – C-Suite SaaS*

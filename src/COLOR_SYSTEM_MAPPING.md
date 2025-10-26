# Pharma Strategic Intelligence — Color System & Token Mapping

## Executive Summary
This document maps the pharma-grade clinical color palette to Tailwind CSS tokens and component implementations across the entire dashboard application.

---

## 🎨 Core Color Palette

### Primary Colors (Clinical Pharma)

| Color Name | Hex Code | CSS Variable | Usage | Tailwind Classes |
|------------|----------|--------------|-------|------------------|
| **Clinical Blue** | `#0072B1` | `--primary` | Primary actions, links, active states | `text-[#0072B1]`, `bg-[#0072B1]`, `border-[#0072B1]` |
| Clinical Blue Hover | `#005a8d` | `--primary-hover` | Hover states for primary elements | `hover:bg-[#005a8d]` |
| **Accent Teal** | `#00BFA5` | `--accent-teal` | Secondary accents, success highlights | `text-[#00BFA5]`, `bg-[#00BFA5]` |
| Accent Teal Hover | `#009688` | `--accent-teal-hover` | Hover states for teal elements | `hover:bg-[#009688]` |

### Status Colors (Confidence & Impact)

| Status | Color | Hex Code | CSS Variable | When to Use |
|--------|-------|----------|--------------|-------------|
| **Success / High** | Green | `#43A047` | `--success` | High confidence (≥80%), positive impact |
| Success Light | Light Green | `#66BB6A` | `--success-light` | Text, borders for success states |
| Success Dark | Dark Green | `#2E7D32` | `--success-dark` | Backgrounds, shadows |
| **Warning / Medium** | Orange | `#FB8C00` | `--warn` | Medium confidence (50-79%), moderate impact |
| Warning Light | Light Orange | `#FFA726` | `--warn-light` | Text, borders for warning states |
| Warning Dark | Dark Orange | `#EF6C00` | `--warn-dark` | Backgrounds, shadows |
| **Danger / Low** | Red | `#E53935` | `--danger` | Low confidence (<50%), negative impact |
| Danger Light | Light Red | `#EF5350` | `--danger-light` | Text, borders for danger states |
| Danger Dark | Dark Red | `#C62828` | `--danger-dark` | Backgrounds, shadows |

### Neutral Colors (Background & Structure)

| Element | Color | Hex Code | CSS Variable | Usage |
|---------|-------|----------|--------------|-------|
| Background Base | Deep Black | `#0a0a0f` | `--background` | Main background |
| Background Elevated | Dark Gray | `#0f0f14` | `--background-elevated` | Sidebar, elevated sections |
| Background Section | Card Gray | `#141419` | `--background-section` | Cards, panels |
| Foreground | Light Gray | `#f5f5f7` | `--foreground` | Primary text |
| Muted Foreground | Medium Gray | `#94969c` | `--muted-foreground` | Secondary text, metadata |
| Border | Dark Border | `#27272d` | `--border` | Standard borders |
| Border Elevated | Lighter Border | `#333339` | `--border-elevated` | Elevated element borders |

### Chart Colors (Colorblind-Safe)

| Chart | Color | Hex Code | CSS Variable | Usage |
|-------|-------|----------|--------------|-------|
| Chart 1 | Clinical Blue | `#0072B1` | `--chart-1` | Primary data series |
| Chart 2 | Success Green | `#43A047` | `--chart-2` | Secondary data series |
| Chart 3 | Warning Orange | `#FB8C00` | `--chart-3` | Tertiary data series |
| Chart 4 | Purple | `#8E24AA` | `--chart-4` | Quaternary data series |
| Chart 5 | Accent Teal | `#00BFA5` | `--chart-5` | Quinary data series |

---

## 🔧 Component-Specific Mappings

### ConfidenceMeter
**Color Grammar:** Green = High | Orange = Medium | Red = Low

```tsx
// High Confidence (≥80%)
from-[#43A047] to-[#66BB6A]  // Gradient
text-[#66BB6A]                 // Label text

// Medium Confidence (50-79%)
from-[#FB8C00] to-[#FFA726]   // Gradient
text-[#FFA726]                 // Label text

// Low Confidence (<50%)
from-[#E53935] to-[#EF5350]   // Gradient
text-[#EF5350]                 // Label text
```

### SourceChip (Filled Badge Style)
```tsx
// Article sources
bg-[#0072B1]/90 text-white border-[#0072B1]
shadow-[0_2px_8px_rgba(0,114,177,0.3)]

// Document sources
bg-[#8E24AA]/90 text-white border-[#8E24AA]
shadow-[0_2px_8px_rgba(142,36,170,0.3)]

// Social sources
bg-[#00BFA5]/90 text-white border-[#00BFA5]
shadow-[0_2px_8px_rgba(0,191,165,0.3)]

// Other sources
bg-slate-600/90 text-white border-slate-600
shadow-[0_2px_8px_rgba(71,85,105,0.3)]
```

### ImpactPill (Severity States)
```tsx
// Success severity
bg-[#43A047]/15 text-[#66BB6A] border-[#43A047]/40
shadow-[0_0_20px_rgba(67,160,71,0.2)]

// Warning severity
bg-[#FB8C00]/15 text-[#FFA726] border-[#FB8C00]/40
shadow-[0_0_20px_rgba(251,140,0,0.2)]

// Danger severity
bg-[#E53935]/15 text-[#EF5350] border-[#E53935]/40
shadow-[0_0_20px_rgba(229,57,53,0.2)]

// Neutral severity
bg-[#0072B1]/15 text-[#0072B1] border-[#0072B1]/40
shadow-[0_0_20px_rgba(0,114,177,0.2)]
```

### KPIStrip & KPITile (Trend Colors)
```tsx
// Positive trend
text-[#66BB6A] bg-[#43A047]/10
from-[#43A047]/5 to-[#43A047]/0

// Negative trend
text-[#EF5350] bg-[#E53935]/10
from-[#E53935]/5 to-[#E53935]/0

// KPI accent colors
Teal KPI: border-[#00BFA5]/30, text-[#00BFA5]
Blue KPI: border-[#0072B1]/30, text-[#0072B1]
Gray KPI: border-slate-500/30, text-slate-400
```

### InsightCard (Border & Hover)
```tsx
// Base card
border border-border/50
bg-card/95 backdrop-blur-sm
boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)'

// Hover state
hover:shadow-xl hover:-translate-y-1
group-hover:text-[#0072B1]

// Severity left borders
border-l-[#66BB6A] // Success
border-l-[#FFA726] // Warning
border-l-[#EF5350] // Danger
border-l-[#0072B1] // Neutral
```

### AppSidebar (Active States)
```tsx
// Active indicator
bg-gradient-to-b from-[#0072B1] to-[#00BFA5]
boxShadow: '0 0 12px rgba(0, 114, 177, 0.5)'

// Active button
bg-sidebar-accent border-l-2 border-[#0072B1]
text-[#0072B1]  // Icon color
font-semibold    // Text weight

// Logo gradient
bg-gradient-to-br from-[#0072B1] to-[#00BFA5]
```

### TopBar & Buttons
```tsx
// Search input focus
hover:border-[#0072B1]/50
focus:border-[#0072B1]

// Filter/action buttons
hover:border-[#0072B1]/50
font-medium

// Tab active states
bg-gradient-to-r from-[#0072B1] to-[#00BFA5]
text-white shadow-lg
```

---

## 📐 Elevation & Shadow System

### Shadow Tokens
```css
--shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.3), 0 1px 2px -1px rgb(0 0 0 / 0.3);
--shadow-md: 0 4px 8px -2px rgb(0 0 0 / 0.4), 0 2px 4px -2px rgb(0 0 0 / 0.4);
--shadow-lg: 0 12px 20px -4px rgb(0 0 0 / 0.5), 0 4px 6px -4px rgb(0 0 0 / 0.5);
--shadow-xl: 0 24px 32px -8px rgb(0 0 0 / 0.6), 0 8px 12px -6px rgb(0 0 0 / 0.6);
```

### Glow Effects
```css
--glow-primary: 0 0 24px rgba(0, 114, 177, 0.4);
--glow-success: 0 0 24px rgba(67, 160, 71, 0.4);
--glow-warn: 0 0 24px rgba(251, 140, 0, 0.4);
--glow-danger: 0 0 24px rgba(229, 57, 53, 0.4);
--glow-teal: 0 0 24px rgba(0, 191, 165, 0.4);
```

---

## 🎯 Typography Hierarchy

### Font Sizes
| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| Section Headers | 20-22px (text-xl) | 600 (font-semibold) | Main view titles |
| Card Titles | 16px (text-base) | 600 (font-semibold) | Insight card titles |
| Body Text | 14px (text-sm) | 400 (font-normal) | Summaries, descriptions |
| Metadata | 13-14px (text-sm) | 500 (font-medium) | Timestamps, sources |
| Small Text | 12px (text-xs) | 500 (font-medium) | Badges, chips, labels |

### Text Colors
```tsx
Primary text: text-foreground (#f5f5f7)
Secondary text: text-muted-foreground (#94969c)
Gradient text: text-gradient (Blue to Teal)
Interactive hover: group-hover:text-[#0072B1]
```

---

## 🔄 Interactive States

### Hover Effects
```tsx
// Card lift
hover:-translate-y-1 hover:shadow-xl

// Chip/badge lift
hover:scale-105 hover:-translate-y-0.5

// Button border
hover:border-[#0072B1]/50

// Text color change
group-hover:text-[#0072B1]
```

### Active States
```tsx
// Sidebar navigation
bg-sidebar-accent border-l-2 border-[#0072B1]

// Tab triggers
bg-gradient-to-r from-[#0072B1] to-[#00BFA5]

// Buttons
border-[#0072B1] shadow-md
```

---

## 📱 Spacing System

### Layout Padding
- **Container padding**: 24px (p-6)
- **Card internal padding**: 16px (p-4)
- **Section gaps**: 32px (space-y-8)
- **Component gaps**: 12-16px (gap-3 to gap-4)

### Responsive Breakpoints
```tsx
// Mobile: p-4
// Tablet: md:p-6
// Desktop: md:p-6 (maintain consistency)
```

---

## 🎨 Glass Morphism

### Background Blur
```tsx
bg-card/95 backdrop-blur-xl
bg-glass // Custom utility
border-t border-border/50
```

### Glass Definition
```css
.bg-glass {
  background: rgba(20, 20, 25, 0.8);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}
```

---

## 🚀 Loading & Animation

### Loading Progress Bar
```tsx
bg-gradient-to-r from-[#0072B1] via-[#00BFA5] to-[#0072B1]
boxShadow: '0 0 20px rgba(0, 191, 165, 0.5)'
```

### Stagger Animations
```tsx
style={{ 
  animationDelay: `${idx * 50}ms`, 
  animationFillMode: 'backwards' 
}}
className="animate-in fade-in slide-in-from-bottom-4"
```

---

## 📊 Implementation Checklist

### ✅ Completed
- [x] Pharma-grade color palette in `globals.css`
- [x] ConfidenceMeter color grammar (Green/Orange/Red)
- [x] SourceChip filled badge style with glow
- [x] ImpactPill severity colors
- [x] KPIStrip component with teal/blue/gray variants
- [x] InsightCard elevation and borders
- [x] AppSidebar active state highlights
- [x] TopBar pharma blue accents
- [x] ChartBlock executive styling
- [x] KPITile trend colors
- [x] LoadingProgress gradient bar
- [x] Glass morphism utility class
- [x] Elevation shadow system
- [x] Typography hierarchy

### Component Usage Examples

```tsx
// KPIStrip in any view
<KPIStrip className="mb-6" />

// ConfidenceMeter with pharma colors
<ConfidenceMeter value={0.85} /> // Shows green (High)
<ConfidenceMeter value={0.65} /> // Shows orange (Medium)
<ConfidenceMeter value={0.35} /> // Shows red (Low)

// SourceChip filled style
<SourceChip domain="FDA.gov" type="document" count={3} />
<SourceChip domain="Reuters" type="article" />

// ImpactPill with severity
<ImpactPill 
  metric="Share" 
  delta="-3pts" 
  impact="$120M risk" 
  trend="down" 
  severity="danger" 
/>

// Loading progress
<LoadingProgress isLoading={isRefreshing} />
```

---

## 🎓 Design Principles Applied

1. **Visual Hierarchy**: Clear separation with background tones (#0a0a0f → #0f0f14 → #141419)
2. **Visual Rhythm**: KPI strip anchors, consistent spacing (24px containers, 16px cards)
3. **Focal Anchors**: Color-coded KPI tiles, gradient text headers
4. **Interactive Feedback**: Lift effects, glow shadows, color transitions
5. **Executive Polish**: Glass morphism, micro-interactions, pharma-grade colors
6. **Accessibility**: WCAG AA compliant, colorblind-safe palette
7. **Typography Contrast**: Semibold headers (600), medium labels (500), normal body (400)

---

## 🔗 Quick Reference

**Need clinical blue?** → `#0072B1` or `text-[#0072B1]`  
**Need accent teal?** → `#00BFA5` or `text-[#00BFA5]`  
**High confidence?** → Green `#43A047`  
**Medium confidence?** → Orange `#FB8C00`  
**Low confidence?** → Red `#E53935`  
**Card shadow?** → `boxShadow: '0 4px 8px -2px rgba(0, 0, 0, 0.4)'`  
**Hover lift?** → `hover:-translate-y-1 hover:shadow-xl`  
**Glass effect?** → `bg-glass` utility class  

---

*Last updated: October 26, 2025*  
*Dashboard: Pharma Strategic Intelligence – C-Suite SaaS*

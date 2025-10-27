# 🗺️ Navigation Map - Visual Guide

## Complete Navigation Hierarchy

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         PHARMA INTELLIGENCE                                  │
│                         Navigation Overview                                  │
└─────────────────────────────────────────────────────────────────────────────┘

PUBLIC WEBSITE
═══════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────────┐
│  [🏢 Logo] Pharma Intelligence                                              │
│                                                                             │
│  [Features] [Pricing] [About] [Contact]              [Login] [Get Started] │
└─────────────────────────────────────────────────────────────────────────────┘
         │         │        │        │                     │          │
         ↓         ↓        ↓        ↓                     ↓          ↓
    /features  /pricing  /about  /contact              /login    /signup


PUBLIC FOOTER
═══════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────────┐
│  Product          Legal             Contact                                 │
│  ├─ Features      ├─ Terms          support@pharmaintelligence.com         │
│  ├─ Pricing       └─ Privacy        1-800-PHARMA-AI                        │
│  ├─ About                                                                   │
│  └─ Contact                                                                 │
└─────────────────────────────────────────────────────────────────────────────┘


AUTH SCREENS (Standalone)
═══════════════════════════════════════════════════════════════════════════════

Login (/login)                    Signup (/signup)
┌──────────────────────┐         ┌──────────────────────┐
│  🏢 Logo             │         │  🏢 Logo             │
│  Login | [Signup]   │         │  [Login] | Signup    │
│                      │         │                      │
│  Email: _______      │         │  Name: _______       │
│  Password: _____     │         │  Email: _______      │
│  [Forgot password?]  │         │  Company: _______    │
│                      │         │  Password: _____     │
│  [Login Button]      │         │  Confirm: _____      │
│                      │         │  ☑ Terms & Privacy   │
└──────────────────────┘         │                      │
        ↓                        │  [Sign Up Button]    │
  /reset-password                └──────────────────────┘
                                         ↓
                                   /verify-email


APP LAYOUT (Protected Area)
═══════════════════════════════════════════════════════════════════════════════

┌──────────────┬───────────────────────────────────────────────────────────────┐
│ SIDEBAR      │ TOP BAR                                                       │
│              │                                                               │
│ 📊 Dashboard │ [🔍 Search...]      [🔔 Alerts]  [👤 User Menu ▾]           │
│              ├───────────────────────────────────────────────────────────────┤
│ INTELLIGENCE │                                                               │
│ 📡 Signals   │                                                               │
│ 🤖 Copilot   │                    MAIN CONTENT AREA                         │
│ 🔬 Scenario  │                                                               │
│ 📈 Benchmarks│                                                               │
│              │                                                               │
│ MANAGEMENT   │                                                               │
│ 📁 Dossiers  │                                                               │
│ 🔔 Alerts    │                                                               │
│              │                                                               │
│ ─────────── │                                                               │
│              │                                                               │
│ ⚙️ Settings  │                                                               │
└──────────────┴───────────────────────────────────────────────────────────────┘


SIDEBAR NAVIGATION (Full Detail)
═══════════════════════════════════════════════════════════════════════════════

┌──────────────────────────────┐
│  🏢 Pharma Intelligence       │
│  ──────────────────────────   │
│                               │
│  OVERVIEW                     │
│  📊 Dashboard ────────────►   /app/dashboard
│                               │
│  INTELLIGENCE                 │
│  📡 Signals Feed ─────────►   /app/signals
│  🤖 AI Copilot ───────────►   /app/copilot
│  🔬 Scenario Lab ─────────►   /app/scenario
│  📈 Benchmarks ───────────►   /app/benchmarks
│                               │
│  MANAGEMENT                   │
│  📁 Dossiers ─────────────►   /app/dossiers
│  🔔 Alerts & Tasks ───────►   /app/alerts
│                               │
│  ──────────────────────────   │
│                               │
│  ⚙️ Settings ─────────────►   /app/settings
│                               │
└──────────────────────────────┘


USER MENU (Top Bar Dropdown)
═══════════════════════════════════════════════════════════════════════════════

┌──────────────────────────────┐
│  👤 John Doe                  │
│  john@pharma.com              │
│  ──────────────────────────   │
│  👤 Profile ──────────────►   /app/profile
│  👥 Team Settings ────────►   /app/team
│  💳 Billing ──────────────►   /app/billing
│  ⚙️ Settings ─────────────►   /app/settings
│  ──────────────────────────   │
│  🚪 Logout ───────────────►   / (homepage)
└──────────────────────────────┘


COMPLETE ROUTE MAP
═══════════════════════════════════════════════════════════════════════════════

PUBLIC ROUTES (Open to All)
────────────────────────────────────────────────────────────────────────────────
/                              Homepage (Hero, Features, CTA)
├── /features                  Detailed product features
├── /pricing                   Pricing plans (Starter, Pro, Enterprise)
├── /about                     Company story and values
├── /contact                   Contact form and information
├── /terms                     Terms of Service
└── /privacy                   Privacy Policy


AUTH ROUTES (Login/Signup)
────────────────────────────────────────────────────────────────────────────────
/login                         User login form
/signup                        New user registration
/reset-password                Password recovery (3 steps)
└── /verify-email              Email verification (4 states)


PROTECTED ROUTES (Requires Authentication)
────────────────────────────────────────────────────────────────────────────────
/app ─────────────────────────► Redirect to /app/dashboard

/app/dashboard                 Executive Dashboard (KPI Summary)

INTELLIGENCE
├── /app/signals               Market Signals Feed
├── /app/copilot               AI-Powered Q&A Copilot
├── /app/scenario              Scenario Planning Lab
└── /app/benchmarks            Competitive Benchmarks

MANAGEMENT
├── /app/dossiers              Strategic Dossiers
└── /app/alerts                Alerts & Tasks

USER & TEAM
├── /app/team                  Team Settings & Invitations
├── /app/billing               Billing & Subscription
├── /app/profile               User Profile Settings
└── /app/settings              Application Settings


FLOW DIAGRAMS
═══════════════════════════════════════════════════════════════════════════════

NEW USER JOURNEY
────────────────────────────────────────────────────────────────────────────────

         START
           │
           ↓
    ┌──────────────┐
    │  Homepage    │  View hero, features, pricing
    │      /       │
    └──────┬───────┘
           │ Click "Get Started"
           ↓
    ┌──────────────┐
    │   Signup     │  Fill registration form
    │   /signup    │  Accept terms & privacy
    └──────┬───────┘
           │ Submit
           ↓
    ┌──────────────┐
    │   Verify     │  Check email
    │ /verify-email│  Click verification link
    └──────┬───────┘
           │ Verified
           ↓
    ┌──────────────┐
    │  Dashboard   │  ✅ Logged in!
    │ /app/dashboard│
    └──────────────┘
           │
           ↓
    Explore app features via sidebar


RETURNING USER JOURNEY
────────────────────────────────────────────────────────────────────────────────

         START
           │
           ↓
    ┌──────────────┐
    │   Homepage   │  OR any public page
    │      /       │
    └──────┬───────┘
           │ Click "Login"
           ↓
    ┌──────────────┐
    │    Login     │  Enter credentials
    │   /login     │  Email + Password
    └──────┬───────┘
           │ Submit
           ↓
    ┌──────────────┐
    │  Dashboard   │  ✅ Logged in!
    │ /app/dashboard│
    └──────────────┘
           │
           ↓
    Navigate via sidebar to any feature


FORGOT PASSWORD JOURNEY
────────────────────────────────────────────────────────────────────────────────

         START
           │
           ↓
    ┌──────────────┐
    │    Login     │
    │   /login     │
    └──────┬───────┘
           │ Click "Forgot password?"
           ↓
    ┌──────────────┐
    │ Reset Step 1 │  Enter email
    │ /reset-      │  Click "Send Reset Link"
    │  password    │
    └──────┬───────┘
           │
           ↓
    ┌──────────────┐
    │ Reset Step 2 │  Check email confirmation
    │ Check Email  │  "I received the link"
    └──────┬───────┘
           │
           ↓
    ┌──────────────┐
    │ Reset Step 3 │  Enter new password
    │ New Password │  Confirm password
    └──────┬───────┘
           │
           ↓
    ┌──────────────┐
    │ Reset Step 4 │  Success! Auto-redirect (3s)
    │   Success    │
    └──────┬───────┘
           │
           ↓
    ┌──────────────┐
    │    Login     │  Login with new password
    │   /login     │
    └──────┬───────┘
           │
           ↓
    ┌──────────────┐
    │  Dashboard   │  ✅ Logged in!
    │ /app/dashboard│
    └──────────────┘


MOBILE NAVIGATION
═══════════════════════════════════════════════════════════════════════════════

PUBLIC PAGES (Mobile)
────────────────────────────────────────────────────────────────────────────────

┌─────────────────────────────────────┐
│  🏢 Logo                        ☰   │  ← Tap hamburger
└─────────────────────────────────────┘
                                  │
                                  ↓
                    ┌──────────────────────┐
                    │  Features            │
                    │  Pricing             │
                    │  About               │
                    │  Contact             │
                    │  ────────────────    │
                    │  [Login]             │
                    │  [Get Started]       │
                    └──────────────────────┘


APP PAGES (Mobile)
────────────────────────────────────────────────────────────────────────────────

┌─────────────────────────────────────┐
│  ☰  Dashboard          🔔  👤       │  ← Tap hamburger
└─────────────────────────────────────┘
  │
  ↓
┌──────────────────────┐
│  📊 Dashboard        │
│  ──────────────────  │
│  📡 Signals          │
│  🤖 Copilot          │
│  🔬 Scenario Lab     │
│  📈 Benchmarks       │
│  ──────────────────  │
│  📁 Dossiers         │
│  🔔 Alerts           │
│  ──────────────────  │
│  ⚙️ Settings         │
└──────────────────────┘


BREADCRUMB NAVIGATION (Future Enhancement)
═══════════════════════════════════════════════════════════════════════════════

Example breadcrumbs for deep navigation:

Dashboard
└── Dashboard

Signals Detail
└── Dashboard > Signals > Signal #1234

Dossier Detail
└── Dashboard > Dossiers > Merck Competitive Profile

Team Member Profile
└── Dashboard > Team > John Doe

Scenario Comparison
└── Dashboard > Scenario Lab > Expansion vs Status Quo


REDIRECTS & GUARDS
═══════════════════════════════════════════════════════════════════════════════

IF USER IS NOT AUTHENTICATED:
────────────────────────────────────────────────────────────────────────────────
/app/dashboard ─────────────► Redirect to /login
/app/signals ───────────────► Redirect to /login
/app/* ─────────────────────► Redirect to /login
/ ──────────────────────────► Show homepage
/features ──────────────────► Show features page


IF USER IS AUTHENTICATED:
────────────────────────────────────────────────────────────────────────────────
/login ─────────────────────► Redirect to /app/dashboard
/signup ────────────────────► Redirect to /app/dashboard
/reset-password ────────────► Redirect to /app/dashboard
/app ──────────────────────► Redirect to /app/dashboard
/app/dashboard ─────────────► Show dashboard
/app/* ─────────────────────► Show requested page
/ ──────────────────────────► Show homepage (can access app via "Dashboard" link)


UNKNOWN ROUTES:
────────────────────────────────────────────────────────────────────────────────
/unknown-page ──────────────► Redirect to /
/app/unknown-feature ───────► Stay on last valid /app/* page


QUICK REFERENCE
═══════════════════════════════════════════════════════════════════════════════

KEY ACTIONS                                         WHERE TO FIND
────────────────────────────────────────────────────────────────────────────────
Get Started (Signup)        → Homepage header, Hero CTA, Pricing CTA
Login                       → Homepage header, Public pages header
View Pricing                → Homepage header, Homepage CTA, Features CTA
Contact Sales               → Homepage header, Pricing page, About page
Forgot Password             → Login page
Logout                      → User menu (top-right dropdown in app)
Go to Dashboard             → Sidebar (top), User menu
Change Settings             → Sidebar (bottom), User menu
Manage Team                 → User menu
View Billing                → User menu
Edit Profile                → User menu


COLOR LEGEND
═══════════════════════════════════════════════════════════════════════════════

📊 Overview/Dashboard       → Blue-Teal gradient (#0072B1 to #00BFA5)
📡 Intelligence Features    → Primary blue (#0072B1)
📁 Management Tools         → Teal accent (#00BFA5)
⚙️ Settings/Config          → Muted gray
🔐 Auth/Security            → Gradient with glow
✅ Success States           → Green (#43A047, #66BB6A)
⚠️ Alerts/Warnings          → Orange (#FB8C00, #FFA726)
❌ Errors                   → Red (#E53935, #EF5350)


ICON REFERENCE
═══════════════════════════════════════════════════════════════════════════════

📊 Dashboard                📈 Benchmarks
📡 Signals Feed             🔔 Alerts & Tasks
🤖 AI Copilot               👥 Team Settings
🔬 Scenario Lab             💳 Billing
📁 Dossiers                 👤 Profile
⚙️ Settings                 🚪 Logout
🏢 Company Logo             🔍 Search
🔔 Notifications


LAYOUT COMPONENTS
════════════════════════════════��══════════════════════════════════════════════

PublicLayout                AppLayout                   Auth (Minimal)
├── PublicHeader            ├── AppSidebar              ├── Centered Card
│   ├── Logo                │   ├── Logo                │   ├── Logo
│   ├── Nav Menu            │   ├── Main Nav            │   ├── Tabs (Login/Signup)
│   └── CTA Buttons         │   └── Settings            │   └── Form
├── Main Content            ├── TopBar                  └── No Footer
└── PublicFooter            │   ├── Search
    ├── Product Links       │   ├── Alerts
    ├── Legal Links         │   └── User Menu
    └── Contact             └── Main Content


═══════════════════════════════════════════════════════════════════════════════
```

This map provides a complete visual reference for the entire navigation structure!

**Related Documentation:**
- [ROUTING_ARCHITECTURE.md](./ROUTING_ARCHITECTURE.md) - Complete technical guide
- [ROUTING_QUICK_START.md](./ROUTING_QUICK_START.md) - Quick reference

**Status**: ✅ Complete Navigation System  
**Last Updated**: Current session

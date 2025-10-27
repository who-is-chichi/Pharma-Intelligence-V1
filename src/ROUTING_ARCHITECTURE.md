# 🗺️ Routing Architecture - Pharma Intelligence

## Complete URL Structure & Navigation

This document outlines the complete routing architecture for the Pharma Intelligence SaaS application.

---

## 📊 Visual Sitemap

```
Pharma Intelligence
│
├── PUBLIC ROUTES (/)
│   ├── / ................................. Homepage
│   ├── /features ......................... Product Features
│   ├── /pricing .......................... Pricing Plans
│   ├── /about ............................ About Us
│   ├── /contact .......................... Contact Sales
│   ├── /terms ............................ Terms of Service
│   └── /privacy .......................... Privacy Policy
│
├── AUTH ROUTES (/login, /signup)
│   ├── /login ............................ Login Screen
│   ├── /signup ........................... Signup Screen
│   ├── /reset-password ................... Password Reset Flow
│   └── /verify-email ..................... Email Verification
│
└── PROTECTED ROUTES (/app/*)
    ├── /app → redirects to /app/dashboard
    ├── /app/dashboard .................... Executive Dashboard
    │
    ├── CORE FEATURES
    │   ├── /app/signals .................. Market Signals Feed
    │   ├── /app/copilot .................. AI Q&A Copilot
    │   ├── /app/scenario ................. Scenario Lab
    │   ├── /app/benchmarks ............... Competitive Benchmarks
    │   ├── /app/dossiers ................. Strategic Dossiers
    │   └── /app/alerts ................... Alerts & Tasks
    │
    └── USER MANAGEMENT
        ├── /app/team ..................... Team Settings
        ├── /app/billing .................. Billing & Subscription
        ├── /app/profile .................. User Profile
        └── /app/settings ................. App Settings
```

---

## 🎨 Layout Structure

### 1. Public Layout
**Used for:** Marketing pages, legal pages

**Components:**
- Public header with navigation
- Main content area
- Public footer

**Features:**
- Logo + brand name
- Navigation menu (Features, Pricing, About, Contact)
- CTA buttons (Login, Get Started)
- Mobile responsive menu
- Footer with links (Product, Legal, Contact)

**Routes:**
- `/`
- `/features`
- `/pricing`
- `/about`
- `/contact`
- `/terms`
- `/privacy`

---

### 2. Auth Layout
**Used for:** Authentication flows

**Components:**
- Minimal layout (no header/footer)
- Centered card design
- Logo centered at top

**Features:**
- Clean, distraction-free
- Responsive card layout
- Pharma branding (logo, colors)
- Back to login links

**Routes:**
- `/login`
- `/signup`
- `/reset-password`
- `/verify-email`

---

### 3. App Layout
**Used for:** Protected application pages

**Components:**
- AppSidebar (left navigation)
- TopBar (header with search, notifications, user menu)
- Main content area
- Mobile sheet sidebar

**Features:**
- Full navigation sidebar
- Persistent header
- User profile dropdown
- Logout functionality
- Breadcrumbs (where appropriate)
- Mobile responsive

**Routes:**
- `/app/dashboard`
- `/app/signals`
- `/app/copilot`
- `/app/scenario`
- `/app/benchmarks`
- `/app/dossiers`
- `/app/alerts`
- `/app/team`
- `/app/billing`
- `/app/profile`
- `/app/settings`

---

## 🔐 Route Protection

### Public Routes
✅ Accessible to everyone  
✅ No authentication required  
✅ Redirect authenticated users from `/` to `/app/dashboard`

### Auth Routes
✅ Accessible when NOT authenticated  
⚠️ Redirect authenticated users to `/app/dashboard`  
✅ Clean, minimal layout

### Protected Routes
🔒 Require authentication  
🔒 Redirect unauthenticated users to `/login`  
🔒 Full app layout with sidebar & topbar

---

## 📁 File Structure

```
components/
├── layouts/
│   ├── PublicLayout.tsx ......... Header + Footer for public pages
│   └── AppLayout.tsx ............ Sidebar + TopBar for app pages
│
├── views/
│   ├── public/
│   │   ├── Homepage.tsx ......... Landing page
│   │   ├── Features.tsx ......... Product features
│   │   ├── Pricing.tsx .......... Pricing plans
│   │   ├── About.tsx ............ About us
│   │   ├── Contact.tsx .......... Contact form
│   │   ├── Terms.tsx ............ Terms of service
│   │   └── Privacy.tsx .......... Privacy policy
│   │
│   ├── Auth.tsx ................. Login/Signup (tabs)
│   ├── PasswordReset.tsx ........ Password reset flow
│   ├── EmailVerification.tsx .... Email verification
│   │
│   ├── DashboardExecutive.tsx ... Executive dashboard
│   ├── SignalsFeed.tsx .......... Market signals
│   ├── Copilot.tsx .............. AI Q&A
│   ├── ScenarioLab.tsx .......... Scenario planning
│   ├── Benchmarks.tsx ........... Benchmarks
│   ├── Dossiers.tsx ............. Dossiers
│   ├── Alerts.tsx ............... Alerts & tasks
│   ├── TeamSettings.tsx ......... Team management
│   ├── Billing.tsx .............. Billing
│   ├── Profile.tsx .............. User profile
│   └── Settings.tsx ............. App settings
│
App.tsx .......................... Main routing configuration
```

---

## 🛣️ Route Definitions

### Public Routes

| Route | Component | Layout | Description |
|-------|-----------|--------|-------------|
| `/` | Homepage | Public | Landing page with hero, features, CTA |
| `/features` | Features | Public | Detailed product features |
| `/pricing` | Pricing | Public | Pricing plans and FAQ |
| `/about` | About | Public | Company story and values |
| `/contact` | Contact | Public | Contact form and info |
| `/terms` | Terms | Public | Terms of service |
| `/privacy` | Privacy | Public | Privacy policy |

### Auth Routes

| Route | Component | Layout | Description |
|-------|-----------|--------|-------------|
| `/login` | Auth (login tab) | Minimal | User login form |
| `/signup` | Auth (signup tab) | Minimal | New user registration |
| `/reset-password` | PasswordReset | Minimal | 3-step password reset |
| `/verify-email` | EmailVerification | Minimal | Email verification states |

### Protected Routes

| Route | Component | Layout | Description |
|-------|-----------|--------|-------------|
| `/app` | - | - | Redirects to `/app/dashboard` |
| `/app/dashboard` | DashboardExecutive | App | Executive summary KPIs |
| `/app/signals` | SignalsFeed | App | Real-time market signals |
| `/app/copilot` | Copilot | App | AI-powered Q&A |
| `/app/scenario` | ScenarioLab | App | Scenario planning tool |
| `/app/benchmarks` | Benchmarks | App | Competitive benchmarks |
| `/app/dossiers` | Dossiers | App | Strategic dossiers |
| `/app/alerts` | Alerts | App | Alerts and tasks |
| `/app/team` | TeamSettings | App | Team management |
| `/app/billing` | Billing | App | Billing and subscription |
| `/app/profile` | Profile | App | User profile settings |
| `/app/settings` | Settings | App | Application settings |

---

## 🧭 Navigation Flows

### New User Journey
```
1. Land on Homepage (/)
2. Click "Get Started"
3. → Signup (/signup)
4. Fill form, create account
5. → Email Verification (/verify-email)
6. Verify email
7. → Dashboard (/app/dashboard)
8. Explore app features
```

### Returning User Journey
```
1. Visit any public page
2. Click "Login"
3. → Login (/login)
4. Enter credentials
5. → Dashboard (/app/dashboard)
6. Navigate to features via sidebar
```

### Forgot Password Journey
```
1. On Login page (/login)
2. Click "Forgot password?"
3. → Password Reset (/reset-password)
4. Step 1: Enter email
5. Step 2: Check email
6. Step 3: Set new password
7. → Login (/login)
8. Enter new credentials
9. → Dashboard (/app/dashboard)
```

### Exploring Public Content
```
1. Homepage (/)
2. Click "Features" → /features
3. Click "Pricing" → /pricing
4. Click "Contact" → /contact
5. Click "Get Started" → /signup
6. OR "Login" → /login
```

---

## 🔗 Navigation Components

### Public Header Navigation
Located in: `components/layouts/PublicLayout.tsx`

**Desktop Menu:**
- Features → `/features`
- Pricing → `/pricing`
- About → `/about`
- Contact → `/contact`
- Login (button) → `/login`
- Get Started (button) → `/signup`

**Mobile Menu:**
- Hamburger icon
- Same links in dropdown
- Stacked buttons for Login/Get Started

---

### App Sidebar Navigation
Located in: `components/AppSidebar.tsx`

**Main Sections:**

**Overview**
- 📊 Dashboard → `/app/dashboard`

**Intelligence**
- 📡 Signals → `/app/signals`
- 🤖 Copilot → `/app/copilot`
- 🔬 Scenario Lab → `/app/scenario`
- 📈 Benchmarks → `/app/benchmarks`

**Management**
- 📁 Dossiers → `/app/dossiers`
- 🔔 Alerts → `/app/alerts`

**Settings** (bottom)
- ⚙️ Settings → `/app/settings`

---

### User Menu (TopBar)
Located in: `components/TopBar.tsx`

**Dropdown Menu:**
- 👤 Profile → `/app/profile`
- 👥 Team → `/app/team`
- 💳 Billing → `/app/billing`
- ⚙️ Settings → `/app/settings`
- 🚪 Logout → Redirects to `/`

---

### Footer Navigation
Located in: `components/layouts/PublicLayout.tsx`

**Product Column:**
- Features → `/features`
- Pricing → `/pricing`
- About → `/about`
- Contact → `/contact`

**Legal Column:**
- Terms of Service → `/terms`
- Privacy Policy → `/privacy`

---

## 🎯 Redirect Logic

### Authenticated User Redirects
```typescript
// If user is authenticated and visits:
/login → Redirect to /app/dashboard
/signup → Redirect to /app/dashboard
/reset-password → Redirect to /app/dashboard
/verify-email → Redirect to /app/dashboard
```

### Unauthenticated User Redirects
```typescript
// If user is NOT authenticated and visits:
/app/* → Redirect to /login
```

### Default Redirects
```typescript
/app → Redirect to /app/dashboard
/* (unknown route) → Redirect to /
```

---

## 📱 Mobile Navigation

### Public Pages (Mobile)
- Hamburger menu icon (top-right)
- Opens sheet with:
  - All navigation links
  - Login button
  - Get Started button

### App Pages (Mobile)
- Hamburger menu icon (top-left)
- Opens sheet with:
  - Full sidebar navigation
  - All app sections
  - Same functionality as desktop

---

## 🧪 Testing Routes

### Manual Testing Checklist

**Public Routes:**
- [ ] Visit `/` → Homepage loads
- [ ] Visit `/features` → Features page loads
- [ ] Visit `/pricing` → Pricing page loads
- [ ] Visit `/about` → About page loads
- [ ] Visit `/contact` → Contact page loads
- [ ] Visit `/terms` → Terms page loads
- [ ] Visit `/privacy` → Privacy page loads
- [ ] Click header links → Navigate correctly
- [ ] Click footer links → Navigate correctly
- [ ] Click "Login" → Goes to `/login`
- [ ] Click "Get Started" → Goes to `/signup`

**Auth Routes (Not Logged In):**
- [ ] Visit `/login` → Login page loads
- [ ] Visit `/signup` → Signup page loads (signup tab active)
- [ ] Visit `/reset-password` → Password reset loads
- [ ] Click "Forgot password?" → Goes to `/reset-password`
- [ ] Complete login → Redirects to `/app/dashboard`
- [ ] Complete signup → Redirects to `/app/dashboard`

**Auth Routes (Logged In):**
- [ ] Visit `/login` → Redirects to `/app/dashboard`
- [ ] Visit `/signup` → Redirects to `/app/dashboard`

**Protected Routes (Not Logged In):**
- [ ] Visit `/app/dashboard` → Redirects to `/login`
- [ ] Visit `/app/signals` → Redirects to `/login`
- [ ] Visit any `/app/*` → Redirects to `/login`

**Protected Routes (Logged In):**
- [ ] Visit `/app` → Redirects to `/app/dashboard`
- [ ] Visit `/app/dashboard` → Dashboard loads
- [ ] Click sidebar links → Navigate correctly
- [ ] Visit `/app/signals` → Signals page loads
- [ ] Visit `/app/copilot` → Copilot loads
- [ ] Visit `/app/scenario` → Scenario Lab loads
- [ ] Visit `/app/benchmarks` → Benchmarks loads
- [ ] Visit `/app/dossiers` → Dossiers loads
- [ ] Visit `/app/alerts` → Alerts loads
- [ ] Visit `/app/team` → Team Settings loads
- [ ] Visit `/app/billing` → Billing loads
- [ ] Visit `/app/profile` → Profile loads
- [ ] Visit `/app/settings` → Settings loads
- [ ] Click logout → Redirects to `/`

**Unknown Routes:**
- [ ] Visit `/unknown-page` → Redirects to `/`
- [ ] Visit `/app/unknown` → Stays on last valid page

**Browser Navigation:**
- [ ] Back button works correctly
- [ ] Forward button works correctly
- [ ] Direct URL entry works
- [ ] Refresh page keeps same route
- [ ] Browser history tracks correctly

---

## 🔧 Implementation Details

### Router Configuration
```typescript
// App.tsx
<BrowserRouter>
  <Routes>
    {/* Public routes with PublicLayout */}
    <Route path="/" element={<PublicLayout><Homepage /></PublicLayout>} />
    
    {/* Auth routes (redirect if authenticated) */}
    <Route path="/login" element={<AuthRoute><Auth /></AuthRoute>} />
    
    {/* Protected routes (redirect if not authenticated) */}
    <Route path="/app/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
  </Routes>
</BrowserRouter>
```

### ProtectedRoute Component
```typescript
function ProtectedRoute({ children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <AppLayout onLogout={handleLogout}>{children}</AppLayout>;
}
```

### AuthRoute Component
```typescript
function AuthRoute({ children }) {
  if (isAuthenticated) {
    return <Navigate to="/app/dashboard" replace />;
  }
  return <>{children}</>;
}
```

---

## 🎨 URL Design Patterns

### Best Practices Followed
✅ Consistent naming (lowercase, hyphenated)  
✅ Logical hierarchy (`/app/*` for protected routes)  
✅ Descriptive paths (`/reset-password` not `/reset`)  
✅ RESTful conventions where applicable  
✅ No trailing slashes  
✅ Short and memorable  

### URL Structure Rules
```
Public:     /{page}
Auth:       /{action}
Protected:  /app/{feature}
```

---

## 📊 Route Analytics Tracking

### Recommended Events to Track

**Public Pages:**
```typescript
analytics.page('Homepage Viewed');
analytics.page('Pricing Viewed');
analytics.page('Features Viewed');
```

**Auth Events:**
```typescript
analytics.track('Login Page Viewed');
analytics.track('Signup Page Viewed');
analytics.track('Login Successful');
analytics.track('Signup Successful');
```

**App Navigation:**
```typescript
analytics.track('Dashboard Viewed');
analytics.track('Signals Viewed');
analytics.track('Feature Used', { feature: 'Copilot' });
```

---

## 🚀 Future Enhancements

### Planned Additions

1. **Breadcrumbs**
   - Add to protected routes
   - Show navigation path
   - Example: Dashboard > Signals > Signal Detail

2. **Deep Linking**
   - `/app/signals/:signalId`
   - `/app/dossiers/:dossierId`
   - `/app/benchmarks/:companyId`

3. **Query Parameters**
   - `/app/signals?filter=competitors`
   - `/app/benchmarks?timeframe=12m`
   - `/pricing?plan=enterprise`

4. **Tab State in URL**
   - `/app/profile?tab=security`
   - `/app/settings?tab=notifications`

5. **Search State**
   - `/app/signals?search=merck`
   - Keep search in URL for sharing

---

## 📝 Migration Notes

### From Old System
Previously, the app used state-based navigation with `currentView` state. The new system uses proper URL routing.

**Old Way:**
```typescript
const [currentView, setCurrentView] = useState("dashboard");
setCurrentView("signals"); // Change view
```

**New Way:**
```typescript
navigate("/app/signals"); // Change route
```

**Benefits:**
✅ Shareable URLs  
✅ Browser history works  
✅ Bookmarkable pages  
✅ Better SEO  
✅ Proper navigation state  

---

## 🎓 Developer Guide

### Adding a New Public Page

1. Create component in `components/views/public/`
2. Add route in `App.tsx`:
```typescript
<Route path="/new-page" element={
  <PublicLayout><NewPage /></PublicLayout>
} />
```
3. Add link to public header navigation
4. Add link to footer (if appropriate)

### Adding a New Protected Page

1. Create component in `components/views/`
2. Add route in `App.tsx`:
```typescript
<Route path="/app/new-feature" element={
  <ProtectedRoute><NewFeature /></ProtectedRoute>
} />
```
3. Add navigation item to `AppSidebar.tsx`
4. Update path mapping in `AppLayout.tsx`

### Using Navigation in Components

```typescript
import { useNavigate, Link } from "react-router-dom";

// Programmatic navigation
const navigate = useNavigate();
navigate("/app/signals");

// Link component
<Link to="/app/signals">Go to Signals</Link>

// Button with navigation
<Button asChild>
  <Link to="/pricing">View Pricing</Link>
</Button>
```

---

**Version**: 1.0  
**Last Updated**: Current session  
**Status**: ✅ Complete and Production-Ready

For questions or updates, refer to this documentation and the implementation in `App.tsx`.

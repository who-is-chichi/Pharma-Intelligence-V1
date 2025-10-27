# 🚀 Routing Quick Start Guide

## Installation

The routing system uses React Router. Install it if needed:

```bash
npm install react-router-dom
```

---

## 📍 All Routes at a Glance

### Public Routes (No Auth Required)
| URL | Page | CTA |
|-----|------|-----|
| `/` | Homepage | Hero, features, stats |
| `/features` | Product Features | Detailed feature list |
| `/pricing` | Pricing Plans | 3 tiers with FAQ |
| `/about` | About Us | Company story |
| `/contact` | Contact Form | Get in touch |
| `/terms` | Terms of Service | Legal |
| `/privacy` | Privacy Policy | Legal |

### Auth Routes (Login/Signup)
| URL | Page | Purpose |
|-----|------|---------|
| `/login` | Login Form | User authentication |
| `/signup` | Signup Form | New user registration |
| `/reset-password` | Password Reset | 3-step recovery |
| `/verify-email` | Email Verification | Account activation |

### Protected Routes (Requires Auth)
| URL | Page | Feature |
|-----|------|---------|
| `/app/dashboard` | Executive Dashboard | KPI summary |
| `/app/signals` | Signals Feed | Market intelligence |
| `/app/copilot` | AI Copilot | Q&A assistant |
| `/app/scenario` | Scenario Lab | Strategic planning |
| `/app/benchmarks` | Benchmarks | Competitive data |
| `/app/dossiers` | Dossiers | Intelligence reports |
| `/app/alerts` | Alerts & Tasks | Notifications |
| `/app/team` | Team Settings | Team management |
| `/app/billing` | Billing | Subscription |
| `/app/profile` | Profile | User settings |
| `/app/settings` | Settings | App preferences |

---

## 🎨 Layouts

### PublicLayout
**Used for**: `/`, `/features`, `/pricing`, `/about`, `/contact`, `/terms`, `/privacy`

**Includes**:
- Header with navigation (Features, Pricing, About, Contact)
- Login & Get Started buttons
- Footer with links

### AppLayout
**Used for**: All `/app/*` routes

**Includes**:
- Sidebar navigation
- TopBar with search, notifications, user menu
- Logout functionality

### Minimal/Auth Layout
**Used for**: `/login`, `/signup`, `/reset-password`, `/verify-email`

**Includes**:
- Centered card
- Logo at top
- No header/footer

---

## 🔐 Authentication Flow

### User NOT Authenticated
```
Visit /app/dashboard → Redirect to /login
Visit /app/signals → Redirect to /login
Visit / → Show homepage
Visit /login → Show login form
```

### User IS Authenticated
```
Visit /login → Redirect to /app/dashboard
Visit /signup → Redirect to /app/dashboard
Visit /app/dashboard → Show dashboard
Visit / → Show homepage (with option to go to app)
```

---

## 🧭 Common Navigation Patterns

### Programmatic Navigation
```typescript
import { useNavigate } from "react-router-dom";

const navigate = useNavigate();

// Navigate to dashboard
navigate("/app/dashboard");

// Navigate back
navigate(-1);

// Replace current entry (don't add to history)
navigate("/login", { replace: true });
```

### Link Component
```typescript
import { Link } from "react-router-dom";

<Link to="/pricing">View Pricing</Link>

// With className
<Link to="/features" className="text-blue-500">
  Learn More
</Link>

// With Button component
<Button asChild>
  <Link to="/signup">Get Started</Link>
</Button>
```

### NavLink (for active state)
```typescript
import { NavLink } from "react-router-dom";

<NavLink
  to="/app/signals"
  className={({ isActive }) => 
    isActive ? "active-class" : "inactive-class"
  }
>
  Signals
</NavLink>
```

---

## 🎯 Quick Tasks

### Task: Add Login Button
```typescript
import { Link } from "react-router-dom";
import { Button } from "./components/ui/button";

<Button asChild>
  <Link to="/login">Login</Link>
</Button>
```

### Task: Add Get Started Button
```typescript
<Button asChild className="bg-gradient-to-r from-[#0072B1] to-[#00BFA5]">
  <Link to="/signup">Get Started</Link>
</Button>
```

### Task: Logout User
```typescript
const navigate = useNavigate();

const handleLogout = () => {
  // Clear auth state
  setIsAuthenticated(false);
  // Redirect to homepage
  navigate("/");
};

<Button onClick={handleLogout}>Logout</Button>
```

### Task: Navigate to Dashboard After Login
```typescript
const handleLogin = () => {
  setIsAuthenticated(true);
  navigate("/app/dashboard");
};
```

---

## 📱 Mobile Menu

### Public Header (Mobile)
```
Hamburger Icon → Opens Sheet
  - Features (/features)
  - Pricing (/pricing)
  - About (/about)
  - Contact (/contact)
  - Login Button (/login)
  - Get Started Button (/signup)
```

### App Sidebar (Mobile)
```
Hamburger Icon → Opens Sheet
  - Dashboard (/app/dashboard)
  - Signals (/app/signals)
  - Copilot (/app/copilot)
  - Scenario Lab (/app/scenario)
  - Benchmarks (/app/benchmarks)
  - Dossiers (/app/dossiers)
  - Alerts (/app/alerts)
  - Settings (/app/settings)
```

---

## 🔍 Get Current Route

### useLocation Hook
```typescript
import { useLocation } from "react-router-dom";

const location = useLocation();

// Current path
console.log(location.pathname); // "/app/signals"

// Check if on specific route
if (location.pathname === "/app/dashboard") {
  // Do something
}

// Check if on signup
if (location.pathname === "/signup") {
  setActiveTab("signup");
}
```

### useParams Hook (for dynamic routes)
```typescript
import { useParams } from "react-router-dom";

// Route: /app/signals/:id
const { id } = useParams();
```

---

## 🎨 Adding New Routes

### Add a Public Page
```typescript
// 1. Create component
// components/views/public/NewPage.tsx
export function NewPage() {
  return <div>New Page Content</div>;
}

// 2. Add route in App.tsx
<Route path="/new-page" element={
  <PublicLayout><NewPage /></PublicLayout>
} />

// 3. Add link to header
<Link to="/new-page">New Page</Link>
```

### Add a Protected Page
```typescript
// 1. Create component
// components/views/NewFeature.tsx
export function NewFeature() {
  return <div>New Feature</div>;
}

// 2. Add route in App.tsx
<Route path="/app/new-feature" element={
  <ProtectedRoute><NewFeature /></ProtectedRoute>
} />

// 3. Add to sidebar
// In AppSidebar.tsx
<button onClick={() => onViewChange("new-feature")}>
  New Feature
</button>

// 4. Update path mapping in AppLayout.tsx
const pathMap = {
  "new-feature": "/app/new-feature",
  // ...
};
```

---

## 🐛 Troubleshooting

### Issue: Page Not Found
**Solution**: Make sure route is defined in `App.tsx` Routes

### Issue: Redirect Not Working
**Solution**: Check auth state and route protection logic

### Issue: Link Not Navigating
**Solution**: 
- Use `Link` component, not `<a>` tag
- Ensure `to` prop has correct path
- Check if button needs `asChild` prop

### Issue: Back Button Not Working
**Solution**: Use `navigate(-1)` instead of `window.history.back()`

### Issue: Active State Not Showing
**Solution**: Use `NavLink` instead of `Link` and check `isActive` state

---

## 📊 Route Hierarchy Diagram

```
/                          (Public Homepage)
├── /features              (Public)
├── /pricing               (Public)
├── /about                 (Public)
├── /contact               (Public)
├── /terms                 (Public)
├── /privacy               (Public)
│
├── /login                 (Auth)
├── /signup                (Auth)
├── /reset-password        (Auth)
├── /verify-email          (Auth)
│
└── /app                   (Protected - Redirects to /app/dashboard)
    ├── /dashboard         (Protected)
    ├── /signals           (Protected)
    ├── /copilot           (Protected)
    ├── /scenario          (Protected)
    ├── /benchmarks        (Protected)
    ├── /dossiers          (Protected)
    ├── /alerts            (Protected)
    ├── /team              (Protected)
    ├── /billing           (Protected)
    ├── /profile           (Protected)
    └── /settings          (Protected)
```

---

## 🎯 User Flows

### New User Signup Flow
```
1. / → Click "Get Started"
2. /signup → Fill form, submit
3. /verify-email → Verify email
4. /app/dashboard → Logged in
```

### Existing User Login Flow
```
1. / → Click "Login"
2. /login → Enter credentials
3. /app/dashboard → Logged in
```

### Password Reset Flow
```
1. /login → Click "Forgot password?"
2. /reset-password → Enter email
3. /reset-password (step 2) → Check email
4. /reset-password (step 3) → Set new password
5. /login → Login with new password
6. /app/dashboard → Logged in
```

---

## 📝 Cheat Sheet

### Navigation Imports
```typescript
import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Link, 
  NavLink, 
  Navigate,
  useNavigate, 
  useLocation, 
  useParams 
} from "react-router-dom";
```

### Common Patterns
```typescript
// Navigate programmatically
const navigate = useNavigate();
navigate("/app/dashboard");

// Link component
<Link to="/pricing">Pricing</Link>

// Button with link
<Button asChild>
  <Link to="/signup">Sign Up</Link>
</Button>

// Conditional redirect
{!isAuthenticated && <Navigate to="/login" />}

// Get current path
const location = useLocation();
const currentPath = location.pathname;

// Get URL params
const { id } = useParams();
```

---

## 🚀 Next Steps

1. ✅ Test all routes manually
2. ✅ Add analytics tracking to route changes
3. ✅ Add breadcrumbs (future)
4. ✅ Add deep linking for resources (future)
5. ✅ Add query parameter handling (future)

---

**For complete details, see**: [ROUTING_ARCHITECTURE.md](./ROUTING_ARCHITECTURE.md)

**Quick Questions?**

Q: How do I navigate to a page?  
A: `import { useNavigate } from "react-router-dom"; const navigate = useNavigate(); navigate("/path");`

Q: How do I create a link?  
A: `<Link to="/path">Text</Link>` or `<Button asChild><Link to="/path">Text</Link></Button>`

Q: How do I protect a route?  
A: Wrap it in `<ProtectedRoute>` component (already set up in App.tsx)

Q: How do I redirect?  
A: Use `<Navigate to="/path" replace />` or `navigate("/path", { replace: true })`

Q: Where are routes defined?  
A: `App.tsx` - Look for `<Routes>` section

---

**Status**: ✅ Complete and Ready to Use  
**Version**: 1.0  
**Last Updated**: Current session

# 🎨 Authentication Flows - Visual Guide

## Complete Flow Diagrams

### 🔐 Password Reset Flow (Visual Journey)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         PASSWORD RESET FLOW                                      │
└─────────────────────────────────────────────────────────────────────────────────┘

Step 1: Request Reset (33%)
┌──────────────────────────────────────────┐
│  🏢 Pharma Intelligence                  │
│     Reset your password                  │
├──────────────────────────────────────────┤
│  Progress: ████░░░░░░░░ 33%             │
│  Request | Verify | Reset                │
├──────────────────────────────────────────┤
│  📧 Email Address                        │
│  ┌────────────────────────────────────┐  │
│  │ your.email@company.com             │  │
│  └────────────────────────────────────┘  │
│  We'll send you a link to reset         │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  Send Reset Link                   │  │ ← Click
│  └────────────────────────────────────┘  │
│                                          │
│  ← Back to Login                         │
└──────────────────────────────────────────┘
                    ↓
              [Loading...]
                    ↓
              [Toast: "Reset link sent"]
                    ↓

Step 2: Check Email (66%)
┌──────────────────────────────────────────┐
│  🏢 Pharma Intelligence                  │
│     Check your inbox                     │
├──────────────────────────────────────────┤
│  Progress: ████████░░░░ 66%             │
│  Request | Verify | Reset                │
├──────────────────────────────────────────┤
│           ✉️                             │
│       (pulsing icon)                     │
│                                          │
│  We've sent a password reset link to     │
│  your.email@company.com                  │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │ Didn't receive the email?          │  │
│  │ • Check your spam folder           │  │
│  │ • Make sure email is correct       │  │
│  │ • Wait a few minutes               │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  Resend Email                      │  │
│  └────────────────────────────────────┘  │
│                                          │
│  I received the link →                   │ ← Click (demo)
│                                          │
│  ← Back to Login                         │
└──────────────────────────────────────────┘
                    ↓

Step 3: Set New Password (90%)
┌──────────────────────────────────────────┐
│  🏢 Pharma Intelligence                  │
│     Set new password                     │
├──────────────────────────────────────────┤
│  Progress: ███████████░ 90%             │
│  Request | Verify | Reset                │
├──────────────────────────────────────────┤
│  🔒 New Password                         │
│  ┌────────────────────────────────────┐  │
│  │ ••••••••••••        👁              │  │ ← Toggle
│  └────────────────────────────────────┘  │
│                                          │
│  🔒 Confirm Password                     │
│  ┌────────────────────────────────────┐  │
│  │ ••••••••••••        👁              │  │ ← Toggle
│  └────────────────────────────────────┘  │
│                                          │
│  Password requirements:                  │
│  ✅ At least 8 characters                │
│  ✅ One uppercase letter                 │
│  ✅ One number                            │
│  ✅ Passwords match                       │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  Reset Password                    │  │ ← Click
│  └────────────────────────────────────┘  │
│                                          │
│  ← Back to Login                         │
└──────────────────────────────────────────┘
                    ↓
              [Loading...]
                    ↓
              [Toast: "Password reset successfully"]
                    ↓

Step 4: Success (100%)
┌──────────────────────────────────────────┐
│  🏢 Pharma Intelligence                  │
│     Password updated                     │
├──────────────────────────────────────────┤
│  Progress: ████████████ 100%            │
│  Request | Verify | Reset                │
├──────────────────────────────────────────┤
│           ✅                             │
│    (bouncing checkmark)                  │
│                                          │
│  Password Reset Successful!              │
│                                          │
│  Your password has been successfully     │
│  updated.                                │
│                                          │
│  Redirecting to login in 3 seconds...    │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  Continue to Login                 │  │ ← Auto-redirect
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
                    ↓
              [Returns to Auth screen]
```

---

### ✉️ Email Verification Flow (Visual Journey)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                      EMAIL VERIFICATION FLOW                                     │
└─────────────────────────────────────────────────────────────────────────────────┘

State: Sent
┌──────────────────────────────────────────┐
│  🏢 Pharma Intelligence                  │
│     Verify your email                    │
├──────────────────────────────────────────┤
│           📧                             │
│    (pulsing mail icon)                   │
│                                          │
│  Check your inbox                        │
│                                          │
│  We've sent a verification link to       │
│  user@company.com                        │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │ 📧 Next steps:                     │  │
│  │ 1. Open email from Pharma Intel    │  │
│  │ 2. Click the verification link     │  │
│  │ 3. Return here to continue         │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  I've Verified My Email            │  │ ← Click
│  └────────────────────────────────────┘  │
│                                          │
│  Didn't receive the email?               │
│  ┌────────────────────────────────────┐  │
│  │  Resend in 45s                     │  │ ← Countdown
│  └────────────────────────────────────┘  │
│                                          │
│  ⚠️ Check spam folder if not received   │
└──────────────────────────────────────────┘
                    ↓
              [User clicks "I've Verified"]
                    ↓

State: Verifying
┌──────────────────────────────────────────┐
│  🏢 Pharma Intelligence                  │
│     Verifying email...                   │
├──────────────────────────────────────────┤
│           ⟳                              │
│    (rotating spinner)                    │
│                                          │
│  Verifying your email...                 │
│                                          │
│  Please wait while we confirm your       │
│  email address                           │
│                                          │
│  • • •                                   │
│  (animated dots)                         │
└──────────────────────────────────────────┘
                    ↓
              [2 second delay]
                    ↓
              [90% success OR 10% error]
                    ↓

State: Verified (Success Path)
┌──────────────────────────────────────────┐
│  🏢 Pharma Intelligence                  │
│     Email verified                       │
├──────────────────────────────────────────┤
│           ✅                             │
│    (bouncing checkmark)                  │
│                                          │
│  Email Verified!                         │
│                                          │
│  Your email has been successfully        │
│  verified.                               │
│                                          │
│  You can now access all features of      │
│  Pharma Intelligence.                    │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │ ✅ Welcome to Pharma Intelligence! │  │
│  │                                    │  │
│  │ Your account is now fully          │  │
│  │ activated and ready to use.        │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  Continue to Dashboard             │  │ ← Click
│  └────────────────────────────────────┘  │
│                                          │
│  Get started by exploring your           │
│  personalized dashboard                  │
└──────────────────────────────────────────┘
                    ↓
              [Navigate to Dashboard]

State: Error (Error Path)
┌──────────────────────────────────────────┐
│  🏢 Pharma Intelligence                  │
│     Verification failed                  │
├──────────────────────────────────────────┤
│           ⚠️                             │
│      (alert icon)                        │
│                                          │
│  Verification Failed                     │
│                                          │
│  We couldn't verify your email address.  │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │ Common issues:                     │  │
│  │ • Verification link may be expired │  │
│  │ • Link may already be used         │  │
│  │ • There may be connectivity issue  │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  Request New Verification Email    │  │ ← Click
│  └────────────────────────────────────┘  │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  Try Verifying Again               │  │ ← Or retry
│  └────────────────────────────────────┘  │
│                                          │
│  Need help?                              │
│  support@pharmaintelligence.com          │
└──────────────────────────────────────────┘
                    ↓
              [User chooses action]
```

---

## 🎨 Component States Visual

### Password Reset Progress Bar

```
Step 1 (33%):
████░░░░░░░░
Request | Verify | Reset
  🟢      ⚪       ⚪

Step 2 (66%):
████████░░░░
Request | Verify | Reset
  ✅      🟢       ⚪

Step 3 (90%):
███████████░
Request | Verify | Reset
  ✅      ✅       🟢

Step 4 (100%):
████████████
Request | Verify | Reset
  ✅      ✅       ✅
```

---

### Email Verification Timer

```
Initial State (60s remaining):
┌────────────────────────────────┐
│  Resend in 60s                 │  ← Disabled
└────────────────────────────────┘

After 30s (30s remaining):
┌────────────────────────────────┐
│  Resend in 30s                 │  ← Still disabled
└────────────────────────────────┘

Countdown complete (0s):
┌────────────────────────────────┐
│  Resend Email                  │  ← Enabled! Clickable
└────────────────────────────────┘

After clicking (resets):
┌────────────────────────────────┐
│  Resend in 60s                 │  ← Disabled again
└────────────────────────────────┘
+ Toast: "Verification email sent!"
```

---

### Password Requirements Validator

```
Initial State (empty password):
┌──────────────────────────────────────┐
│ Password requirements:               │
│ • At least 8 characters              │  ← Gray
│ • One uppercase letter               │  ← Gray
│ • One number                         │  ← Gray
│ • Passwords match                    │  ← Gray
└──────────────────────────────────────┘

After entering "Test" (4 chars):
┌──────────────────────────────────────┐
│ Password requirements:               │
│ • At least 8 characters              │  ← Gray (not met)
│ • One uppercase letter               │  ← ✅ Green (met)
│ • One number                         │  ← Gray
│ • Passwords match                    │  ← Gray
└──────────────────────────────────────┘

After entering "Test1234":
┌──────────────────────────────────────┐
│ Password requirements:               │
│ ✅ At least 8 characters             │  ← Green
│ ✅ One uppercase letter              │  ← Green
│ ✅ One number                        │  ← Green
│ • Passwords match                    │  ← Gray (no confirm yet)
└──────────────────────────────────────┘

After confirming "Test1234":
┌──────────────────────────────────────┐
│ Password requirements:               │
│ ✅ At least 8 characters             │  ← Green
│ ✅ One uppercase letter              │  ← Green
│ ✅ One number                        │  ← Green
│ ✅ Passwords match                   │  ← Green (all good!)
└──────────────────────────────────────┘
```

---

## 🔄 State Machine Diagrams

### Password Reset State Machine

```
        START
          ↓
    [request]  ──────────────┐
          ↓                  │
    (user enters email)      │
          ↓                  │
    (click send)             │
          ↓                  │
    [check-email]            │
          ↓                  │
    (user clicks link)       │
          ↓                  │
    [new-password]           │ "Back to Login"
          ↓                  │ (any step)
    (user sets password)     │
          ↓                  │
    (click reset)            │
          ↓                  │
    [success]                │
          ↓                  │
    (auto-redirect 3s)       │
          ↓                  │
        LOGIN ←──────────────┘
```

### Email Verification State Machine

```
        START
          ↓
      [sent]
          ↓
    (user clicks verify)
          ↓
    [verifying]
        ╱   ╲
       ╱     ╲
      ↓       ↓
  [verified] [error]
      ↓         ↓
  DASHBOARD  [retry?]
               ↓
          (request new)
               ↓
            [sent]
```

---

## 🎯 User Interaction Map

### Password Reset Interactions

```
┌─────────────────────────────────────────────────────────────────┐
│ STEP 1                                                          │
├─────────────────────────────────────────────────────────────────┤
│ Inputs:                                                         │
│  • Email field (type: email, required)                         │
│                                                                 │
│ Buttons:                                                        │
│  • Send Reset Link (primary, submit)                           │
│  • Back to Login (text link)                                   │
│                                                                 │
│ Validations:                                                    │
│  • Email not empty                                             │
│  • Valid email format                                          │
│                                                                 │
│ Feedback:                                                       │
│  • Loading spinner on button                                   │
│  • Toast on success                                            │
│  • Toast on error                                              │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ STEP 2                                                          │
├─────────────────────────────────────────────────────────────────┤
│ Buttons:                                                        │
│  • Resend Email (outline, with loading)                        │
│  • I received the link (ghost, demo only)                      │
│  • Back to Login (text link)                                   │
│                                                                 │
│ Feedback:                                                       │
│  • Loading spinner on resend                                   │
│  • Toast on resend success                                     │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ STEP 3                                                          │
├─────────────────────────────────────────────────────────────────┤
│ Inputs:                                                         │
│  • New password (type: password/text toggle)                   │
│  • Confirm password (type: password/text toggle)               │
│                                                                 │
│ Buttons:                                                        │
│  • Show/Hide password (both fields)                            │
│  • Reset Password (primary, submit)                            │
│  • Back to Login (text link)                                   │
│                                                                 │
│ Validations:                                                    │
│  • Password min 8 characters                                   │
│  • Password has uppercase                                      │
│  • Password has number                                         │
│  • Passwords match                                             │
│                                                                 │
│ Feedback:                                                       │
│  • Real-time requirement updates                               │
│  • Loading spinner on button                                   │
│  • Toast on validation error                                   │
│  • Toast on success                                            │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ STEP 4                                                          │
├─────────────────────────────────────────────────────────────────┤
│ Buttons:                                                        │
│  • Continue to Login (success, primary)                        │
│                                                                 │
│ Behavior:                                                       │
│  • Auto-redirect after 3 seconds                               │
│  • Checkmark bounce animation                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

### Email Verification Interactions

```
┌─────────────────────────────────────────────────────────────────┐
│ STATE: SENT                                                     │
├─────────────────────────────────────────────────────────────────┤
│ Buttons:                                                        │
│  • I've Verified My Email (primary)                            │
│  • Resend Email (outline, timer-controlled)                    │
│                                                                 │
│ Dynamic Elements:                                               │
│  • Countdown timer (60s → 0s)                                  │
│  • Resend button enabled/disabled                              │
│                                                                 │
│ Feedback:                                                       │
│  • Pulsing mail icon                                           │
│  • Toast on resend                                             │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ STATE: VERIFYING                                                │
├─────────────────────────────────────────────────────────────────┤
│ Visual Only:                                                    │
│  • Rotating spinner                                            │
│  • Animated dots                                               │
│  • No user interaction                                         │
│                                                                 │
│ Auto-transitions to: verified OR error                         │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ STATE: VERIFIED                                                 │
├─────────────────────────────────────────────────────────────────┤
│ Buttons:                                                        │
│  • Continue to Dashboard (success, primary)                    │
│                                                                 │
│ Feedback:                                                       │
│  • Bouncing checkmark (2 times)                                │
│  • Success message                                             │
│  • Welcome card                                                │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ STATE: ERROR                                                    │
├─────────────────────────────────────────────────────────────────┤
│ Buttons:                                                        │
│  • Request New Verification Email (primary)                    │
│  • Try Verifying Again (outline)                               │
│                                                                 │
│ Links:                                                          │
│  • Support email (clickable)                                   │
│                                                                 │
│ Feedback:                                                       │
│  • Error icon                                                  │
│  • Helpful error message                                       │
│  • Troubleshooting tips                                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Color & Animation Legend

### Color Codes
```
🔵 Primary Actions    → #0072B1 to #00BFA5 gradient
🟢 Success States     → #43A047 to #66BB6A gradient
🟡 Warning/Pending    → #FB8C00 to #FFA726 gradient
🔴 Error States       → #E53935 to #EF5350 gradient
⚪ Neutral/Disabled   → Gray/Muted
```

### Animation Types
```
🔄 Rotate       → Spinner icons (continuous)
💓 Pulse        → Mail icon (sent state)
🏀 Bounce       → Checkmarks (2 times, 600ms)
📊 Fill         → Progress bar (300ms)
⚡ Scale        → Buttons on hover (200ms)
📍 Slide        → Toast notifications (300ms)
⏱️  Countdown    → Timer text (1s intervals)
```

---

## 📐 Layout Specifications

### Card Dimensions
```
Width:  max-width: 28rem (448px)
Padding: 2rem (32px) all sides
Border: 1px solid border/50
Shadow: 0 8px 24px rgba(0, 0, 0, 0.5)
Border-radius: 0.5rem (8px)
```

### Logo Specifications
```
Size: 4rem × 4rem (64px × 64px)
Border-radius: 0.75rem (12px)
Background: gradient (#0072B1 → #00BFA5)
Shadow: 0 0 24px rgba(0, 191, 165, 0.4)
Icon size: 2rem (32px)
```

### Button Specifications
```
Height: 2.75rem (44px) minimum
Padding: 0 1.5rem (0 24px)
Font: Medium weight
Border-radius: 0.375rem (6px)
Transition: all 200ms

Primary:
  Background: gradient (#0072B1 → #00BFA5)
  Shadow: 0 4px 12px rgba(0, 114, 177, 0.3)
  Hover: Slight scale (1.02)

Outline:
  Border: 1px solid border
  Background: transparent
  Hover: border-color: #0072B1/50
```

### Input Field Specifications
```
Height: 2.75rem (44px)
Padding: 0 0.75rem (0 12px)
Font: Medium weight
Border: 1px solid border/50
Border-radius: 0.375rem (6px)
Background: glass effect

Focus:
  Border-color: #0072B1/50
  Shadow: 0 0 0 3px rgba(0, 114, 177, 0.1)
```

---

## 🎬 Animation Sequences

### Password Reset Success Animation
```
1. [0ms]    Form submits
2. [0-1500] Loading spinner shows
3. [1500]   Navigate to success step
4. [1500]   Progress bar fills to 100%
5. [1600]   Checkmark appears
6. [1600]   Bounce animation starts
7. [2200]   Bounce animation ends (2 bounces)
8. [2200]   Success message fades in
9. [4500]   Auto-redirect countdown starts
10. [7500]  Auto-redirect executes
```

### Email Verification Success Animation
```
1. [0ms]    User clicks "I've Verified"
2. [0ms]    Transition to verifying state
3. [0ms]    Spinner appears and rotates
4. [0-2000] Animated dots pulse
5. [2000]   Transition to verified state
6. [2000]   Checkmark appears
7. [2000]   Bounce animation (600ms, 2 times)
8. [2600]   Welcome card fades in
9. [User]   Clicks "Continue" whenever ready
```

### Countdown Timer Animation
```
[60s] "Resend in 60s"  ← Button disabled
[59s] "Resend in 59s"  
[58s] "Resend in 58s"
  ...
[3s]  "Resend in 3s"
[2s]  "Resend in 2s"
[1s]  "Resend in 1s"
[0s]  "Resend Email"   ← Button enabled!
```

---

**This visual guide shows the complete user experience for all authentication flows!** 🎨

Use this alongside the other documentation for full understanding:
- [AUTH_FLOWS_DOCUMENTATION.md](./AUTH_FLOWS_DOCUMENTATION.md) - Technical details
- [AUTH_FLOWS_QUICK_REFERENCE.md](./AUTH_FLOWS_QUICK_REFERENCE.md) - Quick answers
- [HOW_TO_TEST_AUTH_FLOWS.md](./HOW_TO_TEST_AUTH_FLOWS.md) - Testing guide

# 🧪 How to Test Authentication Flows

## Quick Start Testing Guide

### Option 1: Use the AuthFlowDemo Component (Recommended)

The easiest way to test all authentication flows is using the dedicated demo component.

#### Step 1: Import the Demo
```tsx
// In App.tsx (temporarily for testing)
import { AuthFlowDemo } from "./components/views/AuthFlowDemo";

// Replace the entire return statement with:
return (
  <div className="dark min-h-screen bg-background text-foreground">
    <AuthFlowDemo />
    <Toaster />
  </div>
);
```

#### Step 2: Explore the Demo
1. You'll see a **menu screen** with 3 cards:
   - Login & Signup
   - Password Reset
   - Email Verification

2. Click any card to view that flow

3. Use the **"Back to Menu"** button (top-left) to return

4. For Email Verification, use the mode selector buttons to jump to any state:
   - Email Sent
   - Verifying
   - Verified
   - Error State

---

### Option 2: Test Through Normal App Flow

#### Testing Password Reset

1. **Start at Login Screen**
   - App should load showing the Auth component (Login tab)

2. **Click "Forgot password?"**
   - Small blue link below password field
   - Should navigate to Password Reset screen

3. **Step 1: Enter Email**
   - Type any email: `test@example.com`
   - Click "Send Reset Link"
   - Watch for loading state (spinner)
   - Success toast should appear: "Reset link sent to your email"

4. **Step 2: Check Email**
   - Screen shows mail icon and your email
   - Progress bar should be at 66%
   - Try clicking "Resend Email" (loading state + toast)
   - Click "I received the link →" to proceed

5. **Step 3: Set New Password**
   - Enter password: `Test1234` (or any password)
   - Enter same password in confirm field
   - Watch password requirements turn green ✅
   - Try the eye icon to show/hide password
   - Click "Reset Password"
   - Watch loading state

6. **Step 4: Success**
   - Green checkmark should bounce
   - Progress bar at 100%
   - Should auto-redirect to login after 3 seconds
   - OR click "Continue to Login" immediately

7. **Back Navigation**
   - At any step, click "Back to Login" (arrow icon)
   - Should return to Auth screen

---

#### Testing Email Verification

Since email verification needs to be triggered by signup or manually, here's how to test each mode:

**Method 1: Direct Component Testing**

Create a temporary test page:

```tsx
// Create /components/views/EmailVerifyTest.tsx
import { EmailVerification } from "./EmailVerification";

export function EmailVerifyTest() {
  const [mode, setMode] = useState<"sent" | "verifying" | "verified" | "error">("sent");
  
  return (
    <div>
      {/* Mode Switcher */}
      <div style={{ position: 'fixed', top: 20, left: 20, zIndex: 999 }}>
        <select onChange={(e) => setMode(e.target.value as any)} value={mode}>
          <option value="sent">Sent</option>
          <option value="verifying">Verifying</option>
          <option value="verified">Verified</option>
          <option value="error">Error</option>
        </select>
      </div>
      
      {/* Component */}
      <EmailVerification 
        email="test@example.com"
        mode={mode}
        onContinue={() => alert("Continue clicked!")}
        onResendEmail={() => alert("Resend clicked!")}
      />
    </div>
  );
}
```

**Method 2: Trigger from App.tsx**

Add a button to manually trigger email verification:

```tsx
// In App.tsx, temporarily add after Auth component:
{authFlow === "login" && !isAuthenticated && (
  <button 
    onClick={() => handleEmailVerification("test@example.com")}
    style={{ position: 'fixed', bottom: 20, right: 20 }}
  >
    Test Email Verification
  </button>
)}
```

---

## 🎯 What to Test in Each Flow

### Password Reset Testing Checklist

#### Visual Elements
- [ ] Pharma logo with teal glow
- [ ] "Pharma Intelligence" title with gradient
- [ ] Progress bar (4 steps)
- [ ] Step labels below progress bar
- [ ] Current step highlighted in teal

#### Step 1: Request Reset
- [ ] Email input field visible
- [ ] "Send Reset Link" button present
- [ ] "Back to Login" link at bottom
- [ ] Email input has focus on load
- [ ] Form validates empty email
- [ ] Loading spinner appears on submit
- [ ] Toast notification on success

#### Step 2: Check Email
- [ ] Large mail icon displayed
- [ ] User's email shown in teal
- [ ] Troubleshooting tips box visible
- [ ] "Resend Email" button present
- [ ] "I received the link" button visible
- [ ] "Back to Login" link at bottom
- [ ] Resend shows loading state

#### Step 3: New Password
- [ ] Two password input fields
- [ ] Eye icons to show/hide passwords
- [ ] Password requirements checklist
- [ ] Requirements turn green when met
- [ ] "Reset Password" button enabled
- [ ] "Back to Login" link at bottom
- [ ] Loading state on submit
- [ ] Validation for password mismatch
- [ ] Validation for short password

#### Step 4: Success
- [ ] Green checkmark icon (bounces)
- [ ] Success message in green
- [ ] "Continue to Login" button (green)
- [ ] Auto-redirect countdown visible
- [ ] Actually redirects after 3 seconds

---

### Email Verification Testing Checklist

#### Mode: Sent
- [ ] Pulsing mail icon
- [ ] User email displayed
- [ ] "Next steps" numbered list
- [ ] "I've Verified My Email" button (blue)
- [ ] "Resend" button visible
- [ ] Countdown timer shows (60s)
- [ ] Resend button disabled during countdown
- [ ] Countdown decreases every second
- [ ] Resend enables when countdown hits 0
- [ ] Spam folder warning visible
- [ ] Click "I've Verified" triggers verification

#### Mode: Verifying
- [ ] Rotating spinner icon
- [ ] "Verifying your email..." message
- [ ] Three animated dots
- [ ] Transitions to verified/error after 2s

#### Mode: Verified
- [ ] Green checkmark icon
- [ ] Checkmark bounces (2 times)
- [ ] "Email Verified!" in green
- [ ] Welcome card displayed
- [ ] "Continue to Dashboard" button (green)
- [ ] Button navigates correctly
- [ ] Onboarding hint text visible

#### Mode: Error
- [ ] Red alert icon
- [ ] "Verification Failed" in red
- [ ] Error message displayed
- [ ] "Common issues" list visible
- [ ] "Request New Email" button (blue)
- [ ] "Try Verifying Again" button (outline)
- [ ] Support email link present
- [ ] Support link is clickable

---

## 📱 Mobile Responsive Testing

### Test on These Sizes

#### Extra Small Mobile (320px)
```bash
# Chrome DevTools
# Device: iPhone SE
# or set custom 320x568
```

**What to Check:**
- [ ] Card fits in viewport
- [ ] No horizontal scroll
- [ ] Buttons are readable
- [ ] Text isn't cut off
- [ ] Form fields stack vertically
- [ ] Touch targets are large enough (min 44px)

#### Standard Mobile (375px)
```bash
# iPhone 12/13/14
# or 375x667
```

**What to Check:**
- [ ] Comfortable padding
- [ ] Readable text sizes
- [ ] Buttons easy to tap
- [ ] No text wrapping issues

#### Tablet (768px)
```bash
# iPad Mini
# or 768x1024
```

**What to Check:**
- [ ] Card is centered
- [ ] Not too wide or too narrow
- [ ] Spacing feels balanced

#### Desktop (1440px)
```bash
# Standard laptop/desktop
```

**What to Check:**
- [ ] Card centered in viewport
- [ ] Background gradient visible
- [ ] Hover states work
- [ ] Shadows are visible

---

## 🎨 Visual Quality Checklist

### Colors
- [ ] Primary gradient: #0072B1 → #00BFA5
- [ ] Success: #43A047 / #66BB6A (green)
- [ ] Warning: #FB8C00 / #FFA726 (orange)
- [ ] Error: #E53935 / #EF5350 (red)
- [ ] Glass effect: Subtle transparency
- [ ] Text readable on all backgrounds

### Typography
- [ ] Headers are semibold
- [ ] Body text is medium weight
- [ ] Labels are semibold
- [ ] Text has gradient where specified
- [ ] Font size scales on mobile

### Shadows & Effects
- [ ] Card has soft shadow (0 8px 24px)
- [ ] Logo has teal glow
- [ ] Buttons have shadow on hover
- [ ] Glass effect visible on tabs
- [ ] No jagged edges or artifacts

### Animations
- [ ] Progress bar fills smoothly
- [ ] Checkmark bounces (password reset success)
- [ ] Checkmark bounces (email verified)
- [ ] Mail icon pulses (email sent)
- [ ] Spinner rotates (verifying, loading)
- [ ] Dots animate (verifying)
- [ ] Buttons scale on hover
- [ ] Transitions are smooth (not jerky)

---

## ⌨️ Keyboard Navigation Testing

### Tab Order
1. **Start at Auth screen**
2. Press Tab repeatedly
3. Check that focus moves in this order:
   - Login/Signup tabs
   - Email input
   - Password input
   - Forgot password link
   - Login button
   - Create account link

### Enter Key
- [ ] Press Enter in email field → Focuses password
- [ ] Press Enter in password field → Submits form
- [ ] Press Enter on focused button → Clicks button

### Escape Key (Future)
- Modals/dialogs should close with Escape

---

## 🧪 Error Scenarios to Test

### Password Reset

**Invalid Email Format**
- Enter: `notanemail`
- Expected: Browser validation OR custom error

**Empty Fields**
- Submit without entering anything
- Expected: "Please enter your email address" toast

**Password Too Short**
- Enter: `Test1`
- Expected: "Password must be at least 8 characters" toast

**Password Mismatch**
- Password: `Test1234`
- Confirm: `Test5678`
- Expected: "Passwords do not match" toast

**Missing Requirements**
- Password: `test1234` (no uppercase)
- Expected: Requirements checklist shows incomplete

---

### Email Verification

**Resend During Countdown**
- Try clicking resend button while disabled
- Expected: Button is visually disabled, click does nothing

**Resend After Countdown**
- Wait for 60 seconds
- Expected: Button enables, click works, shows toast

**Verification Failure**
- In demo mode, check error state displays properly
- Expected: Error icon, helpful message, retry options

---

## 🔍 Browser Testing

### Chrome
- [ ] All animations work
- [ ] Shadows render correctly
- [ ] Gradients display properly
- [ ] Toast notifications appear

### Firefox
- [ ] Same as Chrome
- [ ] Check for any CSS differences
- [ ] Validate form behavior

### Safari (macOS/iOS)
- [ ] Gradients render
- [ ] Animations smooth
- [ ] Form inputs styled correctly
- [ ] Touch events work (mobile)

### Edge
- [ ] Similar to Chrome (Chromium-based)
- [ ] No rendering issues

---

## 🎬 User Flow Testing Scenarios

### Scenario 1: New User Forgot Password
```
1. Load app → See login screen
2. Click "Forgot password?"
3. Enter: john@example.com
4. Click "Send Reset Link"
5. See confirmation, click "I received the link"
6. Enter new password: "SecurePass123"
7. Confirm password: "SecurePass123"
8. Click "Reset Password"
9. See success screen
10. Wait 3 seconds OR click "Continue"
11. Back at login screen
```

**Expected Result:** ✅ Smooth flow, clear feedback at each step

---

### Scenario 2: User Verifies Email
```
1. Trigger email verification (via signup or test button)
2. See "Email sent" screen
3. Note email address is correct
4. Click "I've Verified My Email"
5. See "Verifying..." spinner (2s)
6. See "Email Verified" success
7. Click "Continue to Dashboard"
8. Navigate to dashboard
```

**Expected Result:** ✅ Clear progression, success animation

---

### Scenario 3: User Needs to Resend Email
```
1. On "Email sent" screen
2. Note countdown timer: 60s
3. Wait 10 seconds → Timer at 50s
4. Click "Resend" button (should be disabled)
5. Wait until countdown hits 0
6. Click "Resend" (should now work)
7. See toast: "Verification email sent!"
8. Countdown resets to 60s
```

**Expected Result:** ✅ Timer works, button enables/disables properly

---

## 📊 Performance Testing

### Load Time
- [ ] Components render in < 100ms
- [ ] No flash of unstyled content
- [ ] Animations start smoothly

### Animations
- [ ] No janky animations
- [ ] 60 FPS or close to it
- [ ] Smooth transitions

### Network (Simulated)
- [ ] Loading states appear immediately
- [ ] Timeouts work as expected (1.5-2s)
- [ ] No race conditions

---

## 🐛 Common Issues & Solutions

### Issue: Forgot password link doesn't work
**Check:**
- `onForgotPassword` prop passed to Auth component?
- Handler defined in App.tsx?
- `authFlow` state updates correctly?

### Issue: Progress bar doesn't update
**Check:**
- `currentStep` state changing?
- `getProgressValue()` function returning correct values?

### Issue: Countdown timer stuck
**Check:**
- useEffect dependencies correct?
- setTimeout cleanup working?
- State updating properly?

### Issue: Animations not smooth
**Check:**
- CSS transitions defined?
- No heavy operations during animation?
- Browser performance (try different browser)?

### Issue: Toast doesn't appear
**Check:**
- `<Toaster />` component rendered?
- Sonner imported correctly: `import { toast } from "sonner@2.0.3"`?
- Toast called with correct method: `toast.success()`, `toast.error()`?

---

## 📝 Testing Checklist

Print this and check off as you test:

### Password Reset
- [ ] Can access from "Forgot password?" link
- [ ] Step 1: Email validation works
- [ ] Step 2: Confirmation screen displays
- [ ] Step 3: Password requirements validate
- [ ] Step 4: Success screen shows
- [ ] Progress bar updates correctly
- [ ] Can navigate back to login from all steps
- [ ] Auto-redirect works after 3s
- [ ] All loading states show
- [ ] All toast notifications appear
- [ ] Mobile responsive (320px+)
- [ ] Works in Chrome, Firefox, Safari

### Email Verification
- [ ] Mode "sent" displays correctly
- [ ] Countdown timer works (60s)
- [ ] Resend button enables/disables
- [ ] Mode "verifying" shows spinner
- [ ] Mode "verified" shows success
- [ ] Mode "error" shows error state
- [ ] All modes mobile responsive
- [ ] Continue button works
- [ ] Resend button works
- [ ] All animations smooth

### Auth Enhancement
- [ ] "Forgot password?" link present
- [ ] Link triggers navigation
- [ ] Can return to login
- [ ] Existing features still work

---

## 🎯 Sign-Off Criteria

Before considering testing complete, ensure:

✅ **All flows tested** - Password reset, email verification, auth  
✅ **All states verified** - Sent, verifying, verified, error  
✅ **Mobile responsive** - 320px to desktop  
✅ **Cross-browser** - Chrome, Firefox, Safari  
✅ **No console errors** - Clean console  
✅ **All animations smooth** - No jank  
✅ **All interactions work** - Buttons, links, inputs  
✅ **Loading states present** - Clear feedback  
✅ **Error handling works** - Validation, toasts  
✅ **Documentation reviewed** - Know how it works  

---

## 🚀 Next Steps After Testing

Once testing is complete:

1. **Document any bugs** found
2. **List customizations** needed (colors, text, timing)
3. **Plan backend integration**
4. **Schedule production deployment**
5. **Prepare user documentation**

---

**Happy Testing!** 🎉

If you find any issues, refer to the full documentation:
- [AUTH_FLOWS_DOCUMENTATION.md](./AUTH_FLOWS_DOCUMENTATION.md)
- [AUTH_FLOWS_QUICK_REFERENCE.md](./AUTH_FLOWS_QUICK_REFERENCE.md)

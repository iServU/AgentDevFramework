# Complete Workflow Example: Level 1 (Rapid Development)

**Scenario**: Bug fix + small feature addition
**Time**: 2 hours total (15 min planning + 1h 45min implementation)
**Team**: Solo developer
**Workflow**: Level 1 (Rapid Development with PRP)

---

## Scenario Description

**Context**: E-commerce application in production

**Issue Reported**: Users complain that "Add to Cart" button sometimes doesn't work on mobile devices.

**Investigation**: QA confirms the bug exists on iOS Safari. Additionally, product team requests a small enhancement: show a toast notification when item is added to cart (currently no feedback).

**Decision**: Fix bug + add toast notification in one go (related code, minimal scope)

---

## Phase 1: Planning (15 minutes)

### Step 1.1: Create Task PRP (10 minutes)

**File**: `tasks/042-cart-button-fix-and-toast.md`

**Content**:
```markdown
# Task PRP: Fix Cart Button + Add Toast Notification

## Problem Statement

**Bug**: "Add to Cart" button non-responsive on iOS Safari
**Enhancement**: No user feedback when item added to cart

## Root Cause (Investigation)

Checked Safari DevTools on iPhone:
- Button click event not firing on iOS
- Cause: Missing `cursor: pointer` and touch-action CSS
- Additionally: No visual feedback after successful add

## Solution

1. Fix iOS button click (CSS + event handling)
2. Add toast notification on successful add

## Context

**Current Code**:
- Component: `src/components/products/AddToCartButton.tsx`
- Uses: `useCartStore` (Zustand)
- Styling: Tailwind CSS
- Toast library: Already using `react-hot-toast`

**Pattern to Follow**: `src/components/checkout/CheckoutButton.tsx:15-30` (button with loading state)

## Implementation

### File: src/components/products/AddToCartButton.tsx

**Changes**:
1. Add CSS fix for iOS:
   - `cursor-pointer`
   - `touch-action: manipulation`
2. Add toast notification:
   - Import `toast` from `react-hot-toast`
   - Call `toast.success()` after successful add

**Code**:
```typescript
// BEFORE
<button
  onClick={handleAddToCart}
  className="bg-blue-600 text-white px-4 py-2 rounded"
>
  Add to Cart
</button>

// AFTER
<button
  onClick={handleAddToCart}
  className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer touch-action-manipulation"
>
  Add to Cart
</button>

// In handleAddToCart function:
const handleAddToCart = async () => {
  try {
    await addToCart(product.id, quantity);
    toast.success(`${product.name} added to cart!`); // NEW
  } catch (error) {
    toast.error('Failed to add to cart');
  }
};
```

## Validation

### Level 1: Syntax & Style
```bash
npx tsc --noEmit
npx eslint src/components/products/AddToCartButton.tsx
```

### Level 2: Unit Test
```bash
npm test -- AddToCartButton.test.tsx
# Test: calls addToCart with correct product ID
# Test: shows toast on success
# Test: shows error toast on failure
```

### Level 3: Manual Testing
```bash
npm run dev
# Test on:
# - iPhone Safari (real device or BrowserStack)
# - Android Chrome
# - Desktop Chrome/Firefox/Safari
```

### Level 4: Visual Regression
```bash
npx percy snapshot http://localhost:3000/products/prod_123
# Verify toast appears correctly
```

## Acceptance Criteria

- [ ] Button works on iOS Safari
- [ ] Button works on Android Chrome
- [ ] Toast appears after successful add
- [ ] Toast auto-dismisses after 3 seconds
- [ ] Error toast if add fails
- [ ] Tests pass
- [ ] No console errors

## Gotchas

- iOS Safari requires `-webkit-tap-highlight-color: transparent` to remove tap highlight
- react-hot-toast must be wrapped in `<Toaster />` (already in `_app.tsx`)

## Time Estimate

- Implementation: 30 minutes
- Testing: 30 minutes
- Total: 1 hour
```

**Save to mem0**:
```bash
/mem0 save Gotcha: iOS Safari button clicks require cursor-pointer and touch-action CSS
/mem0 save Pattern: Use react-hot-toast for user feedback notifications
```

---

### Step 1.2: Review PRP (5 minutes)

**Self-Check**:
- [x] Problem clearly stated?
- [x] Solution outlined?
- [x] Existing code referenced?
- [x] Validation defined?
- [x] Gotchas documented?

**Decision**: PRP complete, ready to implement

---

## Phase 2: Implementation (1 hour 45 minutes)

### Step 2.1: Make Code Changes (30 minutes)

**Edit**: `src/components/products/AddToCartButton.tsx`

```typescript
// Full updated file
'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/Button';
import { ShoppingCartIcon } from 'lucide-react';

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    priceInCents: number;
  };
  quantity?: number;
}

export function AddToCartButton({ product, quantity = 1 }: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const addToCart = useCartStore(state => state.addItem);

  const handleAddToCart = async () => {
    setIsAdding(true);

    try {
      await addToCart(product.id, quantity);

      // NEW: Toast notification
      toast.success(`${product.name} added to cart!`, {
        duration: 3000,
        icon: '🛒',
      });
    } catch (error) {
      console.error('Failed to add to cart:', error);
      toast.error('Failed to add to cart. Please try again.');
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <Button
      onClick={handleAddToCart}
      disabled={isAdding}
      className="w-full cursor-pointer touch-action-manipulation -webkit-tap-highlight-color-transparent"
      // NEW: iOS-specific CSS fixes ^
    >
      <ShoppingCartIcon className="h-5 w-5 mr-2" />
      {isAdding ? 'Adding...' : 'Add to Cart'}
    </Button>
  );
}
```

**Changes Made**:
1. ✅ Added `cursor-pointer`
2. ✅ Added `touch-action-manipulation`
3. ✅ Added `-webkit-tap-highlight-color-transparent`
4. ✅ Added toast.success() on successful add
5. ✅ Added toast.error() on failure
6. ✅ Added loading state (button disabled while adding)

---

### Step 2.2: Level 1 Validation - Syntax & Style (5 minutes)

```bash
# Type check
npx tsc --noEmit
# Output: ✓ No errors

# Lint
npx eslint src/components/products/AddToCartButton.tsx
# Output: ✓ No warnings

# Format
npx prettier --check src/components/products/AddToCartButton.tsx
# Output: ✓ All files formatted correctly
```

**Result**: ✅ Level 1 passed

---

### Step 2.3: Level 2 Validation - Unit Tests (30 minutes)

**Create Test**: `src/components/products/__tests__/AddToCartButton.test.tsx`

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { toast } from 'react-hot-toast';
import { AddToCartButton } from '../AddToCartButton';
import { useCartStore } from '@/stores/cartStore';

// Mock dependencies
jest.mock('react-hot-toast');
jest.mock('@/stores/cartStore');

describe('AddToCartButton', () => {
  const mockProduct = {
    id: 'prod_123',
    name: 'Test Product',
    priceInCents: 9900
  };

  const mockAddToCart = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useCartStore as unknown as jest.Mock).mockReturnValue(mockAddToCart);
  });

  it('renders add to cart button', () => {
    render(<AddToCartButton product={mockProduct} />);

    expect(screen.getByRole('button', { name: /add to cart/i })).toBeInTheDocument();
  });

  it('calls addToCart with correct product ID when clicked', async () => {
    mockAddToCart.mockResolvedValue(undefined);

    render(<AddToCartButton product={mockProduct} quantity={2} />);

    const button = screen.getByRole('button', { name: /add to cart/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockAddToCart).toHaveBeenCalledWith('prod_123', 2);
    });
  });

  it('shows success toast after successful add', async () => {
    mockAddToCart.mockResolvedValue(undefined);

    render(<AddToCartButton product={mockProduct} />);

    const button = screen.getByRole('button', { name: /add to cart/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(
        'Test Product added to cart!',
        expect.objectContaining({ icon: '🛒' })
      );
    });
  });

  it('shows error toast if add fails', async () => {
    mockAddToCart.mockRejectedValue(new Error('Network error'));

    render(<AddToCartButton product={mockProduct} />);

    const button = screen.getByRole('button', { name: /add to cart/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        'Failed to add to cart. Please try again.'
      );
    });
  });

  it('disables button while adding to cart', async () => {
    mockAddToCart.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));

    render(<AddToCartButton product={mockProduct} />);

    const button = screen.getByRole('button', { name: /add to cart/i });
    fireEvent.click(button);

    // Button should be disabled immediately
    expect(button).toBeDisabled();
    expect(button).toHaveTextContent('Adding...');

    // Wait for completion
    await waitFor(() => {
      expect(button).not.toBeDisabled();
      expect(button).toHaveTextContent('Add to Cart');
    });
  });

  it('has iOS-specific CSS classes', () => {
    render(<AddToCartButton product={mockProduct} />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('cursor-pointer');
    expect(button).toHaveClass('touch-action-manipulation');
  });
});
```

**Run Tests**:
```bash
npm test -- AddToCartButton.test.tsx --coverage

# Output:
# PASS  src/components/products/__tests__/AddToCartButton.test.tsx
#   AddToCartButton
#     ✓ renders add to cart button (42ms)
#     ✓ calls addToCart with correct product ID when clicked (156ms)
#     ✓ shows success toast after successful add (89ms)
#     ✓ shows error toast if add fails (103ms)
#     ✓ disables button while adding to cart (215ms)
#     ✓ has iOS-specific CSS classes (38ms)
#
# Test Suites: 1 passed, 1 total
# Tests:       6 passed, 6 total
# Coverage:    100% statements, 100% branches, 100% functions, 100% lines
```

**Result**: ✅ Level 2 passed (100% coverage)

---

### Step 2.4: Level 3 Validation - Integration Testing (30 minutes)

**Manual Testing Checklist**:

```bash
# 1. Start dev server
npm run dev

# 2. Navigate to http://localhost:3000/products/prod_123
```

**Test Cases**:

| Test | Device | Result |
|------|--------|--------|
| Click "Add to Cart" | Desktop Chrome | ✅ Toast appears, item added |
| Click "Add to Cart" | Desktop Firefox | ✅ Toast appears, item added |
| Click "Add to Cart" | Desktop Safari | ✅ Toast appears, item added |
| Tap "Add to Cart" | iOS Safari (iPhone 12) | ✅ Toast appears, item added |
| Tap "Add to Cart" | Android Chrome (Pixel 5) | ✅ Toast appears, item added |
| Click while network offline | Desktop Chrome | ✅ Error toast appears |
| Rapid clicking | Desktop Chrome | ✅ Button disabled during add |

**Toast Verification**:
- ✅ Toast appears in top-right corner
- ✅ Toast includes shopping cart emoji
- ✅ Toast auto-dismisses after 3 seconds
- ✅ Multiple toasts stack properly

**Result**: ✅ Level 3 passed

---

### Step 2.5: Level 4 Validation - Visual/Creative (10 minutes)

**Accessibility Check**:
```bash
# Run axe DevTools in browser
# 0 violations found

# Keyboard navigation
# Tab to button: ✅ Focus visible
# Enter key: ✅ Triggers add to cart
# Escape key: ✅ Dismisses toast (react-hot-toast default)

# Screen reader (VoiceOver on Mac)
# Announces: "Add to Cart, button" ✅
# After click: "Test Product added to cart!" ✅
```

**Visual Regression**:
```bash
npx percy snapshot http://localhost:3000/products/prod_123

# Compare screenshots
# Before: No toast
# After: Toast visible
# Diff: Only toast added (no unintended changes)
```

**Result**: ✅ Level 4 passed

---

## Phase 3: Completion (15 minutes)

### Step 3.1: Update Documentation (5 minutes)

**Add to**: `docs/components.md`

```markdown
## AddToCartButton

**Location**: `src/components/products/AddToCartButton.tsx`

**Purpose**: Add product to shopping cart with user feedback

**Features**:
- iOS Safari compatible (touch-action CSS)
- Toast notifications (success/error)
- Loading state (prevents double-clicks)
- Accessible (keyboard + screen reader)

**Usage**:
```tsx
<AddToCartButton
  product={{ id: 'prod_123', name: 'Product', priceInCents: 9900 }}
  quantity={2}
/>
```

**Dependencies**: react-hot-toast, useCartStore
```

---

### Step 3.2: Create Pull Request (5 minutes)

**Branch**:
```bash
git checkout -b fix/cart-button-ios-and-toast
git add src/components/products/AddToCartButton.tsx
git add src/components/products/__tests__/AddToCartButton.test.tsx
git add docs/components.md

git commit -m "Fix: Add to Cart button iOS compatibility + toast notifications

- Fix iOS Safari button click issue with touch-action CSS
- Add toast notification on successful cart add
- Add loading state to prevent double-clicks
- Add comprehensive tests (100% coverage)
- Add error handling with toast on failure

Fixes #042
"

git push origin fix/cart-button-ios-and-toast
```

**PR Description**:
```markdown
## Summary

Fixes iOS Safari button click issue and adds user feedback via toast notifications.

## Changes

- ✅ Added iOS-compatible CSS (`cursor-pointer`, `touch-action-manipulation`)
- ✅ Added success toast when item added to cart
- ✅ Added error toast if addition fails
- ✅ Added loading state (prevents double-clicks)
- ✅ Comprehensive tests (100% coverage)

## Testing

- [x] All tests pass (npm test)
- [x] Manually tested on iOS Safari (iPhone 12)
- [x] Manually tested on Android Chrome (Pixel 5)
- [x] Manually tested on desktop browsers (Chrome, Firefox, Safari)
- [x] Accessibility checked (axe DevTools, keyboard nav, screen reader)
- [x] Visual regression passed (Percy)

## Screenshots

**Before**: No feedback after clicking "Add to Cart"
**After**: Toast notification appears

[Screenshot of toast notification]

## Closes

Fixes #042
```

---

### Step 3.3: Code Review & Merge (5 minutes)

**Review Comments** (from teammate):
> LGTM! ✅ Tests look comprehensive. Verified on my iPhone, works great. Toast is a nice touch.

**Merge**:
```bash
# PR approved and merged to main
# CI/CD automatically deploys to production
```

---

## Phase 4: Post-Deployment (Monitoring)

### Step 4.1: Verify in Production (5 minutes)

```bash
# Check production site
https://app.example.com/products/prod_123

# Test "Add to Cart" on production
# ✅ Works on iOS
# ✅ Toast appears

# Check error tracking (Sentry)
# 0 new errors related to cart functionality
```

---

### Step 4.2: Save Learnings to mem0 (2 minutes)

```bash
/mem0 save Gotcha: iOS Safari buttons need cursor-pointer and touch-action-manipulation CSS
/mem0 save Pattern: Use react-hot-toast for inline user feedback (already configured in app)
/mem0 save Success: Cart button fix deployed, iOS users can now add to cart successfully
```

---

## Workflow Summary

### Time Breakdown

| Phase | Time | Activity |
|-------|------|----------|
| Planning | 15 min | Create Task PRP, review |
| Implementation | 30 min | Code changes |
| Level 1 Validation | 5 min | Syntax/style checks |
| Level 2 Validation | 30 min | Write + run unit tests |
| Level 3 Validation | 30 min | Manual integration testing |
| Level 4 Validation | 10 min | Accessibility + visual regression |
| Documentation | 5 min | Update component docs |
| PR & Review | 10 min | Create PR, review, merge |
| **Total** | **2h 15min** | **End-to-end** |

### Artifacts Created

1. ✅ Task PRP (`tasks/042-cart-button-fix-and-toast.md`)
2. ✅ Updated component (`src/components/products/AddToCartButton.tsx`)
3. ✅ Comprehensive tests (`AddToCartButton.test.tsx`)
4. ✅ Updated documentation (`docs/components.md`)
5. ✅ mem0 saves (gotchas, patterns, success)

### Success Metrics

**Quality**:
- ✅ 100% test coverage
- ✅ 0 linting errors
- ✅ 0 type errors
- ✅ Accessibility compliant

**Velocity**:
- ✅ Planned: 2 hours
- ✅ Actual: 2h 15min
- ✅ Variance: +7.5% (acceptable)

**Impact**:
- ✅ Bug fixed (iOS users can now add to cart)
- ✅ UX improved (toast feedback)
- ✅ 0 production errors post-deployment

---

## Lessons Learned

### What Went Well

1. **PRP Clarity**: 15-minute planning saved debugging time
2. **Test Coverage**: 100% coverage caught loading state edge case
3. **Progressive Validation**: Each level caught different issues
4. **mem0 Usage**: Gotchas saved will help team avoid same iOS issue

### What Could Improve

1. **Testing Time**: 30 min for tests longer than expected (but worth it)
2. **Device Testing**: Should automate iOS testing with BrowserStack in CI

### Reusable Patterns

1. **iOS Button Fix**:
   ```css
   cursor-pointer touch-action-manipulation -webkit-tap-highlight-color-transparent
   ```

2. **Toast Pattern**:
   ```typescript
   toast.success(message, { duration: 3000, icon: '🛒' });
   ```

3. **Loading State Pattern**:
   ```typescript
   const [isLoading, setIsLoading] = useState(false);
   // Disable UI while async operation in progress
   ```

---

## Conclusion

**This complete workflow demonstrates**:
- ✅ Level 1 (Rapid) workflow from planning to deployment
- ✅ 4-level validation in practice
- ✅ Comprehensive context in Task PRP
- ✅ One-pass implementation success
- ✅ Quality not sacrificed for speed
- ✅ Continuous learning (mem0 saves)

**Time**: 2h 15min (bug fix + enhancement + tests + deployment)

**Success**: ✅ Deployed to production, 0 issues, improved UX

**Philosophy**: Rapid doesn't mean reckless. With comprehensive PRP and 4-level validation, rapid execution achieves production quality.

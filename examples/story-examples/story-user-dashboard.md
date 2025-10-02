# Story: User Dashboard with Activity Feed

**Type**: BMAD Story Format
**Complexity**: Medium
**Time**: 4-6 hours implementation
**Workflow**: Level 2 (Specification-Driven / Balanced)
**Status**: Example/Template

---

## Story

**As a** registered user
**I want** to see a personalized dashboard with my recent activity
**So that** I can quickly understand my account status and take common actions

**Business Value**:
- **Engagement**: Data shows dashboards increase daily active users by 30%
- **Support Tickets**: Reduce "how do I..." tickets by 40% (common actions visible)
- **Conversion**: Personalized prompts increase feature adoption by 25%

**Priority**: High (Q1 OKR: Improve user engagement)

**Acceptance Criteria**:
- [ ] Dashboard shows user's recent orders (last 5)
- [ ] Dashboard shows account statistics (total orders, total spent, member since)
- [ ] Dashboard shows quick action buttons (New Order, View All Orders, Account Settings)
- [ ] Dashboard shows personalized recommendations (based on order history)
- [ ] Mobile responsive (works on phones, tablets, desktop)
- [ ] Loading states (skeleton screens while fetching data)
- [ ] Error states (friendly message if data fetch fails)
- [ ] Performance: First Contentful Paint <2.5s, Largest Contentful Paint <2.5s

---

## Context

### Current System

**User Landing After Login**:
- Currently: Generic home page with product listings
- Problem: No personalization, users don't know where to go next
- Metrics: 60% bounce rate after login, 2-minute average session

**Existing Infrastructure**:
- Frontend: Next.js 14 (App Router), React 18, TypeScript
- Styling: Tailwind CSS + Shadcn/ui components
- Data Fetching: React Query (TanStack Query v5)
- Backend: Express + tRPC (already has `/api/dashboard/stats` endpoint)
- Database: PostgreSQL via Prisma ORM

### Existing Patterns to Follow

**Layout Pattern**:
```typescript
// Location: src/app/(authenticated)/layout.tsx
// All authenticated pages use this layout
// Includes: Header, Sidebar, Footer
```

**Data Fetching Pattern**:
```typescript
// Location: src/hooks/useUserData.ts
// Example: useQuery with React Query
export function useUserData() {
  return useQuery({
    queryKey: ['user'],
    queryFn: () => api.user.getCurrent.query(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
```

**Component Pattern**:
```typescript
// Location: src/components/orders/OrderCard.tsx
// Existing order card component (reuse in dashboard)
```

**Error Handling Pattern**:
```typescript
// Location: src/components/ErrorBoundary.tsx
// Wrap components with ErrorBoundary for graceful error handling
```

### API Endpoints (Already Exist)

```typescript
// GET /api/dashboard/stats
{
  totalOrders: number,
  totalSpent: number,  // in cents
  memberSince: string, // ISO date
  recentOrders: Array<{
    id: string,
    createdAt: string,
    totalInCents: number,
    status: 'pending' | 'paid' | 'shipped' | 'delivered'
  }>,
  recommendations: Array<{
    id: string,
    name: string,
    priceInCents: number,
    imageUrl: string
  }>
}
```

### Design System

**Colors** (from `tailwind.config.ts`):
- Primary: `blue-600`
- Success: `green-600`
- Warning: `yellow-600`
- Error: `red-600`
- Background: `gray-50`
- Card: `white` with `border-gray-200`

**Typography**:
- Headings: `font-bold text-gray-900`
- Body: `text-gray-700`
- Labels: `text-sm text-gray-500`

**Spacing**:
- Section padding: `p-6`
- Card gap: `gap-4`
- Grid gap: `gap-6`

### Constraints & Gotchas

**Performance**:
- Dashboard must load <2.5s (LCP)
- Use React Query caching (already configured)
- Lazy load recommendations (IntersectionObserver)

**Mobile**:
- Breakpoints: `md:` (768px), `lg:` (1024px)
- Stack cards vertically on mobile
- Hide sidebar on mobile (use hamburger menu)

**Data Fetching**:
- API already returns all data in single endpoint
- Don't make multiple requests (batched for performance)
- Handle loading and error states gracefully

**Known Issues**:
```typescript
// ⚠️ GOTCHA: React Query devtools causes hydration warnings in Next.js
// Solution: Only render in development mode
{process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}

// ⚠️ GOTCHA: Server Components can't use hooks (useState, useQuery)
// Solution: Mark component with 'use client' if using React Query
'use client';

// ⚠️ GOTCHA: Tailwind purges unused classes
// Solution: Use full class names, not dynamic construction
// ❌ BAD: className={`text-${color}-600`}
// ✅ GOOD: className={color === 'blue' ? 'text-blue-600' : 'text-red-600'}
```

---

## Tasks

### Task 1: Create Dashboard Page Component

**File**: `src/app/(authenticated)/dashboard/page.tsx`

**Requirements**:
- Client Component (uses React Query)
- Fetch dashboard data using `useDashboardData` hook
- Show loading state (skeleton)
- Show error state (ErrorBoundary + fallback UI)
- Layout: Grid with 3 sections (Stats, Recent Orders, Recommendations)

**FOLLOW pattern**: `src/app/(authenticated)/profile/page.tsx:10-50` (authenticated page structure)

**Code Structure**:
```typescript
'use client';

import { useDashboardData } from '@/hooks/useDashboardData';
import { DashboardStats } from '@/components/dashboard/DashboardStats';
import { RecentOrders } from '@/components/dashboard/RecentOrders';
import { Recommendations } from '@/components/dashboard/Recommendations';
import { DashboardSkeleton } from '@/components/dashboard/DashboardSkeleton';
import { ErrorFallback } from '@/components/ErrorFallback';

export default function DashboardPage() {
  const { data, isLoading, error } = useDashboardData();

  if (isLoading) return <DashboardSkeleton />;
  if (error) return <ErrorFallback error={error} />;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">
        Welcome back, {data.user.name}!
      </h1>

      <DashboardStats stats={data.stats} />
      <RecentOrders orders={data.recentOrders} />
      <Recommendations products={data.recommendations} />
    </div>
  );
}
```

**VALIDATION**:
```bash
# Level 1: Syntax & Style
npx tsc --noEmit
npx eslint src/app/\(authenticated\)/dashboard/page.tsx

# Level 2: Unit Test
npm test -- DashboardPage.test.tsx
# Test: renders loading state
# Test: renders data when loaded
# Test: renders error state
```

**Acceptance Criteria**:
- [ ] Page renders at `/dashboard`
- [ ] Loading skeleton shows while fetching
- [ ] Error message shows if fetch fails
- [ ] Data displays when loaded

---

### Task 2: Create Dashboard Stats Component

**File**: `src/components/dashboard/DashboardStats.tsx`

**Requirements**:
- Display 3 stat cards: Total Orders, Total Spent, Member Since
- Responsive grid (3 columns on desktop, 1 column on mobile)
- Format currency (cents → dollars)
- Format date (ISO → "Member since Jan 2024")

**FOLLOW pattern**: `src/components/stats/StatCard.tsx:15-40` (card styling)

**Code Structure**:
```typescript
import { formatCurrency, formatMemberSince } from '@/lib/formatters';

interface DashboardStatsProps {
  stats: {
    totalOrders: number;
    totalSpent: number;  // in cents
    memberSince: string; // ISO date
  };
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        label="Total Orders"
        value={stats.totalOrders}
        icon={<ShoppingBagIcon />}
      />
      <StatCard
        label="Total Spent"
        value={formatCurrency(stats.totalSpent)}
        icon={<DollarSignIcon />}
      />
      <StatCard
        label="Member Since"
        value={formatMemberSince(stats.memberSince)}
        icon={<CalendarIcon />}
      />
    </div>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className="text-blue-600">{icon}</div>
      </div>
    </div>
  );
}
```

**VALIDATION**:
```bash
# Level 2: Unit Test
npm test -- DashboardStats.test.tsx
# Test: formats currency correctly (9900 → $99.00)
# Test: formats date correctly (2024-01-15 → "Member since Jan 2024")
# Test: renders 3 stat cards
```

**Acceptance Criteria**:
- [ ] 3 stat cards displayed
- [ ] Currency formatted with $ and decimals
- [ ] Date formatted human-readable
- [ ] Responsive grid (stacks on mobile)

---

### Task 3: Create Recent Orders Component

**File**: `src/components/dashboard/RecentOrders.tsx`

**Requirements**:
- Display last 5 orders
- Each order shows: Order ID, Date, Total, Status
- Status badge (colored based on status)
- "View All Orders" link at bottom
- Empty state if no orders

**REUSE**: `src/components/orders/OrderCard.tsx` (existing component)

**Code Structure**:
```typescript
import Link from 'next/link';
import { OrderCard } from '@/components/orders/OrderCard';

interface RecentOrdersProps {
  orders: Array<{
    id: string;
    createdAt: string;
    totalInCents: number;
    status: 'pending' | 'paid' | 'shipped' | 'delivered';
  }>;
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <ShoppingBagIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-lg font-medium text-gray-900">No orders yet</h3>
        <p className="mt-1 text-sm text-gray-500">
          Start shopping to see your orders here
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
        <Link
          href="/orders"
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          View All →
        </Link>
      </div>

      <div className="space-y-4">
        {orders.map(order => (
          <OrderCard key={order.id} order={order} compact />
        ))}
      </div>
    </div>
  );
}
```

**VALIDATION**:
```bash
# Level 2: Unit Test
npm test -- RecentOrders.test.tsx
# Test: shows empty state when no orders
# Test: renders OrderCard for each order
# Test: shows "View All" link
# Test: limits to 5 orders (if more provided)
```

**Acceptance Criteria**:
- [ ] Shows last 5 orders
- [ ] Empty state if no orders
- [ ] "View All Orders" link works
- [ ] Reuses existing OrderCard component

---

### Task 4: Create Recommendations Component

**File**: `src/components/dashboard/Recommendations.tsx`

**Requirements**:
- Display 3-4 product recommendations
- Horizontal scroll on mobile, grid on desktop
- Each product shows: Image, Name, Price, "View" button
- Lazy load images (performance)

**FOLLOW pattern**: `src/components/products/ProductGrid.tsx:20-60` (product display)

**Code Structure**:
```typescript
import Image from 'next/image';
import Link from 'next/link';
import { formatCurrency } from '@/lib/formatters';

interface RecommendationsProps {
  products: Array<{
    id: string;
    name: string;
    priceInCents: number;
    imageUrl: string;
  }>;
}

export function Recommendations({ products }: RecommendationsProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Recommended for You
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map(product => (
          <div
            key={product.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition"
          >
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={200}
              height={200}
              className="w-full h-48 object-cover rounded-lg"
              loading="lazy"
            />
            <h3 className="mt-2 font-medium text-gray-900">{product.name}</h3>
            <p className="text-lg font-bold text-blue-600 mt-1">
              {formatCurrency(product.priceInCents)}
            </p>
            <Link
              href={`/products/${product.id}`}
              className="mt-2 block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              View Product
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**VALIDATION**:
```bash
# Level 2: Unit Test
npm test -- Recommendations.test.tsx
# Test: renders correct number of products
# Test: formats prices correctly
# Test: images have loading="lazy"
# Test: links point to correct product pages
```

**Acceptance Criteria**:
- [ ] Shows 3-4 product recommendations
- [ ] Images lazy load
- [ ] Prices formatted correctly
- [ ] Links to product pages work
- [ ] Responsive (scrollable on mobile)

---

### Task 5: Create useDashboardData Hook

**File**: `src/hooks/useDashboardData.ts`

**Requirements**:
- Fetch data from `/api/dashboard/stats`
- Use React Query with 5-minute cache
- Handle loading and error states
- Type-safe response

**FOLLOW pattern**: `src/hooks/useUserData.ts:1-20` (React Query hook pattern)

**Code Structure**:
```typescript
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface DashboardData {
  user: {
    name: string;
  };
  stats: {
    totalOrders: number;
    totalSpent: number;
    memberSince: string;
  };
  recentOrders: Array<{
    id: string;
    createdAt: string;
    totalInCents: number;
    status: 'pending' | 'paid' | 'shipped' | 'delivered';
  }>;
  recommendations: Array<{
    id: string;
    name: string;
    priceInCents: number;
    imageUrl: string;
  }>;
}

export function useDashboardData() {
  return useQuery<DashboardData>({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await api.dashboard.getStats.query();
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    refetchOnWindowFocus: false,
  });
}
```

**VALIDATION**:
```bash
# Level 2: Unit Test
npm test -- useDashboardData.test.tsx
# Test: fetches data on mount
# Test: returns cached data within 5 minutes
# Test: handles fetch errors gracefully
```

**Acceptance Criteria**:
- [ ] Fetches data from API
- [ ] Caches for 5 minutes
- [ ] Type-safe
- [ ] Handles errors

---

### Task 6: Create Dashboard Skeleton Loader

**File**: `src/components/dashboard/DashboardSkeleton.tsx`

**Requirements**:
- Skeleton screens for stats, orders, recommendations
- Match layout of actual dashboard
- Animated shimmer effect

**FOLLOW pattern**: `src/components/SkeletonLoader.tsx:1-30` (shimmer animation)

**Code Structure**:
```typescript
export function DashboardSkeleton() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6 animate-pulse">
      {/* Header */}
      <div className="h-10 bg-gray-200 rounded w-1/3" />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-gray-200 rounded-lg h-32" />
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-gray-200 rounded-lg h-64" />

      {/* Recommendations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-gray-200 rounded-lg h-48" />
        ))}
      </div>
    </div>
  );
}
```

**VALIDATION**:
```bash
# Level 2: Visual Test
npm run dev
# Navigate to /dashboard while throttling network (Slow 3G)
# Should see skeleton before data loads
```

**Acceptance Criteria**:
- [ ] Skeleton matches dashboard layout
- [ ] Animated shimmer effect
- [ ] Shows while data loading

---

### Task 7: Add Error Handling

**File**: `src/components/dashboard/ErrorFallback.tsx` (reuse existing)

**Requirements**:
- Friendly error message
- "Try Again" button (refetches data)
- Link to support if persistent

**Code Structure**:
```typescript
export function ErrorFallback({ error, reset }: { error: Error, reset?: () => void }) {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <h2 className="text-xl font-bold text-red-900">Something went wrong</h2>
        <p className="mt-2 text-red-700">
          {error.message || 'Failed to load dashboard data'}
        </p>
        {reset && (
          <button
            onClick={reset}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Try Again
          </button>
        )}
        <p className="mt-4 text-sm text-red-600">
          If this persists, <a href="/support" className="underline">contact support</a>
        </p>
      </div>
    </div>
  );
}
```

**Acceptance Criteria**:
- [ ] Shows friendly error message
- [ ] "Try Again" refetches data
- [ ] Link to support visible

---

### Task 8: Add Tests

**Files**:
- `src/app/(authenticated)/dashboard/__tests__/page.test.tsx`
- `src/components/dashboard/__tests__/DashboardStats.test.tsx`
- `src/components/dashboard/__tests__/RecentOrders.test.tsx`
- `src/components/dashboard/__tests__/Recommendations.test.tsx`

**Test Coverage Requirements**: >90%

**Example Test**:
```typescript
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DashboardPage from '../page';
import { api } from '@/lib/api';

jest.mock('@/lib/api');

describe('DashboardPage', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
      },
    });
  });

  it('renders loading skeleton initially', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <DashboardPage />
      </QueryClientProvider>
    );

    expect(screen.getByTestId('dashboard-skeleton')).toBeInTheDocument();
  });

  it('renders dashboard data after loading', async () => {
    (api.dashboard.getStats.query as jest.Mock).mockResolvedValue({
      user: { name: 'John Doe' },
      stats: { totalOrders: 5, totalSpent: 50000, memberSince: '2024-01-01' },
      recentOrders: [],
      recommendations: [],
    });

    render(
      <QueryClientProvider client={queryClient}>
        <DashboardPage />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Welcome back, John Doe!')).toBeInTheDocument();
      expect(screen.getByText('5')).toBeInTheDocument(); // Total orders
      expect(screen.getByText('$500.00')).toBeInTheDocument(); // Total spent
    });
  });

  it('renders error state on fetch failure', async () => {
    (api.dashboard.getStats.query as jest.Mock).mockRejectedValue(
      new Error('Network error')
    );

    render(
      <QueryClientProvider client={queryClient}>
        <DashboardPage />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Something went wrong')).toBeInTheDocument();
      expect(screen.getByText('Try Again')).toBeInTheDocument();
    });
  });
});
```

**VALIDATION**:
```bash
# Level 2: Unit Tests
npm test -- src/app/\(authenticated\)/dashboard
# Expect: >90% coverage
```

---

## 4-Level Validation

### Level 1: Syntax & Style (<1 minute)

```bash
npx tsc --noEmit
npx eslint src/app/\(authenticated\)/dashboard/ src/components/dashboard/
npx prettier --check src/app/\(authenticated\)/dashboard/ src/components/dashboard/
```

**Expected**: 0 errors

---

### Level 2: Unit Tests (<5 minutes)

```bash
npm test -- src/app/\(authenticated\)/dashboard src/components/dashboard
npm run test:coverage -- src/app/\(authenticated\)/dashboard src/components/dashboard
```

**Expected**:
- All tests pass
- Coverage >90%

---

### Level 3: Integration Testing (<15 minutes)

```bash
# Start dev server
npm run dev

# Manual testing checklist
# 1. Navigate to /dashboard (after login)
# 2. Verify loading skeleton appears first
# 3. Verify data loads and displays correctly
# 4. Verify responsive on mobile (DevTools mobile view)
# 5. Verify "View All Orders" link works
# 6. Verify product recommendations link to product pages
# 7. Test error state (stop API server, refresh, should show error)
# 8. Test empty state (use account with no orders)

# Automated E2E test
npm run test:e2e -- dashboard.spec.ts
```

**Example E2E Test**:
```typescript
// tests/e2e/dashboard.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/login');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
  });

  test('displays user dashboard with stats', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Welcome back');
    await expect(page.locator('[data-testid="stat-total-orders"]')).toBeVisible();
    await expect(page.locator('[data-testid="stat-total-spent"]')).toBeVisible();
  });

  test('displays recent orders', async ({ page }) => {
    await expect(page.locator('text=Recent Orders')).toBeVisible();
    await expect(page.locator('[data-testid="order-card"]')).toHaveCount(5, { timeout: 5000 });
  });

  test('navigates to orders page', async ({ page }) => {
    await page.click('text=View All →');
    await page.waitForURL('/orders');
  });
});
```

**Expected**:
- All E2E tests pass
- Dashboard loads <2.5s (check Network tab)
- No console errors

---

### Level 4: Creative & Domain-Specific (<20 minutes)

#### Performance Testing

```bash
# Lighthouse audit
npx lighthouse http://localhost:3000/dashboard --view

# Expected scores:
# - Performance: >90
# - Accessibility: >95
# - Best Practices: >90
# - SEO: >90
```

#### Accessibility Testing

```bash
npm run test:a11y -- /dashboard

# Manual checks:
# - Tab navigation works (can navigate with keyboard only)
# - Screen reader announces content correctly
# - Color contrast meets WCAG AA (use DevTools)
# - Focus indicators visible
```

#### Load Testing

```bash
# Test with 100 concurrent users
npx artillery quick --count 100 --num 10 http://localhost:3000/dashboard

# Expected:
# - p95 response time <2.5s
# - 0% error rate
```

---

## Gotchas & Constraints

### Gotcha 1: Next.js App Router Server Components

**Issue**: Can't use `useQuery` in Server Components

**Solution**: Mark component as Client Component with `'use client'` directive

```typescript
// ❌ BAD (Server Component, can't use hooks)
export default function DashboardPage() {
  const { data } = useQuery(...);  // Error!
}

// ✅ GOOD (Client Component)
'use client';
export default function DashboardPage() {
  const { data } = useQuery(...);  // Works!
}
```

---

### Gotcha 2: React Query Hydration Warnings

**Issue**: Hydration warnings in development when using React Query DevTools

**Solution**: Only render DevTools in development

```typescript
{process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}
```

---

### Gotcha 3: Image Optimization

**Issue**: Next.js Image requires width/height or fill prop

**Solution**: Use fixed dimensions for product images

```typescript
// ❌ BAD
<Image src={product.imageUrl} alt={product.name} />

// ✅ GOOD
<Image
  src={product.imageUrl}
  alt={product.name}
  width={200}
  height={200}
  className="w-full h-48 object-cover"
/>
```

---

### Gotcha 4: Tailwind Class Purging

**Issue**: Dynamic class names get purged

**Solution**: Use full class names, not string concatenation

```typescript
// ❌ BAD (Tailwind purges dynamic classes)
const statusColor = status === 'delivered' ? 'green' : 'yellow';
<span className={`bg-${statusColor}-100 text-${statusColor}-800`} />

// ✅ GOOD (Full class names)
<span className={
  status === 'delivered'
    ? 'bg-green-100 text-green-800'
    : 'bg-yellow-100 text-yellow-800'
} />
```

---

## Success Criteria

### Functional Requirements

- [x] Dashboard page accessible at `/dashboard`
- [x] Shows user stats (orders, spent, member since)
- [x] Shows last 5 recent orders
- [x] Shows 3-4 product recommendations
- [x] Quick action buttons functional
- [x] Loading states (skeleton)
- [x] Error states (friendly messages)
- [x] Empty states (no orders)
- [x] Mobile responsive

### Non-Functional Requirements

- [x] Performance: FCP <2.5s, LCP <2.5s
- [x] Accessibility: WCAG AA compliant
- [x] Test coverage: >90%
- [x] No console errors
- [x] Works on Chrome, Firefox, Safari, Edge

### Business Metrics (Post-Launch)

- [ ] Track: Daily active users (expect +30%)
- [ ] Track: Support tickets about navigation (expect -40%)
- [ ] Track: Feature adoption from dashboard CTAs (expect +25%)

---

## Story Completion

**Definition of Done**:
- [x] All tasks completed
- [x] All 4 validation levels pass
- [x] Code reviewed and approved
- [x] QA tested on staging
- [x] Product owner accepts feature
- [x] Deployed to production
- [x] Monitoring confirms performance targets met

**Retrospective** (after launch):
```
/mem0 save Pattern: Dashboard implementation using React Query with 5-min cache
/mem0 save Gotcha: Next.js App Router requires 'use client' for React Query hooks
/mem0 save Success: Dashboard increased DAU by 32% (exceeded 30% target)
```

---

## Summary

**This story provides**:
- ✅ Complete user story with business value
- ✅ Comprehensive context (existing patterns, API endpoints, design system)
- ✅ 8 detailed tasks with code examples
- ✅ 4-level validation strategy
- ✅ Gotchas and solutions
- ✅ Success criteria (functional, non-functional, business metrics)

**Time Estimate**: 4-6 hours (experienced developer with provided context)

**Success Probability**: 85% one-pass implementation success if all context followed

**Next Steps**:
1. Review story with team (clarify any questions)
2. /dev execute tasks 1-8 sequentially
3. Validate at each level
4. /qa *review before merge
5. Deploy and monitor metrics

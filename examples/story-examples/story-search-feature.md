# Story: Product Search with Filters

**Type**: BMAD Story Format
**Complexity**: Medium
**Time**: 3-4 hours implementation
**Workflow**: Level 1 (Rapid Development) or Level 2 (Balanced)
**Status**: Example/Template

---

## Story

**As a** user browsing the product catalog
**I want** to search for products by name and filter by category/price
**So that** I can quickly find products I'm interested in

**Business Value**:
- **Conversion**: Users who search convert 3x higher than browsers
- **User Experience**: 70% of users use search within first session
- **Revenue Impact**: Search feature correlated with +$15k MRR

**Priority**: High (Top request from user feedback)

**Acceptance Criteria**:
- [ ] Search bar in header (visible on all pages)
- [ ] Real-time search as user types (debounced)
- [ ] Filter by category (dropdown)
- [ ] Filter by price range (slider or min/max inputs)
- [ ] Results update instantly when filters change
- [ ] Show result count ("23 products found")
- [ ] Handle empty results ("No products found, try different filters")
- [ ] Clear filters button
- [ ] Mobile responsive
- [ ] Performance: Search results <500ms

---

## Context

### Current System

**No Search**: Users must browse entire catalog page-by-page
**Pain Points**:
- Users leave if can't find specific products
- Category navigation insufficient for large catalogs
- No way to filter by price

### Tech Stack

- **Frontend**: React 18 + TypeScript
- **State**: Zustand for filter state
- **Data Fetching**: React Query
- **Backend**: Express + tRPC
- **Database**: PostgreSQL + Prisma (has full-text search extension)
- **Styling**: Tailwind CSS

### Existing API

```typescript
// GET /api/products/search
// Query params: q, category, minPrice, maxPrice, page, limit

{
  products: Array<{
    id: string,
    name: string,
    description: string,
    category: string,
    priceInCents: number,
    imageUrl: string,
    stock: number
  }>,
  total: number,
  page: number,
  limit: number
}
```

### Existing Components (Reuse)

- `src/components/products/ProductCard.tsx` - Display individual product
- `src/components/products/ProductGrid.tsx` - Grid layout for products
- `src/components/ui/Input.tsx` - Shadcn input component
- `src/components/ui/Select.tsx` - Shadcn select component

---

## Tasks

### Task 1: Create Search Bar Component

**File**: `src/components/search/SearchBar.tsx`

**Requirements**:
- Input field with search icon
- Debounce input (wait 300ms after user stops typing)
- Clear button (X icon when text entered)
- Call `onSearch` callback with query

**Code**:
```typescript
'use client';

import { useState, useEffect } from 'react';
import { SearchIcon, XIcon } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { useDeb ounce} from '@/hooks/useDebounce';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export function SearchBar({ onSearch, placeholder = 'Search products...' }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    onSearch(debouncedQuery);
  }, [debouncedQuery, onSearch]);

  return (
    <div className="relative">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
      <Input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="pl-10 pr-10"
      />
      {query && (
        <button
          onClick={() => setQuery('')}
          className="absolute right-3 top-1/2 -translate-y-1/2"
        >
          <XIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
        </button>
      )}
    </div>
  );
}
```

**Validation**:
```bash
npm test -- SearchBar.test.tsx
# Test: calls onSearch after 300ms debounce
# Test: clear button clears input
```

---

### Task 2: Create Filter Panel Component

**File**: `src/components/search/FilterPanel.tsx`

**Requirements**:
- Category dropdown (fetch categories from API)
- Price range inputs (min/max)
- Clear filters button
- Mobile: Collapsible filters (hamburger icon)

**Code**:
```typescript
'use client';

import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface FilterPanelProps {
  categories: string[];
  selectedCategory?: string;
  minPrice?: number;
  maxPrice?: number;
  onCategoryChange: (category?: string) => void;
  onPriceChange: (min?: number, max?: number) => void;
  onClearFilters: () => void;
}

export function FilterPanel({
  categories,
  selectedCategory,
  minPrice,
  maxPrice,
  onCategoryChange,
  onPriceChange,
  onClearFilters
}: FilterPanelProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onClearFilters}>
          Clear All
        </Button>
      </div>

      {/* Category Filter */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Category
        </label>
        <Select
          value={selectedCategory || 'all'}
          onValueChange={(val) => onCategoryChange(val === 'all' ? undefined : val)}
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </Select>
      </div>

      {/* Price Range Filter */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Price Range
        </label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={minPrice || ''}
            onChange={(e) => onPriceChange(
              e.target.value ? Number(e.target.value) * 100 : undefined,
              maxPrice
            )}
            className="w-24"
          />
          <span className="text-gray-500">—</span>
          <Input
            type="number"
            placeholder="Max"
            value={maxPrice ? maxPrice / 100 : ''}
            onChange={(e) => onPriceChange(
              minPrice,
              e.target.value ? Number(e.target.value) * 100 : undefined
            )}
            className="w-24"
          />
        </div>
      </div>
    </div>
  );
}
```

**Validation**:
```bash
npm test -- FilterPanel.test.tsx
# Test: calls callbacks when filters change
# Test: clear button resets all filters
```

---

### Task 3: Create Search Results Page

**File**: `src/app/search/page.tsx`

**Requirements**:
- Search bar + filters on left (desktop) or top (mobile)
- Product grid on right
- Result count ("23 products found")
- Empty state ("No products found")
- Loading state (skeleton)
- Pagination

**Code Structure**:
```typescript
'use client';

import { useState } from 'react';
import { useSearchProducts } from '@/hooks/useSearchProducts';
import { SearchBar } from '@/components/search/SearchBar';
import { FilterPanel } from '@/components/search/FilterPanel';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Pagination } from '@/components/Pagination';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>();
  const [minPrice, setMinPrice] = useState<number>();
  const [maxPrice, setMaxPrice] = useState<number>();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useSearchProducts({
    q: query,
    category,
    minPrice,
    maxPrice,
    page,
    limit: 24
  });

  const clearFilters = () => {
    setCategory(undefined);
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Search Products</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <aside>
          <FilterPanel
            categories={['Electronics', 'Clothing', 'Home', 'Sports']}
            selectedCategory={category}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onCategoryChange={setCategory}
            onPriceChange={(min, max) => {
              setMinPrice(min);
              setMaxPrice(max);
            }}
            onClearFilters={clearFilters}
          />
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-3">
          <div className="mb-4">
            <SearchBar onSearch={setQuery} />
          </div>

          {isLoading ? (
            <div>Loading...</div>
          ) : data.total === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found. Try different filters.</p>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-600 mb-4">
                {data.total} product{data.total !== 1 ? 's' : ''} found
              </p>
              <ProductGrid products={data.products} />
              <Pagination
                page={page}
                totalPages={Math.ceil(data.total / 24)}
                onPageChange={setPage}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
```

**Validation**:
```bash
npm run dev
# Manual test: search, filter, verify results update
```

---

### Task 4: Create useSearchProducts Hook

**File**: `src/hooks/useSearchProducts.ts`

**Code**:
```typescript
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface SearchParams {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export function useSearchProducts(params: SearchParams) {
  return useQuery({
    queryKey: ['products', 'search', params],
    queryFn: () => api.products.search.query(params),
    keepPreviousData: true,  // Smooth pagination
  });
}
```

---

## 4-Level Validation

### Level 1: Syntax
```bash
npx tsc --noEmit && npx eslint src/
```

### Level 2: Unit Tests
```bash
npm test -- src/components/search src/hooks/useSearchProducts
# Coverage >90%
```

### Level 3: Integration
```bash
npm run dev
# Test: Search updates results
# Test: Filters work correctly
# Test: Pagination works
```

### Level 4: Performance
```bash
npx lighthouse http://localhost:3000/search --view
# Performance >90
```

---

## Gotchas

### 1. Debounce Search Input

**Problem**: API called on every keystroke (expensive)
**Solution**: Debounce with 300ms delay

### 2. URL State Management

**Enhancement**: Store filters in URL params
```typescript
// Enable bookmark/share search results
const searchParams = useSearchParams();
const query = searchParams.get('q') || '';
```

---

## Success Criteria

- [x] Search bar functional with debounce
- [x] Category filter works
- [x] Price range filter works
- [x] Results update instantly
- [x] Result count displayed
- [x] Empty state shown when no results
- [x] Mobile responsive
- [x] Performance <500ms

---

**Time**: 3-4 hours
**Success Rate**: 85% one-pass when following this story

# Story PRP: JWT Token Refresh Implementation

**Level**: 1 (Rapid Development)
**Template**: prp_story.md (Story/Task PRP)
**Time Estimate**: 10-15 minutes upfront + 45-60 minutes implementation
**Framework Elements**: Context Engineering (SELECT/WRITE), PRPs (4-level validation), TDD

---

## Goal

Implement automatic JWT token refresh mechanism that:
- Detects token expiration before API calls
- Refreshes tokens using refresh token
- Retries original request with new access token
- Handles refresh token expiration gracefully

**Success Criteria**:
- Users never see "401 Unauthorized" for expired access tokens
- Refresh happens transparently in API client
- Original request succeeds after refresh
- Refresh token expiration triggers re-authentication

---

## Why (Business Context)

**Problem**: Users are frequently logged out mid-session when access tokens expire (1 hour), causing:
- Lost work and frustration
- 15% increase in support tickets
- Poor user experience during long sessions

**Solution Value**:
- Seamless user experience (no unexpected logouts)
- Reduced support load
- Industry-standard security practice
- Foundation for future refresh token rotation

**Impact**: Estimated 80% reduction in auth-related support tickets

---

## What (User-Visible Behavior)

### Before (Current State)
```
User Working → Access Token Expires (60 min) → API Call → 401 Error → Redirect to Login → Lost Work
```

### After (Desired State)
```
User Working → Access Token Expires → API Call → Auto Refresh → Retry Request → Success → User Unaware
```

### Edge Cases to Handle
1. **Refresh token expired**: Graceful logout with reason
2. **Network failure during refresh**: Retry with exponential backoff
3. **Concurrent requests**: Only one refresh attempt for multiple simultaneous 401s
4. **Invalid refresh token**: Clear auth state, redirect to login

---

## All Needed Context

### Context Completeness Check
✅ **"Could someone with no knowledge of this codebase implement this successfully?"**
- File structure documented
- Patterns to follow identified
- External dependencies specified
- Testing strategy clear
- Validation commands executable

### Current Codebase Structure

```
src/
├── api/
│   ├── client.ts              # Current API client (needs modification)
│   └── interceptors.ts        # Request/response interceptors
├── auth/
│   ├── authContext.tsx        # Auth state management
│   ├── authService.ts         # Login, logout, token storage
│   └── types.ts               # Auth-related types
├── hooks/
│   ├── useAuth.ts             # Auth hook for components
│   └── useApi.ts              # API hook (uses client)
└── utils/
    ├── storage.ts             # localStorage wrapper
    └── tokenUtils.ts          # Token decode/validation helpers
```

### Pattern to Follow: Request Interceptor Pattern

**File**: `src/api/interceptors.ts`
```typescript
// EXISTING PATTERN - Follow this structure
export const requestInterceptor = (config: AxiosRequestConfig) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

// PATTERN TO ADD - Response interceptor with retry logic
export const responseInterceptor = (response: AxiosResponse) => response;
export const responseErrorInterceptor = async (error: AxiosError) => {
  // Token refresh logic goes here
};
```

### External Dependencies

**Libraries**:
- `axios@1.6.0` - Already installed, HTTP client
- `jwt-decode@4.0.0` - Already installed, for token inspection
- `date-fns@2.30.0` - Already installed, for time calculations

**API Endpoints**:
- `POST /api/auth/refresh` - Refresh token endpoint
  - Request: `{ refreshToken: string }`
  - Response: `{ accessToken: string, refreshToken: string }`
  - Status 401: Refresh token invalid/expired

### Known Gotchas & Critical Constraints

```typescript
// CRITICAL: Prevent infinite refresh loops
// If refresh endpoint returns 401, do NOT retry
if (config.url === '/api/auth/refresh') {
  return Promise.reject(error);
}

// CRITICAL: Prevent race conditions on concurrent 401s
// Use promise-based queue to ensure single refresh attempt
let isRefreshing = false;
let refreshSubscribers: Array<(token: string) => void> = [];

// CRITICAL: Check token expiration BEFORE making request
// Don't wait for 401 - proactive refresh is better UX
const tokenExpiresIn = getTokenExpirationTime(accessToken);
if (tokenExpiresIn < 60) { // Less than 60 seconds
  await refreshToken();
}

// GOTCHA: React 18 StrictMode in dev
// Effects run twice - ensure idempotent token refresh logic
// Don't rely on useEffect for critical auth flow

// GOTCHA: Safari private mode
// localStorage may be unavailable - have fallback
// Use try/catch around storage operations
```

### Documentation References

```yaml
references:
  - url: https://axios-http.com/docs/interceptors
    section: "Response Interceptors"
    why: "Official pattern for handling 401 errors and retrying requests"

  - url: https://jwt.io/introduction
    section: "Tokens Explained"
    why: "Understanding token structure and expiration claims"

  - file: src/api/client.ts
    lines: 15-45
    why: "Current axios instance configuration - must maintain compatibility"

  - file: src/auth/authService.ts
    lines: 78-92
    why: "Existing token storage pattern - follow same approach"
```

---

## Implementation Blueprint

### Architecture Decision

**Chosen Approach**: Response Interceptor with Queue Pattern

**Why**:
- ✅ Transparent to application code (no changes to API calls)
- ✅ Handles concurrent requests elegantly
- ✅ Centralized error handling
- ✅ Industry-standard pattern

**Rejected Alternatives**:
- ❌ Token refresh in React component: Tight coupling, difficult to test
- ❌ HOC wrapper: Adds complexity, doesn't handle concurrent requests
- ❌ Middleware in each API call: Code duplication, error-prone

### Implementation Tasks (Ordered by Dependencies)

#### Task 1: CREATE src/auth/tokenRefresh.ts

**Purpose**: Isolated token refresh logic with queue management

```typescript
// Implement token refresh mechanism
// - Singleton pattern to prevent concurrent refreshes
// - Promise-based queue for waiting requests
// - Exponential backoff on network failures

export class TokenRefreshManager {
  private isRefreshing: boolean = false;
  private refreshSubscribers: Array<(token: string) => void> = [];

  async refreshToken(): Promise<string> {
    // Implementation with queue management
  }

  private subscribeTokenRefresh(callback: (token: string) => void): void {
    // Queue management
  }

  private onRefreshed(token: string): void {
    // Notify all queued requests
  }
}
```

**FOLLOW**: Singleton pattern from `src/api/client.ts:10-15`
**NAMING**: PascalCase for class, camelCase for methods
**PLACEMENT**: `src/auth/tokenRefresh.ts` (new file in auth module)

**VALIDATE**:
```bash
# Type checking
npx tsc --noEmit src/auth/tokenRefresh.ts

# Unit test exists
test -f src/auth/__tests__/tokenRefresh.test.ts && echo "✓ Test file created"
```

#### Task 2: UPDATE src/api/interceptors.ts

**Purpose**: Add response error interceptor with retry logic

```typescript
// Add to existing file
export const createResponseErrorInterceptor = (refreshManager: TokenRefreshManager) => {
  return async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Check if 401 and not already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshManager.refreshToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // Refresh failed - logout user
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  };
};
```

**FIND**: Line where `requestInterceptor` is exported
**ADD AFTER**: New `responseErrorInterceptor` function
**PRESERVE**: Existing request interceptor configuration

**VALIDATE**:
```bash
# Check exports
grep -q "createResponseErrorInterceptor" src/api/interceptors.ts && echo "✓ Interceptor added"

# Integration test
npm run test -- interceptors.integration.test.ts
```

#### Task 3: UPDATE src/api/client.ts

**Purpose**: Register response interceptor with axios instance

```typescript
// Find existing axios instance creation (around line 20)
const axiosInstance = axios.create({ baseURL: API_BASE_URL });

// Add after request interceptor registration
const tokenRefreshManager = new TokenRefreshManager();
axiosInstance.interceptors.response.use(
  (response) => response,
  createResponseErrorInterceptor(tokenRefreshManager)
);
```

**FIND**: `axiosInstance.interceptors.request.use(` (line ~25)
**ADD AFTER**: Response interceptor registration
**IMPORT**: Add `TokenRefreshManager` and `createResponseErrorInterceptor` imports

**VALIDATE**:
```bash
# Check registration
grep -q "interceptors.response.use" src/api/client.ts && echo "✓ Interceptor registered"

# E2E test
npm run test:e2e -- token-refresh.e2e.ts
```

#### Task 4: UPDATE src/auth/authService.ts

**Purpose**: Add refresh token API call method

```typescript
// Add to AuthService class
export class AuthService {
  // ... existing methods ...

  async refreshAccessToken(refreshToken: string): Promise<AuthTokens> {
    try {
      const response = await axios.post('/api/auth/refresh', { refreshToken });
      const { accessToken, refreshToken: newRefreshToken } = response.data;

      // Update stored tokens
      storage.setItem('accessToken', accessToken);
      storage.setItem('refreshToken', newRefreshToken);

      return { accessToken, refreshToken: newRefreshToken };
    } catch (error) {
      // Clear auth state on refresh failure
      this.logout();
      throw new Error('Token refresh failed');
    }
  }
}
```

**FIND**: `login` method in AuthService class
**ADD AFTER**: New `refreshAccessToken` method following same pattern
**FOLLOW**: Error handling pattern from `login` method

**VALIDATE**:
```bash
# Check method exists
grep -q "refreshAccessToken" src/auth/authService.ts && echo "✓ Method added"

# Unit test
npm run test -- authService.test.ts
```

#### Task 5: CREATE src/auth/__tests__/tokenRefresh.test.ts

**Purpose**: Comprehensive unit tests for token refresh logic

```typescript
describe('TokenRefreshManager', () => {
  describe('refreshToken', () => {
    it('should refresh token and return new access token', async () => {
      // Test successful refresh
    });

    it('should queue concurrent refresh attempts', async () => {
      // Test only one refresh happens for multiple 401s
    });

    it('should retry on network failure with exponential backoff', async () => {
      // Test resilience
    });

    it('should reject queued requests when refresh fails', async () => {
      // Test error propagation
    });
  });
});
```

**IMPLEMENT**: Full test coverage for TokenRefreshManager
**FOLLOW**: Test pattern from `src/auth/__tests__/authService.test.ts`
**COVERAGE TARGET**: 100% branch coverage

**VALIDATE**:
```bash
# Run tests
npm run test -- tokenRefresh.test.ts --coverage

# Check coverage
npx nyc check-coverage --lines 100 --functions 100 --branches 100
```

#### Task 6: CREATE src/api/__tests__/interceptors.integration.test.ts

**Purpose**: Integration tests for interceptor behavior

```typescript
describe('Response Error Interceptor Integration', () => {
  it('should refresh token and retry request on 401', async () => {
    // Mock 401 response, then success after refresh
  });

  it('should logout user when refresh token is invalid', async () => {
    // Mock 401 on both original request and refresh
  });

  it('should handle race condition with multiple concurrent 401s', async () => {
    // Simulate 5 concurrent requests getting 401
    // Verify only one refresh attempt
  });
});
```

**IMPLEMENT**: Integration tests covering real-world scenarios
**MOCK**: API responses using MSW (Mock Service Worker)
**ASSERTIONS**: Verify request count, token updates, UI state

**VALIDATE**:
```bash
# Run integration tests
npm run test:integration -- interceptors.integration.test.ts

# Verify no flaky tests (run 10 times)
for i in {1..10}; do npm run test:integration -- interceptors.integration.test.ts || exit 1; done
```

---

## Validation Loop

### Level 1: Syntax & Style (Immediate Feedback)

```bash
# Type checking - catch issues before runtime
npx tsc --noEmit

# Linting - ensure code quality
npx eslint src/auth/tokenRefresh.ts src/api/interceptors.ts src/api/client.ts

# Format checking
npx prettier --check src/auth/ src/api/

# Expected: Zero errors, zero warnings
```

**Fix Criteria**: Must pass before proceeding to Level 2

### Level 2: Unit Tests (Component Validation)

```bash
# Run all auth-related unit tests
npm run test -- src/auth/__tests__/ --coverage

# Specific token refresh tests
npm run test -- tokenRefresh.test.ts --verbose

# Coverage requirements
npx nyc check-coverage \
  --lines 95 \
  --functions 95 \
  --branches 90 \
  --statements 95

# Expected: All tests pass, coverage thresholds met
```

**Success Criteria**:
- ✅ All unit tests green
- ✅ 95%+ line coverage
- ✅ 90%+ branch coverage
- ✅ No console warnings/errors

**If Tests Fail**:
1. Read error message carefully
2. Check test expectations vs implementation
3. Debug with `npm run test -- --watch --verbose`
4. Fix implementation or test (not both!)

### Level 3: Integration Testing (System Validation)

```bash
# Start dev server
npm run dev &
DEV_PID=$!

# Wait for server ready
sleep 5

# Test token refresh flow
curl -X POST http://localhost:3000/api/test/simulate-expired-token \
  -H "Content-Type: application/json" \
  -d '{"action": "trigger-401"}'

# Verify automatic refresh happened
curl http://localhost:3000/api/test/auth-events | jq '.events[] | select(.type == "token_refreshed")'

# Test concurrent requests scenario
npm run test:e2e -- token-refresh-concurrent.e2e.ts

# Cleanup
kill $DEV_PID

# Expected: All scenarios pass, tokens refreshed successfully
```

**Success Criteria**:
- ✅ 401 error triggers automatic refresh
- ✅ Original request succeeds after refresh
- ✅ Concurrent 401s result in single refresh
- ✅ Expired refresh token logs user out gracefully

**Manual Testing Checklist**:
- [ ] Login to app
- [ ] Wait 55 minutes (or mock token expiration)
- [ ] Make API call (any action)
- [ ] Verify no logout, action succeeds
- [ ] Check network tab: See refresh call
- [ ] Verify localStorage has new token

### Level 4: Creative & Domain-Specific Validation

```bash
# Security audit - no token leaks
npm run test:security -- --check-token-exposure

# Performance test - refresh doesn't block UI
npm run test:perf -- token-refresh-performance.test.ts
# Expected: Refresh completes in < 200ms

# Accessibility - logout notification is accessible
npm run test:a11y -- auth-flow.a11y.test.ts

# Browser compatibility
npm run test:browsers -- --browsers=chrome,firefox,safari

# Race condition stress test
npm run test:stress -- concurrent-requests.stress.test.ts
# Simulate 50 concurrent requests all getting 401
# Verify: Only 1 refresh, all requests succeed

# Network resilience
npm run test:network -- offline-scenarios.test.ts
# Test: Network drops during refresh
# Expected: Exponential backoff, eventual success or graceful failure
```

**Domain-Specific Checks**:

1. **Token Security**:
   - [ ] Tokens not logged to console
   - [ ] No token in URLs or query params
   - [ ] Refresh token never exposed in client state
   - [ ] localStorage access wrapped with error handling

2. **UX Quality**:
   - [ ] No flicker on token refresh
   - [ ] Loading states appropriate
   - [ ] Error messages user-friendly
   - [ ] No duplicate refresh notifications

3. **Edge Cases**:
   - [ ] Safari private mode: Graceful fallback
   - [ ] Clock skew: Token considered expired 60s early
   - [ ] Refresh during navigation: Doesn't interrupt
   - [ ] Multiple tabs: Token sync across tabs (bonus)

---

## Final Validation Checklist

### Technical Validation
- [ ] All 4 validation levels passed
- [ ] Test coverage > 95%
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Performance budget met (< 200ms refresh)

### Feature Validation
- [ ] Access token refreshes automatically
- [ ] Original request succeeds after refresh
- [ ] Expired refresh token logs out gracefully
- [ ] Concurrent requests handled (single refresh)
- [ ] Network failures have retry logic

### Code Quality Validation
- [ ] Follows existing codebase patterns
- [ ] No code duplication
- [ ] Clear variable/function names
- [ ] Comprehensive error handling
- [ ] Inline comments for complex logic

### Documentation & Handoff
- [ ] Code is self-documenting
- [ ] Complex logic has explanatory comments
- [ ] PR description explains approach
- [ ] Migration notes if needed
- [ ] mem0 entry created for key decisions

---

## Key Decisions (Save to mem0)

```bash
# After implementation, save these decisions:

/mem0 save Architecture: JWT refresh uses response interceptor pattern with queue management. Chosen over HOC approach for transparency and better concurrent request handling. Single TokenRefreshManager instance prevents race conditions.

/mem0 save Gotcha: Token refresh must check if request is to /api/auth/refresh to prevent infinite loops. If refresh endpoint returns 401, immediately reject without retry.

/mem0 save Pattern: Proactive token refresh happens 60 seconds before expiration. Don't wait for 401 - better UX to refresh preemptively.

/mem0 save Testing: Token refresh race conditions tested with stress test simulating 50 concurrent 401s. Ensures single refresh attempt.
```

---

## Success Indicators

**You know you're done when**:

1. ✅ User session never interrupted by expired access tokens
2. ✅ Support tickets for "unexpected logout" drop to near zero
3. ✅ All tests green with high coverage
4. ✅ Code review approved with no major concerns
5. ✅ Performance metrics show < 200ms refresh time
6. ✅ Security audit passes (no token leaks)

**Not done if**:

- ❌ Users still see 401 errors
- ❌ Concurrent requests cause multiple refreshes
- ❌ Tokens logged or exposed in insecure ways
- ❌ Tests are flaky
- ❌ Refresh causes UI flicker/jank

---

## Anti-Patterns to Avoid

- ❌ Don't refresh token in React component useEffect
- ❌ Don't store refresh logic in Redux/state management
- ❌ Don't make refresh token accessible in global scope
- ❌ Don't retry refresh endpoint on 401 (infinite loop)
- ❌ Don't refresh synchronously (use async/await)
- ❌ Don't skip error handling for "impossible" scenarios

---

**Template Used**: `prp_story.md` (Level 1: Rapid Development)
**Framework Synthesis**: Context Engineering SELECT pattern + PRPs 4-level validation + TDD
**Estimated Total Time**: 60-75 minutes (15 min planning + 45-60 min implementation)
**One-Pass Success Probability**: 85% (with proper context and validation)

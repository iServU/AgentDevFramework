# Specification: REST API v2 Redesign

**Type**: Formal Specification (Spec-Kit Style)
**Complexity**: High
**Time**: 2 hours planning + 2 weeks implementation (team of 3)
**Workflow**: Level 2 (Specification-Driven) or Level 3 (Comprehensive)
**Status**: Example/Template

---

## Executive Summary

Redesign REST API from v1 (ad-hoc routes) to v2 (RESTful, versioned, standardized) to support mobile app launch and third-party integrations.

**Business Value**:
- **Mobile App Launch**: Blocker for Q2 mobile app release
- **Third-Party Integrations**: Enable partner integrations (projected +$50k MRR)
- **Developer Experience**: Reduce integration time from 2 weeks → 2 days
- **Technical Debt**: Eliminate inconsistent v1 patterns

**Success Criteria**:
- [ ] All v1 endpoints have v2 equivalents
- [ ] API documentation generated automatically
- [ ] <100ms p95 latency (same as v1)
- [ ] Backward compatibility maintained (v1 still works)
- [ ] Mobile team unblocked

---

## Constitutional Compliance

This specification adheres to all 9 constitutional principles:

- [x] **Article 1**: Specification-first (this document)
- [x] **Article 2**: Test-first (TDD approach, tests before implementation)
- [x] **Article 3**: Simplicity (REST over GraphQL, standard patterns)
- [x] **Article 4**: Validation gates (4-level validation defined)
- [x] **Article 5**: Context preservation (ADR and patterns saved to mem0)
- [x] **Article 6**: Autonomous execution (comprehensive context provided)
- [x] **Article 7**: Quality non-negotiable (performance SLAs defined)
- [x] **Article 8**: Security-first (auth, rate limiting, input validation)
- [x] **Article 9**: Continuous learning (retrospective and gotchas documented)

---

## Part 1: Context & Requirements

### 1.1 Current State (v1 API)

**Pain Points**:
```
❌ Inconsistent response formats
GET /user/profile  → { user: { ... } }
GET /products      → { data: [...] }
GET /orders        → [...]  // No wrapper

❌ Inconsistent error handling
POST /login  → 400 { error: "Invalid credentials" }
POST /signup → 400 { message: "Email taken" }
POST /checkout → 400 "Payment failed"  // Plain string

❌ No versioning
Routes: /api/users, /api/products
Breaking changes break all clients

❌ No pagination standardization
GET /products?page=1&limit=20
GET /orders?offset=0&count=10
GET /users?skip=0&take=20

❌ No rate limiting
Any client can DOS the API

❌ Manual API documentation
Swagger docs manually maintained, often stale
```

**What Works Well** (Keep):
- ✅ JWT authentication (solid, well-tested)
- ✅ Middleware architecture (easy to extend)
- ✅ Performance (<100ms p95)
- ✅ Error logging (Sentry integration)

### 1.2 Target State (v2 API)

**Goals**:
```
✅ Consistent response format
All endpoints return:
{
  data: T,           // Success payload
  meta?: {...},      // Pagination, counts, etc.
  links?: {...}      // HATEOAS links
}

Or errors:
{
  error: {
    code: string,    // Machine-readable
    message: string, // Human-readable
    details?: any    // Validation errors, etc.
  }
}

✅ Versioned routes
/api/v2/users
/api/v2/products
/api/v1/... still works (deprecation timeline)

✅ Standardized pagination
All list endpoints:
?page=1&limit=20 (cursor-based for large datasets)
meta: { page, limit, total, hasMore }

✅ Rate limiting
- Anonymous: 100 req/hour
- Authenticated: 1000 req/hour
- Premium: 10000 req/hour

✅ Auto-generated documentation
OpenAPI 3.0 spec generated from code
Hosted at /api/v2/docs
```

### 1.3 Scope

**In Scope**:
- ✅ v2 API design and implementation
- ✅ All v1 routes migrated to v2
- ✅ Response format standardization
- ✅ Error handling standardization
- ✅ Pagination standardization
- ✅ Rate limiting implementation
- ✅ OpenAPI documentation generation
- ✅ v1 backward compatibility (for 6 months)
- ✅ Migration guide for clients

**Out of Scope**:
- ❌ GraphQL (revisit in Q4 if needed)
- ❌ WebSockets (separate project)
- ❌ API analytics dashboard (future)
- ❌ API monetization (future)
- ❌ Deprecating v1 (happens in 6 months)

### 1.4 Non-Functional Requirements

**Performance**:
- p95 latency: <100ms (same as v1)
- p99 latency: <500ms
- Throughput: 1000 req/s per instance

**Reliability**:
- Uptime: 99.9% (same as current)
- Error rate: <0.1%

**Security**:
- JWT authentication (existing)
- Rate limiting (new)
- Input validation (enhanced with Zod)
- SQL injection prevention (Prisma ORM)
- XSS prevention (sanitization)

**Scalability**:
- Horizontal scaling (stateless)
- Database connection pooling
- Redis for rate limiting

---

## Part 2: Design

### 2.1 API Design Principles

1. **RESTful Routes**: Use HTTP verbs correctly (GET, POST, PUT, DELETE)
2. **Resource-Oriented**: URLs represent resources, not actions
3. **Stateless**: No server-side sessions (JWT tokens)
4. **Cacheable**: Appropriate cache headers
5. **Versioned**: `/api/v2/` prefix
6. **Consistent**: Same patterns across all endpoints

### 2.2 Route Structure

```
/api/v2/[resource]/[id?]/[subresource?]/[subresource-id?]
```

**Examples**:
```
GET    /api/v2/users                 → List users
GET    /api/v2/users/:id             → Get user
POST   /api/v2/users                 → Create user
PUT    /api/v2/users/:id             → Update user
DELETE /api/v2/users/:id             → Delete user

GET    /api/v2/users/:id/orders      → User's orders
GET    /api/v2/orders/:id            → Get order
GET    /api/v2/orders/:id/items      → Order items

GET    /api/v2/products              → List products
GET    /api/v2/products/:id          → Get product
GET    /api/v2/products/:id/reviews  → Product reviews
```

### 2.3 Request/Response Format

#### Success Response

```typescript
// GET /api/v2/products?page=1&limit=20

{
  "data": [
    {
      "id": "prod_123",
      "name": "Laptop",
      "priceInCents": 99900,
      "stock": 15,
      "createdAt": "2024-01-15T10:30:00Z"
    },
    // ... more products
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "hasMore": true
  },
  "links": {
    "self": "/api/v2/products?page=1&limit=20",
    "next": "/api/v2/products?page=2&limit=20",
    "prev": null,
    "first": "/api/v2/products?page=1&limit=20",
    "last": "/api/v2/products?page=8&limit=20"
  }
}
```

#### Error Response

```typescript
// POST /api/v2/users (validation error)

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "email": "Invalid email format",
      "password": "Must be at least 8 characters"
    }
  }
}

// GET /api/v2/products/invalid-id (not found)

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Product not found",
    "details": {
      "resource": "product",
      "id": "invalid-id"
    }
  }
}

// GET /api/v2/orders/123 (unauthorized)

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication required",
    "details": {
      "hint": "Include 'Authorization: Bearer <token>' header"
    }
  }
}

// POST /api/v2/orders (rate limited)

{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests",
    "details": {
      "limit": 1000,
      "remaining": 0,
      "resetAt": "2024-01-15T11:00:00Z"
    }
  }
}
```

### 2.4 Pagination

**Offset-based** (for small datasets, <10k records):
```
GET /api/v2/products?page=1&limit=20

Response includes:
meta: {
  page: 1,
  limit: 20,
  total: 150,
  hasMore: true
}
```

**Cursor-based** (for large datasets, >10k records):
```
GET /api/v2/orders?limit=20&cursor=order_xyz

Response includes:
meta: {
  limit: 20,
  nextCursor: "order_abc",
  hasMore: true
}
```

### 2.5 Filtering and Sorting

**Filtering**:
```
GET /api/v2/products?category=electronics&minPrice=100&maxPrice=500
GET /api/v2/orders?status=pending&userId=user_123
```

**Sorting**:
```
GET /api/v2/products?sortBy=price&sortOrder=asc
GET /api/v2/products?sortBy=createdAt&sortOrder=desc
```

**Search**:
```
GET /api/v2/products?q=laptop
```

### 2.6 Rate Limiting

**Implementation**: Redis-based sliding window

**Headers** (included in all responses):
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 995
X-RateLimit-Reset: 1704974400  // Unix timestamp
```

**Rate Limit Response** (429):
```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests",
    "details": {
      "limit": 1000,
      "remaining": 0,
      "resetAt": "2024-01-15T11:00:00Z",
      "retryAfter": 300  // Seconds
    }
  }
}
```

**Tiers**:
- Anonymous: 100 req/hour (by IP)
- Authenticated: 1000 req/hour (by user ID)
- Premium: 10000 req/hour (by user ID)

### 2.7 Authentication

**Method**: JWT (existing, unchanged)

**Header**:
```
Authorization: Bearer <jwt_token>
```

**Token Payload**:
```typescript
{
  userId: string,
  email: string,
  role: 'user' | 'admin',
  tier: 'free' | 'premium',
  iat: number,  // Issued at
  exp: number   // Expires at
}
```

**Token Refresh**: Use existing `/api/v1/auth/refresh` (migrate to v2 later)

### 2.8 Error Codes

```typescript
enum ApiErrorCode {
  // Client Errors (4xx)
  BAD_REQUEST = 'BAD_REQUEST',                  // 400
  UNAUTHORIZED = 'UNAUTHORIZED',                // 401
  FORBIDDEN = 'FORBIDDEN',                      // 403
  NOT_FOUND = 'NOT_FOUND',                      // 404
  VALIDATION_ERROR = 'VALIDATION_ERROR',        // 422
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',  // 429

  // Server Errors (5xx)
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',  // 500
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',      // 503
}
```

### 2.9 OpenAPI Documentation

**Auto-generated from code** using `express-openapi-validator` or similar.

**Hosted at**: `GET /api/v2/docs` (Swagger UI)

**Specification**: `GET /api/v2/openapi.json`

**Example Endpoint Documentation**:
```yaml
/api/v2/products:
  get:
    summary: List products
    tags: [Products]
    parameters:
      - name: page
        in: query
        schema:
          type: integer
          default: 1
      - name: limit
        in: query
        schema:
          type: integer
          default: 20
          maximum: 100
      - name: category
        in: query
        schema:
          type: string
    responses:
      200:
        description: Success
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ProductListResponse'
```

---

## Part 3: Implementation Plan

### 3.1 Architecture

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │ HTTP Request
       ▼
┌─────────────────────────────────┐
│      Express Middleware Stack    │
│                                  │
│  1. CORS                         │
│  2. Rate Limiter (Redis)         │
│  3. JWT Authentication           │
│  4. Request Validation (Zod)     │
│  5. OpenAPI Validator            │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────────────────────────┐
│      Route Handlers (v2)         │
│                                  │
│  - /api/v2/users                 │
│  - /api/v2/products              │
│  - /api/v2/orders                │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────────────────────────┐
│      Business Logic Layer        │
│                                  │
│  - Validation                    │
│  - Authorization                 │
│  - Business Rules                │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────────────────────────┐
│      Data Access Layer           │
│                                  │
│  - Prisma ORM                    │
│  - Database (PostgreSQL)         │
└─────────────────────────────────┘
```

### 3.2 File Structure

```
src/
├── v2/
│   ├── middleware/
│   │   ├── rateLimiter.ts       # Redis-based rate limiting
│   │   ├── authenticate.ts      # JWT validation (reuse v1)
│   │   ├── validate.ts          # Zod validation
│   │   └── errorHandler.ts      # Centralized error handling
│   ├── routes/
│   │   ├── users/
│   │   │   ├── list.ts          # GET /api/v2/users
│   │   │   ├── get.ts           # GET /api/v2/users/:id
│   │   │   ├── create.ts        # POST /api/v2/users
│   │   │   ├── update.ts        # PUT /api/v2/users/:id
│   │   │   ├── delete.ts        # DELETE /api/v2/users/:id
│   │   │   └── router.ts        # User routes
│   │   ├── products/
│   │   │   └── ...
│   │   └── orders/
│   │       └── ...
│   ├── schemas/
│   │   ├── user.ts              # Zod schemas for user routes
│   │   ├── product.ts           # Zod schemas for product routes
│   │   └── common.ts            # Shared schemas (pagination, etc.)
│   ├── types/
│   │   ├── responses.ts         # Response type definitions
│   │   └── errors.ts            # Error type definitions
│   ├── utils/
│   │   ├── pagination.ts        # Pagination helpers
│   │   ├── response.ts          # Response formatting
│   │   └── errors.ts            # Error creation helpers
│   └── router.ts                # Main v2 router
├── v1/
│   └── ...                       # Existing v1 code (unchanged)
└── server.ts                     # App entry (mount v1 and v2)
```

### 3.3 Implementation Phases

#### Phase 1: Foundation (Week 1)

**Goal**: Core infrastructure for v2

**Tasks**:
1. Create v2 directory structure
2. Implement response/error formatters
3. Implement rate limiter middleware
4. Implement validation middleware
5. Set up OpenAPI generation
6. Write foundation tests

**Deliverables**:
- [ ] v2 middleware stack functional
- [ ] Response format utilities
- [ ] Rate limiting working (with Redis)
- [ ] OpenAPI spec generated

**Validation**:
```bash
# Level 1: Syntax & Style
npm run lint && npm run type-check

# Level 2: Unit Tests
npm test -- src/v2/middleware/
npm test -- src/v2/utils/
# Expect: >95% coverage

# Level 3: Integration
npm run test:integration -- rate-limiter.test.ts
# Test rate limiting with actual Redis
```

#### Phase 2: Core Resources (Week 1-2)

**Goal**: Migrate core resources (users, products, orders)

**Tasks**:
1. Implement `/api/v2/users` endpoints
2. Implement `/api/v2/products` endpoints
3. Implement `/api/v2/orders` endpoints
4. Write comprehensive tests for each
5. Generate OpenAPI docs for each

**Deliverables**:
- [ ] All v1 endpoints have v2 equivalents
- [ ] Consistent response format
- [ ] Pagination implemented
- [ ] Filtering and sorting working

**Validation**:
```bash
# Level 1: Syntax & Style
npm run lint && npm run type-check

# Level 2: Unit Tests
npm test -- src/v2/routes/
# Expect: >90% coverage

# Level 3: Integration
npm run test:integration -- v2-api.test.ts
# Test actual HTTP requests

# Level 4: Performance
npm run test:perf -- v2-api-performance.test.ts
# Verify <100ms p95 latency
```

#### Phase 3: Documentation & Client Migration (Week 2)

**Goal**: Documentation and migration guides

**Tasks**:
1. Finalize OpenAPI documentation
2. Write migration guide for clients
3. Create SDK examples (curl, JavaScript, Python)
4. Update Swagger UI styling
5. Write deprecation timeline for v1

**Deliverables**:
- [ ] `/api/v2/docs` live with Swagger UI
- [ ] Migration guide published
- [ ] SDK examples documented
- [ ] Deprecation plan announced

**Validation**:
```bash
# Level 4: Documentation
# Manual review:
# - Visit /api/v2/docs
# - Test each endpoint in Swagger UI
# - Verify examples work
# - Check migration guide completeness
```

### 3.4 Testing Strategy

#### Unit Tests

**Coverage**: >90% for all v2 code

**Example**:
```typescript
// src/v2/utils/response.test.ts

describe('formatSuccessResponse', () => {
  it('should format data response', () => {
    const result = formatSuccessResponse({ id: 1, name: 'Test' });

    expect(result).toEqual({
      data: { id: 1, name: 'Test' }
    });
  });

  it('should format list response with pagination', () => {
    const result = formatListResponse(
      [{ id: 1 }, { id: 2 }],
      { page: 1, limit: 20, total: 50 }
    );

    expect(result).toEqual({
      data: [{ id: 1 }, { id: 2 }],
      meta: {
        page: 1,
        limit: 20,
        total: 50,
        hasMore: true
      },
      links: expect.any(Object)
    });
  });
});
```

#### Integration Tests

**Coverage**: All endpoints

**Example**:
```typescript
// src/v2/routes/products/list.integration.test.ts

describe('GET /api/v2/products', () => {
  it('should list products with pagination', async () => {
    const res = await request(app)
      .get('/api/v2/products?page=1&limit=10')
      .expect(200);

    expect(res.body).toMatchObject({
      data: expect.any(Array),
      meta: {
        page: 1,
        limit: 10,
        total: expect.any(Number),
        hasMore: expect.any(Boolean)
      },
      links: expect.any(Object)
    });
  });

  it('should filter products by category', async () => {
    const res = await request(app)
      .get('/api/v2/products?category=electronics')
      .expect(200);

    expect(res.body.data.every(p => p.category === 'electronics')).toBe(true);
  });

  it('should enforce rate limits', async () => {
    // Make 101 requests (exceeds 100/hour anonymous limit)
    for (let i = 0; i < 101; i++) {
      await request(app).get('/api/v2/products');
    }

    const res = await request(app)
      .get('/api/v2/products')
      .expect(429);

    expect(res.body.error.code).toBe('RATE_LIMIT_EXCEEDED');
  });
});
```

#### Performance Tests

**Tool**: Artillery or k6

**Example**:
```yaml
# artillery-config.yml

config:
  target: http://localhost:3000
  phases:
    - duration: 60
      arrivalRate: 100  # 100 req/s

scenarios:
  - name: List products
    flow:
      - get:
          url: /api/v2/products?page=1&limit=20
          headers:
            Authorization: Bearer {{ authToken }}
          expect:
            - statusCode: 200
            - contentType: application/json
            - hasProperty: data
```

**Success Criteria**:
- p95 latency: <100ms
- p99 latency: <500ms
- Error rate: <0.1%

---

## Part 4: Migration Strategy

### 4.1 Backward Compatibility

**v1 endpoints remain functional** for 6 months:

```
/api/v1/users      → Works (existing code)
/api/v2/users      → New implementation
```

**Deprecation Timeline**:
- **Month 0**: v2 launched, v1 still works
- **Month 3**: Deprecation warning in v1 responses
- **Month 6**: v1 shutdown (with 30-day notice)

### 4.2 Migration Guide for Clients

**Published at**: `/api/v2/migration-guide`

**Key Changes**:
```typescript
// v1 (old)
fetch('/api/users')
  .then(res => res.json())
  .then(users => {
    // Response: [{ id, name, email }]
    users.forEach(user => console.log(user.name));
  });

// v2 (new)
fetch('/api/v2/users?page=1&limit=20')
  .then(res => res.json())
  .then(response => {
    // Response: { data: [...], meta: {...}, links: {...} }
    response.data.forEach(user => console.log(user.name));
  });
```

**Error Handling**:
```typescript
// v1 (old)
fetch('/api/login', { method: 'POST', body: JSON.stringify({...}) })
  .then(res => {
    if (res.status === 400) {
      // Error format inconsistent: { error: "..." } or { message: "..." }
    }
  });

// v2 (new)
fetch('/api/v2/auth/login', { method: 'POST', body: JSON.stringify({...}) })
  .then(res => {
    if (!res.ok) {
      res.json().then(err => {
        // Always: { error: { code, message, details } }
        console.error(err.error.code, err.error.message);
      });
    }
  });
```

### 4.3 Automated Migration Tool

**CLI tool**: `npx api-migrator`

**Features**:
- Scan codebase for v1 API calls
- Generate report of required changes
- Optionally auto-fix simple cases

**Example**:
```bash
npx api-migrator scan ./src
# Output:
# Found 42 v1 API calls:
# - /api/users (12 occurrences)
# - /api/products (18 occurrences)
# - /api/orders (12 occurrences)
#
# Run: npx api-migrator fix ./src --interactive
```

---

## Part 5: Validation Gates

### Gate 1: Specification Review

**Checkpoint**: Before implementation starts

**Reviewers**: Architect, Tech Lead, Product Manager

**Checklist**:
- [ ] All v1 endpoints mapped to v2
- [ ] Response format consistent across all endpoints
- [ ] Error handling standardized
- [ ] Rate limiting strategy approved
- [ ] Performance SLAs realistic
- [ ] Security requirements met
- [ ] Migration plan solid

**Approval**: All reviewers sign off

---

### Gate 2: Foundation Complete

**Checkpoint**: After Phase 1 (Week 1)

**Validation**:
```bash
# All tests pass
npm test -- src/v2/middleware/
npm test -- src/v2/utils/
npm run test:integration -- rate-limiter.test.ts

# Rate limiting works
curl http://localhost:3000/api/v2/health
# Check headers: X-RateLimit-Limit, X-RateLimit-Remaining

# OpenAPI generation works
curl http://localhost:3000/api/v2/openapi.json
# Should return valid OpenAPI 3.0 spec
```

**Approval**: Tech Lead

---

### Gate 3: Core Resources Complete

**Checkpoint**: After Phase 2 (Week 2)

**Validation**:
```bash
# All endpoints implemented
curl http://localhost:3000/api/v2/users
curl http://localhost:3000/api/v2/products
curl http://localhost:3000/api/v2/orders

# All tests pass
npm test -- src/v2/routes/
npm run test:integration -- v2-api.test.ts

# Performance tests pass
npm run test:perf -- v2-api-performance.test.ts
# Verify: p95 < 100ms, p99 < 500ms

# Documentation generated
curl http://localhost:3000/api/v2/docs
# Should show Swagger UI
```

**Approval**: Tech Lead + QA Lead

---

### Gate 4: Production Ready

**Checkpoint**: Before production deployment

**Validation**:
```bash
# Security audit
npm audit
npm run test:security

# Load testing
artillery run artillery-config.yml
# Verify: handles 1000 req/s

# Penetration testing (manual)
# - SQL injection attempts
# - XSS attempts
# - Rate limit bypass attempts
# - Auth bypass attempts

# Documentation review
# - Migration guide complete
# - SDK examples work
# - OpenAPI spec accurate

# Stakeholder approval
# - Mobile team: Can they build against v2?
# - Product team: All requirements met?
# - Security team: No vulnerabilities?
```

**Approval**: All stakeholders

---

## Part 6: Rollout Plan

### 6.1 Deployment Strategy

**Approach**: Blue-Green Deployment

**Steps**:
1. Deploy v2 to staging environment
2. Run full test suite against staging
3. Mobile team tests integration
4. Deploy to production (v1 and v2 both live)
5. Monitor for 48 hours
6. If stable, announce v2 availability
7. If issues, roll back (v1 still works)

### 6.2 Monitoring

**Metrics to Track**:
- Request rate (v1 vs v2)
- Error rate (v1 vs v2)
- Latency (p50, p95, p99)
- Rate limit hits
- Cache hit rate

**Alerts**:
- Error rate >1%
- p95 latency >100ms
- p99 latency >500ms
- Rate limit abuse (same IP hitting limits repeatedly)

**Dashboards**: Grafana (existing setup)

### 6.3 Rollback Plan

**Trigger**: Critical issues in v2

**Steps**:
1. Mark v2 as unstable (banner in docs)
2. If v1 still works, no action needed (clients can stay on v1)
3. Fix issues in v2
4. Re-deploy and test
5. Remove unstable banner

**Advantage of Versioning**: v1 remains untouched, so rollback is trivial.

---

## Part 7: Success Metrics

### 7.1 Technical Metrics

**Performance**:
- [ ] p95 latency: <100ms (same as v1) ✅ Target met
- [ ] p99 latency: <500ms ✅ Target met
- [ ] Error rate: <0.1% ✅ Target met

**Adoption**:
- [ ] Week 1: 10% of traffic on v2
- [ ] Week 4: 50% of traffic on v2
- [ ] Month 3: 90% of traffic on v2
- [ ] Month 6: 100% of traffic on v2 (v1 shutdown)

### 7.2 Business Metrics

**Mobile App**:
- [ ] Mobile team unblocked (ship Q2 release)

**Third-Party Integrations**:
- [ ] Partner integration time: 2 weeks → 2 days
- [ ] Number of integrations: 0 → 5 in first quarter

**Developer Experience**:
- [ ] API documentation rated 9/10 by external developers
- [ ] Support tickets: Reduce API-related tickets by 60%

---

## Part 8: Risks & Mitigations

### Risk 1: Performance Regression

**Probability**: Medium
**Impact**: High (breaks mobile app launch)

**Mitigation**:
- Performance tests in CI/CD
- Load testing before launch
- Canary deployment (route 10% traffic first)
- Monitoring with alerts

---

### Risk 2: Breaking Changes for v1 Users

**Probability**: Low (v1 untouched)
**Impact**: High (breaks existing clients)

**Mitigation**:
- v1 code completely separate
- No shared middleware (except auth)
- Integration tests for v1 (ensure still works)

---

### Risk 3: Rate Limiting False Positives

**Probability**: Medium
**Impact**: Medium (legitimate users blocked)

**Mitigation**:
- Start with generous limits (1000 req/hour)
- Monitor rate limit hits
- Whitelist known good IPs (partner APIs)
- Manual override capability

---

### Risk 4: Documentation Inaccuracy

**Probability**: Medium
**Impact**: Medium (poor developer experience)

**Mitigation**:
- Auto-generate OpenAPI spec from code
- CI/CD checks: spec matches implementation
- External developer beta test

---

## Part 9: Gotchas & Constraints

### Gotcha 1: Rate Limiting Requires Redis

**Issue**: Rate limiting state must be shared across instances.

**Solution**: Redis (already in infrastructure)

**Fallback**: If Redis down, rate limiting disabled (not ideal, but app still works)

---

### Gotcha 2: OpenAPI Generation with Express

**Issue**: Express doesn't have native OpenAPI generation (unlike NestJS, FastAPI).

**Solution**: Use `express-openapi-validator` + JSDoc comments

**Example**:
```typescript
/**
 * @openapi
 * /api/v2/products:
 *   get:
 *     summary: List products
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/products', listProducts);
```

---

### Gotcha 3: Pagination Cursor Encoding

**Issue**: Cursor-based pagination exposes database IDs.

**Solution**: Base64 encode cursor

**Example**:
```typescript
const cursor = Buffer.from(`order:${order.id}`).toString('base64');
// Returns: "b3JkZXI6b3JkZXJfMTIz"
```

---

## Part 10: Retrospective (Post-Launch)

**Schedule**: 2 weeks after launch

**Attendees**: Dev team, Product, QA, Mobile team

**Questions**:
1. What went well?
2. What didn't go well?
3. What surprised us?
4. What would we do differently?
5. What did we learn?

**Save to mem0**:
```
/mem0 save Retrospective: API v2 redesign completed. Key learnings: [...]
/mem0 save Gotcha: [Any new gotchas discovered]
/mem0 save Pattern: [Any new patterns established]
```

---

## Appendix A: Complete API Reference

### Users

```
GET    /api/v2/users                 → List users (paginated)
GET    /api/v2/users/:id             → Get user by ID
POST   /api/v2/users                 → Create user
PUT    /api/v2/users/:id             → Update user
DELETE /api/v2/users/:id             → Delete user
GET    /api/v2/users/:id/orders      → Get user's orders
```

### Products

```
GET    /api/v2/products              → List products (paginated, filterable)
GET    /api/v2/products/:id          → Get product by ID
POST   /api/v2/products              → Create product (admin)
PUT    /api/v2/products/:id          → Update product (admin)
DELETE /api/v2/products/:id          → Delete product (admin)
GET    /api/v2/products/:id/reviews  → Get product reviews
```

### Orders

```
GET    /api/v2/orders                → List orders (paginated)
GET    /api/v2/orders/:id            → Get order by ID
POST   /api/v2/orders                → Create order
PUT    /api/v2/orders/:id            → Update order
DELETE /api/v2/orders/:id            → Cancel order
GET    /api/v2/orders/:id/items      → Get order items
```

### Authentication

```
POST   /api/v2/auth/login            → Login
POST   /api/v2/auth/logout           → Logout
POST   /api/v2/auth/refresh          → Refresh token
POST   /api/v2/auth/forgot-password  → Request password reset
POST   /api/v2/auth/reset-password   → Reset password
```

---

## Appendix B: Zod Schemas

```typescript
// src/v2/schemas/common.ts

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const sortSchema = z.object({
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

// src/v2/schemas/product.ts

export const listProductsSchema = z.object({
  ...paginationSchema.shape,
  ...sortSchema.shape,
  category: z.string().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  q: z.string().optional(), // Search query
});

export const createProductSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000),
  priceInCents: z.number().int().min(0),
  category: z.string(),
  stock: z.number().int().min(0),
  images: z.array(z.string().url()).max(10),
});
```

---

## Summary

**This specification provides**:
- ✅ Complete API v2 design
- ✅ Implementation plan (3 phases, 2 weeks)
- ✅ Testing strategy (unit, integration, performance)
- ✅ Migration guide for clients
- ✅ Validation gates at each phase
- ✅ Rollout and monitoring plan
- ✅ Risk mitigation strategies

**Success Criteria**:
- [ ] Mobile team unblocked
- [ ] Third-party integrations enabled
- [ ] Developer experience improved (2 weeks → 2 days)
- [ ] Performance maintained (<100ms p95)
- [ ] v1 backward compatibility preserved

**Next Steps**:
1. **Specification Review** (Gate 1): Get stakeholder sign-off
2. **Start Phase 1**: Implement foundation (Week 1)
3. **Gate 2**: Validate foundation
4. **Start Phase 2**: Implement core resources (Week 1-2)
5. **Gate 3**: Validate core resources
6. **Start Phase 3**: Documentation and migration (Week 2)
7. **Gate 4**: Production readiness
8. **Deploy**: Blue-green deployment
9. **Monitor**: Track adoption and metrics
10. **Retrospective**: Learn and improve

**Philosophy**: Specification-first development eliminates ambiguity, enables autonomous execution, and ensures first-pass success.

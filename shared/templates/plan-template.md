# Implementation Plan

**Feature**: [Feature Name]
**Plan ID**: [PLAN-XXX]
**Version**: 1.0
**Date**: [YYYY-MM-DD]
**Author**: [Dev Agent/Name]
**Status**: Draft | Approved | In Progress | Complete

---

## Plan Metadata

**Based On**:
- Specification: [SPEC-XXX]
- Story: [STORY-XXX]
- Architecture: [ARCH-XXX]

**Constitutional Compliance**:
- [x] Article 1: Specification-First (Plan derived from spec)
- [ ] Article 2: Test-First Development (Tests planned before code)
- [x] Article 3: Simplicity First (Simplest approach chosen)
- [x] Article 4: Context-Engineered Documentation
- [x] Article 8: Security by Design
- [x] Article 9: Performance as Requirement

**Workflow Phase**: Constitution → Specify → Clarify → **Plan** → Tasks → Implement

---

## Overview

### Feature Summary

[Brief description of what will be implemented]

### Implementation Approach

[High-level approach: monolith vs microservice, sync vs async, etc.]

### Estimated Effort

- **Story Points**: [Points]
- **Duration**: [Hours/days]
- **Team Size**: [Number of developers]

### Success Criteria

1. **All acceptance criteria met**: [List key ACs]
2. **Test coverage >80%**: [Unit, integration, E2E]
3. **Performance targets met**: [Key metrics]
4. **Security requirements satisfied**: [Key security validations]

---

## Implementation Phases

### Phase 1: Test Setup and Contracts

**Duration**: [X hours]
**Goal**: Define test contracts before any implementation

#### Tasks

1. **Create test file structure**
   - [ ] `tests/unit/[feature].test.ts`
   - [ ] `tests/integration/[feature].int.test.ts`
   - [ ] `tests/e2e/[feature].e2e.test.ts`

2. **Write contract tests (MUST FAIL initially)**
   - [ ] Unit test contracts (15 tests)
   - [ ] Integration test contracts (7 tests)
   - [ ] E2E test contracts (2 tests)

3. **Setup test fixtures and mocks**
   - [ ] Test data fixtures
   - [ ] Mock external services
   - [ ] Test database setup

4. **Validate tests fail**
   - [ ] Run tests: ALL MUST FAIL
   - [ ] Document expected failures

**Deliverables**:
- Test files created
- All tests written
- All tests failing (expected)

---

### Phase 2: Database Layer

**Duration**: [X hours]
**Goal**: Implement database schema and models

#### Tasks

1. **Create migration files**
   - [ ] Write forward migration
   - [ ] Write rollback migration
   - [ ] Test migration up/down

2. **Define data models**
   - [ ] Model interfaces/types
   - [ ] Model validation
   - [ ] Model methods

3. **Create database access layer**
   - [ ] CRUD operations
   - [ ] Query methods
   - [ ] Transaction handling

4. **Test database layer**
   - [ ] Unit tests for models
   - [ ] Integration tests for queries
   - [ ] Verify tests passing

**Deliverables**:
- Migration files
- Model definitions
- Database access layer
- Related tests passing

**Tests Passing After Phase 2**: [X of Y unit tests, X of Y integration tests]

---

### Phase 3: Business Logic Layer

**Duration**: [X hours]
**Goal**: Implement core business logic and services

#### Tasks

1. **Create service layer**
   - [ ] Service class/module structure
   - [ ] Business logic implementation
   - [ ] Error handling
   - [ ] Input validation

2. **Implement core algorithms**
   - [ ] Algorithm 1: [Description]
   - [ ] Algorithm 2: [Description]
   - [ ] Algorithm 3: [Description]

3. **Add business rules**
   - [ ] Rule 1: [Description]
   - [ ] Rule 2: [Description]
   - [ ] Rule 3: [Description]

4. **Test business logic**
   - [ ] Unit tests for services
   - [ ] Edge case tests
   - [ ] Error handling tests
   - [ ] Verify tests passing

**Deliverables**:
- Service layer implementation
- Business logic complete
- All business rules enforced
- Related tests passing

**Tests Passing After Phase 3**: [X of Y unit tests, X of Y integration tests]

---

### Phase 4: API Layer

**Duration**: [X hours]
**Goal**: Implement API endpoints and request handling

#### Tasks

1. **Create route definitions**
   - [ ] Route 1: [METHOD /path]
   - [ ] Route 2: [METHOD /path]
   - [ ] Route 3: [METHOD /path]

2. **Implement controllers**
   - [ ] Request validation
   - [ ] Controller logic
   - [ ] Response formatting
   - [ ] Error handling

3. **Add middleware**
   - [ ] Authentication middleware
   - [ ] Authorization middleware
   - [ ] Rate limiting
   - [ ] Request logging

4. **Test API layer**
   - [ ] Integration tests for endpoints
   - [ ] Request/response validation
   - [ ] Error response tests
   - [ ] Verify tests passing

**Deliverables**:
- API routes configured
- Controllers implemented
- Middleware applied
- Related tests passing

**Tests Passing After Phase 4**: [X of Y integration tests]

---

### Phase 5: Frontend/UI Layer (if applicable)

**Duration**: [X hours]
**Goal**: Implement user interface components

#### Tasks

1. **Create UI components**
   - [ ] Component 1: [Name]
   - [ ] Component 2: [Name]
   - [ ] Component 3: [Name]

2. **Implement state management**
   - [ ] State structure
   - [ ] Actions/mutations
   - [ ] State updates

3. **Add form validation**
   - [ ] Client-side validation
   - [ ] Error display
   - [ ] Success feedback

4. **Test UI components**
   - [ ] Component unit tests
   - [ ] Integration tests
   - [ ] E2E user flow tests
   - [ ] Verify tests passing

**Deliverables**:
- UI components complete
- State management working
- Validation functional
- Related tests passing

**Tests Passing After Phase 5**: [X of Y E2E tests]

---

### Phase 6: Integration and Security

**Duration**: [X hours]
**Goal**: Integrate all layers and ensure security

#### Tasks

1. **End-to-end integration**
   - [ ] Connect all layers
   - [ ] Data flow validation
   - [ ] Error propagation testing

2. **Security implementation**
   - [ ] Authentication flow
   - [ ] Authorization checks
   - [ ] Input sanitization
   - [ ] Rate limiting

3. **Security testing**
   - [ ] OWASP Top 10 validation
   - [ ] Penetration testing (if required)
   - [ ] Security code review

4. **Integration testing**
   - [ ] All integration tests passing
   - [ ] Cross-layer tests passing
   - [ ] E2E tests passing

**Deliverables**:
- All layers integrated
- Security measures implemented
- Security validated
- All tests passing

**Tests Passing After Phase 6**: ALL TESTS (100%)

---

### Phase 7: Performance Optimization

**Duration**: [X hours]
**Goal**: Meet all performance requirements

#### Tasks

1. **Performance profiling**
   - [ ] Identify bottlenecks
   - [ ] Measure baseline performance
   - [ ] Profile database queries

2. **Optimization implementation**
   - [ ] Database query optimization
   - [ ] Caching implementation
   - [ ] Code optimization

3. **Performance testing**
   - [ ] Load testing
   - [ ] Stress testing
   - [ ] Verify performance targets met

4. **Performance validation**
   - [ ] Response time < targets
   - [ ] Throughput meets requirements
   - [ ] Resource usage acceptable

**Deliverables**:
- Performance bottlenecks addressed
- Caching implemented
- Performance targets met
- Performance tests passing

**Performance Targets Met**: [All NFR-xxx targets achieved]

---

### Phase 8: Documentation and Cleanup

**Duration**: [X hours]
**Goal**: Complete documentation and code cleanup

#### Tasks

1. **Code documentation**
   - [ ] Inline comments
   - [ ] Function/method documentation
   - [ ] README updates

2. **API documentation**
   - [ ] OpenAPI/Swagger spec
   - [ ] Example requests/responses
   - [ ] Error documentation

3. **Code cleanup**
   - [ ] Remove dead code
   - [ ] Fix linting issues
   - [ ] Refactor duplicates

4. **Final validation**
   - [ ] All tests passing
   - [ ] Code coverage >80%
   - [ ] Linting passing
   - [ ] Build successful

**Deliverables**:
- Complete documentation
- Clean, maintainable code
- All quality gates passed
- Ready for review

---

## Test-First Implementation Details

### Contract Tests (Write FIRST, MUST FAIL)

#### Unit Tests (15 tests)

```typescript
// tests/unit/[feature].test.ts

describe('[Feature] Unit Tests', () => {
  // Test 1
  test('should [expected behavior]', () => {
    // Arrange
    const input = [test data];

    // Act
    const result = featureFunction(input);

    // Assert
    expect(result).toBe([expected]);
  });

  // Tests 2-15...
});
```

**Expected Failures**: All 15 tests MUST fail before implementation

#### Integration Tests (7 tests)

```typescript
// tests/integration/[feature].int.test.ts

describe('[Feature] Integration Tests', () => {
  // Test 1
  test('should [expected behavior] end-to-end', async () => {
    // Arrange
    await setupTestData();

    // Act
    const response = await request(app)
      .post('/api/[endpoint]')
      .send([request body]);

    // Assert
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject([expected]);
  });

  // Tests 2-7...
});
```

**Expected Failures**: All 7 tests MUST fail before implementation

#### E2E Tests (2 tests)

```typescript
// tests/e2e/[feature].e2e.test.ts

describe('[Feature] E2E Tests', () => {
  // Test 1: Happy path
  test('complete user journey', async () => {
    // 1. Setup
    // 2. User action 1
    // 3. User action 2
    // 4. Verify outcome
  });

  // Test 2: Error path
  test('error handling journey', async () => {
    // 1. Setup
    // 2. Trigger error
    // 3. Verify error handling
    // 4. Verify recovery
  });
});
```

**Expected Failures**: All 2 tests MUST fail before implementation

---

## Technical Implementation Details

### Database Schema

```sql
-- Migration: [YYYY-MM-DD]-create-[feature]-tables.sql

CREATE TABLE [table_name] (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  [field1] [TYPE] [CONSTRAINTS],
  [field2] [TYPE] [CONSTRAINTS],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_[table]_[field] ON [table]([field]);

-- Add constraints
ALTER TABLE [table]
  ADD CONSTRAINT fk_[name]
  FOREIGN KEY ([field])
  REFERENCES [other_table]([field]);
```

### Data Models

```typescript
// models/[feature].model.ts

export interface [Feature] {
  id: string;
  [field1]: string;
  [field2]: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface [Feature]Input {
  [field1]: string;
  [field2]: number;
}

export interface [Feature]Update {
  [field1]?: string;
  [field2]?: number;
}

export class [Feature]Model {
  async create(data: [Feature]Input): Promise<[Feature]> {
    // Implementation
  }

  async findById(id: string): Promise<[Feature] | null> {
    // Implementation
  }

  async update(id: string, data: [Feature]Update): Promise<[Feature]> {
    // Implementation
  }

  async delete(id: string): Promise<void> {
    // Implementation
  }
}
```

### Service Layer

```typescript
// services/[feature].service.ts

export class [Feature]Service {
  constructor(
    private model: [Feature]Model,
    private validator: Validator
  ) {}

  async create(data: [Feature]Input): Promise<[Feature]> {
    // 1. Validate input
    this.validator.validate(data, [Feature]Schema);

    // 2. Business logic
    const processed = this.processData(data);

    // 3. Create record
    return this.model.create(processed);
  }

  private processData(data: [Feature]Input): [Feature]Input {
    // Business logic here
    return data;
  }

  // Additional methods...
}
```

### API Layer

```typescript
// api/routes/[feature].routes.ts

import { Router } from 'express';
import { [Feature]Controller } from '../controllers/[feature].controller';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();
const controller = new [Feature]Controller();

router.post(
  '/api/[feature]',
  authenticate,
  rateLimit({ max: 100, window: '15m' }),
  controller.create
);

router.get(
  '/api/[feature]/:id',
  authenticate,
  controller.getById
);

// Additional routes...

export default router;
```

```typescript
// api/controllers/[feature].controller.ts

export class [Feature]Controller {
  constructor(private service: [Feature]Service) {}

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      // 1. Validate request
      const data = req.body;

      // 2. Call service
      const result = await this.service.create(data);

      // 3. Send response
      res.status(201).json({
        status: 'success',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  // Additional methods...
}
```

---

## Security Implementation

### Authentication

```typescript
// middleware/auth.ts

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    // 1. Extract token
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      throw new UnauthorizedError('No token provided');
    }

    // 2. Verify token
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Attach user to request
    req.user = payload;

    next();
  } catch (error) {
    next(new UnauthorizedError('Invalid token'));
  }
}
```

### Authorization

```typescript
// middleware/authorize.ts

export function authorize(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new UnauthorizedError('Not authenticated');
    }

    if (!roles.includes(req.user.role)) {
      throw new ForbiddenError('Insufficient permissions');
    }

    next();
  };
}
```

### Input Validation

```typescript
// middleware/validate.ts

export function validate(schema: Schema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.body);

    if (error) {
      throw new ValidationError(error.details);
    }

    req.body = value;
    next();
  };
}
```

### Rate Limiting

```typescript
// middleware/rateLimit.ts

import rateLimit from 'express-rate-limit';

export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});
```

---

## Performance Optimization

### Database Optimization

```sql
-- Indexes for common queries
CREATE INDEX idx_[table]_[field] ON [table]([field]);
CREATE INDEX idx_[table]_[field1]_[field2] ON [table]([field1], [field2]);

-- Query optimization
EXPLAIN ANALYZE
SELECT * FROM [table] WHERE [condition];
```

### Caching Strategy

```typescript
// services/cache.ts

export class CacheService {
  private redis: Redis;

  async get<T>(key: string): Promise<T | null> {
    const cached = await this.redis.get(key);
    return cached ? JSON.parse(cached) : null;
  }

  async set<T>(key: string, value: T, ttl: number): Promise<void> {
    await this.redis.setex(key, ttl, JSON.stringify(value));
  }

  async invalidate(pattern: string): Promise<void> {
    const keys = await this.redis.keys(pattern);
    if (keys.length > 0) {
      await this.redis.del(...keys);
    }
  }
}
```

### Query Optimization

```typescript
// Optimize N+1 queries
const [features] = await Promise.all([
  featureModel.findMany(),
  relatedModel.findByFeatureIds(featureIds)
]);

// Use database-level aggregation
const stats = await db.query(`
  SELECT feature_id, COUNT(*) as count
  FROM related_table
  GROUP BY feature_id
`);
```

---

## Error Handling

### Error Classes

```typescript
// utils/errors.ts

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number,
    public isOperational: boolean = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string) {
    super(message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string) {
    super(message, 403);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, 404);
  }
}
```

### Error Handler Middleware

```typescript
// middleware/errorHandler.ts

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message
    });
  }

  // Unexpected errors
  console.error('Unexpected error:', err);

  res.status(500).json({
    status: 'error',
    message: 'Internal server error'
  });
}
```

---

## Dependencies

### New Dependencies to Install

```json
{
  "dependencies": {
    "[package-1]": "^[version]",
    "[package-2]": "^[version]"
  },
  "devDependencies": {
    "[dev-package-1]": "^[version]"
  }
}
```

### Installation Command

```bash
npm install [package-1] [package-2]
npm install --save-dev [dev-package-1]
```

---

## Monitoring and Logging

### Logging Implementation

```typescript
// utils/logger.ts

import winston from 'winston';

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Usage
logger.info('[Feature] operation successful', { userId, featureId });
logger.error('[Feature] operation failed', { error, userId });
```

### Metrics Collection

```typescript
// Track request metrics
app.use((req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    metrics.recordHttpRequest({
      method: req.method,
      path: req.path,
      status: res.statusCode,
      duration
    });
  });

  next();
});
```

---

## Rollout Plan

### Deployment Checklist

- [ ] All tests passing (unit, integration, E2E)
- [ ] Code coverage >80%
- [ ] Performance targets met
- [ ] Security validated
- [ ] Documentation complete
- [ ] Code reviewed and approved
- [ ] Database migrations tested
- [ ] Feature flag configured
- [ ] Monitoring configured
- [ ] Rollback plan documented

### Deployment Steps

1. **Deploy to Staging**
   - Run migrations
   - Deploy code
   - Run smoke tests
   - QA validation

2. **Canary Deployment**
   - Enable feature for 10% of users
   - Monitor metrics for 1 hour
   - If healthy, proceed

3. **Gradual Rollout**
   - 10% → 25% → 50% → 100%
   - Monitor at each stage
   - Pause if issues detected

4. **Full Deployment**
   - Enable for all users
   - Monitor for 24 hours
   - Mark as complete

---

## Rollback Plan

### Rollback Triggers

- Error rate > 5%
- Response time > 2x target
- Critical bug discovered
- Security incident

### Rollback Steps

1. Disable feature flag (immediate)
2. Monitor error rate normalization
3. Revert database migrations if needed
4. Restore from backup if data corruption
5. Post-mortem within 24 hours

---

## Validation Checklist

- [ ] All acceptance criteria met
- [ ] All tests passing (24/24)
- [ ] Code coverage >80% (actual: [XX]%)
- [ ] Performance targets met (all NFRs)
- [ ] Security requirements validated
- [ ] Documentation complete
- [ ] Code review approved
- [ ] Constitutional compliance verified
- [ ] Ready for deployment

---

## Notes and Decisions

[Document any important decisions, trade-offs, or deviations from spec]

**Decision 1**: [Decision made]
- **Rationale**: [Why]
- **Trade-off**: [What we're accepting]

**Decision 2**: [Decision made]
- **Rationale**: [Why]
- **Trade-off**: [What we're accepting]

---

## MCP Integration

**Context to Save**:
```bash
/mem0 save Plan: [Feature] implementation approach [summary]
/mem0 save TDD: [Feature] requires [X] tests before implementation
/mem0 save Performance: [Feature] optimization strategy [summary]
```

**Documentation to Reference**:
```bash
@context7 [framework/library]
@deepwiki [org/repo for examples]
```

---

**Framework**: AgentDevFramework
**Template Version**: 1.0.0
**Methodology**: Test-First + Phased Implementation
**Workflow**: Constitution → Specify → Clarify → **Plan** → Tasks → Implement

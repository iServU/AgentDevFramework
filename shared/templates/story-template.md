# Story: [Story Title]

**Story ID**: [EPIC]-[NUMBER] (e.g., AUTH-003)
**Epic**: [Epic Name]
**Version**: 1.0
**Date**: [YYYY-MM-DD]
**Author**: [SM Agent/Name]
**Status**: Draft | Ready for Dev | In Progress | In Review | Complete

---

## Story Metadata

**Priority**: P0 (Must-have) | P1 (Important) | P2 (Nice-to-have)
**Story Points**: [1, 2, 3, 5, 8, 13]
**Sprint**: [Sprint Number]
**Assigned To**: [Dev Agent/Developer Name]

**Dependencies**:
- [STORY-ID]: [Dependency description]
- [STORY-ID]: [Dependency description]

**Workflow Phase**: Implement

---

## User Story

**As a** [user type/persona]
**I want to** [action/capability]
**So that** [benefit/value to user]

### User Context

**Who is this for?**
[Description of target user persona]

**What problem does it solve?**
[Description of user pain point]

**What value does it provide?**
[Description of business/user value]

---

## Acceptance Criteria

### AC1: [Criterion Name]

**Given** [initial context/state]
**When** [action or event occurs]
**Then** [expected outcome]

**Test Type**: Unit | Integration | E2E
**Priority**: P0 | P1 | P2

### AC2: [Criterion Name]

**Given** [initial context/state]
**When** [action or event occurs]
**Then** [expected outcome]

**Test Type**: Unit | Integration | E2E
**Priority**: P0 | P1 | P2

### AC3: [Criterion Name]

**Given** [initial context/state]
**When** [action or event occurs]
**Then** [expected outcome]

**Test Type**: Unit | Integration | E2E
**Priority**: P0 | P1 | P2

[Continue for all acceptance criteria...]

---

## Embedded Context from PRD

### Functional Requirements

**FR-XXX: [Requirement Name]**
[Full requirement text from PRD]

**FR-XXX: [Requirement Name]**
[Full requirement text from PRD]

### Non-Functional Requirements

**NFR-XXX: Performance**
- Target: [Specific metric]
- Measurement: [How to measure]
- Priority: P0 | P1 | P2

**NFR-XXX: Security**
- Requirement: [Security requirement]
- Standard: [Industry standard]
- Priority: P0 | P1 | P2

**NFR-XXX: Reliability**
- Target: [Uptime/error rate]
- Measurement: [How to measure]
- Priority: P0 | P1 | P2

### Business Rules

**BR-XXX: [Rule Name]**
[Business rule description and enforcement]

**BR-XXX: [Rule Name]**
[Business rule description and enforcement]

---

## Embedded Context from Architecture

### System Design

**Architecture Pattern**: [Pattern being used]

**Components Involved**:
1. **[Component 1]**: [Purpose and responsibility]
2. **[Component 2]**: [Purpose and responsibility]
3. **[Component 3]**: [Purpose and responsibility]

**Data Flow**:
```
1. [Step 1]: [Description]
2. [Step 2]: [Description]
3. [Step 3]: [Description]
4. [Step 4]: [Description]
```

### Database Schema

```sql
-- Tables used in this story

CREATE TABLE [table_name] (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  [field1] [TYPE] [CONSTRAINTS],
  [field2] [TYPE] [CONSTRAINTS],
  [field3] [TYPE] [CONSTRAINTS],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_[table]_[field] ON [table]([field]);
CREATE INDEX idx_[table]_[field1]_[field2] ON [table]([field1], [field2]);

-- Constraints
ALTER TABLE [table]
  ADD CONSTRAINT fk_[name]
  FOREIGN KEY ([field])
  REFERENCES [other_table]([field]);

-- Sample data
INSERT INTO [table] ([fields])
VALUES ([values]);
```

### API Specification

#### Endpoint: [METHOD] /api/[path]

**Purpose**: [What this endpoint does]

**Request**:
```json
{
  "field1": "string (required) - description",
  "field2": "number (optional) - description",
  "field3": {
    "nested1": "string - description",
    "nested2": "boolean - description"
  }
}
```

**Request Validation**:
- `field1`: Required, min 3 chars, max 255 chars
- `field2`: Optional, positive integer
- `field3.nested1`: Required if field3 present

**Response (200 OK)**:
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "field1": "string",
    "field2": "number",
    "field3": {
      "nested1": "string",
      "nested2": "boolean"
    },
    "createdAt": "ISO8601 timestamp",
    "updatedAt": "ISO8601 timestamp"
  }
}
```

**Error Responses**:
```json
// 400 Bad Request
{
  "status": "error",
  "message": "Validation failed",
  "errors": [
    {
      "field": "field1",
      "message": "field1 is required"
    }
  ]
}

// 401 Unauthorized
{
  "status": "error",
  "message": "Authentication required"
}

// 403 Forbidden
{
  "status": "error",
  "message": "Insufficient permissions"
}

// 404 Not Found
{
  "status": "error",
  "message": "Resource not found"
}

// 429 Too Many Requests
{
  "status": "error",
  "message": "Rate limit exceeded",
  "retryAfter": 900
}

// 500 Internal Server Error
{
  "status": "error",
  "message": "Internal server error"
}
```

**Rate Limiting**: [X] requests per [Y] time period

**Authentication**: Required | Optional | None

**Authorization**: Roles: [role1, role2, ...]

---

## Technical Implementation

### File Structure

```
src/
├── api/
│   ├── routes/
│   │   └── [feature].routes.ts          # Route definitions
│   ├── controllers/
│   │   └── [feature].controller.ts      # Request handlers
│   └── middleware/
│       ├── auth.ts                       # Authentication
│       ├── authorize.ts                  # Authorization
│       └── rateLimit.ts                  # Rate limiting
├── services/
│   ├── [feature].service.ts              # Business logic
│   └── cache.service.ts                  # Caching
├── models/
│   └── [feature].model.ts                # Data models
├── utils/
│   ├── errors.ts                         # Error classes
│   ├── validation.ts                     # Validators
│   └── logger.ts                         # Logging
└── tests/
    ├── unit/
    │   └── [feature].test.ts             # Unit tests
    ├── integration/
    │   └── [feature].int.test.ts         # Integration tests
    └── e2e/
        └── [feature].e2e.test.ts         # E2E tests
```

### Data Models

```typescript
// models/[feature].model.ts

/**
 * [Feature] entity interface
 */
export interface [Feature] {
  id: string;
  field1: string;
  field2: number;
  field3: {
    nested1: string;
    nested2: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Input for creating [Feature]
 */
export interface [Feature]Input {
  field1: string;
  field2?: number;
  field3?: {
    nested1: string;
    nested2: boolean;
  };
}

/**
 * Input for updating [Feature]
 */
export interface [Feature]Update {
  field1?: string;
  field2?: number;
  field3?: {
    nested1?: string;
    nested2?: boolean;
  };
}

/**
 * [Feature] model class
 */
export class [Feature]Model {
  /**
   * Create a new [feature]
   * @param data - [Feature] input data
   * @returns Created [feature]
   */
  async create(data: [Feature]Input): Promise<[Feature]> {
    // Implementation
  }

  /**
   * Find [feature] by ID
   * @param id - [Feature] ID
   * @returns [Feature] or null if not found
   */
  async findById(id: string): Promise<[Feature] | null> {
    // Implementation
  }

  /**
   * Find multiple [features]
   * @param query - Query parameters
   * @returns Array of [features]
   */
  async findMany(query: Record<string, any>): Promise<[Feature][]> {
    // Implementation
  }

  /**
   * Update [feature]
   * @param id - [Feature] ID
   * @param data - Update data
   * @returns Updated [feature]
   */
  async update(id: string, data: [Feature]Update): Promise<[Feature]> {
    // Implementation
  }

  /**
   * Delete [feature]
   * @param id - [Feature] ID
   */
  async delete(id: string): Promise<void> {
    // Implementation
  }
}
```

### Service Layer

```typescript
// services/[feature].service.ts

import { [Feature], [Feature]Input, [Feature]Update, [Feature]Model } from '../models/[feature].model';
import { ValidationError, NotFoundError } from '../utils/errors';
import { logger } from '../utils/logger';

/**
 * [Feature] service handling business logic
 */
export class [Feature]Service {
  constructor(
    private model: [Feature]Model,
    private cacheService: CacheService
  ) {}

  /**
   * Create new [feature]
   * @param data - [Feature] input
   * @returns Created [feature]
   * @throws ValidationError if data invalid
   */
  async create(data: [Feature]Input): Promise<[Feature]> {
    // 1. Validate input
    this.validateInput(data);

    // 2. Apply business rules
    const processed = this.applyBusinessRules(data);

    // 3. Create in database
    const created = await this.model.create(processed);

    // 4. Invalidate cache
    await this.cacheService.invalidate(`[feature]:*`);

    // 5. Log operation
    logger.info('[Feature] created', { id: created.id });

    return created;
  }

  /**
   * Get [feature] by ID
   * @param id - [Feature] ID
   * @returns [Feature]
   * @throws NotFoundError if not found
   */
  async getById(id: string): Promise<[Feature]> {
    // 1. Check cache
    const cached = await this.cacheService.get<[Feature]>(`[feature]:${id}`);
    if (cached) {
      return cached;
    }

    // 2. Fetch from database
    const feature = await this.model.findById(id);
    if (!feature) {
      throw new NotFoundError('[Feature] not found');
    }

    // 3. Cache result
    await this.cacheService.set(`[feature]:${id}`, feature, 3600);

    return feature;
  }

  /**
   * Update [feature]
   * @param id - [Feature] ID
   * @param data - Update data
   * @returns Updated [feature]
   * @throws NotFoundError if not found
   * @throws ValidationError if data invalid
   */
  async update(id: string, data: [Feature]Update): Promise<[Feature]> {
    // 1. Verify exists
    await this.getById(id);

    // 2. Validate update
    this.validateUpdate(data);

    // 3. Apply business rules
    const processed = this.applyBusinessRules(data);

    // 4. Update in database
    const updated = await this.model.update(id, processed);

    // 5. Invalidate cache
    await this.cacheService.invalidate(`[feature]:${id}`);

    // 6. Log operation
    logger.info('[Feature] updated', { id });

    return updated;
  }

  /**
   * Delete [feature]
   * @param id - [Feature] ID
   * @throws NotFoundError if not found
   */
  async delete(id: string): Promise<void> {
    // 1. Verify exists
    await this.getById(id);

    // 2. Check for dependencies
    await this.checkDependencies(id);

    // 3. Delete from database
    await this.model.delete(id);

    // 4. Invalidate cache
    await this.cacheService.invalidate(`[feature]:${id}`);

    // 5. Log operation
    logger.info('[Feature] deleted', { id });
  }

  // Private helper methods

  private validateInput(data: [Feature]Input): void {
    // Validation logic
  }

  private validateUpdate(data: [Feature]Update): void {
    // Validation logic
  }

  private applyBusinessRules(data: any): any {
    // Business rule logic
    return data;
  }

  private async checkDependencies(id: string): Promise<void> {
    // Check if [feature] can be deleted
  }
}
```

### Controller Layer

```typescript
// api/controllers/[feature].controller.ts

import { Request, Response, NextFunction } from 'express';
import { [Feature]Service } from '../../services/[feature].service';

/**
 * [Feature] controller handling HTTP requests
 */
export class [Feature]Controller {
  constructor(private service: [Feature]Service) {}

  /**
   * Create [feature]
   * POST /api/[feature]
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      const result = await this.service.create(data);

      res.status(201).json({
        status: 'success',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get [feature] by ID
   * GET /api/[feature]/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await this.service.getById(id);

      res.json({
        status: 'success',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update [feature]
   * PUT /api/[feature]/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const data = req.body;
      const result = await this.service.update(id, data);

      res.json({
        status: 'success',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete [feature]
   * DELETE /api/[feature]/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await this.service.delete(id);

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
```

### Route Configuration

```typescript
// api/routes/[feature].routes.ts

import { Router } from 'express';
import { [Feature]Controller } from '../controllers/[feature].controller';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/authorize';
import { rateLimiter } from '../middleware/rateLimit';

const router = Router();
const controller = new [Feature]Controller();

/**
 * Create [feature]
 * @route POST /api/[feature]
 * @access Private (authenticated users)
 */
router.post(
  '/api/[feature]',
  authenticate,
  authorize('user', 'admin'),
  rateLimiter,
  controller.create.bind(controller)
);

/**
 * Get [feature] by ID
 * @route GET /api/[feature]/:id
 * @access Private
 */
router.get(
  '/api/[feature]/:id',
  authenticate,
  controller.getById.bind(controller)
);

/**
 * Update [feature]
 * @route PUT /api/[feature]/:id
 * @access Private (owner or admin)
 */
router.put(
  '/api/[feature]/:id',
  authenticate,
  authorize('user', 'admin'),
  rateLimiter,
  controller.update.bind(controller)
);

/**
 * Delete [feature]
 * @route DELETE /api/[feature]/:id
 * @access Private (owner or admin)
 */
router.delete(
  '/api/[feature]/:id',
  authenticate,
  authorize('admin'),
  controller.delete.bind(controller)
);

export default router;
```

---

## Code Examples

### Similar Implementations

**Reference Implementation**:
```bash
@deepwiki [org]/[repo]
```

[Study this implementation for patterns and best practices]

### Example Code Snippet

```typescript
// Example of [relevant pattern/algorithm]

export function [functionName](input: [Type]): [ReturnType] {
  // 1. Setup
  const data = processInput(input);

  // 2. Main logic
  const result = performOperation(data);

  // 3. Return
  return formatResult(result);
}

// Helper functions
function processInput(input: [Type]): [Type] {
  // Input processing
  return input;
}

function performOperation(data: [Type]): [Type] {
  // Main operation
  return data;
}

function formatResult(result: [Type]): [ReturnType] {
  // Format output
  return result;
}
```

---

## Testing Guidance

### Test-First Development

**CRITICAL**: Tests MUST be written BEFORE implementation
**REQUIREMENT**: Tests MUST fail initially
**PROCESS**:
1. Write test contracts
2. Run tests (all fail)
3. Implement code
4. Run tests (all pass)
5. Refactor

### Test Plan

**Total Tests**: 24
- **Unit Tests**: 15
- **Integration Tests**: 7
- **E2E Tests**: 2

**Coverage Target**: >80%
**Critical Path Coverage**: 100%

### Unit Tests (15 tests)

**Test Suite**: [Feature] Unit Tests

```typescript
// tests/unit/[feature].test.ts

describe('[Feature]Service', () => {
  // Test 1: Create with valid data
  test('should create [feature] with valid data', async () => {
    // Arrange
    const input = {
      field1: 'test',
      field2: 123
    };

    // Act
    const result = await service.create(input);

    // Assert
    expect(result).toBeDefined();
    expect(result.id).toBeDefined();
    expect(result.field1).toBe('test');
    expect(result.field2).toBe(123);
  });

  // Test 2: Create with invalid data
  test('should throw ValidationError with invalid data', async () => {
    // Arrange
    const input = {
      field1: '', // Invalid: empty string
      field2: -1  // Invalid: negative number
    };

    // Act & Assert
    await expect(service.create(input))
      .rejects
      .toThrow(ValidationError);
  });

  // Tests 3-15...
  // [List all 15 unit tests]
});
```

**Unit Test Checklist**:
- [ ] Test 1: Create with valid data
- [ ] Test 2: Create with invalid data
- [ ] Test 3: Get by ID (exists)
- [ ] Test 4: Get by ID (not found)
- [ ] Test 5: Update with valid data
- [ ] Test 6: Update with invalid data
- [ ] Test 7: Update non-existent
- [ ] Test 8: Delete existing
- [ ] Test 9: Delete non-existent
- [ ] Test 10: Business rule enforcement
- [ ] Test 11: Input validation
- [ ] Test 12: Error handling
- [ ] Test 13: Edge case 1
- [ ] Test 14: Edge case 2
- [ ] Test 15: Edge case 3

### Integration Tests (7 tests)

**Test Suite**: [Feature] Integration Tests

```typescript
// tests/integration/[feature].int.test.ts

describe('[Feature] API Integration', () => {
  // Test 1: POST endpoint
  test('POST /api/[feature] should create [feature]', async () => {
    // Arrange
    const requestBody = {
      field1: 'test',
      field2: 123
    };

    // Act
    const response = await request(app)
      .post('/api/[feature]')
      .set('Authorization', `Bearer ${authToken}`)
      .send(requestBody);

    // Assert
    expect(response.status).toBe(201);
    expect(response.body.status).toBe('success');
    expect(response.body.data.field1).toBe('test');
  });

  // Tests 2-7...
  // [List all 7 integration tests]
});
```

**Integration Test Checklist**:
- [ ] Test 1: POST endpoint (create)
- [ ] Test 2: GET endpoint (retrieve)
- [ ] Test 3: PUT endpoint (update)
- [ ] Test 4: DELETE endpoint (delete)
- [ ] Test 5: Authentication required
- [ ] Test 6: Authorization enforced
- [ ] Test 7: Rate limiting active

### E2E Tests (2 tests)

**Test Suite**: [Feature] E2E Tests

```typescript
// tests/e2e/[feature].e2e.test.ts

describe('[Feature] E2E Flow', () => {
  // Test 1: Complete happy path
  test('complete [feature] lifecycle', async () => {
    // 1. Setup: Create user and authenticate
    const authToken = await authenticateTestUser();

    // 2. Create [feature]
    const createResponse = await request(app)
      .post('/api/[feature]')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ field1: 'test', field2: 123 });

    expect(createResponse.status).toBe(201);
    const featureId = createResponse.body.data.id;

    // 3. Retrieve [feature]
    const getResponse = await request(app)
      .get(`/api/[feature]/${featureId}`)
      .set('Authorization', `Bearer ${authToken}`);

    expect(getResponse.status).toBe(200);
    expect(getResponse.body.data.id).toBe(featureId);

    // 4. Update [feature]
    const updateResponse = await request(app)
      .put(`/api/[feature]/${featureId}`)
      .set('Authorization', `Bearer ${authToken}`)
      .send({ field1: 'updated' });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.data.field1).toBe('updated');

    // 5. Delete [feature]
    const deleteResponse = await request(app)
      .delete(`/api/[feature]/${featureId}`)
      .set('Authorization', `Bearer ${authToken}`);

    expect(deleteResponse.status).toBe(204);

    // 6. Verify deleted
    const getAfterDelete = await request(app)
      .get(`/api/[feature]/${featureId}`)
      .set('Authorization', `Bearer ${authToken}`);

    expect(getAfterDelete.status).toBe(404);
  });

  // Test 2: Error handling flow
  test('error handling throughout lifecycle', async () => {
    // Test various error scenarios
    // [Implementation]
  });
});
```

**E2E Test Checklist**:
- [ ] Test 1: Complete happy path (create → read → update → delete)
- [ ] Test 2: Error handling (validation, auth, not found)

---

## Performance Requirements

### Response Time Targets

| Operation | Target (p95) | Target (p99) |
|-----------|--------------|--------------|
| CREATE | < 200ms | < 500ms |
| READ | < 100ms | < 300ms |
| UPDATE | < 200ms | < 500ms |
| DELETE | < 150ms | < 400ms |

### Throughput Targets

- **Sustained**: [X] requests/second
- **Peak**: [Y] requests/second
- **Concurrent Users**: [Z] simultaneous connections

### Performance Testing

```bash
# Load testing
npm run test:load

# Stress testing
npm run test:stress

# Endurance testing
npm run test:endurance
```

**Performance Validation**:
- [ ] All response time targets met
- [ ] Throughput targets achieved
- [ ] No memory leaks
- [ ] Resource usage acceptable

---

## Security Requirements

### Authentication

- **Method**: JWT tokens
- **Token Location**: Authorization header (Bearer)
- **Token Expiry**: 1 hour
- **Refresh Strategy**: Refresh tokens (7 days)

### Authorization

- **Model**: Role-Based Access Control (RBAC)
- **Roles**: [user, admin, etc.]
- **Permissions**:
  - CREATE: [roles]
  - READ: [roles]
  - UPDATE: [roles (owner + admin)]
  - DELETE: [roles (admin only)]

### Input Validation

- **Server-side**: Joi/Zod schema validation
- **Sanitization**: XSS prevention, SQL injection prevention
- **Rate Limiting**: [X] requests per [Y] time per user/IP

### Data Protection

- **Encryption at Rest**: AES-256
- **Encryption in Transit**: TLS 1.3
- **PII Handling**: [Special handling if applicable]
- **Audit Logging**: All mutations logged

### Security Testing

- [ ] OWASP Top 10 addressed
- [ ] Input validation tested
- [ ] SQL injection tested
- [ ] XSS prevention tested
- [ ] CSRF protection (if applicable)
- [ ] Rate limiting tested
- [ ] Authentication tested
- [ ] Authorization tested

---

## Risk Assessment

### Risk Level

[Low | Medium | High | Critical]

### Identified Risks

**Risk 1: [Risk Name]**
- **Category**: Technical | Security | Performance | Business
- **Probability**: Low (1) | Medium (2) | High (3)
- **Impact**: Low (1) | Medium (2) | High (3)
- **Risk Score**: [Probability × Impact]
- **Description**: [What could go wrong]
- **Mitigation**: [How to prevent]
- **Contingency**: [What to do if it happens]
- **Owner**: [Who's responsible]

**Risk 2: [Risk Name]**
[Same structure]

### QA Coordination

- [ ] QA *risk assessment completed (if high-risk)
- [ ] QA *test-design reviewed
- [ ] QA *nfr assessment planned
- [ ] QA *review scheduled

---

## Monitoring and Logging

### Metrics to Track

**Application Metrics**:
- Request rate (req/sec)
- Error rate (errors/sec)
- Response time (p50, p95, p99)
- Success rate (%)

**Business Metrics**:
- [Business metric 1]
- [Business metric 2]

### Logging

**Log Events**:
```typescript
// Success
logger.info('[Feature] operation successful', {
  userId,
  featureId,
  action: 'create',
  duration: 145
});

// Error
logger.error('[Feature] operation failed', {
  userId,
  action: 'create',
  error: error.message,
  stack: error.stack
});
```

**Log Level**: INFO | WARN | ERROR

### Alerting

**Alert Conditions**:
- Error rate > 5%
- Response time > 2x target
- Unusual traffic patterns
- Security events

---

## Definition of Done

### Technical Checklist

- [ ] All acceptance criteria met (AC1, AC2, AC3, ...)
- [ ] All tests written and passing (24/24)
  - [ ] Unit tests (15/15)
  - [ ] Integration tests (7/7)
  - [ ] E2E tests (2/2)
- [ ] Code coverage >80% (actual: [XX]%)
- [ ] Performance targets met (all NFRs)
- [ ] Security requirements validated
- [ ] No linting errors
- [ ] No console.log statements
- [ ] Error handling comprehensive
- [ ] Logging implemented

### Documentation Checklist

- [ ] Code documented (JSDoc/comments)
- [ ] API documented (OpenAPI/Swagger)
- [ ] README updated
- [ ] Architecture decisions documented
- [ ] Migration docs (if database changes)

### Review Checklist

- [ ] Code reviewed and approved
- [ ] QA testing passed (if high-risk)
- [ ] Security review passed (if security-critical)
- [ ] Performance review passed

### Deployment Checklist

- [ ] Feature flag configured
- [ ] Environment variables set
- [ ] Database migrations ready
- [ ] Rollback plan documented
- [ ] Monitoring configured
- [ ] Alerts configured

---

## Story Notes

### Implementation Decisions

**Decision 1**: [Decision made during implementation]
- **Rationale**: [Why this decision was made]
- **Trade-off**: [What we're accepting]
- **Impact**: [Who/what affected]

**Decision 2**: [Decision made during implementation]
[Same structure]

### Deviations from Spec

**Deviation 1**: [What changed from original spec]
- **Reason**: [Why it changed]
- **Approval**: [Who approved]
- **Impact**: [Updated requirements]

### Lessons Learned

- [Lesson 1]: [What we learned]
- [Lesson 2]: [What we learned]

---

## Story History

**Created**: [YYYY-MM-DD] by [SM Agent/Name]
**Status**: Draft

### Status History

| Date | Status | Notes |
|------|--------|-------|
| [YYYY-MM-DD] | Draft | Story created |
| [YYYY-MM-DD] | Ready for Dev | Context complete, validated |
| [YYYY-MM-DD] | In Progress | Dev started implementation |
| [YYYY-MM-DD] | In Review | Code review in progress |
| [YYYY-MM-DD] | Complete | Deployed to production |

---

## MCP Integration

**Context to Save**:
```bash
/mem0 save Story: [STORY-ID] [Feature] implementation requires [key points]
/mem0 save Tests: [STORY-ID] test plan - 15 unit, 7 integration, 2 E2E
/mem0 save NFR: [STORY-ID] performance <200ms, security JWT+RBAC
/mem0 save Risk: [STORY-ID] risk level [Low/Medium/High] - [mitigation]
```

**Documentation References**:
```bash
@context7 [framework/library documentation]
@deepwiki [org/repo for similar implementation]
```

---

**Framework**: AgentDevFramework
**Template Version**: 1.0.0
**Methodology**: Story-Driven Development + Context Engineering
**Workflow**: Implement phase with complete embedded context

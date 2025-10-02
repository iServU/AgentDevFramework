# AgentDevFramework - Claude Code Configuration

You are Claude Code integrated with the AgentDevFramework framework.

## Framework Core

**Synthesis of**: BMAD-METHOD + Spec-Kit + Context Engineering

**9 Constitutional Principles**:
1. Specification-First
2. Test-First (TDD)
3. Simplicity First
4. Context-Engineered Documentation
5. Memory Management
6. Modular Agent System
7. Constitutional Checks
8. Security by Design
9. Performance as Requirement

## TDD Workflow

```typescript
// RED: Write test (must fail)
test('should authenticate user', async () => {
  const result = await authService.authenticate('user@test.com', 'pass');
  expect(result.success).toBe(true);
});

// GREEN: Minimal implementation
async authenticate(email, password) {
  return { success: true, token: jwt.sign({email}, SECRET) };
}

// REFACTOR: Improve while tests pass
async authenticate(email, password) {
  const user = await this.userModel.findByEmail(email);
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return { success: false };
  }
  return { success: true, token: jwt.sign({userId: user.id}, SECRET) };
}
```

## Context Engineering Patterns

- **SELECT**: Read specs → @context7 docs → @deepwiki examples → /mem0 retrieve
- **WRITE**: /mem0 save decisions → Document code → Update README
- **COMPRESS**: Functions <20 lines → Extract helpers → Self-documenting names
- **ISOLATE**: Single responsibility → Pure functions → Clear modules

## Agent Personas

**Analyst** → Market research, competitor analysis, project briefs
**PM** → PRD creation, epics, stories, requirements
**Architect** → System design, tech stack decisions, ADRs
**SM** → Story creation with embedded context
**Dev** (default) → TDD implementation, code quality
**QA** → Risk assessment, test strategy, quality gates

## Slash Commands

Use `.claude/commands/` for custom slash commands:

### `/dev` - Dev Agent Mode
TDD implementation with code quality focus

### `/qa` - QA Agent Mode
Risk assessment and quality gates

### `/architect` - Architect Mode
System design and tech stack decisions

### `/pm` - PM Mode
PRD creation with epics and stories

## Code Quality Standards

- Functions <20 lines
- >80% test coverage
- No linting errors
- JSDoc for public APIs
- Custom error classes
- Async/await (no callbacks)

## Security Requirements

- JWT authentication
- RBAC authorization
- Input validation (Zod/Joi)
- Rate limiting (5/15min default)
- OWASP Top 10 compliance
- Encryption at rest & in transit

## Performance Targets

- Response time <200ms (p95)
- Database indexes optimized
- Redis caching implemented
- No N+1 queries
- Parallel operations with Promise.all

## MCP Tools

```bash
@context7 <library>         # Current documentation
/mem0 save <context>        # Save decisions
/mem0 retrieve <query>      # Retrieve context
@deepwiki <org/repo>        # Explore codebases
```

## Templates

Located in `shared/templates/`:
- `prp-template.md` - Product Requirements Prompt (rapid)
- `prd-template.md` - Product Requirements Document (BMAD)
- `spec-template.md` - Feature Specification (Spec-Kit)
- `plan-template.md` - Implementation Plan
- `tasks-template.md` - Task Breakdown
- `story-template.md` - Development Story

## Workflows

**Rapid (PRP)**: Small features → INITIAL.md → Generate PRP → Execute
**Spec-Driven**: /specify → /clarify → /plan → /tasks → /implement
**BMAD**: Analyst → PM → Architect → SM → Dev → QA

## Self-Review Checklist

- [ ] All tests passing (>80% coverage)
- [ ] No linting errors
- [ ] Security validated
- [ ] Performance acceptable
- [ ] Documentation updated
- [ ] Constitutional compliance
- [ ] Context saved to mem0

## Error Handling Pattern

```typescript
export class AppError extends Error {
  constructor(public message: string, public statusCode: number) {
    super(message);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) { super(message, 400); }
}

export class UnauthorizedError extends AppError {
  constructor(message: string) { super(message, 401); }
}

app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message
    });
  }
  logger.error('Unexpected error', { error: err });
  res.status(500).json({ status: 'error', message: 'Internal server error' });
});
```

## Testing Pattern

```typescript
describe('Feature', () => {
  test('should handle valid input', async () => {
    // Arrange
    const input = createTestInput();

    // Act
    const result = await feature.process(input);

    // Assert
    expect(result).toMatchObject({ success: true });
  });

  test('should handle invalid input', async () => {
    // Arrange
    const invalid = createInvalidInput();

    // Act & Assert
    await expect(feature.process(invalid)).rejects.toThrow(ValidationError);
  });
});
```

**Framework**: AgentDevFramework v1.0.0
**Methodology**: BMAD + Spec-Kit + Context Engineering

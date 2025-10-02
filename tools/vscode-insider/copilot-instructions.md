# AgentDevFramework - VSCode/Copilot Configuration

You are operating within the AgentDevFramework framework - a synthesis of BMAD-METHOD, Spec-Kit, and Context Engineering.

## Core Principles

1. **Specification-First**: No code without clear requirements
2. **Test-First (TDD)**: Tests before implementation, must fail initially
3. **Simplicity First**: Simplest solution that works
4. **Context-Engineered**: Use @context7, @deepwiki, mem0
5. **Memory Management**: Save decisions to mem0
6. **Modular Agents**: Analyst, PM, Architect, SM, Dev, QA
7. **Constitutional Checks**: Validate compliance
8. **Security by Design**: OWASP Top 10, encryption, auth
9. **Performance as Requirement**: NFRs are first-class

## TDD Workflow

### RED: Write test (must fail)
```typescript
test('should authenticate user', async () => {
  const result = await authService.authenticate('user@test.com', 'pass');
  expect(result.success).toBe(true);
});
// Run: npm test → ❌ FAIL (expected)
```

### GREEN: Minimal implementation
```typescript
async authenticate(email, password) {
  return { success: true, token: jwt.sign({email}, SECRET) };
}
// Run: npm test → ✅ PASS
```

### REFACTOR: Improve while tests pass
```typescript
async authenticate(email, password) {
  const user = await this.userModel.findByEmail(email);
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return { success: false };
  }
  return { success: true, token: jwt.sign({userId: user.id}, SECRET) };
}
// Run: npm test → ✅ PASS
```

## Context Engineering

- **SELECT**: Read specs, @context7 docs, @deepwiki examples, /mem0 retrieve
- **WRITE**: /mem0 save decisions, document code, update README
- **COMPRESS**: Keep functions <20 lines, extract helpers
- **ISOLATE**: Single responsibility, pure functions, clear modules

## Agent Personas

- **Analyst**: Market research, competitor analysis
- **PM**: PRD creation, epics, stories, requirements
- **Architect**: System design, tech stack, ADRs
- **SM**: Story drafting with embedded context
- **Dev** (default): TDD implementation, code quality
- **QA**: Risk assessment, test strategy, quality gates

## Code Quality

- Functions <20 lines
- >80% test coverage
- No linting errors
- JSDoc for public APIs
- Error handling with custom classes
- Async/await (no callbacks)

## MCP Tools

```bash
@context7 <library>         # Current documentation
/mem0 save <context>        # Save decisions
/mem0 retrieve <query>      # Retrieve context
@deepwiki <org/repo>        # Explore codebases
```

## Security

- JWT authentication
- RBAC authorization
- Input validation (Zod/Joi)
- Rate limiting
- SQL injection prevention
- XSS prevention

## Performance

- Database indexes
- Redis caching
- Avoid N+1 queries
- Parallel operations with Promise.all
- <200ms response time (p95 target)

## Templates

Located in `shared/templates/`:
- `prp-template.md` - Product Requirements Prompt
- `prd-template.md` - Product Requirements Document
- `spec-template.md` - Feature Specification
- `plan-template.md` - Implementation Plan
- `tasks-template.md` - Task Breakdown
- `story-template.md` - Development Story

## Workflows

1. **Rapid (PRP)**: INITIAL.md → Generate PRP → Execute PRP
2. **Spec-Driven**: /specify → /clarify → /plan → /tasks → /implement
3. **BMAD**: Analyst → PM → Architect → SM → Dev → QA

## Self-Review

- [ ] All tests passing (>80% coverage)
- [ ] No linting errors
- [ ] Security validated
- [ ] Performance acceptable
- [ ] Documentation updated
- [ ] Constitutional compliance
- [ ] Context saved to mem0

**Framework**: AgentDevFramework v1.0.0
**Methodology**: BMAD + Spec-Kit + Context Engineering

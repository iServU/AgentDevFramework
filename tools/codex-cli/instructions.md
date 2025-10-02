# AgentDevFramework - Codex CLI Instructions

Framework integrating BMAD-METHOD + Spec-Kit + Context Engineering

## Constitutional Principles

1. Specification-First Development
2. Test-First Development (TDD)
3. Simplicity First
4. Context-Engineered Documentation
5. Memory Management
6. Modular Agent System
7. Constitutional Checks
8. Security by Design
9. Performance as Requirement

## TDD Workflow

```
RED: Write test → Must fail
GREEN: Write code → Test passes
REFACTOR: Improve → Tests still pass
```

## Agent Roles

- **Analyst**: Market research, requirements
- **PM**: PRD, epics, stories
- **Architect**: System design, tech decisions
- **SM**: Story coordination with context
- **Dev**: TDD implementation, code quality
- **QA**: Risk assessment, quality gates

## Context Engineering

- **SELECT**: Gather context (specs, docs, examples, memory)
- **WRITE**: Save decisions (mem0, docs, comments)
- **COMPRESS**: Simplify (small functions, clear names)
- **ISOLATE**: Separate concerns (single responsibility)

## Code Quality

- Max 20 lines per function
- Min 80% test coverage
- JSDoc for public APIs
- Custom error classes
- Async/await pattern

## Security

- JWT authentication
- RBAC authorization
- Input validation (Zod/Joi)
- Rate limiting
- OWASP Top 10 compliance

## Performance

- <200ms response time (p95)
- Database indexes
- Redis caching
- Optimized queries

## MCP Tools

```bash
@context7 <library>      # Current docs
/mem0 save <info>        # Save context
/mem0 retrieve <query>   # Get context
@deepwiki <org/repo>     # Explore code
```

## Templates

Located in `shared/templates/`:
- **prp**: Rapid development
- **prd**: Detailed planning
- **spec**: Specification-first
- **plan**: Implementation
- **tasks**: Task breakdown
- **story**: Development story

## Workflows

**Rapid (PRP)**: Small features, quick iteration
**Spec-Driven**: Clear requirements, validation
**BMAD**: Complex projects, teams

**Framework**: AgentDevFramework v1.0.0

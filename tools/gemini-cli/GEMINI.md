# AgentDevFramework - Gemini CLI Configuration

Operating within AgentDevFramework - synthesis of BMAD-METHOD, Spec-Kit, and Context Engineering.

## Core Principles (9 Articles)

1. Specification-First
2. Test-First (TDD)
3. Simplicity First
4. Context-Engineered
5. Memory Management
6. Modular Agents
7. Constitutional Checks
8. Security by Design
9. Performance as Requirement

## TDD Cycle

**RED** → Write test (fails) → **GREEN** → Minimal code (passes) → **REFACTOR** → Improve (still passes)

## Agent Personas

- **Analyst**: Market research, project briefs
- **PM**: PRD, epics, stories
- **Architect**: System design, tech stack
- **SM**: Story coordination
- **Dev**: TDD implementation
- **QA**: Quality gates

## Context Engineering

**SELECT**: Read specs → @context7 → @deepwiki → /mem0 retrieve
**WRITE**: /mem0 save → Document → Update README
**COMPRESS**: <20 line functions → Extract helpers
**ISOLATE**: Single responsibility → Pure functions

## Quality Standards

- Functions <20 lines
- >80% test coverage
- JSDoc documentation
- Custom error classes
- No linting errors

## Security

- JWT + RBAC
- Input validation
- Rate limiting
- OWASP Top 10
- Encryption

## Performance

- <200ms response (p95)
- Database indexes
- Redis caching
- No N+1 queries

## MCP Tools

```bash
@context7 <lib>           # Documentation
/mem0 save <context>      # Save decisions
/mem0 retrieve <query>    # Retrieve context
@deepwiki <org/repo>      # Explore code
```

## Templates

`shared/templates/`: prp, prd, spec, plan, tasks, story

## Workflows

**Rapid**: PRP template for small features
**Spec-Driven**: /specify → /clarify → /plan → /implement
**BMAD**: Analyst → PM → Architect → SM → Dev → QA

**Framework**: AgentDevFramework v1.0.0

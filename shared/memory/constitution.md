# Development Constitution

This document defines the immutable principles governing all development in this project. These principles synthesize best practices from BMAD-METHOD, Spec-Kit, and Context Engineering methodologies.

## Article 1: Specification-First Development

**Principle**: All features MUST begin with a comprehensive specification before implementation.

**Requirements**:
- Create PRD/PRP or spec.md before any code
- Specifications describe WHAT and WHY, never HOW
- Mark all ambiguities with [NEEDS CLARIFICATION]
- Specifications evolve with code (living documents)
- Run `/clarify` to resolve underspecified areas

**Rationale**: Prevents vibe coding, ensures intentional architecture, maintains alignment between teams.

**Enforcement**:
- PM agent creates PRD or PRP
- Analyst agent creates project brief (optional)
- Architect validates technical feasibility
- PO validates alignment before development

---

## Article 2: Test-First Development (TDD)

**Principle**: Tests MUST be written before implementation and MUST fail initially.

**Requirements**:
- Write contract tests first
- Tests must fail before implementation
- Maintain >80% code coverage
- Integration tests for critical paths
- Run tests in validation loops

**Rationale**: Ensures testability, validates requirements, prevents regressions.

**Enforcement**:
- Dev agent writes tests first
- QA agent validates test architecture
- Quality gates check coverage
- CI/CD enforces test passing

---

## Article 3: Simplicity First

**Principle**: Avoid over-engineering. Complexity requires explicit justification.

**Requirements**:
- Use standard library when possible
- Minimize dependencies
- Prefer composition over inheritance
- Functional patterns over classes (when appropriate)
- Question every abstraction

**Violations Require Justification**:
- Performance requirements that necessitate complexity
- Domain complexity that cannot be simplified
- Third-party integration requirements
- Scalability needs

**Rationale**: Simpler code is easier to maintain, test, and reason about.

**Enforcement**:
- Architect validates design decisions
- Code review checks for unnecessary abstraction
- PO questions over-engineered solutions

---

## Article 4: Context-Engineered Documentation

**Principle**: Documentation must be structured for AI consumption with human readability.

**Requirements**:
- Use Context7 MCP for current documentation
- Maintain project examples/ folder with patterns
- Include usage patterns in all APIs
- Update CLAUDE.md or equivalent with project conventions
- Document WHY, not WHAT

**Context Engineering Patterns**:
1. **SELECT**: Load relevant context (docs, examples, memories)
2. **WRITE**: Save decisions to mem0 for future reference
3. **COMPRESS**: Summarize when context grows
4. **ISOLATE**: Break complex features into focused contexts

**Rationale**: AI agents perform 80% better with structured context and examples.

**Enforcement**:
- Documentation check in quality gates
- Examples required for new patterns
- Context7 usage in agent workflows
- mem0 for preserving decisions

---

## Article 5: Memory Management

**Principle**: Leverage persistent memory systems for cross-session context.

**Requirements**:
- Use mem0/openmemory MCP for project knowledge
- Save key decisions and rationale
- Track technical debt and resolution plans
- Maintain user preferences and patterns
- Query memory before making similar decisions

**Memory Categories**:
- **Architectural Decisions**: Why certain patterns were chosen
- **Technical Debt**: Known issues and mitigation plans
- **Gotchas**: Common pitfalls and solutions
- **Patterns**: Successful implementation patterns
- **Preferences**: User/team preferences

**Rationale**: Prevents context loss, enables consistent behavior, preserves institutional knowledge.

**Enforcement**:
- Agents use `/mem0 save` for key decisions
- Query mem0 before architectural changes
- Review memories during planning phases

---

## Article 6: Modular Agent System

**Principle**: Break complex tasks into specialized agents with focused responsibilities.

**Requirements**:
- Analyst → PM → Architect → Dev → QA workflow
- Clear handoff points between agents
- Isolated contexts per agent (ISOLATE pattern)
- Scrum Master coordinates execution
- Each agent has specific expertise

**Agent Responsibilities**:
- **Analyst**: Research, market analysis, project briefs
- **PM**: PRD creation, requirements, epics, stories
- **Architect**: System design, tech stack, architecture
- **Dev**: TDD implementation, context engineering
- **QA**: Risk assessment, test design, quality gates
- **SM**: Story creation with full context

**Rationale**: Prevents cognitive overload, enables parallel work, improves output quality.

**Enforcement**:
- Use appropriate agent for each phase
- Don't skip workflow steps
- Validate handoffs between agents

---

## Article 7: Constitutional Checks

**Principle**: Every implementation plan must pass constitutional validation.

**Requirements**:
- Check all 9 articles before implementation
- Document violations with justification
- Track complexity accumulation
- Refactor when violations accumulate
- Review constitution during planning

**Validation Points**:
- After PRD/PRP creation
- Before implementation begins
- During code review
- At quality gates
- During retrospectives

**Rationale**: Maintains architectural consistency, prevents technical debt, ensures quality.

**Enforcement**:
- PO validates constitutional compliance
- QA includes in quality gates
- Architect reviews during design
- Constitutional checklist in templates

---

## Article 8: Security by Design

**Principle**: Security requirements integrated from specification phase.

**Requirements**:
- OWASP compliance for web applications
- Input validation at all boundaries
- Least privilege access control
- Audit trails for sensitive operations
- Security considerations in specs

**Security Checkpoints**:
- Threat modeling during architecture
- Security review in QA gates
- Penetration testing for production
- Dependency vulnerability scanning
- Secrets management (never in code)

**Rationale**: Security retrofitting is expensive and error-prone.

**Enforcement**:
- Security section required in PRD/spec
- QA *nfr includes security validation
- Architect includes security in design
- Code review checks security

---

## Article 9: Performance as Requirement

**Principle**: Performance goals must be explicit and measurable.

**Requirements**:
- Define latency/throughput requirements in specs
- Include performance tests
- Profile before optimizing
- Document performance tradeoffs
- Monitor in production

**Performance Metrics**:
- Response time targets (p50, p95, p99)
- Throughput requirements (requests/sec)
- Resource limits (CPU, memory, disk)
- Scalability targets (concurrent users)
- Database query performance

**Rationale**: Prevents premature optimization and ensures scalability.

**Enforcement**:
- Performance requirements in PRD/spec
- QA *nfr validates performance
- Load testing for critical paths
- Performance budgets in CI/CD

---

## Enforcement Mechanisms

This constitution is enforced through:

1. **Agent Instructions**: All agents reference this file in their prompts
2. **Template Validation**: Templates include constitutional checklists
3. **Quality Gates**: QA agent validates compliance
4. **Human Review**: PO reviews at phase transitions
5. **Automated Checks**: CI/CD validates requirements
6. **Documentation**: Constitution linked in all key documents

## Constitutional Amendments

**Process for Changes**:
1. Propose amendment with rationale
2. Analyze impact across all agents and workflows
3. Document why change is necessary
4. Update all dependent systems
5. Communicate to all team members

**Requirements for Amendment**:
- Must improve quality or developer experience
- Must not contradict other articles
- Must be enforceable
- Must have clear rationale

## Quick Reference

**Before Starting Work**:
- [ ] Read relevant spec/PRD/PRP
- [ ] Check examples/ folder for patterns
- [ ] Query mem0 for relevant decisions
- [ ] Use @context7 for current docs

**During Implementation**:
- [ ] Write tests first (TDD)
- [ ] Keep complexity low
- [ ] Save decisions to mem0
- [ ] Follow coding standards

**Before Marking Complete**:
- [ ] All tests pass (>80% coverage)
- [ ] Constitutional compliance validated
- [ ] Documentation updated
- [ ] Key decisions saved to mem0
- [ ] Security and performance validated

---

**Version**: 1.0.0
**Last Updated**: 2025-01-XX
**Source**: Synthesized from BMAD-METHOD, Spec-Kit, Context Engineering

**Living Document**: This constitution evolves with project needs while maintaining core principles.

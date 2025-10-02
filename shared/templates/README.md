# Template Library

This directory contains all templates for the AgentDevFramework, synthesizing best practices from BMAD-METHOD, Spec-Kit, Context Engineering, and PRPs Agentic Engineering.

## Template Categories

### PRPs Templates (Product Requirement Prompts)

**Philosophy**: One-pass implementation success through comprehensive context and validation

#### `prp_base.md` - Comprehensive Feature Implementation
- **Use For**: New features requiring detailed implementation
- **Time**: 30-45 minutes upfront
- **Validation**: 4-level comprehensive (Syntax, Unit, Integration, Creative)
- **Complexity**: Medium-High
- **Best For**: Feature implementation with full context, implementation blueprint, and validation loops

#### `prp_spec.md` - High/Mid/Low Level Objectives
- **Use For**: Structured specifications with objectives hierarchy
- **Time**: 20-30 minutes upfront
- **Validation**: Level 1-2 (Syntax and Unit tests)
- **Complexity**: Medium
- **Best For**: Rapid prototyping with clear objectives, implementation notes, and context

#### `prp_task.md` - Information-Dense Tasks
- **Use For**: Sprint tasks, bug fixes, tactical implementation
- **Time**: 5-10 minutes upfront
- **Validation**: Checkpoint-based inline validation
- **Complexity**: Low
- **Best For**: Task management with CREATE/UPDATE/READ/FIND actions and immediate validation

#### `prp_planning.md` - PRD Generation with Diagrams
- **Use For**: Planning phase, PRD generation
- **Time**: 1-2 hours upfront
- **Validation**: Pre-implementation checklist
- **Complexity**: High
- **Best For**: Comprehensive planning with mermaid diagrams, user stories, architecture, and implementation strategy

#### `prp_story_workflow.md` - Story PRP Workflow Guide
- **Use For**: Understanding Story PRP workflow and best practices
- **Time**: Reference guide
- **Validation**: Inline per-task validation
- **Complexity**: Reference
- **Best For**: Converting user stories/tasks from Jira/Linear into executable implementation plans

#### `prp-template.md` (Original)
- **Use For**: Original Context Engineering PRP template
- **Time**: 10-20 minutes upfront
- **Validation**: Basic validation loop
- **Complexity**: Low-Medium
- **Best For**: Quick feature implementation with validation

### BMAD Templates

#### `prd-template.md` - Product Requirements Document
- **Use For**: Comprehensive product requirements
- **Time**: 1-2 hours
- **Best For**: Large features, new products, enterprise projects
- **Includes**: Epics, stories, acceptance criteria, technical requirements

#### `story-template.md` - User Story with Embedded Context
- **Use For**: Individual user stories with full implementation context
- **Time**: 30-60 minutes per story
- **Best For**: Story-driven development, team handoffs
- **Includes**: Context, acceptance criteria, technical approach, validation

### Spec-Kit Templates

#### `spec-template.md` - Formal Specification
- **Use For**: Detailed specifications with validation checkpoints
- **Time**: 30-60 minutes
- **Best For**: Clear scope, validation needed, constitutional compliance
- **Includes**: Requirements, open questions, implementation notes, validation gates

#### `plan-template.md` - Implementation Plan
- **Use For**: Detailed implementation planning
- **Time**: 20-30 minutes
- **Best For**: Breaking down specs into actionable tasks
- **Includes**: Task breakdown, dependencies, timeline

#### `tasks-template.md` - Task List
- **Use For**: Granular task tracking
- **Time**: 15-30 minutes
- **Best For**: Detailed task management with status tracking
- **Includes**: Task list, dependencies, acceptance criteria, progress tracking

## Template Selection Matrix

| Template | Workflow Level | Use Case | Time | Validation | Complexity |
|----------|---------------|----------|------|------------|-----------|
| **prp_task.md** | Level 1 (Rapid) | Sprint tasks, bug fixes | 5-10 min | Inline | Low |
| **prp-template.md** | Level 1 (Rapid) | Quick features | 10-20 min | Basic | Low-Med |
| **prp_spec.md** | Level 1-2 | Rapid prototyping | 20-30 min | L1-L2 | Medium |
| **prp_base.md** | Level 2 (Balanced) | Feature implementation | 30-45 min | 4-level | Med-High |
| **spec-template.md** | Level 2 (Balanced) | Formal specifications | 30-60 min | Gates | Medium |
| **prp_planning.md** | Level 3 (Comprehensive) | PRD with diagrams | 1-2 hours | Pre-impl | High |
| **prd-template.md** | Level 3 (Comprehensive) | Product requirements | 1-2 hours | - | High |
| **story-template.md** | Level 2-3 | Story-driven dev | 30-60 min | Context | Medium |

## 4-Level Validation System (From PRPs)

All PRP templates include a comprehensive validation system:

### Level 1: Syntax & Style
```bash
ruff check src/ --fix
mypy src/
ruff format src/
```

### Level 2: Unit Tests
```bash
pytest tests/ -v
pytest tests/ --cov=src --cov-report=term-missing
```

### Level 3: Integration Testing
```bash
# Service startup
python main.py &

# Health checks
curl -f http://localhost:8000/health

# API testing
curl -X POST http://localhost:8000/endpoint -d '{"test": "data"}'
```

### Level 4: Creative & Domain-Specific
```bash
# MCP server validation
playwright-mcp --test-user-journey
docker-mcp --build --test --cleanup

# Performance testing
ab -n 100 -c 10 http://localhost:8000/endpoint

# Security scanning
bandit -r src/
```

## Best Practices

### Context is King (PRPs Philosophy)
- Include ALL necessary documentation, examples, and gotchas
- Provide direct references instead of broad descriptions
- Use ai_docs/ directory for curated documentation

### Information Density
- Use keywords and patterns from the codebase
- Reference specific file paths and line numbers
- Include code snippets and examples

### Validation Loops
- Provide executable tests/lints the AI can run and fix
- Make validation commands simple and fast
- Include IF_FAIL hints for common issues

### Progressive Success
- Start simple, validate, then enhance
- Don't skip validation steps
- Fix forward when validation fails

## Anti-Patterns to Avoid

- ❌ Don't create minimal context prompts - context is everything
- ❌ Don't skip validation steps - they're critical for one-pass success
- ❌ Don't ignore the structured format - it's battle-tested
- ❌ Don't create new patterns when existing templates work
- ❌ Don't hardcode values that should be config

## Template Usage by Workflow

### Level 1: Rapid Development
**Templates**: prp_task.md, prp-template.md
**Time**: 5-20 minutes upfront
**Best For**: Sprint tasks, bug fixes, solo dev

### Level 2: Specification-Driven
**Templates**: prp_base.md, prp_spec.md, spec-template.md
**Time**: 30-60 minutes upfront
**Best For**: New features, clear scope, teams

### Level 3: BMAD Comprehensive
**Templates**: prp_planning.md, prd-template.md, story-template.md
**Time**: 1-4 hours upfront
**Best For**: Complex projects, enterprise, unclear requirements

## Related Documentation

- [FRAMEWORK-OVERLAP.md](../../FRAMEWORK-OVERLAP.md) - Complete framework synthesis analysis
- [Workflow Guide](../../docs/workflows/) - Workflow-specific documentation
- [PRPs Reference](../../references/prps-agentic/) - Original PRPs framework

---

**Framework**: AgentDevFramework
**Version**: 1.0.0
**Last Updated**: 2024-10-01

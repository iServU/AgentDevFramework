# Framework Overlap Analysis & Best Element Synthesis

**Frameworks Analyzed**:
- **BMAD-METHOD** - [GitHub](https://github.com/bmad-code-org/BMAD-METHOD) by BMad Code, LLC
- **Spec-Kit** - [GitHub](https://github.com/github/spec-kit) by GitHub (Den Delimarsky, John Lam)
- **Context Engineering** - [GitHub](https://github.com/coleam00/context-engineering-intro) by Cole Medin
- **PRPs Agentic Engineering** - [GitHub](https://github.com/Wirasm/PRPs-agentic-eng) by Rasmus Widing

## Overlap Matrix

### Constitutional Principles

| Principle | BMAD | Spec-Kit | Context Eng | PRPs | Synthesized |
|-----------|------|----------|-------------|------|-------------|
| Specification-First | ✓ (PRD/Stories) | ✓✓ (Core) | ✓ (PRP) | ✓✓ (PRP) | **ESSENTIAL** |
| Test-First (TDD) | ✓ (Dev agent) | ✓✓ (Article 2) | ✓ (Validation) | ✓✓ (4-level validation) | **ESSENTIAL** |
| Quality Gates | ✓✓ (QA agent) | ✓ (Checkpoints) | ~ (Validation loops) | ✓✓ (Validation loops) | **IMPORTANT** |
| Context Management | ✓ (Story context) | ~ (Research.md) | ✓✓ (4 patterns) | ✓✓ (Context-first) | **ESSENTIAL** |
| Simplicity First | ~ | ✓✓ (Article 3) | ✓ (Minimal overhead) | ✓ (One-pass success) | **ESSENTIAL** |
| Security by Design | ✓ (QA checks) | ✓✓ (Article 8) | ~ | ~ | **IMPORTANT** |
| Performance as Req | ✓ (NFRs) | ✓✓ (Article 9) | ~ | ~ | **IMPORTANT** |
| Agent Specialization | ✓✓ (6 agents) | ~ | ~ | ~ | **OPTIONAL** |
| Memory Management | ✓ (mem0) | ~ | ✓✓ (WRITE pattern) | ✓ (ai_docs/) | **ESSENTIAL** |
| One-Pass Implementation | ~ | ~ | ~ | ✓✓ (Core goal) | **IMPORTANT** |

**Legend**: ✓✓ = Core strength, ✓ = Supported, ~ = Partial/Implicit

### Workflow Patterns

| Pattern | BMAD | Spec-Kit | Context Eng | PRPs | Best Source | When to Use |
|---------|------|----------|-------------|------|-------------|-------------|
| **Research Phase** | Analyst agent | Research.md | ~ | Web search + docs | **BMAD+PRPs** | Unclear requirements, new domain |
| **Requirements** | PRD (comprehensive) | Spec (structured) | PRP (compact) | PRP (information-dense) | **PRPs** | One-pass implementation goal |
| **Clarification** | ~ (Implicit in SM) | /clarify phase | ~ | Context completeness check | **Spec-Kit+PRPs** | Ambiguous requirements |
| **Architecture** | Architect agent | ~ (In spec) | ~ | In PRP blueprint | **BMAD+PRPs** | Complex systems, tech decisions |
| **Planning** | SM story creation | /plan phase | ~ | Planning PRP template | **PRPs** | PRD generation with diagrams |
| **Task Breakdown** | ~ (Implicit) | /tasks phase | ~ | Task PRP template | **PRPs+Spec** | Sprint tasks, bug fixes |
| **Implementation** | Dev agent (TDD) | /implement | /execute-prp | PRP runner (interactive/headless) | **All 4** | TDD from all |
| **Quality Assurance** | QA agent (6 commands) | Validation gates | Validation loops | 4-level validation | **PRPs+BMAD** | Most comprehensive |
| **Story Workflow** | SM coordination | ~ | ~ | Story PRP template | **PRPs+BMAD** | User stories, tactical tasks |

### Context Engineering Patterns

| Pattern | BMAD Usage | Spec-Kit Usage | Context Eng | Synthesis |
|---------|------------|----------------|-------------|-----------|
| **SELECT** | Story reads PRD/Arch | Research.md references | Core pattern | **Use everywhere** - Gather context before work |
| **WRITE** | mem0 decisions | ~ | Core pattern | **Use everywhere** - Save decisions via mem0 |
| **COMPRESS** | Story sharding | ~ | Core pattern | **Use when needed** - Large features/context |
| **ISOLATE** | Agent separation | Spec sections | Core pattern | **Use when needed** - Complex features |

## Best Elements Extraction

### From BMAD-METHOD (Use When: Large/Complex Projects)

**Always Include:**
1. ✅ **Agent persona patterns** - Even in condensed mode, agents provide mental models
2. ✅ **Story-driven context embedding** - Full context in implementation files
3. ✅ **QA quality gates** - *risk, *design, *review commands
4. ✅ **Technical preferences** - Bias decisions based on team/org standards

**Include When Complex:**
5. 🔶 **Analyst agent workflow** - Market research, competitor analysis (skip if domain known)
6. 🔶 **Full PRD template** - Comprehensive requirements (use PRP for simple features)
7. 🔶 **Architecture phase** - Dedicated system design (inline for simple projects)
8. 🔶 **Epic sharding** - Break large epics into manageable pieces

**Example Scaling:**
- **Simple feature**: Use Dev agent persona + PRP template + inline architecture
- **Medium feature**: Use PM agent + Spec template + Architect consultation
- **Complex feature**: Full BMAD workflow with all 6 agents

### From Spec-Kit (Use When: Validation Critical)

**Always Include:**
1. ✅ **9 Constitutional Articles** - Core governance principles
2. ✅ **Specification-first mandate** - No code without requirements
3. ✅ **Test-first enforcement** - TDD is non-negotiable
4. ✅ **Simplicity-first principle** - Choose simplest solution

**Include When Needed:**
5. 🔶 **/clarify phase** - When requirements ambiguous
6. 🔶 **Cross-artifact validation** - When multiple docs need consistency
7. 🔶 **Constitutional checks** - When quality gates critical

**Example Scaling:**
- **Trusted solo dev**: Skip /clarify, trust dev judgment
- **Team environment**: Add /clarify phase for alignment
- **Compliance-critical**: Full constitutional checks at each phase

### From Context Engineering (Always Include)

**Core Patterns (Non-negotiable):**
1. ✅ **SELECT pattern** - Gather context before starting
2. ✅ **WRITE pattern** - Save decisions to mem0
3. ✅ **COMPRESS pattern** - Manage context growth
4. ✅ **ISOLATE pattern** - Separate concerns

**PRP System (Use When Appropriate):**
5. ✅ **PRP template** - For small/clear features
6. ✅ **INITIAL.md pattern** - Quick feature description
7. ✅ **Validation loops** - Self-correcting execution

**Example Usage:**
- **All projects**: Use 4 core patterns throughout
- **Small features**: PRP template instead of full PRD
- **Medium features**: Hybrid - PRP + clarification + plan
- **Large features**: Full PRD but apply context patterns

### From PRPs Agentic Engineering (Always Include for AI-Driven Development)

**Core Philosophy (Essential):**
1. ✅ **Context is King** - Comprehensive context enables one-pass success
2. ✅ **Information Dense** - Use keywords, patterns, examples from codebase
3. ✅ **Validation Loops** - Executable tests/lints the AI can run and fix
4. ✅ **Progressive Success** - Start simple, validate, then enhance

**PRP Templates (Choose Based on Need):**
5. ✅ **Base PRP** (`prp_base.md`) - Comprehensive feature implementation with 4-level validation
6. ✅ **Story PRP** (`prp_story.md`) - Sprint tasks, bug fixes, tactical implementation
7. ✅ **Spec PRP** (`prp_spec.md`) - High/mid/low-level objectives with implementation notes
8. ✅ **Task PRP** (`prp_task.md`) - Information-dense tasks with inline validation
9. ✅ **Planning PRP** (`prp_planning.md`) - PRD generation with mermaid diagrams

**4-Level Validation System:**
10. ✅ **Level 1: Syntax & Style** - `ruff check --fix && mypy .`
11. ✅ **Level 2: Unit Tests** - `pytest tests/ -v`
12. ✅ **Level 3: Integration** - API testing, database validation
13. ✅ **Level 4: Creative/Domain** - MCP servers, performance, security

**AI Documentation Curation:**
14. ✅ **ai_docs/ directory** - Curated documentation for context injection
15. ✅ **CLAUDE.md** - Project-specific AI guidance (framework patterns, anti-patterns)

**Example Usage:**
- **Sprint tasks**: Story PRP template with focused context
- **New features**: Base PRP template with comprehensive context
- **Bug fixes**: Task PRP template with precise validation
- **Planning phase**: Planning PRP template to generate PRD with diagrams
- **Rapid prototyping**: Spec PRP template for high-level implementation

## Synthesized Workflow Scaling

### Level 1: Minimal (Rapid/Solo)

**Time**: 15-30 minutes upfront
**Best For**: Solo dev, clear requirements, small features, sprint tasks

```
Constitution (5 min) → PRP (10 min) → Execute with 4-Level Validation (ongoing)
   └─ Context Eng patterns (SELECT, WRITE)
   └─ PRPs validation loops
   └─ Dev agent persona
   └─ Essential principles only
```

**From BMAD**: Dev agent persona, story context pattern
**From Spec-Kit**: 3 essential principles (spec-first, test-first, context-driven)
**From Context Eng**: All 4 patterns, PRP template
**From PRPs**: Story/Task PRP template, 4-level validation, context-first approach

**Templates**: `prp_story.md`, `prp_task.md`

### Level 2: Balanced (Spec-Driven)

**Time**: 1-2 hours upfront
**Best For**: Teams, medium complexity, some ambiguity, new features

```
Constitution (5 min) → Spec/Base PRP (30 min) → Clarify (15 min) → Plan (20 min) → Tasks (15 min) → Implement with Validation (ongoing)
   └─ Context Eng patterns throughout
   └─ PRPs context completeness check
   └─ Dev + QA agent personas
   └─ Essential + Important principles
   └─ Quality gates + 4-level validation
```

**From BMAD**: Dev + QA agents, quality gates (*risk, *review)
**From Spec-Kit**: Full workflow structure, clarification phase, 6 principles
**From Context Eng**: All 4 patterns applied throughout
**From PRPs**: Base PRP template, comprehensive context, implementation blueprint, validation loops

**Templates**: `prp_base.md`, `prp_spec.md`, `spec-template.md`

### Level 3: Comprehensive (BMAD Full)

**Time**: 4-8 hours upfront
**Best For**: Large projects, teams, unclear requirements, enterprise

```
Constitution (10 min) → Research (1-2h) → Planning PRP/PRD (1-2h) → Architecture (1-2h) → Stories (1h) → Implement (ongoing) → QA Gates + 4-Level Validation (ongoing)
   └─ All 6 agents
   └─ Context Eng patterns in each phase
   └─ PRPs information-dense approach
   └─ All 9 constitutional principles
   └─ Full quality gates + comprehensive validation
```

**From BMAD**: All 6 agents, full workflow, epic sharding, quality gates
**From Spec-Kit**: All 9 principles, cross-artifact validation, constitutional checks
**From Context Eng**: All 4 patterns, mem0 for decisions, examples-driven
**From PRPs**: Planning PRP template with diagrams, ai_docs/ curation, comprehensive validation system

**Templates**: `prp_planning.md`, `prp_base.md`, `prd-template.md`, `story-template.md`

## Overlap-Driven Recommendations

### When Requirements Are Clear

**Use**:
- PRP template (Context Eng) instead of full PRD
- Inline architecture notes instead of separate Architecture phase
- Skip Analyst unless entering new domain

**Reasoning**: BMAD and Spec-Kit both over-specify for clear requirements

### When Requirements Are Ambiguous

**Use**:
- /clarify phase (Spec-Kit) - structured question answering
- Analyst agent (BMAD) if domain unclear
- PM agent (BMAD) to structure requirements into PRD

**Reasoning**: Spec-Kit's clarification + BMAD's research agents handle ambiguity best

### When Quality is Critical

**Use**:
- Full QA agent workflow (BMAD): *risk → *design → *trace → *nfr → *review → *gate
- Constitutional checks (Spec-Kit): Validate each phase
- Validation loops (Context Eng): Self-correcting execution

**Reasoning**: All four frameworks have quality mechanisms - use all

### When Speed is Critical

**Use**:
- Story/Task PRP workflow (PRPs): Story description → PRP → Execute with inline validation
- Essential principles only (3 from Spec-Kit)
- Dev agent persona only (BMAD)
- COMPRESS pattern aggressively (Context Eng)
- 4-level validation for rapid feedback (PRPs)

**Reasoning**: PRPs Story/Task templates are fastest for tactical work, with immediate validation

### When Team Coordination Needed

**Use**:
- Full agent workflow (BMAD): Clear role separation
- Handoff documentation in stories (BMAD)
- Constitutional compliance checks (Spec-Kit): Team alignment
- WRITE pattern heavily (Context Eng): Shared memory via mem0

**Reasoning**: BMAD's agent model maps to team roles perfectly

## Implementation Decision Tree

```
START
  │
  ├─ New project?
  │   ├─ Yes → Team size?
  │   │   ├─ Solo → Complexity?
  │   │   │   ├─ Simple → Level 1 (PRP)
  │   │   │   ├─ Medium → Level 2 (Spec-Driven)
  │   │   │   └─ Complex → Level 3 (BMAD) or Level 2 with consultation
  │   │   └─ Team → Level 2 or 3 based on complexity
  │   │
  │   └─ No → Read existing docs
  │       ├─ Has PRD → Use BMAD agents for new features
  │       ├─ Has Specs → Use Spec-Kit workflow
  │       └─ Minimal docs → Analyze codebase, then Level 1 or 2
  │
  └─ What are you building?
      ├─ Small feature → Level 1
      ├─ Medium feature → Level 2
      └─ Large/Epic → Level 3
```

## Condensed Rules Generator

Based on answers to init.js questions, generate rules with:

### Minimal Configuration

```markdown
# Core Principles (3)
1. Specification-First
2. Test-First (TDD)
3. Context-Driven (SELECT/WRITE)

# Workflow
PRP → Execute with TDD

# Agents
- Dev (you)

# Templates
- prp-template.md

# MCP Tools
- mem0 (save decisions)
```

### Balanced Configuration

```markdown
# Core Principles (6)
1. Specification-First
2. Test-First (TDD)
3. Context-Driven
4. Simplicity First
5. Security by Design
6. Performance as Requirement

# Workflow
Spec → Clarify → Plan → Tasks → Implement

# Agents
- Dev (TDD implementation)
- QA (quality gates: *risk, *review)

# Templates
- spec-template.md
- plan-template.md
- tasks-template.md

# MCP Tools
- context7 (docs)
- mem0 (decisions)
- deepwiki (examples)
```

### Comprehensive Configuration

```markdown
# Core Principles (All 9)
1. Specification-First
2. Test-First (TDD)
3. Simplicity First
4. Context-Engineered Documentation
5. Memory Management
6. Modular Agent System
7. Constitutional Checks
8. Security by Design
9. Performance as Requirement

# Workflow
Analyst → PM → Architect → SM → Dev → QA

# Agents
- Analyst (research)
- PM (PRD creation)
- Architect (system design)
- SM (story coordination)
- Dev (TDD implementation)
- QA (quality gates: *risk, *design, *trace, *nfr, *review, *gate)

# Templates
- prd-template.md
- spec-template.md
- plan-template.md
- tasks-template.md
- story-template.md

# MCP Tools
- All 7 tools enabled
```

## Key Insight: Composable Elements

The framework should be **composable**:

- **Base layer** (always): Context Eng patterns + 3 essential principles
- **+ Validation layer** (when needed): Spec-Kit clarify + quality gates
- **+ Agent layer** (when complex): BMAD agents for specialization
- **+ Governance layer** (when critical): Full constitutional compliance

This allows users to:
1. Start minimal (Level 1)
2. Add layers as project grows
3. Remove layers when appropriate
4. Mix and match based on phase

---

## PRP-Specific Integration Patterns

### One-Pass Implementation Strategy (From PRPs)

**Goal**: Ship production-ready code on the first pass

**Requirements**:
1. **Comprehensive Context** - Include ALL documentation, examples, gotchas
2. **Information Density** - Use keywords and patterns from codebase
3. **Executable Validation** - Provide commands AI can run and fix
4. **Progressive Success** - Start simple, validate, enhance

**Apply To**:
- Level 1 workflows: Story/Task PRPs with inline validation
- Level 2 workflows: Base PRPs with 4-level validation
- Level 3 workflows: Planning PRPs for comprehensive PRDs

### PRP Template Selection Guide

| Template | Use Case | Time | Validation | Complexity |
|----------|----------|------|------------|-----------|
| **prp_story.md** | Sprint tasks, bug fixes | 10-15 min | Inline per-task | Low |
| **prp_task.md** | Tactical implementation | 5-10 min | Checkpoint-based | Low |
| **prp_spec.md** | High/mid/low objectives | 20-30 min | Level 1-2 | Medium |
| **prp_base.md** | Feature implementation | 30-45 min | 4-level comprehensive | Medium-High |
| **prp_planning.md** | PRD with diagrams | 1-2 hours | Pre-implementation | High |

### ai_docs/ Directory Pattern

**Purpose**: Curate documentation for AI context injection

**Structure**:
```
PRPs/ai_docs/
├── framework_docs/      # Claude Code, tools documentation
├── library_docs/        # Tech stack specific docs
├── project_patterns/    # Codebase conventions
└── gotchas/            # Known issues, constraints
```

**Usage**:
- Reference in PRP context sections
- Include in tool slash commands
- Pipe to AI agents during execution

### CLAUDE.md Pattern

**Purpose**: Project-specific AI guidance

**Include**:
- Core principles and anti-patterns
- Development commands (test, lint, run)
- Project structure understanding
- Validation gates
- Success patterns

**Integration**: Place in project root, auto-loaded by Claude Code

---

**Framework**: AgentDevFramework
**Version**: 1.0.0
**Philosophy**: Flexible scaling from minimal to comprehensive, with one-pass implementation as goal
**Frameworks Integrated**: BMAD-METHOD, Spec-Kit, Context Engineering, PRPs Agentic Engineering

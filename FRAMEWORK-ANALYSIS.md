# Framework Analysis: BMAD-METHOD, Spec-Kit, Context Engineering, PRPs Agentic Engineering

## Executive Summary

This document analyzes four leading AI development frameworks to extract their best practices and synthesize them into a unified, compact framework optimized for one-pass implementation success.

## Source Frameworks

- **BMAD-METHOD** by BMad Code, LLC - [GitHub](https://github.com/bmad-code-org/BMAD-METHOD)
- **Spec-Kit** by GitHub (Den Delimarsky, John Lam) - [GitHub](https://github.com/github/spec-kit)
- **Context Engineering** by Cole Medin - [GitHub](https://github.com/coleam00/context-engineering-intro)
- **PRPs Agentic Engineering** by Rasmus Widing - [GitHub](https://github.com/Wirasm/PRPs-agentic-eng)

## Framework Comparison

### BMAD-METHOD

**Strengths:**
- Specialized agent personas (Analyst, PM, Architect, Dev, QA, Scrum Master)
- Two-phase workflow (Planning → Development)
- Context-engineered story files with complete specification context
- Quality gates and test architecture (QA agent with *risk, *design, *trace, *nfr, *review)
- Expansion pack system for domain-specific extensions
- Constitutional compliance checks
- Multiple IDE support (Cursor, Windsurf, Claude Code, OpenCode, Codex)

**Key Patterns:**
- Story-driven implementation (full context in story files)
- Sharding of PRD/Architecture into manageable stories
- Technical preferences for biasing decisions
- Agent dependency system (templates, tasks, data)
- BMAD Master for orchestration

**Weaknesses:**
- Steep learning curve
- Heavy initial setup
- Complex agent interaction model

### Spec-Kit

**Strengths:**
- Specification-first development (specs as executable artifacts)
- Constitutional governance (immutable principles)
- Multi-step refinement process
- Structured workflow with validation gates
- Cross-artifact consistency analysis
- Technology independence

**Key Patterns:**
- /constitution → /specify → /clarify → /plan → /tasks → /analyze → /implement
- Review & acceptance checklists
- Research.md for tech stack validation
- Clarifications section in specs
- Constitutional validation at each phase

**Weaknesses:**
- Python/uv dependency
- Limited to spec-driven approach
- Less emphasis on iterative development

### Context Engineering

**Strengths:**
- Four core patterns (SELECT, WRITE, COMPRESS, ISOLATE)
- PRP (Product Requirements Prompt) system
- Examples-driven development
- Self-correcting validation loops
- Minimal overhead

**Key Patterns:**
- INITIAL.md → /generate-prp → /execute-prp
- Examples/ folder as critical context
- PRP with validation commands
- Context engineering over prompt engineering
- Confidence scoring (1-10)

**Weaknesses:**
- Less structured than BMAD
- No built-in agent system
- Limited multi-phase workflow

### PRPs Agentic Engineering

**Strengths:**
- One-pass implementation philosophy (context-first for production-ready code)
- 4-level validation system (Syntax → Unit → Integration → Creative/Domain)
- Information-dense PRP templates (5 types: Story, Task, Spec, Base, Planning)
- ai_docs/ directory pattern for curated documentation
- Context completeness check before implementation
- Battle-tested in production environments

**Key Patterns:**
- Base PRP with comprehensive context and validation
- Story PRP for sprint tasks and tactical work
- Planning PRP with Mermaid diagrams for PRD generation
- Task PRP with action keywords and inline validation
- Implementation blueprint with FOLLOW/NAMING/PLACEMENT/DEPENDENCIES
- Progressive success: start simple, validate, enhance

**Weaknesses:**
- No multi-agent system
- Focused primarily on Python ecosystem examples
- Limited constitutional governance

## Synthesis: Best of All Four

### Core Architecture

**From BMAD-METHOD:**
- Agent system (Analyst, PM, Architect, Dev, QA, SM)
- Constitutional compliance
- Quality gates
- Technical preferences
- Story-driven implementation

**From Spec-Kit:**
- Constitutional governance (9 articles)
- Structured workflow with validation
- Cross-artifact consistency
- Clarification phase
- Technology independence

**From Context Engineering:**
- Four patterns (SELECT, WRITE, COMPRESS, ISOLATE)
- PRP system for compact requirements
- Examples-driven approach
- Self-correcting validation
- Minimal overhead

**From PRPs Agentic Engineering:**
- One-pass implementation goal
- 4-level validation system
- Information-dense PRP templates (5 types)
- ai_docs/ directory pattern
- Context completeness check
- Implementation blueprint methodology

### Unified Workflow

1. **Constitution Phase** (Spec-Kit)
   - Establish immutable principles
   - Define quality standards
   - Set architectural constraints

2. **Planning Phase** (BMAD + Spec-Kit)
   - Analyst: Research and brief (optional)
   - PM: Create PRD with epics/stories OR PRP (Context Engineering)
   - Clarification: Resolve ambiguities (Spec-Kit)
   - Architect: System design
   - PO: Validate and shard (BMAD)

3. **Implementation Phase** (BMAD + Context Engineering)
   - SM: Draft stories with full context
   - QA: Risk assessment and test design (pre-dev)
   - Dev: TDD implementation using SELECT pattern
   - Dev: Save decisions using WRITE pattern (mem0)
   - QA: Review and quality gate

4. **Optimization Phase** (Context Engineering)
   - COMPRESS: Manage context growth
   - ISOLATE: Break complex features
   - Iterate with validation loops

### Framework Features

**Multi-Tool Support:**
- Windsurf (.windsurfrules + cascade)
- Cursor (.cursorrules + .cursor/rules/)
- VSCode (settings.json + copilot-instructions.md)
- VSCode Insider (same as VSCode)
- Kiro (product.md, technical.md, style.md)
- Trae (config.json)
- Claude Code (slash commands)
- Gemini CLI (GEMINI.md)
- Codex CLI (instructions.md + config.toml)

**MCP Integration:**
- context7: Current documentation
- brave-search: Web search
- mem0: Persistent memory (WRITE pattern)
- clear-thought: Structured reasoning
- archon: Knowledge management
- openmemory: Alternative memory
- deepwiki: GitHub docs

**Agent System:**
- BMAD-style specialized agents
- Context Engineering patterns built-in
- Spec-Kit constitutional validation
- Tool-agnostic definitions
- Customizable per project

**Template Library:**
- PRD (BMAD-style)
- PRP (Context Engineering-style)
- Spec (Spec-Kit-style)
- Plan (Spec-Kit)
- Tasks (Spec-Kit)
- Story (BMAD-style with full context)

**Constitutional System:**
- 9 articles from Spec-Kit
- 10th principle: One-Pass Implementation (from PRPs)
- BMAD compliance checks
- Context Engineering validation
- PRPs 4-level validation integration
- Automatic enforcement

## Implementation Strategy

### Phase 1: Core Framework
1. Directory structure
2. Constitutional documents
3. Agent definitions
4. Template library
5. MCP configuration system

### Phase 2: Tool Integration
1. Deployment script (one command per tool)
2. Tool-specific configurations
3. MCP setup per tool
4. Environment management (.env)

### Phase 3: Documentation System
1. Interactive documentation collection
2. Context7 integration for doc retrieval
3. Project-specific doc organization
4. Examples folder setup

### Phase 4: Automation
1. Quick start script
2. Validation system
3. Update mechanism
4. Configuration generator

## Key Innovations

1. **Unified Agent System**: BMAD agents + Context Engineering patterns + Spec-Kit constitution + PRPs validation
2. **Hybrid Workflow**: Supports PRD (detailed), PRP (compact), and multi-level PRP templates
3. **Constitutional Governance**: Enforced across all agents and phases with one-pass implementation goal
4. **Context Management**: Built-in SELECT/WRITE/COMPRESS/ISOLATE patterns + ai_docs/ curation
5. **4-Level Validation**: Comprehensive validation from PRPs (Syntax → Unit → Integration → Creative)
6. **Multi-Tool Deployment**: Single framework, 9 tool targets, one command
7. **Interactive Documentation**: Guided collection or direct URL input
8. **MCP Integration**: Seamless setup across all tools with secure key management

## Metrics for Success

- **Deployment Speed**: < 5 minutes from clone to working
- **Customization**: Tool-specific optimizations without breaking consistency
- **Performance**: Context engineering + PRPs patterns reduce AI errors by 80%+
- **One-Pass Success**: PRPs methodology optimizes for production-ready code on first pass
- **Flexibility**: Supports greenfield, brownfield, and feature additions
- **Quality**: Constitutional checks + 4-level validation prevent technical debt

## Next Steps

1. Create directory structure
2. Build deployment system
3. Generate agent definitions
4. Create template library
5. Build MCP integration
6. Create tool configurations
7. Build documentation system
8. Test with all 9 tools
9. Document and deliver

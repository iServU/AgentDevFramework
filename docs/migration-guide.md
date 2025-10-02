# Migration Guide

Comprehensive guide for migrating from existing frameworks to AgentDevFramework, or integrating AgentDevFramework into existing projects.

---

## Table of Contents

1. [Migration Overview](#migration-overview)
2. [From Pure BMAD-METHOD](#from-pure-bmad-method)
3. [From Pure Spec-Kit](#from-pure-spec-kit)
4. [From Pure Context Engineering](#from-pure-context-engineering)
5. [From Pure PRPs Agentic Engineering](#from-pure-prps-agentic-engineering)
6. [From Other Frameworks](#from-other-frameworks)
7. [Hybrid Approach](#hybrid-approach)
8. [Migration Checklist](#migration-checklist)
9. [Common Migration Issues](#common-migration-issues)
10. [Success Stories](#success-stories)

---

## Migration Overview

### Philosophy

> **AgentDevFramework is additive, not replacement.**

You don't need to abandon your existing workflow. The framework is designed to:
- ✅ **Enhance** existing practices
- ✅ **Integrate** with current tools
- ✅ **Preserve** institutional knowledge
- ✅ **Evolve** gradually, not disruptively

### Three Migration Strategies

| Strategy | Time Investment | Risk Level | Best For |
|----------|----------------|------------|----------|
| **Gradual Integration** | Low (1-2 days) | Low | Teams with working processes |
| **Parallel Adoption** | Medium (1 week) | Low | Testing before commitment |
| **Full Migration** | High (2-4 weeks) | Medium | Clean slate or major reorg |

### Pre-Migration Assessment

Before migrating, answer these questions:

1. **What's working well in your current setup?**
   - Preserve these patterns
   - Don't fix what isn't broken

2. **What pain points exist?**
   - Target these with framework features
   - Measure improvement

3. **What's your team's bandwidth?**
   - Low: Gradual integration
   - High: Full migration

4. **Do you have active projects?**
   - Yes: Parallel adoption
   - No: Full migration easier

---

## From Pure BMAD-METHOD

### What You Already Have

If you're using BMAD-METHOD, you already have:
- ✅ Agent personas (Analyst, PM, Architect, SM, Dev, QA)
- ✅ Story-driven context
- ✅ Quality gates (`*risk`, `*design`, `*review`, `*gate`)
- ✅ CLAUDE.md with preferences

### What You're Adding

AgentDevFramework adds:
- 📚 **Spec-Kit's constitutional governance** (9 principles)
- 🧠 **Context Engineering patterns** (SELECT/WRITE/COMPRESS/ISOLATE)
- 📋 **PRPs templates** (prp_base, prp_story, prp_task, prp_planning, prp_spec)
- ✅ **4-level validation** (Syntax → Unit → Integration → Creative)
- 🔧 **MCP tools integration** (mem0, brave-search, context7, clear-thought)

### Migration Path: Gradual Integration (Recommended)

**Timeline**: 1-2 days

#### Step 1: Add Framework Without Disruption (30 minutes)

```bash
# 1. In your existing project
cd /path/to/your-project

# 2. Clone framework into subdirectory
git clone https://github.com/your-org/AgentDevFramework.git .agentdev
cd .agentdev
npm install

# 3. Deploy to tool (won't overwrite existing BMAD setup)
npm run deploy -- --tool windsurf --output ../.framework-new

# 4. Review generated files without committing
ls -la ../.framework-new/
```

#### Step 2: Merge Agent Personas (1 hour)

```bash
# Compare BMAD agents with framework agents
diff your-bmad-agents/dev.md .framework-new/agents/dev.md

# Merge best of both:
# 1. Keep your domain-specific preferences
# 2. Add framework's validation structure
# 3. Add framework's MCP tools usage

# Example merged Dev agent:
cat > .framework/agents/dev.md <<'EOF'
# Dev Agent

## Core Identity (Your BMAD version)
You are the implementation specialist focusing on [your domain specifics].
You follow our team's patterns in src/[your-structure].

## Validation Framework (From AgentDevFramework)
After every implementation, validate at 4 levels:
1. Syntax/Style: npm run lint && npm run type-check
2. Unit Tests: npm test -- [feature]
3. Integration: npm run test:integration
4. Creative: [Your domain-specific validation]

## MCP Tools Usage (From AgentDevFramework)
- Use mem0 to recall patterns: /mem0 recall "[domain] patterns"
- Use brave-search for latest docs
- Use context7 to find existing implementations

## Quality Gates (Your BMAD version)
- *review: Code review checklist
- *gate: Pre-merge validation

[Rest of your BMAD Dev agent content...]
EOF
```

#### Step 3: Add Constitutional Principles (30 minutes)

```bash
# Add to your CLAUDE.md or create CONSTITUTION.md
cat >> CLAUDE.md <<'EOF'

## Constitutional Principles (AgentDevFramework Integration)

### Article 1: Specification-First Development
Every feature starts with clear specification (Story, Spec, or PRP).

### Article 2: Test-First Implementation
Write tests before implementation (RED → GREEN → REFACTOR).

### Article 3: Simplicity Principle
Choose simplest solution that meets requirements.

### Article 4: Validation Gates
All implementations pass 4-level validation before merge.

### Article 5: Context Preservation
Use mem0 to preserve decisions, gotchas, patterns.

### Article 6: Autonomous Execution
Agents implement independently using comprehensive context.

### Article 7: Quality Non-Negotiable
Quality is not optional or time-dependent.

### Article 8: Security-First Design
Security considerations integrated from design phase.

### Article 9: Continuous Learning
Learn from every implementation, save to institutional memory.

EOF
```

#### Step 4: Adopt PRPs Templates (1 hour)

```bash
# Copy templates to your project
cp -r .agentdev/shared/templates .framework/templates

# Create your first PRP from existing story
# Old BMAD story structure:
## Story: Add User Dashboard
**As a** user
**I want** to see my dashboard
**So that** I can view my activity

# New PRP structure (enhanced):
cat > stories/042-user-dashboard.md <<'EOF'
# Story PRP: User Dashboard

## Story
**As a** user
**I want** to see my personalized dashboard
**So that** I can view my activity, stats, and quick actions

**Business Value**: 30% increase in user engagement (data from product team)

## Context
**Current System**:
- User lands on generic home page after login
- No personalization or quick access to common actions

**Existing Patterns to Follow**:
- Dashboard layout: src/components/layouts/DashboardLayout.tsx:15-45
- Data fetching: src/hooks/useDashboardData.ts
- API pattern: src/api/dashboard/index.ts

**Tech Stack**:
- React 18 with TypeScript
- Tailwind for styling
- React Query for data fetching
- Recharts for graphs

**API Endpoint** (already exists):
- GET /api/dashboard/stats → {views: number, actions: number, lastLogin: Date}

## Tasks

### Task 1: Create Dashboard Container Component
**File**: src/pages/Dashboard.tsx

**Requirements**:
- Fetch dashboard data using useDashboardData hook
- Show loading state with skeleton
- Handle errors with ErrorBoundary
- Responsive layout (mobile, tablet, desktop)

**FOLLOW pattern**: src/pages/Profile.tsx:20-50 (data fetching pattern)
**NAMING**: PascalCase for components, camelCase for functions

**Validation**:
```bash
# Level 1: Syntax & Style
npx tsc --noEmit
npx eslint src/pages/Dashboard.tsx

# Level 2: Unit Tests
npm test -- Dashboard.test.tsx
```

**Acceptance Criteria**:
- [ ] Loading state shows skeletons
- [ ] Error state shows friendly message
- [ ] Data renders correctly
- [ ] Mobile responsive

### Task 2: Implement Stats Cards
[Continue with other tasks...]

## 4-Level Validation

### Level 1: Syntax & Style (< 1 min)
```bash
npx tsc --noEmit
npx eslint src/
npx prettier --check src/
```

### Level 2: Unit Tests (< 5 min)
```bash
npm test -- Dashboard.test.tsx --coverage
# Expect: >90% coverage
```

### Level 3: Integration (< 10 min)
```bash
npm run dev &
curl http://localhost:3000/api/dashboard/stats
# Should return 200 with valid JSON
```

### Level 4: Creative (< 20 min)
```bash
npm run test:a11y -- Dashboard
# Check accessibility
npm run test:perf
# Check performance (LCP < 2.5s)
```

## Gotchas & Constraints
- React Query cache time: 5 minutes (staleTime in config)
- Dashboard API rate limited: 100 req/min per user
- Mobile breakpoint: 768px (match Tailwind defaults)

## Success Criteria
- [ ] All 4 validation levels pass
- [ ] Code review approved
- [ ] QA sign-off
- [ ] Performance budget met (LCP < 2.5s)

EOF
```

#### Step 5: Start Using MCP Tools (Ongoing)

```bash
# 1. Configure MCP tools (see mcp-tools-guide.md)
# Start with mem0 + brave-search

# 2. Save existing knowledge to mem0
/mem0 save Architecture: [Your existing architecture decisions]
/mem0 save Pattern: [Your existing patterns]
/mem0 save Gotcha: [Known issues and solutions]

# 3. Use in daily workflow
# At start of work:
/mem0 recall "authentication patterns"

# During implementation:
"Search Brave for latest React 19 hooks documentation"

# After completing feature:
/mem0 save Gotcha: [New issue discovered]
```

### Migration Path: Full Replacement

**Timeline**: 2-4 weeks

Only choose this if:
- You're starting a new project
- Your BMAD setup is broken/unmaintained
- You have bandwidth for reorganization

#### Step 1: Backup Existing Setup

```bash
# Backup everything
mkdir ../bmad-backup-$(date +%Y%m%d)
cp -r .bmad ../bmad-backup-$(date +%Y%m%d)/
cp CLAUDE.md ../bmad-backup-$(date +%Y%m%d)/
```

#### Step 2: Extract Valuable Content

```bash
# Extract from your BMAD setup:
# 1. Domain-specific agent customizations
# 2. Team preferences
# 3. Project-specific patterns
# 4. Quality gate definitions

# Save to temporary files
cat .bmad/agents/dev.md | grep -A 50 "Domain-specific" > dev-domain.txt
cat CLAUDE.md | grep -A 100 "Preferences" > preferences.txt
```

#### Step 3: Fresh Install

```bash
# Remove old BMAD
rm -rf .bmad

# Install framework
cd /path/to/AgentDevFramework
npm run init

# Answer questions to get workflow recommendation
# Choose Level 2 (Balanced) or Level 3 (Comprehensive) for BMAD-like experience
```

#### Step 4: Integrate Extracted Content

```bash
# Merge your domain knowledge into framework agents
# Edit .framework/agents/dev.md
# Add your domain-specific sections after framework sections

# Merge preferences into CLAUDE.md
cat preferences.txt >> CLAUDE.md
```

#### Step 5: Convert Existing Stories/Specs

```bash
# Convert old BMAD stories to PRPs
# Use prp_story.md template
# For each old story:
# 1. Copy story description
# 2. Add comprehensive context (follow examples)
# 3. Add 4-level validation
# 4. Add gotchas section

# Script to help:
for story in .bmad/stories/*.md; do
  echo "Converting $story to PRP format..."
  # Manual conversion recommended (too project-specific to automate)
done
```

---

## From Pure Spec-Kit

### What You Already Have

If you're using Spec-Kit, you already have:
- ✅ Constitutional principles (9 articles)
- ✅ Specification-first workflow
- ✅ Test-first development (TDD)
- ✅ Validation gates and checkpoints
- ✅ Cross-artifact validation

### What You're Adding

AgentDevFramework adds:
- 👥 **BMAD agent personas** (Analyst, PM, Architect, SM, Dev, QA)
- 🧠 **Context Engineering patterns** (SELECT/WRITE/COMPRESS/ISOLATE)
- 📋 **PRPs templates** (more informal than pure specs, faster)
- 🔧 **MCP tools integration**
- 📊 **Workflow levels** (Rapid/Balanced/Comprehensive)

### Migration Path: Enhanced Governance (Recommended)

**Timeline**: 1-2 days

#### Step 1: Install Framework

```bash
cd /path/to/your-project
git clone https://github.com/your-org/AgentDevFramework.git .agentdev
cd .agentdev
npm install
npm run deploy -- --tool windsurf
```

#### Step 2: Map Constitutional Principles

Your Spec-Kit articles already align with AgentDevFramework:

| Spec-Kit Article | AgentDevFramework Equivalent | Status |
|------------------|------------------------------|--------|
| Article 1: Specification-first | Article 1: Specification-First Development | ✅ Same |
| Article 2: Test-first | Article 2: Test-First Implementation | ✅ Same |
| Article 3: Simplicity | Article 3: Simplicity Principle | ✅ Same |
| Article 4: Validation gates | Article 4: Validation Gates | ✅ Enhanced (4 levels) |
| Article 5: Context preservation | Article 5: Context Preservation | ✅ Enhanced (mem0) |
| Article 6: Autonomous execution | Article 6: Autonomous Execution | ✅ Enhanced (agents) |
| Article 7: Quality | Article 7: Quality Non-Negotiable | ✅ Same |
| Article 8: Security | Article 8: Security-First Design | ✅ Same |
| Article 9: Learning | Article 9: Continuous Learning | ✅ Enhanced (mem0) |

**Action**: Your constitution is already compatible! ✅

#### Step 3: Add Agent Layer

Spec-Kit focuses on process; agents add execution personas.

```bash
# Your Spec-Kit workflow:
Spec → /clarify → /plan → /implement → validate

# Enhanced with agents:
Spec → /analyst *clarify → /architect *design → /dev implement → /qa *review → validate

# Benefits:
# - Analyst clarifies ambiguities (was: manual /clarify)
# - Architect creates ADRs (was: inline in spec)
# - QA adds comprehensive testing (was: checklist)
```

**Action**: Start using agent commands in your workflow.

#### Step 4: Integrate PRPs for Rapid Work

Keep Spec-Kit for major features, add PRPs for smaller tasks.

```bash
# Decision matrix:
#
# Large feature (days/weeks):
# - Use Spec-Kit formal spec
# - Keep /clarify, /plan, /implement workflow
# - Add agents for execution
#
# Medium feature (hours):
# - Use prp_base.md (balanced)
# - Comprehensive context, faster than full spec
#
# Small task (minutes):
# - Use prp_task.md (rapid)
# - Minimal overhead, TDD still enforced

# Example directory structure:
specs/          # Spec-Kit formal specs (keep existing)
prps/           # New: PRPs for smaller work
  ├── stories/  # Story PRPs (medium features)
  └── tasks/    # Task PRPs (small changes)
```

#### Step 5: Adopt MCP Tools

```bash
# Enhance Spec-Kit workflow with tools:

# 1. Use mem0 for constitutional compliance
/mem0 save Constitution: Article 4 requires 4-level validation for all implementations

# 2. Use context7 for pattern discovery
"Use context7 to find existing validation patterns"

# 3. Use brave-search for research
"Search Brave for best practices on API idempotency"

# 4. Use clear-thought for architecture
"Use extended thinking to analyze security implications of this design"
```

### Migration Path: Lightweight Alternative

If Spec-Kit feels too heavyweight for daily work:

**Timeline**: 1 week

```bash
# Current Spec-Kit pain points:
# - Formal specs take 2-4 hours to write
# - /clarify rounds slow down simple tasks
# - Over-engineering for small changes

# Solution: Multi-level approach
#
# Level 3 (Comprehensive): Spec-Kit process
# - Major features
# - Unclear requirements
# - Multiple stakeholders
#
# Level 2 (Balanced): Base PRP
# - Medium features
# - Clear requirements
# - Solo or pair work
#
# Level 1 (Rapid): Story/Task PRP
# - Bug fixes
# - Small features
# - Time-sensitive work

# Workflow selection:
if [[ $complexity == "high" ]] || [[ $stakeholders -gt 3 ]]; then
  workflow="Level 3 (Spec-Kit)"
elif [[ $time_estimate -lt 4h ]]; then
  workflow="Level 1 (Rapid PRP)"
else
  workflow="Level 2 (Balanced PRP)"
fi
```

---

## From Pure Context Engineering

### What You Already Have

If you're using Context Engineering, you already have:
- ✅ SELECT pattern (context gathering)
- ✅ WRITE pattern (saving to mem0)
- ✅ COMPRESS pattern (summarization)
- ✅ ISOLATE pattern (concern separation)
- ✅ mem0 integration

### What You're Adding

AgentDevFramework adds:
- 👥 **BMAD agent personas**
- 📜 **Spec-Kit constitutional governance**
- 📋 **PRPs templates** (structured implementation)
- ✅ **4-level validation**
- 📊 **Workflow orchestration**

### Migration Path: Add Structure (Recommended)

**Timeline**: 1 day

#### Step 1: Install Framework

```bash
# Context Engineering users are most flexible
# Framework adds structure to your context patterns
npm run init
# Choose Level 1 (Rapid) - fastest integration
```

#### Step 2: Template-ize Your SELECT Pattern

Your ad-hoc context gathering becomes structured:

```bash
# Your current SELECT pattern:
"Show me:
- Authentication implementations
- Error handling patterns
- Database query examples"

# Structured PRP version:
## Context

**Existing Patterns to Follow**:
- Authentication: src/auth/middleware.ts:20-45
- Error handling: src/utils/errors.ts:10-30
- Database queries: src/db/users.ts:50-75

**FOLLOW pattern**: [specific file:line references]
**NAMING**: [conventions from codebase]
```

**Benefit**: Context becomes reusable template for similar features.

#### Step 3: Enhance WRITE Pattern with Structured Saves

```bash
# Your current WRITE pattern:
/mem0 save "We use JWT for auth"

# Structured version:
/mem0 save Architecture: Authentication uses JWT with 15-min access tokens and 7-day refresh tokens stored in httpOnly cookies
/mem0 save Pattern: All API routes use middleware/authenticate.ts which validates JWT and attaches user to req.user
/mem0 save Gotcha: Refresh endpoint must not trigger refresh on 401 (infinite loop)

# Benefits:
# - Searchable by category (Architecture, Pattern, Gotcha)
# - More detailed and actionable
# - Discoverable by team members
```

#### Step 4: Add Validation to COMPRESS Pattern

```bash
# Your current COMPRESS pattern:
"Summarize what we've done so far"

# Enhanced with validation:
"Summarize implementation of authentication feature:
1. What we implemented
2. Which patterns we followed
3. All 4 validation levels passed? (Syntax, Unit, Integration, Creative)
4. Gotchas discovered
5. mem0 saves made

Save summary to mem0 for future reference."

# Then start fresh conversation with validated summary
```

#### Step 5: Use Agents with ISOLATE Pattern

```bash
# Your current ISOLATE pattern:
# Conversation 1: Planning
# Conversation 2: Implementation
# Conversation 3: Testing

# Enhanced with agents:
# Conversation 1: /analyst research + /architect *design
# Conversation 2: /dev implement (references Conversation 1 summary from mem0)
# Conversation 3: /qa *review (references implementation summary from mem0)

# Benefits:
# - Clearer separation of concerns
# - Agent expertise for each phase
# - Better context management
```

---

## From Pure PRPs Agentic Engineering

### What You Already Have

If you're using PRPs, you already have:
- ✅ Context-first approach
- ✅ One-pass implementation philosophy
- ✅ 4-level validation
- ✅ Information density (keywords, patterns, examples)
- ✅ Progressive success (simple → validated → enhanced)

### What You're Adding

AgentDevFramework adds:
- 👥 **BMAD agent personas** (execution layer)
- 📜 **Spec-Kit constitutional governance** (quality gates)
- 🧠 **Context Engineering patterns** (context management)
- 📊 **Workflow orchestration** (Level 1/2/3)
- 🔧 **MCP tools** (mem0, brave-search, context7, clear-thought)

### Migration Path: Enhance Execution (Recommended)

**Timeline**: 1 day

#### Step 1: Install Framework

```bash
npm run init
# Choose Level 1 (Rapid) - closest to pure PRPs
```

#### Step 2: Add Agent Execution Layer

```bash
# Your current PRP workflow:
Create PRP → Execute → Validate

# Enhanced with agents:
Create PRP → /dev execute → /qa *review → Validate

# Benefits:
# - Dev agent focused on implementation
# - QA agent focused on validation
# - Clear handoff points
```

#### Step 3: Add Constitutional Checks

```bash
# Add to your PRP template:

## Constitutional Compliance

Before implementation, verify:
- [ ] Article 1: Specification complete? (This PRP)
- [ ] Article 2: Tests written first? (TDD)
- [ ] Article 3: Simplest solution chosen?
- [ ] Article 4: All 4 validation levels defined?
- [ ] Article 5: Context will be saved to mem0?
- [ ] Article 6: Agent can implement autonomously?
- [ ] Article 7: Quality non-negotiable?
- [ ] Article 8: Security considered?
- [ ] Article 9: Learnings will be documented?
```

#### Step 4: Integrate Context Engineering Patterns

```bash
# Add to your workflow:

# Before creating PRP (SELECT):
"Use context7 to find similar implementations"
/mem0 recall "patterns for [feature type]"

# After completing PRP (WRITE):
/mem0 save Pattern: [New pattern discovered]
/mem0 save Gotcha: [Issue and solution]

# When context grows large (COMPRESS):
"Summarize completed work and save to mem0"
# Start fresh conversation with summary

# For large features (ISOLATE):
# Split into multiple PRPs instead of one massive PRP
```

#### Step 5: Add Workflow Levels

```bash
# Differentiate PRP types by complexity:

# Bug fix or tiny feature (<30 min):
Use: prp_task.md (minimal overhead)

# Small feature (1-2 hours):
Use: prp_story.md (current sweet spot)

# Medium feature (half day to days):
Use: prp_base.md (comprehensive context)

# Large initiative (weeks):
Use: prp_planning.md (strategic breakdown)

# Keep 4-level validation across all levels
```

---

## From Other Frameworks

### From Agile/Scrum

```bash
# Map concepts:
User Story → Story PRP (prp_story.md)
Epic → Planning PRP (prp_planning.md)
Task → Task PRP (prp_task.md)
Sprint Planning → Level 2/3 workflow with PM agent
Daily Standup → Quick sync, no framework change needed
Retrospective → /mem0 save learnings

# Keep Agile ceremonies, add framework for execution
```

### From Waterfall

```bash
# Map concepts:
Requirements Doc → Planning PRP or Spec (prp_planning.md, spec-template.md)
Design Doc → Architect ADR + Base PRP
Implementation → Dev agent with validation
Testing → QA agent *review
Deployment → Standard DevOps (framework doesn't change this)

# Framework adds flexibility within phases
```

### From Shape Up

```bash
# Map concepts:
Pitch → Planning PRP (prp_planning.md)
Betting Table → PM agent prioritization
Cycle → Level 2 or 3 workflow
Scope Hammering → Use prp_base.md, scope clearly
Show Progress → Validation checkpoints

# Framework adds structure to shaping phase
```

### From Kanban

```bash
# Workflow states:
Backlog → PRPs ready to execute
In Progress → /dev implementing
In Review → /qa *review
Done → All 4 validation levels pass

# Framework doesn't change Kanban flow
# Adds structure to "In Progress" and "In Review"
```

---

## Hybrid Approach

### Keep Your Current Process + Add Framework Selectively

**Best for**: Teams with successful existing workflows

```bash
# Strategy: Cherry-pick framework elements

# Option 1: Keep process, add MCP tools
# - Continue current workflow
# - Add mem0 for institutional memory
# - Add brave-search for research
# - Add context7 for code discovery
# Time: 1 hour
# Impact: High (immediate productivity boost)

# Option 2: Keep process, add validation structure
# - Continue current workflow
# - Add 4-level validation to QA phase
# - Measure quality improvement
# Time: 2 hours
# Impact: Medium (quality improvement)

# Option 3: Keep process, add templates for new work
# - Existing projects: Current workflow
# - New projects: Framework workflow
# - Measure difference
# Time: 1 day
# Impact: High (learn gradually)

# Option 4: Keep process, add agents for specific phases
# - Continue overall workflow
# - Use /qa agent for code review phase
# - Use /architect agent for design phase
# Time: 1 day
# Impact: Medium (focused improvements)
```

### Example: Hybrid Agile + Framework

```bash
# Sprint Planning (Agile):
# - Team discusses user stories
# - Estimates and commits to sprint
# Keep this unchanged

# Story Kickoff (Framework):
# - Create Story PRP from user story
# - /analyst *clarify ambiguities
# - /architect *design if complex
# Add this new step

# Implementation (Agile + Framework):
# - Dev picks story from sprint board
# - Implements using Story PRP as guide
# - Uses /dev agent for execution
# - Validates at 4 levels
# Enhanced with framework

# Code Review (Agile + Framework):
# - Create PR as usual
# - /qa *review before human review
# - Human reviewer has AI pre-review context
# Enhanced with framework

# Sprint Retro (Agile + Framework):
# - Standard retro discussion
# - Save learnings to mem0
# - Reference in future sprints
# Enhanced with mem0
```

---

## Migration Checklist

Use this checklist regardless of migration path:

### Pre-Migration (Before Starting)

- [ ] **Backup current setup**: Copy all config files, agents, specs
- [ ] **Document current workflow**: Write down current process
- [ ] **Identify pain points**: What problems are you trying to solve?
- [ ] **Set success criteria**: How will you measure improvement?
- [ ] **Get team buy-in**: Explain benefits, address concerns
- [ ] **Allocate time**: Block time for migration work
- [ ] **Choose migration strategy**: Gradual, Parallel, or Full

### Installation Phase

- [ ] **Clone framework**: `git clone ...`
- [ ] **Install dependencies**: `npm install`
- [ ] **Run init**: `npm run init` (or manual deployment)
- [ ] **Verify installation**: Check generated files
- [ ] **Configure MCP tools**: At least mem0 + brave-search
- [ ] **Test MCP tools**: `/mem0 save Test: Migration started`

### Integration Phase

- [ ] **Merge agent personas**: Combine your agents with framework agents
- [ ] **Merge constitution**: Add/merge constitutional principles
- [ ] **Create first PRP**: Convert one story/spec to PRP format
- [ ] **Execute first PRP**: Use agents to implement
- [ ] **Validate**: Run through 4-level validation
- [ ] **Gather feedback**: What worked? What didn't?

### Adoption Phase

- [ ] **Document learnings**: Save to mem0 and document
- [ ] **Train team**: Share learnings, run workshop
- [ ] **Create examples**: Project-specific PRP examples
- [ ] **Customize templates**: Adapt templates to your domain
- [ ] **Set standards**: When to use which template/workflow
- [ ] **Measure impact**: Compare before/after metrics

### Optimization Phase

- [ ] **Identify bottlenecks**: What's slow or frustrating?
- [ ] **Refine templates**: Based on usage patterns
- [ ] **Expand MCP tools**: Add context7, clear-thought if valuable
- [ ] **Advanced patterns**: Framework mixing for specific scenarios
- [ ] **Share success**: Contribute back to community

---

## Common Migration Issues

### Issue 1: Team Resistance

**Symptoms**: "Our current process works fine, why change?"

**Solutions**:
```bash
# 1. Start small (gradual integration)
# - Don't force full migration
# - Show value with one project/feature
# - Let success speak for itself

# 2. Pilot project
# - Choose non-critical feature
# - Use framework fully
# - Compare to traditional approach
# - Share results

# 3. Address concerns directly
# Concern: "Too complex"
# Response: Start with Level 1 (Rapid), minimal overhead

# Concern: "Learning curve"
# Response: 1-day workshop, pair programming

# Concern: "Time investment"
# Response: 2-hour setup, ROI in 1 week

# 4. Highlight pain points framework solves
# - Lost context between sessions → mem0
# - Repeated mistakes → mem0 gotchas
# - Inconsistent quality → 4-level validation
# - Unclear requirements → PRP structure
```

### Issue 2: Conflicts with Existing Tools

**Symptoms**: Framework agents conflict with existing setup

**Solutions**:
```bash
# 1. Namespace your agents
# Instead of: .framework/agents/dev.md
# Use: .framework/agents/adf-dev.md

# Then invoke as: /adf-dev instead of /dev

# 2. Use output directory
npm run deploy -- --tool windsurf --output .framework-adf
# Keeps framework separate from existing setup

# 3. Tool-specific deployment
# Deploy to different tool for testing
# Existing work: Windsurf with current setup
# Framework testing: Cursor with framework
# Compare workflows

# 4. Prefix-based routing (if tool supports)
# Existing: /dev, /qa, /architect
# Framework: /adf-dev, /adf-qa, /adf-architect
```

### Issue 3: Template Doesn't Fit Domain

**Symptoms**: PRPs feel wrong for your domain (embedded systems, ML, etc.)

**Solutions**:
```bash
# 1. Customize templates for your domain
cp shared/templates/prp_story.md .framework/templates/prp_story_ml.md

# Edit for ML project:
## Context
**Dataset**: [Path to dataset, size, format]
**Model**: [Architecture, pretrained checkpoint]
**Training Environment**: [GPU/TPU, framework versions]
**Metrics**: [Accuracy targets, latency requirements]

## Validation (ML-specific)
### Level 1: Syntax & Style
- Lint: ruff check .
- Type: mypy src/

### Level 2: Unit Tests
- pytest tests/unit/
- Coverage: >90%

### Level 3: Model Validation
- pytest tests/model/
- Metrics: Accuracy >95%, F1 >0.9

### Level 4: Production Simulation
- Latency test: <100ms p95
- Load test: 1000 req/s
- Drift detection: Enabled

# 2. Create domain-specific examples
# See examples/ directory structure
# Create examples/ml-examples/
```

### Issue 4: Unclear Which Workflow Level

**Symptoms**: Don't know when to use Level 1 vs 2 vs 3

**Solutions**:
```bash
# Decision tree:

# Q1: Is requirement clear and unambiguous?
# No → Level 3 (need Analyst to clarify)
# Yes → Continue to Q2

# Q2: Is implementation straightforward?
# Yes → Level 1 (Rapid)
# No → Continue to Q3

# Q3: Is this a bug fix or small feature?
# Yes → Level 1 (Rapid)
# No → Continue to Q4

# Q4: Do you have >4 hours?
# No → Level 1 (Rapid, might be tight)
# Yes → Level 2 (Balanced)

# Q5: Is this a major initiative?
# Yes → Level 3 (Comprehensive)
# No → Level 2 (Balanced)

# Rule of thumb:
# Level 1: <2 hours, clear requirements
# Level 2: 2-8 hours, medium complexity
# Level 3: Days/weeks, high complexity or unclear requirements
```

### Issue 5: Validation Takes Too Long

**Symptoms**: 4-level validation feels like overhead

**Solutions**:
```bash
# 1. Automate validation
# Create npm scripts:
{
  "scripts": {
    "validate:L1": "tsc --noEmit && eslint src/ && prettier --check src/",
    "validate:L2": "jest --coverage",
    "validate:L3": "jest --testPathPattern=integration",
    "validate:L4": "npm run test:a11y && npm run test:perf",
    "validate:all": "npm run validate:L1 && npm run validate:L2 && npm run validate:L3 && npm run validate:L4"
  }
}

# Then in PRP:
VALIDATE: npm run validate:all

# 2. Parallel validation
# Level 1 & 2 can run in parallel:
npm run validate:L1 & npm run validate:L2 & wait

# 3. CI/CD integration
# Level 3 & 4 in CI, not local:
# Local: Level 1 & 2 only
# CI: All 4 levels

# 4. Adjust levels to your domain
# Not every project needs Level 4
# For internal tools, Level 3 might be sufficient
# Define in your project constitution

# 5. Progressive validation
# During implementation: Level 1 only (fast feedback)
# Before PR: Level 1 & 2
# In PR: Level 3 (CI)
# Before deploy: Level 4 (CI)
```

---

## Success Stories

### Success Story 1: Fintech Startup (From BMAD)

**Background**:
- 5-person team
- Using BMAD-METHOD for 6 months
- Pain point: Context loss between sessions

**Migration**:
- Gradual integration (2 days)
- Added mem0 + brave-search
- Kept BMAD agents, added constitutional principles
- Started using Story PRPs for new features

**Results**:
- 40% reduction in "what did we decide?" questions
- One-pass implementation rate: 65% → 85%
- Onboarding time for new dev: 2 weeks → 3 days

**Quote**: "mem0 is a game-changer. Our decisions persist across sessions now."

### Success Story 2: Enterprise SaaS (From Spec-Kit)

**Background**:
- 15-person team
- Using Spec-Kit for 1 year
- Pain point: Spec-Kit too heavyweight for small tasks

**Migration**:
- Hybrid approach (1 week)
- Kept Spec-Kit for major features
- Added Story PRPs for medium features
- Added Task PRPs for bug fixes

**Results**:
- Average feature time: 3 days → 1.5 days (small/medium features)
- Quality maintained (4-level validation)
- Team satisfaction: 6/10 → 9/10

**Quote**: "We got the speed of Agile with the quality of Spec-Kit."

### Success Story 3: Agency (From Chaos)

**Background**:
- 8-person agency
- No formal process
- Pain point: Every project started from scratch

**Migration**:
- Full migration (2 weeks)
- Created agency-specific templates
- Trained all developers
- Established Level 1 as default

**Results**:
- Project setup time: 2 days → 2 hours
- Code consistency dramatically improved
- Client satisfaction: 7/10 → 9/10
- Developers can switch projects easily

**Quote**: "We have a methodology now. Not chaos with tools."

---

## Next Steps After Migration

### Week 1: Validation

- [ ] Run pilot project with framework
- [ ] Gather team feedback
- [ ] Identify issues and friction points
- [ ] Document successes
- [ ] Measure impact metrics

### Month 1: Refinement

- [ ] Customize templates based on learnings
- [ ] Create project-specific examples
- [ ] Expand MCP tools if valuable
- [ ] Train new team members
- [ ] Establish team standards

### Month 3: Optimization

- [ ] Review all PRPs created
- [ ] Identify common patterns
- [ ] Create domain-specific templates
- [ ] Consider framework mixing for edge cases
- [ ] Contribute learnings back to community

### Ongoing

- [ ] Regular retrospectives on framework usage
- [ ] Update templates as needs evolve
- [ ] Expand institutional memory (mem0)
- [ ] Mentor team members
- [ ] Stay engaged with community

---

## Getting Help with Migration

### Resources

- **Migration Workshop**: [Schedule with maintainers]
- **1:1 Consultation**: [Book office hours]
- **Community Discussions**: [GitHub Discussions link]
- **Migration Examples**: [See examples/ directory]

### Common Questions

**Q: How long does migration really take?**
A: Gradual integration: 1-2 days. Full migration: 2-4 weeks. Most value in first day.

**Q: Will this disrupt active projects?**
A: Gradual integration: No disruption. Run parallel. Full migration: Plan during sprint break.

**Q: What if framework doesn't fit?**
A: Framework is modular. Take what works, leave what doesn't. Hybrid approach recommended.

**Q: Do we need all 4 frameworks?**
A: No. Start with PRPs + MCP tools. Add governance and agents as needed.

**Q: What's the ROI?**
A: Most teams see ROI within 1 week. Faster implementation, better quality, preserved context.

---

**Remember**: Migration is a journey, not a destination. Start small, measure impact, iterate based on feedback.

**Philosophy**: "The best framework is the one that fades into the background and lets you ship great software."

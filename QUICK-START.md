# Quick Start Guide

Get up and running with AgentDevFramework in under 5 minutes.

## What is AgentDevFramework?

A unified AI development framework synthesizing the best elements from **4 frameworks**:
- **BMAD-METHOD** - Agent-based workflow with specialized roles
- **Spec-Kit** - Constitutional governance and validation gates
- **Context Engineering** - SELECT/WRITE/COMPRESS/ISOLATE patterns
- **PRPs Agentic Engineering** - One-pass implementation with 4-level validation

## Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **Git**
- **Development Tool**: One of Windsurf, Cursor, VSCode, Claude Code, etc.

## Installation

### Method 1: Intelligent Initialization (Recommended - 5 minutes)

This interactive approach analyzes your project and recommends the optimal workflow.

```bash
# 1. Clone the framework
git clone https://github.com/your-username/AgentDevFramework.git
cd AgentDevFramework

# 2. Install dependencies
npm install

# 3. Run intelligent initialization
npm run init
```

**The init script will:**
- 🔍 Detect if this is a new or existing project
- 📊 Analyze existing documentation (if any)
- 💡 Recommend optimal workflow (Level 1: Rapid / Level 2: Balanced / Level 3: Comprehensive)
- ⚙️  Generate tailored configuration
- 📚 Collect documentation URLs (interactive or auto-suggested)
- 🚀 Deploy to your chosen tool

**You'll be asked questions like:**
- Team size (solo, small team, medium, large)
- Project complexity (simple, moderate, complex, very complex)
- Time investment preference (minimal, moderate, extensive)
- Development stage (planning, active, maintenance)

Based on your answers, the framework recommends one of three workflow levels.

### Method 2: Manual Deployment (Fast - 2 minutes)

Skip intelligent initialization and deploy directly:

```bash
# 1. Clone and install
git clone https://github.com/your-username/AgentDevFramework.git
cd AgentDevFramework
npm install

# 2. Set up environment
cp .env.template .env
# Edit .env with your API keys (see Environment Variables section)

# 3. Deploy directly
npm run deploy -- --tool windsurf
```

**Supported tools**: windsurf, cursor, vscode, vscode-insider, kiro, trae, claude-code, gemini-cli, codex-cli

## Environment Variables

Create `.env` file with your API keys:

```env
# Essential MCP Tools (Free or works offline)
BRAVE_API_KEY=              # Required - Free tier at https://brave.com/search/api/

# Highly Recommended
CONTEXT7_API_KEY=           # Optional - Higher rate limits at https://context7.com
OPENAI_API_KEY=             # Required for mem0, clear-thought

# Optional MCP Tools
SUPABASE_URL=               # Required for archon
SUPABASE_SERVICE_ROLE_KEY=  # Required for archon
OPENMEMORY_API_KEY=         # Alternative memory system
```

**MCP Tools Priority:**
- **Essential**: brave-search (free), mem0 (requires OpenAI)
- **Highly Recommended**: context7 (free tier), clear-thought (requires OpenAI)
- **Optional**: archon (requires Supabase), openmemory, deepwiki

## Verify Installation

After deployment, your project should have:

```
your-project/
├── .framework/          # Framework resources
│   ├── agents/         # Agent definitions
│   ├── templates/      # Document templates
│   ├── workflows/      # Workflow definitions
│   └── memory/         # Constitution & preferences
├── .adf-context.json   # Generated configuration
├── .adf-rules.md       # Condensed rules
├── WORKFLOW-GUIDE.md   # Your workflow guide
├── documentation.json  # Documentation URLs
├── documentation.md    # Context7 usage guide
├── examples/           # Code patterns (add your own)
├── PRPs/               # Product Requirement Prompts
├── specs/              # Specifications
└── docs/               # Project documentation
```

Tool-specific files:
- Windsurf: `.windsurf/mcp.json`, `.windsurfrules`
- Cursor: `.cursor/mcp.json`, `.cursorrules`
- Claude Code: `.claude/mcp.json`, `.adf-commands/`
- VSCode: `.vscode/mcp.json`, `.vscode/settings.json`

## Understanding the Three Workflow Levels

The framework adapts to your needs with three levels of depth:

### Level 1: Rapid Development (PRP)

**Time**: 5-15 minutes upfront
**Best For**: Sprint tasks, bug fixes, solo developers, prototyping

**Workflow:**
```
Story/Task PRP → Execute with 4-Level Validation
```

**Templates**: `prp_story.md`, `prp_task.md`

**Use When:**
- Solo developer or small team
- Simple to moderate complexity
- Quick iteration needed
- Clear, focused requirements

**Example**: Fix bug, add small feature, refactor component

### Level 2: Specification-Driven (Balanced)

**Time**: 30-60 minutes upfront
**Best For**: New features, clear scope, team coordination, medium complexity

**Workflow:**
```
Constitution → Base PRP/Spec → Clarify → Plan → Tasks → Implement with 4-Level Validation
```

**Templates**: `prp_base.md`, `prp_spec.md`, `spec-template.md`

**Use When:**
- Team environment
- Moderate complexity
- Some ambiguity in requirements
- Validation gates needed

**Example**: New API endpoint, payment integration, user dashboard

### Level 3: BMAD Comprehensive

**Time**: 2-4 hours upfront
**Best For**: Complex projects, enterprise, unclear requirements, multi-team coordination

**Workflow:**
```
Constitution → Research → Planning PRP/PRD → Architecture → Stories → Dev (TDD) → QA + 4-Level Validation
```

**Templates**: `prp_planning.md`, `prp_base.md`, `prd-template.md`, `story-template.md`

**Use When:**
- Large project or enterprise
- High complexity
- Unclear requirements (research needed)
- Multiple teams
- Compliance requirements

**Example**: New product, major platform overhaul, enterprise system

## 4-Level Validation System

All workflows include comprehensive validation (from PRPs framework):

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
python main.py &
curl -f http://localhost:8000/health
curl -X POST http://localhost:8000/endpoint -d '{"test": "data"}'
```

### Level 4: Creative & Domain-Specific
```bash
playwright-mcp --test-user-journey
docker-mcp --build --test --cleanup
ab -n 100 -c 10 http://localhost:8000/
bandit -r src/
```

## Your First Feature

Let's build a simple feature using **Level 1: Rapid Development**.

### Step 1: Create a Story PRP

Create `PRPs/add-user-search.md`:

```markdown
# Story: Add User Search to Dashboard

## Goal
Implement search functionality in user dashboard with real-time filtering

## Context

### Current Codebase
- `src/components/UserDashboard.tsx` - Main dashboard component
- `src/api/users.ts` - User API client
- `src/hooks/useUsers.ts` - User data hook

### Pattern to Follow
- Follow `examples/search-pattern.tsx` for debounced search
- Use existing `useUsers` hook with filter parameter

### Known Constraints
- API supports `?search=` query parameter
- Debounce search input (300ms)
- Show loading state during search

## Implementation Tasks

### Task 1: UPDATE src/hooks/useUsers.ts
- ADD: `searchTerm` parameter to hook
- IMPLEMENT: Pass search to API call
- VALIDATE: `grep -q "searchTerm.*string" src/hooks/useUsers.ts && echo "✓"`

### Task 2: UPDATE src/components/UserDashboard.tsx
- ADD: Search input with debounce
- IMPLEMENT: Call useUsers with search term
- VALIDATE: `npm run test -- UserDashboard.test.tsx`

### Task 3: CREATE src/components/UserDashboard.test.tsx
- IMPLEMENT: Test search functionality
- TEST: User can search, results filter, loading state shows
- VALIDATE: `npm run test -- UserDashboard.test.tsx --coverage`

## Validation Checklist
- [ ] Level 1: `npm run lint` passes
- [ ] Level 2: `npm run test` all pass
- [ ] Level 3: Manual test in browser works
- [ ] Level 4: Accessibility check passes
```

### Step 2: Execute the PRP

In your development tool (Claude Code, Windsurf, etc.):

```bash
# Read the PRP
Read PRPs/add-user-search.md

# Execute with TDD
1. Write tests first
2. Implement features
3. Run validation at each level
4. Fix any issues
```

### Step 3: Validate

Run the 4-level validation:

```bash
npm run lint          # Level 1
npm run test          # Level 2
npm run dev          # Level 3 (manual testing)
npm run a11y-check   # Level 4 (if available)
```

## Using Agents

The framework includes 6 specialized agents (from BMAD-METHOD):

### Analyst Agent
```bash
/analyst Create project brief for e-commerce platform
```
**Creates**: Market research, competitor analysis, project brief

### PM Agent
```bash
/pm Create PRD for user authentication feature
```
**Creates**: PRD with epics, user stories, requirements

### Architect Agent
```bash
/architect Design system architecture for the PRD
```
**Creates**: Architecture document, tech stack decisions, ADRs

### SM Agent (Story Manager)
```bash
/sm Draft story for JWT token refresh
```
**Creates**: Story with embedded context for handoff

### Dev Agent
```bash
/dev Implement story-042 with TDD
```
**Implements**: Feature with test-first development

### QA Agent
```bash
/qa *risk story-042    # Risk assessment
/qa *design story-042  # Test design
/qa *review story-042  # Code review
/qa *gate story-042    # Quality gate decision
```
**Creates**: Risk assessments, test designs, quality gates

## Using MCP Tools

MCP (Model Context Protocol) tools provide AI with external capabilities:

### context7 - Current Documentation
```bash
@context7 react hooks
@context7 fastapi authentication
@context7 postgresql migrations
```

### mem0 - Persistent Memory
```bash
# Save decisions
/mem0 save Architecture: Using PostgreSQL because we need ACID guarantees for payment transactions

# Save gotchas
/mem0 save Gotcha: React 18 StrictMode runs effects twice in dev, don't rely on single execution

# Retrieve context
/mem0 retrieve database decisions
/mem0 retrieve react patterns
```

### brave-search - Web Search
```bash
@brave-search latest Next.js 15 features
@brave-search best practices JWT token refresh
```

### deepwiki - GitHub Documentation
```bash
@deepwiki facebook/react
@deepwiki vercel/next.js
```

## Context Engineering Patterns

Apply these patterns from Context Engineering framework:

### SELECT Pattern
**Before starting work, gather context:**
```bash
# Read specifications
Read specs/feature-spec.md

# Get library docs
@context7 <library>

# Retrieve past decisions
/mem0 retrieve <topic>

# Review code patterns
Read examples/
```

### WRITE Pattern
**During work, save decisions:**
```bash
# Save architectural decisions
/mem0 save Decision: Using Redis for session storage for O(1) lookups

# Save learnings
/mem0 save Learning: Library X requires Y configuration for production
```

### COMPRESS Pattern
**When context grows large:**
```bash
# Summarize completed work
# Archive old conversations
# Create concise summary documents
# Move to new conversation with summary
```

### ISOLATE Pattern
**For complex features:**
```bash
# Break into separate specs/PRPs
# One focused context per component
# Clear boundaries between concerns
```

## Best Practices

### 1. Start with Constitution
```bash
/constitution Create principles focused on security, testing, simplicity, and performance
```
This defines your project's immutable principles (from Spec-Kit framework).

### 2. Maintain examples/ Directory
```
examples/
├── auth-pattern.ts      # Authentication patterns
├── api-client.ts        # API call patterns
├── error-handling.ts    # Error handling
└── test-pattern.spec.ts # Testing patterns
```
**AI performs 80% better with examples!**

### 3. Create ai_docs/ for Project-Specific Docs
```
PRPs/ai_docs/
├── framework_docs/      # Claude Code, tool documentation
├── library_docs/        # Tech stack specific docs
├── project_patterns/    # Your codebase conventions
└── gotchas/            # Known issues, constraints
```

### 4. Use CLAUDE.md for AI Guidance
Create `CLAUDE.md` in project root:
```markdown
# Project: MyApp

## Core Principles
- TDD always (RED → GREEN → REFACTOR)
- No hardcoded values, use environment variables
- API responses always include error codes

## Development Commands
- Test: `npm run test`
- Lint: `npm run lint`
- Dev: `npm run dev`

## Validation Gates
Level 1: Lint and type check must pass
Level 2: 80%+ test coverage required
Level 3: Manual smoke tests in staging
Level 4: Performance budget: < 2s page load
```

### 5. Follow TDD (Test-Driven Development)
```typescript
// 1. RED: Write failing test
test('should authenticate user with valid credentials', async () => {
  const result = await authenticate('user@test.com', 'password123');
  expect(result.success).toBe(true);
  expect(result.token).toBeDefined();
});

// 2. Run test (MUST FAIL)
// npm run test

// 3. GREEN: Minimal implementation
async function authenticate(email: string, password: string) {
  // Implementation that makes test pass
}

// 4. Run test (MUST PASS)
// npm run test

// 5. REFACTOR: Improve code while keeping tests green
```

## Common Issues & Solutions

### Issue: MCP tools not working
**Solution:**
1. Check `.env` has required API keys
2. Verify MCP config: `cat .windsurf/mcp.json` (or tool-specific path)
3. Restart your development tool
4. Test API keys: `curl -H "Authorization: Bearer $OPENAI_API_KEY" https://api.openai.com/v1/models`

### Issue: Init script recommends wrong workflow
**Solution:**
1. Re-run with `npm run init` and adjust answers
2. Manually choose workflow: When prompted "Use this workflow?", type: `rapid`, `balanced`, or `comprehensive`
3. Edit `.adf-context.json` to change workflow preference

### Issue: Agents not responding
**Solution:**
1. Verify deployment: `ls .framework/agents/`
2. Check tool-specific config exists (`.windsurfrules`, `.cursorrules`, etc.)
3. Re-deploy with force: `npm run deploy -- --tool <name> --force`
4. Check agent files are not corrupted: `cat .framework/agents/dev.md`

### Issue: Context too large
**Solution:**
1. Apply COMPRESS pattern (summarize completed work)
2. Save context to mem0: `/mem0 save Summary: <your summary>`
3. Start fresh conversation with summary
4. Break feature into smaller PRPs/stories

### Issue: Tests failing after implementation
**Solution:**
1. Review constitutional compliance
2. Check test requirements in spec/PRP
3. Use QA agent: `/qa *review story-042`
4. Validate against 4-level validation checklist
5. Iterate: fix → test → repeat

### Issue: Template validation commands fail
**Solution:**
1. Adjust validation commands for your tech stack
2. Install missing tools (ruff, mypy, pytest, etc.)
3. Update templates to match your project structure
4. Check `package.json` scripts match PRP expectations

## Next Steps

### Immediate
1. ✅ Choose your workflow level (Level 1/2/3)
2. ✅ Create your first PRP or spec
3. ✅ Implement with TDD and 4-level validation
4. ✅ Save key decisions to mem0

### Short-term
5. 📚 Read [FRAMEWORK-OVERLAP.md](FRAMEWORK-OVERLAP.md) - Understand framework synthesis
6. 📚 Read [shared/templates/README.md](shared/templates/README.md) - Template selection guide
7. 📚 Review [PRPS-INTEGRATION.md](PRPS-INTEGRATION.md) - PRPs methodology
8. 🎯 Add code examples to `examples/` directory

### Long-term
9. 🔧 Customize agents for your team
10. 📖 Create project-specific CLAUDE.md
11. 🏗️ Set up ai_docs/ directory
12. 🤝 Share templates with your team

## Documentation

- **[README.md](README.md)** - Framework overview
- **[FRAMEWORK-OVERLAP.md](FRAMEWORK-OVERLAP.md)** - How 4 frameworks synthesize
- **[PRPS-INTEGRATION.md](PRPS-INTEGRATION.md)** - PRPs methodology deep dive
- **[shared/templates/README.md](shared/templates/README.md)** - Complete template guide
- **[docs/](docs/)** - Additional guides (when created)

## Getting Help

- 📝 [Documentation](docs/)
- 🐛 [Issues](https://github.com/your-repo/issues)
- 💬 [Discussions](https://github.com/your-repo/discussions)

## Philosophy

**From 4 Leading Frameworks:**
- **BMAD-METHOD** ([GitHub](https://github.com/bmad-code-org/BMAD-METHOD)): Agent specialization, story-driven context
- **Spec-Kit** ([GitHub](https://github.com/github/spec-kit)): Constitutional governance, validation gates
- **Context Engineering** ([GitHub](https://github.com/coleam00/context-engineering-intro)): SELECT/WRITE/COMPRESS/ISOLATE patterns
- **PRPs Agentic Engineering** ([GitHub](https://github.com/Wirasm/PRPs-agentic-eng)): Context-first, one-pass implementation, 4-level validation

**Core Belief**: Comprehensive context + structured validation = production-ready code on first pass

---

**You're ready! Start with `npm run init` or jump to [First Feature](#your-first-feature)**

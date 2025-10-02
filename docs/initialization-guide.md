# Initialization Guide

Complete walkthrough of the `npm run init` interactive initialization experience.

## Overview

The intelligent initialization system analyzes your project context and recommends the optimal workflow based on your answers. This guide shows exactly what to expect at each step.

## Prerequisites

Before running `npm run init`:

```bash
# 1. Clone the framework
git clone https://github.com/your-username/AgentDevFramework.git
cd AgentDevFramework

# 2. Install dependencies
npm install

# 3. (Optional) Set up environment variables
cp .env.template .env
# Edit .env with your API keys
```

## Initialization Flow

### Step 1: Project Detection

The script automatically detects your project state:

```
🚀 AgentDevFramework Initialization

Checking project state...
```

**Detection Logic**:
- **New Project**: No documentation files found → Asks greenfield questions
- **Existing Project**: Finds README.md, docs/, specs/, etc. → Analyzes documents and asks continuation questions

### Step 2A: Greenfield Project Questions (New Project)

If this is a new project, you'll be asked:

#### Question 1: Team Size

```
📝 Project Configuration

1. Team size?
   a) Solo (just you)
   b) Small (2-5 people)
   c) Medium (6-15 people)
   d) Large (15+ people)

Select (a-d):
```

**How this affects recommendation**:
- Solo → +3 points to Rapid
- Small → +2 Rapid, +2 Balanced, +1 Comprehensive
- Medium/Large → +3 Comprehensive

#### Question 2: Project Type

```
2. Project type?
   a) Greenfield (starting from scratch)
   b) Feature addition to existing
   c) Refactoring/modernization
   d) Bug fixing/maintenance

Select (a-d):
```

**Context**: Helps determine whether you need full planning (greenfield) or tactical approach (bug fixes).

#### Question 3: Project Complexity

```
3. Project complexity?
   a) Simple (CRUD, straightforward requirements)
   b) Moderate (Some complexity, clear patterns)
   c) Complex (Multi-system, unclear requirements)
   d) Very complex (Enterprise, compliance, scale)

Select (a-d):
```

**How this affects recommendation**:
- Simple → +3 Rapid
- Moderate → +2 Balanced
- Complex/Very Complex → +3 Comprehensive

#### Question 4: Development Stage

```
5. Development stage?
   a) Planning/Pre-development
   b) Active development
   c) Maintenance/Enhancement

Select (a-c):
```

**Context**: Planning stage may benefit from comprehensive approach.

#### Question 5: Time Investment

```
6. How much time can you invest upfront?
   a) Minimal (Quick start, iterate later)
   b) Moderate (Some planning, balanced)
   c) Extensive (Thorough planning, comprehensive docs)

Select (a-c):
```

**How this affects recommendation**:
- Minimal → +3 Rapid (5-15 min upfront)
- Moderate → +3 Balanced (30-60 min upfront)
- Extensive → +3 Comprehensive (2-4 hours upfront)

### Step 2B: Existing Project Questions (Continuation)

If documents are found, the script analyzes them:

```
📊 Analyzing existing documentation...

Found documents:
  ✓ README.md
  ✓ docs/architecture.md
  ✓ specs/api-spec.md

Analysis Results:
  Framework detected: BMAD-METHOD
  Maturity level: Active Development
  Workflow detected: Spec-Driven
  Documentation gaps: Missing PRD, test documentation
```

Then asks:

#### Question 1: Current Task

```
📝 Continuing Existing Project

1. What do you need help with?
   a) Add a new feature
   b) Fix a bug or issue
   c) Refactor existing code
   d) Add tests or documentation
   e) Major architectural change

Select (a-e):
```

#### Question 2: Work Scope

```
2. Scope of work?
   a) Small (single file/component)
   b) Medium (multiple files/components)
   c) Large (feature spanning system)
   d) Epic (major multi-week effort)

Select (a-d):
```

**How this affects recommendation**:
- Small + Fix → Rapid (Story PRP)
- Medium → Balanced (Base PRP)
- Large/Epic → Comprehensive (Planning PRP)

#### Question 3: Integration Preference

```
3. How do you want to integrate the framework?
   a) Minimal (just use what I need)
   b) Full (deploy complete framework)
   c) Hybrid (framework + keep existing)

Select (a-c):
```

### Step 3: Workflow Recommendation

The script calculates scores and recommends a workflow:

```
🎯 Analyzing requirements...

📊 Workflow Recommendation:

   ✓ Level 2: Specification-Driven (Balanced)
     Clear requirements with validation checkpoints and Base PRPs

   Best for: New features, clear scope, validation needed, medium complexity
   Time investment: 30-60 minutes upfront

   Phases:
     1. Constitution
     2. Base PRP/Spec
     3. Clarify
     4. Plan
     5. Tasks
     6. Implement with 4-Level Validation

   Core Principles:
     • Specification-First
     • Test-First
     • Quality Gates
     • Context Completeness
     • Constitutional Checks

   Templates:
     • prp_base.md
     • prp_spec.md
     • spec-template.md

   Alternative scores:
     - Level 1: Rapid Development (PRP): 5/9
     - Level 3: BMAD Comprehensive: 4/9

Use this workflow? (yes/no or choose: rapid/balanced/comprehensive):
```

**Options**:
- Type `yes` → Accept recommendation
- Type `no` → See all workflows and choose manually
- Type `rapid`, `balanced`, or `comprehensive` → Directly select workflow

#### Manual Selection

If you type `no`:

```
Available workflows:
  1) rapid - Level 1: Rapid Development
  2) balanced - Level 2: Specification-Driven
  3) comprehensive - Level 3: BMAD Comprehensive

Choose workflow (1-3 or rapid/balanced/comprehensive):
```

### Step 4: Principles Selection

```
⚖️  Core Principles Selection

Essential principles (always included):
  ✓ Specification-First Development
  ✓ Test-First Development (TDD)
  ✓ Context-Engineered Documentation

Important principles (recommended):
  • Quality Gates & Validation
  • Memory Management (mem0)
  • Security by Design
  • Performance as Requirement

Include important principles? (yes/no):
```

**Recommendation**: Type `yes` unless you have very specific constraints.

### Step 5: Agent Selection

```
🤖 Agent Selection

For Level 2 (Balanced) workflow, recommended agents:
  • Dev (TDD implementation)
  • QA (quality gates)

Optional agents:
  • PM (for requirements)
  • Architect (for design)
  • SM (for story coordination)
  • Analyst (for research)

Include optional agents? (all/some/none):
```

**Options**:
- `all` → Include all 6 agents
- `some` → Choose specific agents interactively
- `none` → Only include recommended agents

### Step 6: MCP Tools Selection

```
🔧 MCP Tools Selection

Essential MCP tools (free/offline):
  ✓ brave-search
  ✓ mem0

Highly recommended:
  • context7 (free tier available)
  • clear-thought

Optional:
  • archon (requires Supabase)
  • openmemory
  • deepwiki

Include all recommended MCP tools? (yes/no):
```

**Recommendation**: Type `yes`. You can always disable tools later in the MCP config.

### Step 7: Documentation URL Collection

```
📚 Documentation Collection

Do you have documentation URLs to add? (yes/no):
```

**Option A - Manual Entry** (if you type `yes`):

```
Enter documentation URLs (one per line, empty line to finish):

Label: React Documentation
URL: https://react.dev

Label: FastAPI Documentation
URL: https://fastapi.tiangolo.com

Label: (press Enter to finish)

✓ Added 2 documentation URLs
```

**Option B - Auto-Suggestions** (if you type `no`):

```
Would you like suggestions based on your tech stack? (yes/no):
```

If `yes`:

```
📦 Detected tech stack from package.json:
  - react
  - typescript
  - express

Suggested documentation:
  1. React Docs (https://react.dev)
  2. TypeScript Docs (https://www.typescriptlang.org/docs/)
  3. Express Docs (https://expressjs.com/)

Add these? (yes/no/some):
```

### Step 8: Deployment Tool Selection

```
🚀 Deployment

Select your development tool:
  1) windsurf
  2) cursor
  3) vscode
  4) claude-code
  5) other

Select (1-5):
```

After selection:

```
Deploy to windsurf now? (yes/no):
```

If `yes`:

```
Deploying to windsurf...

✓ Created .framework/
✓ Created .windsurf/mcp.json
✓ Created .windsurfrules
✓ Generated documentation.json
✓ Generated .adf-context.json
✓ Generated WORKFLOW-GUIDE.md

Deployment complete! 🎉
```

### Step 9: Summary

```
✅ Initialization Complete!

Configuration saved to .adf-context.json

Next Steps:
  1. Review WORKFLOW-GUIDE.md for your workflow
  2. Check .framework/templates/ for available templates
  3. Add code examples to examples/ directory
  4. Create your first PRP or spec

Ready to start developing!

For help: npm run --help or see docs/
```

## Generated Files

After initialization, you'll have:

### Configuration Files
- `.adf-context.json` - Your framework configuration
- `.adf-rules.md` - Condensed rules for AI
- `WORKFLOW-GUIDE.md` - Your specific workflow guide
- `documentation.json` - Documentation URLs (programmatic)
- `documentation.md` - Documentation guide (human-readable)

### Framework Resources
- `.framework/agents/` - Agent definitions
- `.framework/templates/` - Document templates
- `.framework/workflows/` - Workflow definitions
- `.framework/memory/` - Constitution & preferences

### Tool-Specific Files

**Windsurf**:
- `.windsurf/mcp.json` - MCP configuration
- `.windsurfrules` - Windsurf rules

**Cursor**:
- `.cursor/mcp.json` - MCP configuration
- `.cursorrules` - Cursor rules

**Claude Code**:
- `.claude/mcp.json` - MCP configuration
- `.adf-commands/` - Slash commands

**VSCode**:
- `.vscode/mcp.json` - MCP configuration
- `.vscode/settings.json` - VSCode settings

### Project Directories
- `examples/` - Code pattern examples (you add these)
- `PRPs/` - Product Requirement Prompts
- `specs/` - Specifications
- `docs/` - Project documentation

## Understanding Your Configuration

### .adf-context.json

```json
{
  "version": "1.0.0",
  "framework": "AgentDevFramework",
  "project": {
    "type": "greenfield",
    "teamSize": "small",
    "complexity": "moderate",
    "developmentStage": "active"
  },
  "workflow": "balanced",
  "principles": [
    "Specification-First",
    "Test-First (TDD)",
    "Context-Engineered Documentation",
    "Quality Gates & Validation",
    "Memory Management"
  ],
  "agents": ["Dev", "QA"],
  "templates": ["prp_base.md", "prp_spec.md", "spec-template.md"],
  "mcpTools": ["brave-search", "mem0", "context7", "clear-thought"],
  "deploymentTool": "windsurf",
  "documentationURLs": [
    {
      "label": "React Docs",
      "url": "https://react.dev",
      "addedAt": "2024-10-01T12:00:00Z"
    }
  ]
}
```

### WORKFLOW-GUIDE.md

Generated specific to your workflow choice. Example for Level 2 (Balanced):

```markdown
# Your Workflow: Level 2 (Balanced)

## Quick Reference

Time: 30-60 minutes upfront
Best For: New features, clear scope, teams

## Phases

1. **Constitution** (5 min) - Define principles
2. **Base PRP/Spec** (20 min) - Document requirements
3. **Clarify** (10 min) - Resolve ambiguities
4. **Plan** (10 min) - Implementation plan
5. **Tasks** (10 min) - Break down work
6. **Implement** (ongoing) - Execute with TDD

## Templates Available

- prp_base.md - Comprehensive feature PRP
- prp_spec.md - Specification format
- spec-template.md - Formal specification

## Validation

All implementations use 4-level validation:
- Level 1: Syntax & Style
- Level 2: Unit Tests
- Level 3: Integration Tests
- Level 4: Domain-Specific
```

## Tips for Success

### 1. Be Honest with Answers
The recommendation algorithm works best when you're accurate about:
- Team size (don't overstate)
- Complexity (err on simpler side)
- Time available (be realistic)

### 2. You Can Change Later
The workflow isn't permanent. You can:
- Edit `.adf-context.json` manually
- Re-run `npm run init` in a subfolder
- Switch workflows mid-project

### 3. Start Simple
If unsure between two workflows:
- Choose the simpler one
- You can always add complexity later
- Better to iterate than over-plan

### 4. Review Generated Files
After initialization:
- Read `WORKFLOW-GUIDE.md` first
- Check `.framework/templates/` for your templates
- Review `.adf-rules.md` to understand guidelines

### 5. Add Examples Early
The framework works 80% better with examples:
```bash
mkdir examples
# Add your code patterns here
# AI will reference these when implementing
```

## Troubleshooting

### Init script crashes
**Solution**:
```bash
# Check Node version
node --version  # Should be >= 18.0.0

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Run with debug
NODE_ENV=development npm run init
```

### Workflow recommendation seems wrong
**Solution**:
1. Re-run init and adjust answers
2. Manually select workflow when prompted
3. Edit `.adf-context.json` directly

### MCP tools not working after init
**Solution**:
1. Verify `.env` has API keys
2. Check tool-specific MCP config exists
3. Restart your development tool
4. See [MCP troubleshooting](../QUICK-START.md#issue-mcp-tools-not-working)

### Generated files conflict with existing files
**Solution**:
1. Use `--force` flag if running deploy manually
2. Backup existing files first
3. Consider hybrid integration (keep both)

### Can't find generated slash commands
**Solution**:
- **Claude Code**: Check `.adf-commands/` directory
- **Windsurf**: Commands are in `.windsurfrules`
- **Cursor**: Commands are in `.cursorrules`
- Not all tools support slash commands

## Next Steps

After successful initialization:

1. **Read your workflow guide**: `cat WORKFLOW-GUIDE.md`
2. **Review templates**: `ls .framework/templates/`
3. **Add examples**: Create `examples/` directory
4. **Create first PRP**: Follow [Your First Feature](../QUICK-START.md#your-first-feature)
5. **Set up MCP**: Verify MCP tools work in your development tool

## Getting Help

- **Quick Start**: See [QUICK-START.md](../QUICK-START.md)
- **Framework Overview**: See [FRAMEWORK-OVERLAP.md](../FRAMEWORK-OVERLAP.md)
- **Template Guide**: See [shared/templates/README.md](../shared/templates/README.md)
- **Issues**: https://github.com/your-repo/issues

---

**Ready to build! Start creating your first PRP or spec.**

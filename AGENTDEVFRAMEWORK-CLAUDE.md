# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

**AgentDevFramework** is a comprehensive AI development framework that synthesizes the best elements from four leading methodologies—BMAD-METHOD, Spec-Kit, Context Engineering, and PRPs Agentic Engineering—into a unified system optimized for one-pass implementation success. It supports 9 development tools (Windsurf, Cursor, VSCode, VSCode Insider, Kiro, Trae, Claude Code, Gemini CLI, Codex CLI) with 7 integrated MCP tools for enhanced AI capabilities.

## Core Innovations

1. **Unified Agent System**: Spec-driven agents with BMAD-style personas and Context7 documentation access
2. **Constitutional Governance**: Immutable principles from Spec-Kit + One-Pass Implementation (PRPs)
3. **Context Engineering Patterns**: Four core patterns (SELECT, WRITE, COMPRESS, ISOLATE) embedded throughout
4. **4-Level Validation**: Comprehensive validation system from PRPs (Syntax → Unit → Integration → Creative)
5. **Quick Deployment**: One-command setup per tool with shared configuration base
6. **Interactive Documentation**: Context7 MCP integration for real-time documentation
7. **Information-Dense PRPs**: 5 PRP template types for rapid, one-pass implementation

## Quick Start

```bash
# 1. Navigate to framework directory
cd D:\Documents\GitHub\AgentDevFramework

# 2. Set up environment variables
copy .env.template .env
# Edit .env with your API keys

# 3. Install dependencies
npm install

# 4. Deploy to your tool of choice
node scripts/deploy.js --tool windsurf  # or cursor, vscode, cline, etc.
```

## Directory Structure

```
AgentDevFramework/
├── shared/                     # Shared components across all tools
│   ├── agents/                # Agent definitions (analyst, pm, architect, dev, qa, sm)
│   ├── templates/             # Document templates (PRD, PRP, spec, plan, tasks, story)
│   ├── workflows/             # Workflow definitions (greenfield, brownfield, feature-addition)
│   ├── memory/                # Constitution and memory (principles, preferences, standards)
│   └── mcp/                   # MCP configurations (context7, brave-search, mem0, etc.)
│
├── tools/                      # Tool-specific configurations
│   ├── windsurf/              # Windsurf configuration
│   ├── cursor/                # Cursor configuration
│   ├── vscode/                # VS Code configuration
│   ├── cline/                 # Cline configuration
│   ├── kiro/                  # Kiro configuration
│   ├── trae/                  # Trae configuration
│   ├── gemini-cli/            # Gemini CLI configuration
│   └── codex-cli/             # Codex CLI configuration
│
├── scripts/                    # Automation scripts
│   ├── deploy.js              # Main deployment script
│   ├── install-mcp.js         # MCP installer
│   ├── generate-config.js     # Config generator
│   └── validate-env.js        # Environment validator
│
└── docs/                      # Documentation system
    ├── implementation-guide.md
    ├── agent-reference.md
    ├── template-reference.md
    ├── mcp-integration.md
    └── troubleshooting.md
```

## Deployment Script

### Basic Usage
```bash
node scripts/deploy.js --tool <tool-name> [options]
```

### Options
```bash
--tool, -t <name>       # Target tool (required)
--project-root, -p      # Project root directory (default: current directory)
--force, -f             # Force overwrite existing files
--mcp-only              # Only deploy MCP configuration
--help, -h              # Show help message
```

### Examples
```bash
# Deploy to Windsurf
node scripts/deploy.js --tool windsurf

# Deploy to Cursor in specific project
node scripts/deploy.js --tool cursor --project-root ~/my-project

# Force overwrite VS Code config
node scripts/deploy.js --tool vscode --force

# Deploy only MCP configuration to Cline
node scripts/deploy.js --tool cline --mcp-only
```

### What Gets Deployed

1. **Tool Configuration**: Tool-specific rules/config files
2. **MCP Configuration**: MCP server setup with API keys
3. **Shared Resources**: Agents, templates, workflows, memory
4. **Project Directories**: Creates `examples/` and `PRPs/` folders
5. **Framework Directory**: `.framework/` with all shared resources

## Constitutional Principles

Reference `shared/memory/constitution.md` for all architectural decisions. The constitution defines 9 immutable articles:

1. **Specification-First Development**: All features start with comprehensive specs
2. **Test-First Development (TDD)**: Tests before implementation, must fail initially
3. **Simplicity First**: Avoid over-engineering, complexity requires justification
4. **Context-Engineered Documentation**: Structured for AI consumption
5. **Memory Management**: Leverage persistent memory systems
6. **Modular Agent System**: Specialized agents with focused responsibilities
7. **Constitutional Checks**: Validate every implementation plan
8. **Security by Design**: Security requirements from specification phase
9. **Performance as Requirement**: Explicit, measurable performance goals

## Agent System

### Available Agents

**Analyst** - Requirements analyst for market research and project briefs
**PM** - Product manager for PRD creation with epics and stories
**Architect** - System architect for technical design and architecture
**Dev** - Senior developer for spec-driven implementation
**QA** - Quality assurance and test architecture
**Scrum Master** - Story creation and sprint coordination

### Agent Invocation

```bash
# IDE-specific syntax varies
/analyst         # Windsurf, Claude Code
@analyst         # Cursor, other manual rules systems
```

### Agent Workflow

Standard workflow: Analyst → PM → Architect → Dev → QA

Each agent has:
- Clear persona and communication style
- Specific dependencies (templates, tasks, data)
- MCP tool access (context7, mem0, deepwiki)
- Context engineering patterns built-in

## MCP Tools Integration

### Available MCP Tools

1. **context7**: Current framework documentation (@context7)
2. **brave-search**: Web search for latest information
3. **mem0**: Persistent memory across sessions
4. **clear-thought**: Structured reasoning for complex problems
5. **archon**: Project knowledge and task management
6. **openmemory**: Alternative memory system
7. **deepwiki**: GitHub repository documentation (@deepwiki)

### API Keys Required

Edit `.env` file with:
- `CONTEXT7_API_KEY` (optional - higher rate limits)
- `BRAVE_API_KEY` (required - free tier: 2,000 queries/month)
- `OPENAI_API_KEY` (required for mem0, archon)
- `SUPABASE_URL` and keys (required for Archon)

### MCP Usage Examples

```bash
# Get current documentation
@context7 react

# Save to long-term memory
/mem0 save Design decision: Using Redis for caching because...

# Retrieve memories
/mem0 retrieve authentication patterns

# Understand repository structure
@deepwiki facebook/react
```

## Context Engineering Patterns

### Pattern 1: SELECT Context
When starting a new task:
1. Read story/spec file (contains full context)
2. Use @context7 for current framework docs
3. Use @deepwiki for framework architectures
4. Retrieve relevant memories from mem0
5. Review examples/ folder for patterns

### Pattern 2: WRITE Context
During implementation:
1. Save design decisions to mem0
2. Update progress tracking
3. Commit frequently with descriptive messages
4. Document key learnings

### Pattern 3: COMPRESS Context
As context grows:
1. Summarize completed work
2. Archive old conversation threads
3. Keep only active task context
4. Use mem0 for long-term storage

### Pattern 4: ISOLATE Context
For complex features:
1. Break into sub-tasks with separate contexts
2. Use separate story files per component
3. Isolate test context from implementation context
4. Use agent specialization for focused work

## Slash Commands

### Agent Commands
```bash
/analyst         # Requirements analysis
/pm              # Create PRD
/architect       # Design architecture
/dev             # Implement features
/qa              # Quality assurance
/sm              # Create stories
```

### Document Commands
```bash
/generate-prp [INITIAL.md]     # Create PRP from requirements
/execute-prp [PRP.md]          # Execute PRP to implement
/specify [description]          # Create feature specification
/plan [tech-stack]             # Generate implementation plan
/tasks                         # Break down into tasks
```

### Utility Commands
```bash
/context7 [library]            # Get current documentation
/mem0 save [info]              # Save to memory
/mem0 retrieve [query]         # Retrieve memories
/deepwiki [org/repo]           # Understand repository
```

## Templates

### Template Types

**PRD Template** (`shared/templates/prd-template.md`)
- Product requirements document
- Features, requirements, epics, stories
- BMAD-METHOD style

**PRP Template** (`shared/templates/prp-template.md`)
- Product Requirements Prompt
- Context Engineering style
- Includes validation gates

**Spec Template** (`shared/templates/spec-template.md`)
- Feature specification
- Spec-Kit style
- User stories and functional requirements

**Plan Template** (`shared/templates/plan-template.md`)
- Implementation plan
- Tech stack and architecture
- Step-by-step approach

**Tasks Template** (`shared/templates/tasks-template.md`)
- Actionable task breakdown
- Dependencies and parallel execution
- TDD approach

**Story Template** (`shared/templates/story-template.md`)
- Development story with full context
- Acceptance criteria
- Architecture guidance

## Workflows

### Greenfield Workflow (New Project)

1. Use `/analyst` to research and create project brief
2. Use `/pm` to create PRD from brief
3. Use `/architect` to design system architecture
4. Use `/sm` to create development stories
5. Use `/dev` to implement stories with tests
6. Use `/qa` to review and validate quality

### Brownfield Workflow (Existing Project)

1. Analyze existing codebase
2. Create architecture documentation
3. Use `/pm` to create PRD for new features
4. Integrate with existing patterns
5. Implement with `/dev` following existing conventions
6. Validate with `/qa` for regressions

### Feature Addition Workflow

1. Use `/specify` to describe feature
2. Use `/clarify` to resolve ambiguities
3. Use `/plan` to create implementation plan
4. Use `/tasks` to break down work
5. Use `/implement` to execute tasks
6. Validate and commit

## Code Style (from Windsurf example)

### General
- Functional and declarative patterns; avoid classes unless domain requires
- Prefer iteration and modularization over duplication
- Descriptive variable names with auxiliary verbs (isLoading, hasError)
- Comments only for WHY, never WHAT
- Small functions with single responsibility

### TypeScript/JavaScript
- Use TypeScript for all code
- Prefer interfaces over types
- Use async/await over callbacks/promise chains
- Functional components with hooks for React

### Python
- Use type hints for all functions
- Follow PEP 8 style guide
- Prefer dataclasses for structured data
- Use async/await for I/O operations

### Testing
- Write tests BEFORE implementation (TDD)
- Maintain >80% code coverage
- Descriptive test names: `test_should_[behavior]_when_[condition]`

## File Naming Conventions

**Components**: PascalCase (UserProfile.tsx)
**Utilities**: kebab-case (data-utils.ts)
**Tests**: Match source with .test or .spec suffix
**Directories**: kebab-case (components/auth-wizard)

## Development Best Practices

1. **Start with Constitution**: Review constitutional principles before planning
2. **Use MCP Tools**: Leverage context7 for current docs, mem0 for memory
3. **Follow Agents**: Use appropriate agent for each phase
4. **Test First**: Write tests before implementation (TDD)
5. **Save Learnings**: Use mem0 to preserve decisions and patterns
6. **Commit Regularly**: Save work frequently with descriptive messages
7. **Validate Quality**: Check constitutional compliance before completion

## Common Patterns

### API Endpoints (REST)
```typescript
POST   /api/resources          # Create
GET    /api/resources/:id      # Read one
GET    /api/resources          # Read many
PATCH  /api/resources/:id      # Update
DELETE /api/resources/:id      # Delete
```

### Error Handling
```typescript
try {
  const result = await riskyOperation();
  return { success: true, data: result };
} catch (error) {
  logger.error('Operation failed', { error, context });
  throw new AppError('User-friendly message', { cause: error });
}
```

### React Component Pattern
```typescript
interface Props {
  // Define props
}

export function Component({ prop1, prop2 }: Props) {
  // Hooks at top
  const [state, setState] = useState();

  // Effects
  useEffect(() => {}, []);

  // Event handlers
  const handleClick = () => {};

  // Render
  return <div>{/* JSX */}</div>;
}
```

## Troubleshooting

### Environment Issues
- Ensure all required API keys in `.env`
- Validate environment: `node scripts/validate-env.js`
- Check MCP server configurations

### Deployment Issues
- Use `--force` flag to overwrite existing files
- Check tool-specific configuration paths
- Verify shared resources copied correctly

### MCP Tool Issues
- Verify API keys in `.env`
- Check MCP configuration in tool-specific path
- Test tools individually: `@context7 test`, `/mem0 save test`

### Context Issues
- Compress context when approaching limits
- Use ISOLATE pattern for complex features
- Save important context to mem0

## Next Steps After Deployment

1. Review and customize configuration files
2. Edit `.env` with your API keys
3. Start your development tool
4. Test MCP tools:
   - `@context7 react`
   - `/mem0 save test memory`
   - `@deepwiki facebook/react`
5. Try agent commands:
   - `/analyst` for requirements
   - `/pm` for PRD creation
   - `/dev` for implementation

## Resources

- **Framework Documentation**: `.framework/` directory after deployment
- **Implementation Guide**: `docs/implementation-guide.md`
- **Troubleshooting**: `docs/troubleshooting.md`
- **Agent Reference**: `docs/agent-reference.md`
- **MCP Integration**: `docs/mcp-integration.md`

## Important Notes

- Framework synthesizes four leading methodologies (BMAD, Spec-Kit, Context Engineering, PRPs Agentic Engineering)
- Constitutional principles + one-pass implementation philosophy prevent technical debt and ensure quality
- Context engineering patterns + 4-level validation built into every interaction
- MCP tools enhance AI capabilities with current docs and persistent memory
- Deployment script handles all tool-specific configurations
- Shared resources ensure consistency across all development tools
- PRPs integration provides information-dense templates optimized for AI one-pass success
- Examples folder is critical for AI performance - don't skip it

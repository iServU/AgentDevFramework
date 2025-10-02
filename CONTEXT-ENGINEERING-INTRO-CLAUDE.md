# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

**Context Engineering Template** - A comprehensive template for engineering context for AI coding assistants. Context Engineering is the discipline of providing AI agents with structured, complete information so they can complete tasks end-to-end without failures.

> **Context Engineering is 10x better than prompt engineering and 100x better than vibe coding.**

## Core Concept

### Prompt Engineering vs Context Engineering

**Prompt Engineering:**
- Focuses on clever wording and specific phrasing
- Limited to how you phrase a task
- Like giving someone a sticky note

**Context Engineering:**
- Complete system for providing comprehensive context
- Includes documentation, examples, rules, patterns, and validation
- Like writing a full screenplay with all the details

### Why It Matters

1. **Reduces AI Failures** - Most agent failures are context failures, not model failures
2. **Ensures Consistency** - AI follows project patterns and conventions
3. **Enables Complex Features** - AI handles multi-step implementations with proper context
4. **Self-Correcting** - Validation loops allow AI to fix its own mistakes

## Quick Start Workflow

```bash
# 1. Clone this template
git clone https://github.com/coleam00/Context-Engineering-Intro.git
cd Context-Engineering-Intro

# 2. Edit CLAUDE.md with project-specific guidelines (optional)

# 3. Add code examples to examples/ folder (highly recommended)

# 4. Create feature request in INITIAL.md

# 5. Generate PRP (Product Requirements Prompt)
/generate-prp INITIAL.md

# 6. Execute PRP to implement feature
/execute-prp PRPs/your-feature-name.md
```

## Directory Structure

```
context-engineering-intro/
├── .claude/
│   ├── commands/
│   │   ├── generate-prp.md    # Generates comprehensive PRPs
│   │   └── execute-prp.md     # Executes PRPs to implement features
│   └── settings.local.json    # Claude Code permissions
├── PRPs/
│   ├── templates/
│   │   └── prp_base.md        # Base template for PRPs
│   └── EXAMPLE_multi_agent_prp.md  # Complete PRP example
├── examples/                   # Your code examples (CRITICAL!)
├── CLAUDE.md                  # Global rules for AI assistant
├── INITIAL.md                 # Template for feature requests
├── INITIAL_EXAMPLE.md         # Example feature request
└── README.md                  # Documentation
```

## Key Files

### CLAUDE.md
Project-wide rules that AI assistant follows in every conversation:
- Project awareness (reading planning docs, checking tasks)
- Code structure (file size limits, module organization)
- Testing requirements (unit test patterns, coverage expectations)
- Style conventions (language preferences, formatting rules)
- Documentation standards (docstring formats, commenting practices)

**You can customize this for your project or use the provided template as-is.**

### INITIAL.md
Feature request template with four key sections:

**FEATURE**: Describe what to build - specific functionality and requirements

**EXAMPLES**: List example files in `examples/` folder and explain usage patterns

**DOCUMENTATION**: Include relevant documentation, APIs, MCP server resources

**OTHER CONSIDERATIONS**: Mention gotchas, specific requirements, common pitfalls

See `INITIAL_EXAMPLE.md` for a complete example.

### PRPs (Product Requirements Prompts)
Comprehensive implementation blueprints that include:
- Complete context and documentation
- Implementation steps with validation
- Error handling patterns
- Test requirements

Similar to PRDs but crafted specifically to instruct AI coding assistants.

## Slash Commands

### Custom Commands (defined in .claude/commands/)

```bash
/generate-prp [INITIAL.md]     # Create PRP from initial requirements
/execute-prp [PRP.md]          # Execute PRP to implement feature
```

**Note**: The `$ARGUMENTS` variable receives whatever you pass after the command name.

### Command Implementation
- `.claude/commands/generate-prp.md` - See how it researches and creates PRPs
- `.claude/commands/execute-prp.md` - See how it implements features from PRPs

## PRP Workflow

### How /generate-prp Works

1. **Research Phase**
   - Analyzes codebase for patterns
   - Searches for similar implementations
   - Identifies conventions to follow

2. **Documentation Gathering**
   - Fetches relevant API docs
   - Includes library documentation
   - Adds gotchas and quirks

3. **Blueprint Creation**
   - Creates step-by-step implementation plan
   - Includes validation gates
   - Adds test requirements

4. **Quality Check**
   - Scores confidence level (1-10)
   - Ensures all context is included

### How /execute-prp Works

1. **Load Context**: Reads entire PRP
2. **Plan**: Creates detailed task list using TodoWrite
3. **Execute**: Implements each component
4. **Validate**: Runs tests and linting
5. **Iterate**: Fixes any issues found
6. **Complete**: Ensures all requirements met

See `PRPs/EXAMPLE_multi_agent_prp.md` for complete example.

## Using Examples Effectively

The `examples/` folder is **CRITICAL** for success. AI coding assistants perform much better when they can see patterns to follow.

### What to Include

1. **Code Structure Patterns**
   - Module organization
   - Import conventions
   - Class/function patterns

2. **Testing Patterns**
   - Test file structure
   - Mocking approaches
   - Assertion styles

3. **Integration Patterns**
   - API client implementations
   - Database connections
   - Authentication flows

4. **CLI Patterns**
   - Argument parsing
   - Output formatting
   - Error handling

### Example Structure

```
examples/
├── README.md           # Explains what each example demonstrates
├── cli.py              # CLI implementation pattern
├── agent/              # Agent architecture patterns
│   ├── agent.py        # Agent creation pattern
│   ├── tools.py        # Tool implementation pattern
│   └── providers.py    # Multi-provider pattern
└── tests/              # Testing patterns
    ├── test_agent.py   # Unit test patterns
    └── conftest.py     # Pytest configuration
```

## Writing Effective INITIAL.md Files

### FEATURE Section
Be specific and comprehensive:
- ❌ "Build a web scraper"
- ✅ "Build an async web scraper using BeautifulSoup that extracts product data from e-commerce sites, handles rate limiting, and stores results in PostgreSQL"

### EXAMPLES Section
Leverage the examples/ folder:
- Place relevant code patterns in `examples/`
- Reference specific files and patterns to follow
- Explain what aspects should be mimicked

### DOCUMENTATION Section
Include all relevant resources:
- API documentation URLs
- Library guides
- MCP server documentation
- Database schemas

### OTHER CONSIDERATIONS Section
Capture important details:
- Authentication requirements
- Rate limits or quotas
- Common pitfalls
- Performance requirements

## Best Practices

### 1. Be Explicit in INITIAL.md
- Don't assume AI knows your preferences
- Include specific requirements and constraints
- Reference examples liberally

### 2. Provide Comprehensive Examples
- More examples = better implementations
- Show both what to do AND what not to do
- Include error handling patterns

### 3. Use Validation Gates
- PRPs include test commands that must pass
- AI iterates until all validations succeed
- Ensures working code on first try

### 4. Leverage Documentation
- Include official API docs
- Add MCP server resources
- Reference specific documentation sections

### 5. Customize CLAUDE.md
- Add your conventions
- Include project-specific rules
- Define coding standards

## Development Patterns

### Starting New Feature

1. Create `INITIAL.md` with feature requirements
2. Add relevant examples to `examples/` folder
3. Run `/generate-prp INITIAL.md` to create comprehensive PRP
4. Review generated PRP in `PRPs/` folder
5. Run `/execute-prp PRPs/feature-name.md` to implement
6. AI will iterate until all validations pass

### Iterative Refinement

PRPs support iterative development:
- Update PRP with new requirements
- Re-execute with `/execute-prp`
- AI maintains context from previous implementation
- Validation gates ensure consistency

### Working with Complex Features

1. Break into multiple PRPs (one per component)
2. Execute sequentially with clear dependencies
3. Use examples to show integration patterns
4. Validate each component before moving to next

## Project-Specific Rules (from CLAUDE.md template)

### Project Awareness
- Always read `PLANNING.md` at conversation start
- Check `TASK.md` before starting tasks
- Use consistent naming conventions from `PLANNING.md`
- Use venv when executing Python commands

### Code Structure
- Never create files longer than 500 lines
- Organize code into clearly separated modules
- Use clear, consistent imports (prefer relative within packages)
- Use python_dotenv and load_env() for environment variables

### Testing
- Always create Pytest unit tests for new features
- Update existing tests when logic changes
- Tests live in `/tests` folder mirroring app structure
- Include: 1 expected use, 1 edge case, 1 failure case

### Task Completion
- Mark completed tasks in `TASK.md` immediately
- Add discovered sub-tasks to "Discovered During Work" section

### Style & Conventions
- Use Python as primary language
- Follow PEP8, use type hints, format with black
- Use pydantic for data validation
- Write docstrings for every function (Google style)

### AI Behavior Rules
- Never assume missing context - ask questions
- Never hallucinate libraries or functions
- Always confirm file paths and module names exist
- Never delete/overwrite code unless explicitly instructed

## Resources

- **Claude Code Documentation**: https://docs.anthropic.com/en/docs/claude-code
- **Context Engineering Best Practices**: https://www.philschmid.de/context-engineering
- **Template Repository**: https://github.com/coleam00/Context-Engineering-Intro

## Important Notes

- This template doesn't focus on RAG and tools - more coming soon
- PRPs are similar to PRDs but crafted for AI instruction
- Examples folder is critical - don't skip this
- Validation loops enable self-correcting implementations
- Constitutional principles from CLAUDE.md guide all development
- Most AI failures are context failures, not model failures

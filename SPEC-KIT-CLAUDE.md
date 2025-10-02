# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

**Spec Kit** is a framework for Spec-Driven Development - a methodology where specifications become executable, directly generating working implementations rather than just guiding them. It flips traditional software development by making specifications the primary artifact that drives code generation.

## Core Philosophy

**Spec-Driven Development emphasizes:**
- Intent-driven development where specifications define the "what" before the "how"
- Rich specification creation using guardrails and organizational principles
- Multi-step refinement rather than one-shot code generation
- Heavy reliance on advanced AI model capabilities for specification interpretation

## Installation and Setup

### Install Specify CLI

**Persistent Installation (Recommended)**:
```bash
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git

# Use directly
specify init <PROJECT_NAME>
specify check
```

**One-time Usage**:
```bash
uvx --from git+https://github.com/github/spec-kit.git specify init <PROJECT_NAME>
```

### Initialize Project

```bash
# Create new project
specify init my-project --ai claude

# Initialize in current directory
specify init . --ai claude
# or
specify init --here --ai claude

# Force merge into non-empty directory
specify init . --force --ai claude
```

**Supported AI Agents**: claude, gemini, copilot, cursor, qwen, opencode, codex, windsurf, kilocode, auggie, roo

## CLI Commands

### Main Commands
```bash
specify init <project-name>   # Initialize new project
specify check                  # Check for installed tools
```

### Init Options
```bash
--ai <agent>               # AI assistant (claude, gemini, copilot, etc.)
--script <sh|ps>          # Script variant (bash/zsh or PowerShell)
--ignore-agent-tools      # Skip agent tool checks
--no-git                  # Skip git repository initialization
--here                    # Initialize in current directory
--force                   # Force merge/overwrite (skip confirmation)
--skip-tls                # Skip SSL/TLS verification
--debug                   # Enable debug output
--github-token <token>    # GitHub token for API requests
```

## Slash Commands

After running `specify init`, these slash commands become available:

### Core Workflow Commands
```bash
/constitution    # Create/update project governing principles and development guidelines
/specify         # Define what you want to build (requirements and user stories)
/clarify         # Clarify underspecified areas (required before /plan unless skipped)
/plan            # Create technical implementation plans with chosen tech stack
/tasks           # Generate actionable task lists for implementation
/analyze         # Cross-artifact consistency & coverage analysis (after /tasks, before /implement)
/implement       # Execute all tasks to build the feature
```

## Development Workflow

### Step 1: Establish Project Principles (Constitution)
```bash
/constitution Create principles focused on code quality, testing standards, user experience consistency, and performance requirements. Include governance for technical decisions.
```

This creates/updates `.specify/memory/constitution.md` with foundational guidelines referenced during all phases.

### Step 2: Create Project Specifications
```bash
/specify <detailed feature description>
```

**Important**: Be as explicit as possible about WHAT and WHY. Do NOT focus on tech stack at this point.

**Output**:
- New branch created (e.g., `001-feature-name`)
- Specification in `.specify/specs/001-feature-name/spec.md`
- Contains user stories and functional requirements

### Step 3: Clarify Requirements (Required)
```bash
/clarify
```

Run structured clarification workflow BEFORE planning to reduce downstream rework. This sequential, coverage-based questioning records answers in a Clarifications section.

**Optional**: Follow up with ad-hoc refinement if needed.

To skip clarification (for spikes/prototypes), explicitly state that intent.

### Step 4: Generate Implementation Plan
```bash
/plan <tech stack details and technical requirements>
```

**Example**:
```
/plan We are going to generate this using .NET Aspire, using Postgres as the database. The frontend should use Blazor server with drag-and-drop task boards, real-time updates.
```

**Output**: Implementation detail documents in `.specify/specs/001-feature-name/`:
- `plan.md` - Implementation plan
- `data-model.md` - Database schema
- `research.md` - Tech stack research
- `quickstart.md` - Setup instructions
- `contracts/` - API specifications

### Step 5: Validate the Plan

Ask Claude Code to audit implementation plan and details:
- Check for missing sequences
- Reference implementation details in core implementation steps
- Verify checklist compliance
- Identify over-engineered components

### Step 6: Generate Tasks
```bash
/tasks
```

Creates actionable task breakdown in `tasks.md`.

### Step 7: Analyze Consistency
```bash
/analyze
```

Performs cross-artifact consistency and coverage analysis before implementation.

### Step 8: Implementation
```bash
/implement
```

**The `/implement` command will:**
- Validate prerequisites (constitution, spec, plan, tasks)
- Parse task breakdown from `tasks.md`
- Execute tasks in correct order with dependencies
- Follow TDD approach from task plan
- Provide progress updates and handle errors

**Note**: AI agent executes local CLI commands (dotnet, npm, etc.) - ensure required tools are installed.

## Directory Structure

```
.specify/
├── memory/
│   └── constitution.md          # Project principles
├── scripts/
│   ├── check-prerequisites.sh   # Validation script
│   ├── common.sh                # Shared utilities
│   ├── create-new-feature.sh    # Feature branch creation
│   ├── setup-plan.sh            # Plan initialization
│   └── update-claude-md.sh      # Update AI instructions
├── specs/
│   └── 001-feature-name/
│       ├── spec.md              # Feature specification
│       ├── plan.md              # Implementation plan
│       ├── tasks.md             # Task breakdown
│       ├── data-model.md        # Database schema
│       ├── research.md          # Tech research
│       ├── quickstart.md        # Setup guide
│       └── contracts/           # API specs
└── templates/
    ├── CLAUDE-template.md       # AI instructions template
    ├── plan-template.md         # Plan template
    ├── spec-template.md         # Specification template
    └── tasks-template.md        # Tasks template
```

## Key Files

### constitution.md
Immutable principles governing all development. Must be established before any feature work.

### spec.md
Functional specification containing:
- Feature overview
- User stories
- Functional requirements
- Acceptance criteria
- Review & acceptance checklist

### plan.md
Technical implementation plan containing:
- Tech stack decisions
- Architecture approach
- Implementation steps
- Validation strategy

### tasks.md
Actionable task breakdown with:
- Sequential task list
- Dependencies
- Parallel execution markers
- TDD approach

## Development Phases

### 0-to-1 Development (Greenfield)
- Start with high-level requirements
- Generate specifications
- Plan implementation steps
- Build production-ready applications

### Creative Exploration
- Explore diverse solutions
- Support multiple tech stacks & architectures
- Experiment with UX patterns

### Iterative Enhancement (Brownfield)
- Add features iteratively
- Modernize legacy systems
- Adapt existing processes

## Environment Variables

```bash
# Override feature detection for non-Git repositories
SPECIFY_FEATURE=001-photo-albums
```

Set in agent context before `/plan` or follow-up commands when not using Git branches.

## Best Practices

### Specification Phase
- Be explicit about requirements
- Focus on WHAT and WHY, not HOW
- Mark ambiguities with [NEEDS CLARIFICATION]
- Run `/clarify` before planning
- Validate review & acceptance checklist

### Planning Phase
- Be specific about tech stack
- Research rapidly-changing frameworks
- Break research into targeted tasks
- Check for over-engineering
- Reference constitution for decisions
- Cross-check with tech stack versions

### Implementation Phase
- Follow TDD approach from tasks
- Test application after implementation
- Resolve runtime errors (browser console, etc.)
- Commit frequently with descriptive messages
- Reference story/feature IDs in commits

### AI Interaction
- Treat first attempts as drafts, not final
- Clarify and ask questions iteratively
- Nudge AI in right direction when stuck
- Use parallel research tasks for efficiency
- Validate checklist items explicitly

## Technology Independence

Spec-Driven Development is process, not technology:
- Works with diverse technology stacks
- Not tied to specific languages or frameworks
- Supports enterprise constraints
- Accommodates various development approaches

## Prerequisites

- **Linux/macOS** (or WSL2 on Windows)
- **AI coding agent** (Claude Code, Copilot, Gemini CLI, etc.)
- **uv** for package management
- **Python 3.11+**
- **Git**

## Common Issues

### Git Credential Manager (Linux)
```bash
wget https://github.com/git-ecosystem/git-credential-manager/releases/download/v2.6.1/gcm-linux_amd64.2.6.1.deb
sudo dpkg -i gcm-linux_amd64.2.6.1.deb
git config --global credential.helper manager
```

### Codex CLI Limitation
Codex does not support custom arguments for slash commands.

## Support and Resources

- **GitHub Issues**: https://github.com/github/spec-kit/issues
- **Video Overview**: https://www.youtube.com/watch?v=a9eR1xsfvHg
- **Complete Methodology**: See `spec-driven.md` in repository
- **Maintainers**: Den Delimarsky (@localden), John Lam (@jflam)

## Important Notes

- Specifications are executable artifacts, not throwaway scaffolding
- Multi-step refinement > one-shot generation
- Constitution guides all technical decisions
- AI agents execute local commands - have tools installed
- Test applications post-implementation for runtime issues
- Keep specifications as living documents that evolve with code

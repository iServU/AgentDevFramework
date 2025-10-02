# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

**BMAD-METHOD™** (Breakthrough Method of Agile AI-Driven Development) is a universal AI agent framework for agentic agile-driven development. It provides specialized AI agents (Analyst, PM, Architect, Dev, QA, Scrum Master) that collaborate to transform ideas into production code through structured planning and context-engineered development.

## Core Commands

### Building and Installing
```bash
# Build agents and teams
npm run build

# Install to a destination project
npm run install:bmad
# OR
npx bmad-method install

# Update existing installation
git pull
npm run install:bmad
```

### Development Commands
```bash
# Build only agents
npm run build:agents

# Build only teams
npm run build:teams

# List available agents
npm run list:agents

# Validate framework structure
npm run validate

# Format code
npm run format

# Lint code
npm run lint
npm run lint:fix
```

### Version Management
```bash
# Bump versions
npm run version:patch    # Bug fixes
npm run version:minor    # New features
npm run version:major    # Breaking changes

# Version all expansion packs
npm run version:expansion:all
```

## Architecture

### Key Directories

**`bmad-core/`** - Core framework components
- `agents/` - Agent definitions (analyst.md, pm.md, architect.md, dev.md, qa.md, sm.md, etc.)
- `templates/` - Document templates (PRD, user story, etc.)
- `tasks/` - Task definitions for agent workflows
- `workflows/` - Workflow orchestration definitions
- `data/` - Knowledge base and technical preferences
- `checklists/` - Quality gates and validation checklists

**`expansion-packs/`** - Domain-specific extensions (game-dev, devops, etc.)

**`dist/`** - Built agent bundles and team configurations

**`tools/`** - CLI tools and installers
- `cli.js` - Main CLI interface
- `installer/` - Installation tooling
- `flattener/` - Agent bundling system

**`docs/`** - Documentation
- `user-guide.md` - Complete usage guide
- `core-architecture.md` - Technical architecture
- `expansion-packs.md` - Creating custom extensions

### Two-Phase Workflow

**Phase 1: Planning (Web UI or IDE with Powerful Agents)**
1. Analyst creates project brief (optional)
2. PM creates PRD with features, requirements, epics, and stories
3. UX Expert creates frontend specs (optional)
4. Architect creates architecture document
5. PO validates alignment with master checklist
6. PO shards documents into epics and stories

**Phase 2: Development (IDE)**
1. SM drafts development story from sharded epic + architecture
2. QA assesses risk and creates test strategy (optional, for high-risk stories)
3. PO validates story draft (optional)
4. Dev implements tasks sequentially with tests
5. QA reviews test architecture and quality gate
6. Story marked complete, commit changes
7. Repeat for next story

### Context-Engineered Development

Stories contain complete context:
- Full specification details
- Architecture guidance
- Implementation patterns
- Acceptance criteria
- QA requirements

This eliminates context loss between planning and development phases.

## Agent Roles

**Analyst** - Market research, competitor analysis, project briefs
**PM (Product Manager)** - Creates PRDs from briefs, defines epics and stories
**Architect** - System design, tech stack decisions, architecture documents
**UX Expert** - Frontend specifications, UI/UX design
**PO (Product Owner)** - Validates alignment, shards documents, master checklist
**SM (Scrum Master)** - Creates development stories with full context
**Dev** - Implements features from stories with tests
**QA (Test Architect)** - Risk profiling, test design, quality gates
**BMad Master** - Can perform any task except story implementation

## Key Files and Patterns

### Agent File Structure
```yaml
---
agent:
  id: agent-id
  name: Agent Name
  role: Role Description
dependencies:
  templates:
    - template-name.md
  tasks:
    - task-name.md
  data:
    - data-file.md
---
[Agent instructions and persona]
```

### Core Configuration
`.bmad-core/core-config.yaml` - Critical project configuration
- `devLoadAlwaysFiles` - Files Dev agent always loads (architecture, coding standards)
- Path mappings for docs, epics, stories, etc.

### Technical Preferences
`.bmad-core/data/technical-preferences.md` - Bias PM and Architect toward preferred:
- Tech stacks
- Design patterns
- Architectural approaches

## QA Agent Commands

The QA agent (Quinn) is a Test Architect with specialized commands:

```bash
*risk {story}       # Risk profiling before development
*design {story}     # Test strategy creation
*trace {story}      # Verify test coverage during dev
*nfr {story}        # Check non-functional requirements
*review {story}     # Full test architecture review + quality gate
*gate {story}       # Update quality gate status
```

**Quality Gate Statuses**: PASS, CONCERNS, FAIL, WAIVED

**Output Paths**:
- Risk assessments: `docs/qa/assessments/{epic}.{story}-risk-{YYYYMMDD}.md`
- Test designs: `docs/qa/assessments/{epic}.{story}-test-design-{YYYYMMDD}.md`
- Quality gates: `docs/qa/gates/{epic}.{story}-{slug}.yml`

## IDE Integration

### Supported IDEs
- **Cursor / Windsurf**: Manual rules (use @ symbol)
- **Claude Code**: Slash commands
- **OpenCode**: JSON configuration via installer
- **Codex (CLI & Web)**: AGENTS.md with committed core files

### Installation Modes
```bash
# Cursor/Windsurf (manual rules)
npx bmad-method install

# OpenCode (JSON config)
npx bmad-method install -f -i opencode

# Codex (local only)
npx bmad-method install -f -i codex -d .

# Codex Web (commit .bmad-core)
npx bmad-method install -f -i codex-web -d .
```

## Development Best Practices

### For Contributors

1. **Validate changes**: `npm run validate` before committing
2. **Follow commit conventions**: Use conventional commits (feat:, fix:, docs:)
3. **Test expansions**: Ensure expansion packs install correctly
4. **Document changes**: Update CHANGELOG.md
5. **Respect templates**: Maintain template schema consistency

### For Users

1. **Keep updated**: Run `npx bmad-method install` regularly
2. **Lean context files**: Keep files in `devLoadAlwaysFiles` focused and minimal
3. **Use agents appropriately**: Each agent has specific expertise
4. **Follow the workflow**: Don't skip planning phase
5. **QA early**: Use `*risk` and `*design` before development starts
6. **Commit regularly**: Save work frequently during development
7. **Shard properly**: PO should create focused, manageable story files

## Common Patterns

### Starting a New Project
1. Install BMad to project root: `npx bmad-method install`
2. Use web bundle or IDE to create PRD with PM agent
3. Use Architect agent to create architecture
4. Use PO agent to validate and shard documents
5. Switch to IDE development cycle with SM/Dev/QA agents

### Adding a Feature
1. Update PRD with new epic and stories (PM agent)
2. Update architecture if needed (Architect agent)
3. Validate alignment (PO agent)
4. Shard new stories (PO agent)
5. Implement with Dev agent following SM-drafted stories
6. QA review before completion

### Creating Expansion Packs
See `docs/expansion-packs.md` for detailed guide. Structure:
```
expansion-packs/my-pack/
├── package.json          # Pack metadata
├── agents/              # Custom agents
├── templates/           # Custom templates
├── tasks/               # Custom tasks
└── workflows/           # Custom workflows
```

## Important Notes

- **Node.js >= 20.10.0 required**
- **Web bundles** are in `dist/teams/` for Gemini Gems or CustomGPTs
- **Story files contain full context** - Dev agent doesn't need to search for requirements
- **Constitutional compliance** - Templates enforce quality standards
- **Brownfield support** - See `docs/working-in-the-brownfield.md`
- **Risk-based testing** - QA agent prioritizes tests by risk scores
- **Advisory quality gates** - Teams choose their quality bar, gates don't block

## Troubleshooting

**Issue**: Installation fails
- Ensure Node.js >= 20.10.0
- Check npm permissions
- Try with `--force` flag

**Issue**: Agents not appearing in IDE
- Verify installation completed successfully
- Check IDE-specific configuration (rules files, JSON configs)
- Re-run installer with appropriate flags

**Issue**: Context too large
- Reduce `devLoadAlwaysFiles` to essential files only
- Refactor coding standards to be more concise
- Use story-specific context instead of global

**Issue**: QA gates blocking progress
- Gates are advisory, not blocking
- Review quality issues and decide to fix or waive
- Document waiver reasoning if accepting risks

## Resources

- **Discord Community**: https://discord.gg/gk8jAdXWmj
- **GitHub Issues**: https://github.com/bmadcode/bmad-method/issues
- **YouTube Channel**: https://www.youtube.com/@BMadCode
- **Documentation**: https://github.com/bmadcode/bmad-method/docs

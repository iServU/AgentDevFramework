/**
 * Configuration Helper Functions
 *
 * Helper functions for generating documentation files, slash commands,
 * and tool-specific MCP configurations
 */

const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

async function generateDocumentationFile(context) {
  const documentation = {
    version: '1.0.0',
    generatedAt: new Date().toISOString(),
    project: context.project.type,
    documentation: context.documentationURLs.map(doc => ({
      label: doc.label,
      url: doc.url,
      type: 'official-docs',
      addedAt: doc.addedAt
    }))
  };

  const docPath = path.join(process.cwd(), 'documentation.json');
  fs.writeFileSync(docPath, JSON.stringify(documentation, null, 2));
  console.log(chalk.green(`✓ Generated ${docPath} with ${context.documentationURLs.length} documentation URLs`));

  // Also create markdown version for easy reading
  let markdown = `# Project Documentation\n\n`;
  markdown += `Generated: ${new Date().toISOString()}\n\n`;
  markdown += `## Available Documentation\n\n`;

  context.documentationURLs.forEach(doc => {
    markdown += `- [${doc.label}](${doc.url})\n`;
  });

  markdown += `\n## Usage with Context7 MCP\n\n`;
  markdown += `Use \`@context7\` followed by the technology name to access these docs:\n\n`;
  markdown += `\`\`\`bash\n`;
  context.documentationURLs.forEach(doc => {
    const tech = doc.label.split(' ')[0].toLowerCase();
    markdown += `@context7 ${tech} <your question>\n`;
  });
  markdown += `\`\`\`\n`;

  const mdPath = path.join(process.cwd(), 'documentation.md');
  fs.writeFileSync(mdPath, markdown);
  console.log(chalk.green(`✓ Generated ${mdPath}`));
}

async function generateSlashCommands(context) {
  // Only generate for tools that support slash commands
  const slashCommandTools = ['claude-code', 'windsurf'];

  if (!slashCommandTools.includes(context.deploymentTool)) {
    return; // Skip for other tools
  }

  console.log(chalk.gray(`Generating slash commands for ${context.deploymentTool}...`));

  // Create slash commands directory
  const commandsDir = path.join(process.cwd(), '.adf-commands');
  if (!fs.existsSync(commandsDir)) {
    fs.mkdirSync(commandsDir, { recursive: true });
  }

  // Generate agent-specific slash commands
  for (const agent of context.agents) {
    const agentLower = agent.toLowerCase();
    const commandContent = generateAgentSlashCommand(agent, context);
    const commandPath = path.join(commandsDir, `${agentLower}.md`);
    fs.writeFileSync(commandPath, commandContent);
  }

  // Generate workflow-specific commands
  const workflowCommands = generateWorkflowCommands(context.workflow);
  for (const [name, content] of Object.entries(workflowCommands)) {
    const commandPath = path.join(commandsDir, `${name}.md`);
    fs.writeFileSync(commandPath, content);
  }

  console.log(chalk.green(`✓ Generated slash commands in .adf-commands/`));
}

function generateAgentSlashCommand(agent, context) {
  const agentDescriptions = {
    'Analyst': 'Market research and requirements analysis',
    'PM': 'Product requirements and story creation',
    'Architect': 'System design and technical decisions',
    'SM': 'Story coordination with embedded context',
    'Dev': 'TDD implementation and code quality',
    'QA': 'Risk assessment and quality gates'
  };

  return `# /${agent.toLowerCase()} - ${agent} Agent

**Description**: ${agentDescriptions[agent]}

**Usage**: \`/${agent.toLowerCase()} <command or question>\`

## Agent Persona

You are now acting as the **${agent} Agent** from the AgentDevFramework framework.

${agent === 'Dev' ? `
## Dev Agent Commands

- \`/dev implement <feature>\` - Implement feature with TDD
- \`/dev test <feature>\` - Write tests for existing code
- \`/dev refactor <code>\` - Refactor code while keeping tests green
- \`/dev review\` - Self-review checklist

## TDD Workflow

1. **RED**: Write test (must fail)
2. **GREEN**: Minimal implementation
3. **REFACTOR**: Improve while tests pass
` : ''}

${agent === 'QA' ? `
## QA Agent Commands

- \`/qa risk <story>\` - Perform risk assessment
- \`/qa design <story>\` - Create test design
- \`/qa trace <story>\` - Verify requirements tracing
- \`/qa nfr <story>\` - Assess non-functional requirements
- \`/qa review <story>\` - Full quality review
- \`/qa gate <story>\` - Quality gate decision
` : ''}

${agent === 'PM' ? `
## PM Agent Commands

- \`/pm prd\` - Create Product Requirements Document
- \`/pm epic <feature>\` - Define epic with stories
- \`/pm story <epic>\` - Write user story
- \`/pm clarify <requirement>\` - Clarify ambiguous requirements
` : ''}

${agent === 'Architect' ? `
## Architect Agent Commands

- \`/architect design <system>\` - Create system architecture
- \`/architect tech-stack\` - Recommend technology stack
- \`/architect adr <decision>\` - Document architecture decision
- \`/architect review <architecture>\` - Review architecture for issues
` : ''}

${agent === 'Analyst' ? `
## Analyst Agent Commands

- \`/analyst research <domain>\` - Conduct market research
- \`/analyst competitors <domain>\` - Analyze competitors
- \`/analyst brief\` - Create project brief
- \`/analyst users <product>\` - Analyze user needs
` : ''}

${agent === 'SM' ? `
## SM Agent Commands

- \`/sm draft <epic>\` - Draft story with embedded context
- \`/sm shard <epic>\` - Shard large epic into manageable pieces
- \`/sm validate <story>\` - Validate story completeness
- \`/sm coordinate\` - Coordinate handoffs between agents
` : ''}

## Core Principles

${context.principles.map(p => `- ${p}`).join('\n')}

## Available Templates

${context.templates.map(t => `- \`shared/templates/${t}-template.md\``).join('\n')}

## MCP Tools

${context.mcpTools.map(t => `- ${t}: Available for this agent`).join('\n')}

---

See \`shared/agents/${agent.toLowerCase()}.md\` for full agent persona.
`;
}

function generateWorkflowCommands(workflow) {
  const commands = {};

  // Generate PRP command for rapid workflow
  commands['generate-prp'] = `# /generate-prp - Generate Product Requirements Prompt

**Description**: Generate a PRP (Product Requirements Prompt) from INITIAL.md

**Usage**: \`/generate-prp\`

## Process

1. Reads \`INITIAL.md\` with feature description
2. Generates comprehensive PRP with:
   - Requirements
   - Examples
   - Technical context
   - Validation criteria
3. Saves to \`docs/prp/<feature>-prp.md\`

## Expected INITIAL.md Format

\`\`\`markdown
# Feature: <Feature Name>

## What
<Brief description of what feature does>

## Why
<Why this feature is needed>

## Success
<What success looks like>
- Criterion 1
- Criterion 2
\`\`\`

## Next Steps

After generation:
1. Review PRP
2. Run \`/execute-prp\` to implement with TDD
`;

  commands['execute-prp'] = `# /execute-prp - Execute Product Requirements Prompt

**Description**: Implement feature from PRP with TDD workflow

**Usage**: \`/execute-prp <prp-file>\`

## Process

1. Read PRP file
2. **RED**: Write tests (must fail)
3. **GREEN**: Implement to pass tests
4. **REFACTOR**: Improve code
5. Validate against PRP criteria

## Self-Correcting Loop

The implementation will:
1. Run tests after each phase
2. Analyze failures
3. Fix issues
4. Iterate until all validation passes
`;

  // Spec-Kit commands
  commands['specify'] = `# /specify - Create Specification

**Description**: Create detailed feature specification

**Usage**: \`/specify <feature-name>\`

## Uses Template

\`shared/templates/spec-template.md\`

## Output

\`specs/<feature>-spec-YYYYMMDD.md\`

## Next Step

Run \`/clarify\` to answer open questions
`;

  commands['clarify'] = `# /clarify - Clarify Specification

**Description**: Answer open questions in specification

**Usage**: \`/clarify <spec-file>\`

## Process

1. Read specification
2. Identify open questions
3. Interactively answer questions
4. Update spec with clarifications

## Next Step

Run \`/plan\` to create implementation plan
`;

  return commands;
}

async function generateToolMCPConfig(context) {
  const toolMCPPaths = {
    'windsurf': '.windsurf/mcp.json',
    'cursor': '.cursor/mcp.json',
    'vscode': '.vscode/mcp.json',
    'vscode-insider': '.vscode-insider/mcp.json',
    'claude-code': '.claude/mcp.json'
  };

  const mcpPath = toolMCPPaths[context.deploymentTool];
  if (!mcpPath) {
    return; // Tool doesn't use MCP config file
  }

  // Read template MCP config
  const templatePath = path.join(__dirname, '..', 'shared', 'mcp', 'mcp-config.json');
  if (!fs.existsSync(templatePath)) {
    console.log(chalk.yellow(`⚠️  MCP template not found at ${templatePath}`));
    return;
  }

  const template = JSON.parse(fs.readFileSync(templatePath, 'utf-8'));

  // Filter MCP servers based on selected tools
  const filteredServers = {};
  for (const tool of context.mcpTools) {
    if (template.mcpServers[tool]) {
      filteredServers[tool] = template.mcpServers[tool];
    }
  }

  const customConfig = {
    ...template,
    mcpServers: filteredServers,
    _generated: {
      version: context.version,
      workflow: context.workflow,
      generatedAt: new Date().toISOString()
    }
  };

  // Create directory
  const configDir = path.dirname(path.join(process.cwd(), mcpPath));
  if (!fs.existsSync(configDir)) {
    fs.mkdirSync(configDir, { recursive: true });
  }

  // Save custom MCP config
  const configPath = path.join(process.cwd(), mcpPath);
  fs.writeFileSync(configPath, JSON.stringify(customConfig, null, 2));
  console.log(chalk.green(`✓ Generated tool-specific MCP config: ${mcpPath}`));
  console.log(chalk.gray(`  Included MCP tools: ${context.mcpTools.join(', ')}`));
}

module.exports = {
  generateDocumentationFile,
  generateSlashCommands,
  generateToolMCPConfig
};

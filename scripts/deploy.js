#!/usr/bin/env node

/**
 * AgentDevFramework Deployment Script
 * Deploys framework configuration to target development tool
 */

const fs = require('fs-extra');
const path = require('path');
const { Command } = require('commander');
const chalk = require('chalk');
const ora = require('ora');

const TOOLS = {
  windsurf: {
    name: 'Windsurf',
    configFile: '.windsurfrules',
    targetPath: (projectRoot) => path.join(projectRoot, '.windsurfrules'),
    mcpPath: (projectRoot) => path.join(projectRoot, '.windsurf', 'mcp.json'),
    features: ['cascade', 'memories', 'terminal-integration']
  },
  cursor: {
    name: 'Cursor',
    configFile: '.cursorrules',
    altConfigPath: (projectRoot) => path.join(projectRoot, '.cursor', 'rules'),
    targetPath: (projectRoot) => path.join(projectRoot, '.cursorrules'),
    mcpPath: (projectRoot) => path.join(projectRoot, '.cursor', 'mcp.json'),
    features: ['composer', 'rules-system', 'tab-autocomplete']
  },
  vscode: {
    name: 'VS Code',
    configFile: 'copilot-instructions.md',
    targetPath: (projectRoot) => path.join(projectRoot, '.github', 'copilot-instructions.md'),
    mcpPath: (projectRoot) => path.join(projectRoot, '.vscode', 'mcp.json'),
    settingsPath: (projectRoot) => path.join(projectRoot, '.vscode', 'settings.json'),
    features: ['copilot', 'workspace-settings', 'extensions']
  },
  'vscode-insider': {
    name: 'VS Code Insider',
    configFile: 'copilot-instructions.md',
    targetPath: (projectRoot) => path.join(projectRoot, '.github', 'copilot-instructions.md'),
    mcpPath: (projectRoot) => path.join(projectRoot, '.vscode', 'mcp.json'),
    settingsPath: (projectRoot) => path.join(projectRoot, '.vscode', 'settings.json'),
    features: ['copilot', 'workspace-settings', 'extensions', 'preview-features']
  },
  kiro: {
    name: 'Kiro',
    configFiles: ['product.md', 'technical.md', 'style.md'],
    targetPath: (projectRoot) => projectRoot,
    mcpPath: (projectRoot) => path.join(projectRoot, '.kiro', 'mcp.json'),
    features: ['three-file-system', 'product-vision', 'technical-steering']
  },
  trae: {
    name: 'Trae',
    configFile: 'config.json',
    targetPath: (projectRoot) => path.join(projectRoot, '.trae', 'config.json'),
    mcpPath: (projectRoot) => path.join(projectRoot, '.trae', 'mcp.json'),
    features: ['json-config', 'lightweight']
  },
  'claude-code': {
    name: 'Claude Code',
    configFile: 'CLAUDE.md',
    targetPath: (projectRoot) => path.join(projectRoot, 'CLAUDE.md'),
    commandsPath: (projectRoot) => path.join(projectRoot, '.claude', 'commands'),
    mcpPath: (projectRoot) => path.join(projectRoot, '.claude', 'mcp.json'),
    features: ['slash-commands', 'native-mcp', 'advanced-reasoning']
  },
  'gemini-cli': {
    name: 'Gemini CLI',
    configFile: 'GEMINI.md',
    targetPath: (projectRoot) => path.join(projectRoot, 'GEMINI.md'),
    mcpPath: (projectRoot) => path.join(projectRoot, '.gemini', 'mcp.json'),
    features: ['cli-optimized', 'thinking-models', 'long-context']
  },
  'codex-cli': {
    name: 'Codex CLI',
    configFile: 'instructions.md',
    targetPath: (projectRoot) => path.join(projectRoot, 'AGENTS.md'),
    configPath: () => path.join(require('os').homedir(), '.codex', 'config.toml'),
    mcpPath: () => path.join(require('os').homedir(), '.codex', 'mcp.json'),
    features: ['home-config', 'toml-format', 'agents-md']
  }
};

const program = new Command();

program
  .name('deploy')
  .description('Deploy AgentDevFramework to your development tool')
  .requiredOption('-t, --tool <name>', 'Target tool (windsurf, cursor, vscode, etc.)')
  .option('-p, --project-root <path>', 'Project root directory', process.cwd())
  .option('-f, --force', 'Force overwrite existing files', false)
  .option('--mcp-only', 'Only deploy MCP configuration', false)
  .option('--skip-shared', 'Skip copying shared resources', false)
  .option('--skip-examples', 'Skip creating examples directory', false)
  .option('--debug', 'Enable debug output', false)
  .parse(process.argv);

const options = program.opts();

// Validate tool
if (!TOOLS[options.tool]) {
  console.error(chalk.red(`❌ Unknown tool: ${options.tool}`));
  console.error(chalk.yellow(`Available tools: ${Object.keys(TOOLS).join(', ')}`));
  process.exit(1);
}

const tool = TOOLS[options.tool];
const frameworkRoot = path.join(__dirname, '..');

async function validateEnvironment() {
  const spinner = ora('Validating environment...').start();

  const envPath = path.join(frameworkRoot, '.env');
  if (!fs.existsSync(envPath)) {
    spinner.warn(chalk.yellow('.env file not found - using .env.template'));
    const templatePath = path.join(frameworkRoot, '.env.template');
    if (fs.existsSync(templatePath)) {
      await fs.copy(templatePath, envPath);
      spinner.info(chalk.blue('Created .env from template - please edit with your API keys'));
    }
  }

  // Check for critical keys
  if (fs.existsSync(envPath)) {
    const envContent = await fs.readFile(envPath, 'utf8');
    const requiredKeys = ['OPENAI_API_KEY', 'BRAVE_API_KEY'];
    const missingKeys = requiredKeys.filter(
      key => !envContent.includes(`${key}=`) || new RegExp(`${key}=\\s*$`, 'm').test(envContent)
    );

    if (missingKeys.length > 0) {
      spinner.warn(chalk.yellow(`Missing API keys: ${missingKeys.join(', ')}`));
      console.log(chalk.blue('  Some MCP tools may not work without these keys'));
    }
  }

  spinner.succeed('Environment validated');
}

async function copyFile(src, dest, force = false) {
  if (await fs.pathExists(dest) && !force) {
    if (options.debug) {
      console.log(chalk.gray(`  ⏭️  Skipping ${dest} (exists)`));
    }
    return false;
  }

  await fs.ensureDir(path.dirname(dest));
  await fs.copy(src, dest);
  console.log(chalk.green(`  ✅ Copied to ${path.relative(options.projectRoot, dest)}`));
  return true;
}

async function deployToolConfig() {
  const spinner = ora(`Deploying ${tool.name} configuration...`).start();

  try {
    const toolConfigPath = path.join(frameworkRoot, 'tools', options.tool);

    if (!options.mcpOnly) {
      if (Array.isArray(tool.configFiles)) {
        // Multiple config files (e.g., Kiro)
        for (const configFile of tool.configFiles) {
          const src = path.join(toolConfigPath, configFile);
          const dest = path.join(tool.targetPath(options.projectRoot), configFile);
          await copyFile(src, dest, options.force);
        }
      } else {
        // Single config file
        const src = path.join(toolConfigPath, tool.configFile);
        const dest = tool.targetPath(options.projectRoot);
        await copyFile(src, dest, options.force);
      }

      // Handle special files (settings.json for VSCode, commands for Claude Code, etc.)
      if (tool.settingsPath) {
        const settingsSrc = path.join(toolConfigPath, 'settings.json');
        if (await fs.pathExists(settingsSrc)) {
          await copyFile(settingsSrc, tool.settingsPath(options.projectRoot), options.force);
        }
      }

      if (tool.commandsPath) {
        const commandsSrc = path.join(toolConfigPath, 'commands');
        if (await fs.pathExists(commandsSrc)) {
          await fs.ensureDir(tool.commandsPath(options.projectRoot));
          const files = await fs.readdir(commandsSrc);
          for (const file of files) {
            await copyFile(
              path.join(commandsSrc, file),
              path.join(tool.commandsPath(options.projectRoot), file),
              options.force
            );
          }
        }
      }
    }

    spinner.succeed(`${tool.name} configuration deployed`);
  } catch (error) {
    spinner.fail(`Failed to deploy ${tool.name} configuration`);
    throw error;
  }
}

async function deployMCP() {
  const spinner = ora('Deploying MCP configuration...').start();

  try {
    const mcpTemplatePath = path.join(frameworkRoot, 'shared', 'mcp', 'mcp-config.json');
    const mcpDest = tool.mcpPath(options.projectRoot);

    // Load MCP template
    let mcpConfig;
    if (await fs.pathExists(mcpTemplatePath)) {
      mcpConfig = await fs.readJson(mcpTemplatePath);
    } else {
      // Generate default MCP config
      mcpConfig = generateMCPConfig();
    }

    // Tool-specific MCP adjustments
    mcpConfig = adjustMCPForTool(mcpConfig, options.tool);

    // Write MCP config
    await fs.ensureDir(path.dirname(mcpDest));
    await fs.writeJson(mcpDest, mcpConfig, { spaces: 2 });

    console.log(chalk.green(`  ✅ MCP configuration at ${path.relative(options.projectRoot, mcpDest)}`));
    spinner.succeed('MCP configuration deployed');
  } catch (error) {
    spinner.fail('Failed to deploy MCP configuration');
    throw error;
  }
}

function generateMCPConfig() {
  return {
    mcpServers: {
      context7: {
        url: 'https://mcp.context7.com/mcp',
        headers: {
          CONTEXT7_API_KEY: '${CONTEXT7_API_KEY}'
        }
      },
      'brave-search': {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-brave-search'],
        env: {
          BRAVE_API_KEY: '${BRAVE_API_KEY}'
        }
      },
      mem0: {
        command: 'npx',
        args: [
          '-y',
          '@smithery/cli@latest',
          'run',
          '@pinkpixel-dev/mem0-mcp-server',
          '--key',
          '${SMITHERY_KEY}',
          '--profile',
          '${SMITHERY_PROFILE}'
        ]
      },
      'clear-thought': {
        command: 'npx',
        args: [
          '-y',
          '@smithery/cli@latest',
          'run',
          '@waldzellai/clear-thought',
          '--key',
          '${SMITHERY_KEY}'
        ]
      },
      archon: {
        url: '${ARCHON_URL}'
      },
      openmemory: {
        command: 'npx',
        args: ['-y', 'openmemory'],
        env: {
          OPENMEMORY_API_KEY: '${OPENMEMORY_API_KEY}',
          CLIENT_NAME: '${CLIENT_NAME}'
        }
      },
      deepwiki: {
        type: 'http',
        url: 'https://mcp.deepwiki.com/sse',
        gallery: true,
        version: '0.0.1'
      }
    }
  };
}

function adjustMCPForTool(mcpConfig, toolName) {
  // Tool-specific adjustments
  switch (toolName) {
    case 'claude-code':
      // Claude Code supports all MCP features natively
      break;
    case 'cursor':
    case 'windsurf':
      // These tools support MCP but may need transport adjustments
      break;
    case 'vscode':
    case 'vscode-insider':
      // VSCode may need extension-specific format
      break;
    default:
      // Other tools use standard format
      break;
  }
  return mcpConfig;
}

async function copySharedResources() {
  if (options.skipShared) {
    console.log(chalk.gray('  ⏭️  Skipping shared resources'));
    return;
  }

  const spinner = ora('Copying shared resources...').start();

  try {
    const sharedResources = [
      { src: 'shared/agents', dest: '.framework/agents' },
      { src: 'shared/templates', dest: '.framework/templates' },
      { src: 'shared/workflows', dest: '.framework/workflows' },
      { src: 'shared/memory', dest: '.framework/memory' }
    ];

    for (const { src, dest } of sharedResources) {
      const srcPath = path.join(frameworkRoot, src);
      const destPath = path.join(options.projectRoot, dest);

      if (await fs.pathExists(srcPath)) {
        await fs.ensureDir(destPath);
        const files = await fs.readdir(srcPath);

        for (const file of files) {
          const srcFile = path.join(srcPath, file);
          const stat = await fs.stat(srcFile);

          if (stat.isFile()) {
            await copyFile(srcFile, path.join(destPath, file), options.force);
          }
        }
      }
    }

    spinner.succeed('Shared resources copied');
  } catch (error) {
    spinner.fail('Failed to copy shared resources');
    throw error;
  }
}

async function createProjectDirectories() {
  if (options.skipExamples) {
    console.log(chalk.gray('  ⏭️  Skipping examples directory'));
    return;
  }

  const spinner = ora('Creating project directories...').start();

  try {
    // Create examples directory
    const examplesDir = path.join(options.projectRoot, 'examples');
    if (!await fs.pathExists(examplesDir)) {
      await fs.ensureDir(examplesDir);
      await fs.writeFile(
        path.join(examplesDir, 'README.md'),
        '# Code Examples\n\nPlace code examples here for AI agents to reference.\n\nExamples help AI agents understand:\n- Project patterns\n- Code style\n- Architecture decisions\n- Integration patterns\n'
      );
      console.log(chalk.green(`  ✅ Created examples/ directory`));
    }

    // Create PRPs directory
    const prpsDir = path.join(options.projectRoot, 'PRPs');
    if (!await fs.pathExists(prpsDir)) {
      await fs.ensureDir(prpsDir);
      await fs.writeFile(
        path.join(prpsDir, 'README.md'),
        '# Product Requirements Prompts\n\nPRPs (Product Requirements Prompts) are compact, context-engineered specifications.\n\nUse:\n- `/generate-prp INITIAL.md` to create PRP\n- `/execute-prp PRPs/feature.md` to implement\n'
      );
      console.log(chalk.green(`  ✅ Created PRPs/ directory`));
    }

    // Create specs directory
    const specsDir = path.join(options.projectRoot, 'specs');
    if (!await fs.pathExists(specsDir)) {
      await fs.ensureDir(specsDir);
      await fs.writeFile(
        path.join(specsDir, 'README.md'),
        '# Feature Specifications\n\nDetailed specifications using Spec-Kit methodology.\n\nUse:\n- `/specify` to create specification\n- `/clarify` to resolve ambiguities\n- `/plan` to create implementation plan\n'
      );
      console.log(chalk.green(`  ✅ Created specs/ directory`));
    }

    // Create docs directory
    const docsDir = path.join(options.projectRoot, 'docs');
    if (!await fs.pathExists(docsDir)) {
      await fs.ensureDir(docsDir);
      await fs.writeFile(
        path.join(docsDir, 'README.md'),
        '# Project Documentation\n\nArchitecture, PRDs, and technical documentation.\n\nStructure:\n- `architecture/` - System design\n- `prd/` - Product requirements\n- `qa/` - Quality assurance docs\n'
      );
      console.log(chalk.green(`  ✅ Created docs/ directory`));
    }

    spinner.succeed('Project directories created');
  } catch (error) {
    spinner.fail('Failed to create directories');
    throw error;
  }
}

function printNextSteps() {
  console.log('\n' + chalk.bold.green('✨ Deployment complete!') + '\n');

  console.log(chalk.bold('Next steps:'));
  console.log('  1. Review configuration files in your project');
  console.log('  2. Edit .env file with your API keys if not done');
  console.log('  3. Run: ' + chalk.cyan('npm run init-docs') + ' to set up project documentation');
  console.log('  4. Start your development tool: ' + chalk.cyan(tool.name));

  console.log('\n' + chalk.bold('Test MCP tools:'));
  console.log(chalk.gray('  @context7 react          # Get current React docs'));
  console.log(chalk.gray('  /mem0 save <info>        # Save to memory'));
  console.log(chalk.gray('  @deepwiki facebook/react # Understand repository'));

  console.log('\n' + chalk.bold('Available workflows:'));
  console.log(chalk.gray('  Greenfield:   /analyst → /pm → /architect → /sm → /dev → /qa'));
  console.log(chalk.gray('  Feature Add:  /specify → /clarify → /plan → /tasks → /implement'));
  console.log(chalk.gray('  Rapid (PRP):  /generate-prp → /execute-prp'));

  console.log('\n' + chalk.bold('Tool-specific features:'));
  if (tool.features && tool.features.length > 0) {
    tool.features.forEach(feature => {
      console.log(chalk.gray(`  ✓ ${feature}`));
    });
  }

  console.log('\n' + chalk.bold('Documentation:'));
  console.log(chalk.gray('  Framework:  .framework/ directory'));
  console.log(chalk.gray('  Guides:     docs/ directory'));
  console.log(chalk.gray('  Reference:  FRAMEWORK-ANALYSIS.md'));
  console.log();
}

async function main() {
  try {
    console.log(chalk.bold.cyan('\n🚀 AgentDevFramework Deployment\n'));
    console.log(chalk.gray(`Tool:         ${tool.name}`));
    console.log(chalk.gray(`Project Root: ${options.projectRoot}`));
    console.log(chalk.gray(`Force:        ${options.force}`));
    console.log(chalk.gray(`MCP Only:     ${options.mcpOnly}\n`));

    await validateEnvironment();
    await deployToolConfig();
    await deployMCP();

    if (!options.mcpOnly) {
      await copySharedResources();
      await createProjectDirectories();
    }

    printNextSteps();
  } catch (error) {
    console.error(chalk.red('\n❌ Deployment failed:'), error.message);
    if (options.debug) {
      console.error(error);
    }
    process.exit(1);
  }
}

main();

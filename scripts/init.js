#!/usr/bin/env node

/**
 * AgentDevFramework Interactive Initialization
 *
 * This script intelligently initializes the framework by:
 * 1. Detecting if this is a new or existing project
 * 2. Asking context-appropriate questions
 * 3. Determining optimal workflow and scope
 * 4. Generating condensed, relevant configuration
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const chalk = require('chalk');
const DocumentAnalyzer = require('./analyze-docs');
const { generateDocumentationFile, generateSlashCommands, generateToolMCPConfig } = require('./config-helpers');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Project context
let projectContext = {
  isExisting: false,
  previousRun: false,
  existingDocs: [],
  projectType: null,
  teamSize: null,
  complexity: null,
  workflow: null,
  scope: null,
  phases: []
};

// Best elements from each framework (condensed)
const FRAMEWORK_ELEMENTS = {
  bmad: {
    strengths: ['Agent specialization', 'Phase-based workflow', 'Story-driven development'],
    agents: ['Analyst', 'PM', 'Architect', 'Dev', 'QA'],
    whenToUse: 'Complex projects, teams, enterprise, unclear requirements'
  },
  specKit: {
    strengths: ['Constitutional governance', 'Quality gates', 'Validation checkpoints'],
    workflow: ['Constitution', 'Specify', 'Clarify', 'Plan', 'Tasks', 'Implement'],
    whenToUse: 'Clear requirements, validation needed, compliance-critical'
  },
  contextEngineering: {
    strengths: ['Rapid development', 'Context patterns', 'Example-driven'],
    patterns: ['SELECT', 'WRITE', 'COMPRESS', 'ISOLATE'],
    whenToUse: 'Small features, solo dev, prototyping, known domain'
  }
};

// Core principles (condensed from all 3)
const CORE_PRINCIPLES = {
  essential: [
    'Specification-First: No code without requirements',
    'Test-First (TDD): Tests before implementation',
    'Context-Driven: Gather context, save decisions'
  ],
  important: [
    'Simplicity First: Simplest solution that works',
    'Security by Design: Built-in, not bolted-on',
    'Performance as Requirement: Not an afterthought'
  ],
  optional: [
    'Agent Specialization: Use when team/project warrants',
    'Quality Gates: Use when validation critical',
    'Memory Management: Use for complex/long projects'
  ]
};

async function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function detectProjectState() {
  console.log(chalk.bold.cyan('\n🔍 Detecting project state...\n'));

  const cwd = process.cwd();
  const indicators = {
    hasPackageJson: fs.existsSync(path.join(cwd, 'package.json')),
    hasGit: fs.existsSync(path.join(cwd, '.git')),
    hasDocs: fs.existsSync(path.join(cwd, 'docs')),
    hasStories: fs.existsSync(path.join(cwd, 'stories')),
    hasPRD: fs.existsSync(path.join(cwd, 'docs', 'prd')),
    hasArchitecture: fs.existsSync(path.join(cwd, 'docs', 'architecture')),
    hasFrameworkMarker: fs.existsSync(path.join(cwd, '.adf-context.json'))
  };

  projectContext.isExisting = indicators.hasPackageJson || indicators.hasGit;
  projectContext.previousRun = indicators.hasFrameworkMarker;

  // Use DocumentAnalyzer for intelligent analysis
  if (indicators.hasDocs || indicators.hasStories || projectContext.previousRun) {
    const analyzer = new DocumentAnalyzer(cwd);
    const analysis = await analyzer.analyze();

    projectContext.documentAnalysis = analysis;
    projectContext.existingDocs = analysis.documents;

    // Show analysis report
    console.log(analyzer.generateReport());
  }

  return indicators;
}

async function scanExistingDocs(cwd) {
  const docs = [];
  const docsPath = path.join(cwd, 'docs');

  if (!fs.existsSync(docsPath)) return docs;

  const scan = (dir) => {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        scan(fullPath);
      } else if (file.endsWith('.md')) {
        docs.push({
          path: fullPath,
          name: file,
          type: inferDocType(fullPath)
        });
      }
    }
  };

  scan(docsPath);
  return docs;
}

function inferDocType(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8').toLowerCase();

  if (content.includes('product requirements') || content.includes('# prd')) return 'prd';
  if (content.includes('architecture') || content.includes('system design')) return 'architecture';
  if (content.includes('user story') || content.includes('acceptance criteria')) return 'story';
  if (content.includes('specification') || content.includes('# spec')) return 'spec';
  if (content.includes('risk assessment') || content.includes('qa')) return 'qa';

  return 'other';
}

async function askInitialQuestions(isExisting, previousRun) {
  console.log(chalk.bold.cyan('\n📋 Project Discovery\n'));

  if (previousRun) {
    console.log(chalk.yellow('⚠️  Found previous framework initialization'));
    console.log(chalk.gray(`   Existing docs: ${projectContext.existingDocs.length} files found\n`));

    const docSummary = projectContext.existingDocs.reduce((acc, doc) => {
      acc[doc.type] = (acc[doc.type] || 0) + 1;
      return acc;
    }, {});

    console.log(chalk.gray('   Document inventory:'));
    Object.entries(docSummary).forEach(([type, count]) => {
      console.log(chalk.gray(`   - ${type}: ${count}`));
    });
    console.log();

    const mode = await question(chalk.cyan('Continue with existing project or reinitialize? (continue/reinit): '));

    if (mode.toLowerCase() === 'continue') {
      return askContinuationQuestions();
    }
  }

  // New initialization questions
  return askNewProjectQuestions(isExisting);
}

async function askNewProjectQuestions(isExisting) {
  // Project type
  console.log(chalk.bold('1. What type of project is this?'));
  console.log('   a) Web application (frontend + backend)');
  console.log('   b) API/Backend service');
  console.log('   c) Library/Package');
  console.log('   d) Mobile app');
  console.log('   e) Other\n');

  const typeAnswer = await question(chalk.cyan('Select (a-e): '));
  projectContext.projectType = parseChoice(typeAnswer, ['web', 'api', 'library', 'mobile', 'other']);

  // Team size
  console.log(chalk.bold('\n2. Team size?'));
  console.log('   a) Solo (just me)');
  console.log('   b) Small team (2-5 people)');
  console.log('   c) Medium team (6-15 people)');
  console.log('   d) Large team (16+ people)\n');

  const teamAnswer = await question(chalk.cyan('Select (a-d): '));
  projectContext.teamSize = parseChoice(teamAnswer, ['solo', 'small', 'medium', 'large']);

  // Project complexity
  console.log(chalk.bold('\n3. Project complexity?'));
  console.log('   a) Simple (CRUD, straightforward requirements)');
  console.log('   b) Moderate (Some complexity, clear patterns)');
  console.log('   c) Complex (Multi-system, unclear requirements)');
  console.log('   d) Very complex (Enterprise, compliance, scale)\n');

  const complexityAnswer = await question(chalk.cyan('Select (a-d): '));
  projectContext.complexity = parseChoice(complexityAnswer, ['simple', 'moderate', 'complex', 'very-complex']);

  // Current project state (if existing)
  if (isExisting) {
    console.log(chalk.bold('\n4. Do you have existing requirements/documentation?'));
    console.log('   a) Yes, detailed documentation');
    console.log('   b) Yes, but informal/scattered');
    console.log('   c) No, starting from scratch\n');

    const docsAnswer = await question(chalk.cyan('Select (a-c): '));
    projectContext.hasRequirements = parseChoice(docsAnswer, ['detailed', 'informal', 'none']);
  }

  // Development stage
  console.log(chalk.bold('\n5. Development stage?'));
  console.log('   a) Planning/Pre-development');
  console.log('   b) Active development');
  console.log('   c) Maintenance/Enhancement\n');

  const stageAnswer = await question(chalk.cyan('Select (a-c): '));
  projectContext.developmentStage = parseChoice(stageAnswer, ['planning', 'active', 'maintenance']);

  // Time/labor preference
  console.log(chalk.bold('\n6. How much time can you invest upfront?'));
  console.log('   a) Minimal (Quick start, iterate later)');
  console.log('   b) Moderate (Some planning, balanced)');
  console.log('   c) Extensive (Thorough planning, comprehensive docs)\n');

  const timeAnswer = await question(chalk.cyan('Select (a-c): '));
  projectContext.timeInvestment = parseChoice(timeAnswer, ['minimal', 'moderate', 'extensive']);

  return determineWorkflow();
}

async function askContinuationQuestions() {
  console.log(chalk.bold.cyan('\n📝 Continuing Existing Project\n'));

  // What are you working on?
  console.log(chalk.bold('1. What do you need help with?'));
  console.log('   a) Add a new feature');
  console.log('   b) Fix/refactor existing code');
  console.log('   c) Update architecture/design');
  console.log('   d) Quality review/testing');
  console.log('   e) Documentation update\n');

  const taskAnswer = await question(chalk.cyan('Select (a-e): '));
  projectContext.currentTask = parseChoice(taskAnswer, ['feature', 'fix', 'architecture', 'qa', 'docs']);

  // Scope of work
  console.log(chalk.bold('\n2. Scope of this work?'));
  console.log('   a) Small (< 1 day)');
  console.log('   b) Medium (1-5 days)');
  console.log('   c) Large (1-2 weeks)');
  console.log('   d) Epic (> 2 weeks)\n');

  const scopeAnswer = await question(chalk.cyan('Select (a-d): '));
  projectContext.workScope = parseChoice(scopeAnswer, ['small', 'medium', 'large', 'epic']);

  // Integration with existing
  console.log(chalk.bold('\n3. Do you want to:'));
  console.log('   a) Follow existing project patterns');
  console.log('   b) Suggest improvements to patterns');
  console.log('   c) Use different approach for this work\n');

  const integrationAnswer = await question(chalk.cyan('Select (a-c): '));
  projectContext.integration = parseChoice(integrationAnswer, ['follow', 'improve', 'different']);

  return determineWorkflowForContinuation();
}

function parseChoice(answer, options) {
  const index = answer.toLowerCase().charCodeAt(0) - 'a'.charCodeAt(0);
  return options[index] || options[0];
}

function determineWorkflow() {
  console.log(chalk.bold.cyan('\n🎯 Analyzing requirements...\n'));

  // Scoring system to recommend workflow
  const scores = {
    rapid: 0,
    balanced: 0,
    comprehensive: 0
  };

  // Team size scoring
  if (projectContext.teamSize === 'solo') {
    scores.rapid += 3;
    scores.balanced += 1;
  } else if (projectContext.teamSize === 'small') {
    scores.rapid += 2;
    scores.balanced += 2;
    scores.comprehensive += 1;
  } else {
    scores.comprehensive += 3;
    scores.balanced += 1;
  }

  // Complexity scoring
  if (projectContext.complexity === 'simple') {
    scores.rapid += 3;
    scores.balanced += 1;
  } else if (projectContext.complexity === 'moderate') {
    scores.rapid += 1;
    scores.balanced += 2;
    scores.comprehensive += 1;
  } else {
    scores.comprehensive += 3;
    scores.balanced += 2;
  }

  // Time investment scoring
  if (projectContext.timeInvestment === 'minimal') {
    scores.rapid += 3;
  } else if (projectContext.timeInvestment === 'moderate') {
    scores.balanced += 3;
    scores.comprehensive += 1;
  } else {
    scores.comprehensive += 3;
    scores.balanced += 1;
  }

  // Determine recommended workflow
  const maxScore = Math.max(...Object.values(scores));
  const recommended = Object.entries(scores).find(([_, score]) => score === maxScore)[0];

  projectContext.workflow = recommended;
  projectContext.scores = scores;

  return showWorkflowRecommendation();
}

function determineWorkflowForContinuation() {
  console.log(chalk.bold.cyan('\n🎯 Determining approach...\n'));

  const { currentTask, workScope } = projectContext;

  if (workScope === 'small' || currentTask === 'fix') {
    projectContext.workflow = 'rapid';
  } else if (workScope === 'epic' || currentTask === 'architecture') {
    projectContext.workflow = 'comprehensive';
  } else {
    projectContext.workflow = 'balanced';
  }

  return showWorkflowRecommendation();
}

async function showWorkflowRecommendation() {
  console.log(chalk.bold('📊 Workflow Recommendation:'));
  console.log();

  const workflows = {
    rapid: {
      name: 'Level 1: Rapid Development (PRP)',
      description: 'Quick, iterative development with PRPs validation loops',
      bestFor: 'Sprint tasks, bug fixes, solo developers, prototyping',
      timeInvestment: '5-15 minutes upfront',
      phases: ['Story/Task PRP', 'Execute with 4-Level Validation'],
      principles: ['Specification-First', 'Test-First', 'Context-Driven', 'One-Pass Implementation'],
      templates: ['prp_story.md', 'prp_task.md']
    },
    balanced: {
      name: 'Level 2: Specification-Driven (Balanced)',
      description: 'Clear requirements with validation checkpoints and Base PRPs',
      bestFor: 'New features, clear scope, validation needed, medium complexity',
      timeInvestment: '30-60 minutes upfront',
      phases: ['Constitution', 'Base PRP/Spec', 'Clarify', 'Plan', 'Tasks', 'Implement with 4-Level Validation'],
      principles: ['Specification-First', 'Test-First', 'Quality Gates', 'Context Completeness', 'Constitutional Checks'],
      templates: ['prp_base.md', 'prp_spec.md', 'spec-template.md']
    },
    comprehensive: {
      name: 'Level 3: BMAD Comprehensive',
      description: 'Full agent-based workflow with Planning PRPs and comprehensive validation',
      bestFor: 'Complex projects, teams, enterprise, unclear requirements',
      timeInvestment: '2-4 hours upfront',
      phases: ['Analyst', 'PM (Planning PRP/PRD)', 'Architect', 'SM (Stories)', 'Dev (TDD)', 'QA + 4-Level Validation'],
      principles: ['All 9 Constitutional Principles', 'Agent Specialization', 'Story-Driven', 'Information Density'],
      templates: ['prp_planning.md', 'prp_base.md', 'prd-template.md', 'story-template.md']
    }
  };

  const recommended = workflows[projectContext.workflow];

  console.log(chalk.bold.green(`   ✓ ${recommended.name}`));
  console.log(chalk.gray(`     ${recommended.description}`));
  console.log();
  console.log(chalk.gray(`   Best for: ${recommended.bestFor}`));
  console.log(chalk.gray(`   Time investment: ${recommended.timeInvestment}`));
  console.log();
  console.log(chalk.gray('   Phases:'));
  recommended.phases.forEach((phase, i) => {
    console.log(chalk.gray(`     ${i + 1}. ${phase}`));
  });
  console.log();
  console.log(chalk.gray('   Core Principles:'));
  recommended.principles.forEach(principle => {
    console.log(chalk.gray(`     • ${principle}`));
  });
  console.log();
  console.log(chalk.gray('   Templates:'));
  recommended.templates.forEach(template => {
    console.log(chalk.gray(`     • ${template}`));
  });
  console.log();

  if (projectContext.scores) {
    console.log(chalk.gray('   Alternative scores:'));
    Object.entries(projectContext.scores).forEach(([name, score]) => {
      if (name !== projectContext.workflow) {
        console.log(chalk.gray(`     - ${workflows[name].name}: ${score}/9`));
      }
    });
    console.log();
  }

  const confirm = await question(chalk.cyan('Use this workflow? (yes/no or choose: rapid/balanced/comprehensive): '));

  if (confirm.toLowerCase() === 'no') {
    console.log(chalk.bold('\nAvailable workflows:'));
    console.log('  1) rapid - Level 1: Rapid Development');
    console.log('  2) balanced - Level 2: Specification-Driven');
    console.log('  3) comprehensive - Level 3: BMAD Comprehensive\n');

    const choice = await question(chalk.cyan('Choose workflow (1-3 or rapid/balanced/comprehensive): '));
    const workflowMap = {
      '1': 'rapid',
      '2': 'balanced',
      '3': 'comprehensive',
      'rapid': 'rapid',
      'balanced': 'balanced',
      'comprehensive': 'comprehensive'
    };
    projectContext.workflow = workflowMap[choice.toLowerCase()] || projectContext.workflow;
  } else if (['rapid', 'balanced', 'comprehensive'].includes(confirm.toLowerCase())) {
    const workflowMap = {
      'rapid': 'rapid',
      'balanced': 'balanced',
      'comprehensive': 'comprehensive'
    };
    projectContext.workflow = workflowMap[confirm.toLowerCase()];
  }

  return selectPrinciples();
}

async function selectPrinciples() {
  console.log(chalk.bold.cyan('\n⚖️  Core Principles Selection\n'));

  console.log(chalk.bold('Essential principles (always included):'));
  CORE_PRINCIPLES.essential.forEach(p => console.log(chalk.green(`  ✓ ${p}`)));
  console.log();

  console.log(chalk.bold('Important principles (recommended):'));
  CORE_PRINCIPLES.important.forEach((p, i) => console.log(chalk.yellow(`  ${i + 1}) ${p}`)));
  console.log();

  const includeImportant = await question(chalk.cyan('Include all important principles? (yes/no): '));
  projectContext.includeImportantPrinciples = includeImportant.toLowerCase() !== 'no';

  console.log(chalk.bold('\nOptional principles (based on workflow):'));
  CORE_PRINCIPLES.optional.forEach((p, i) => console.log(chalk.gray(`  ${i + 1}) ${p}`)));
  console.log();

  const includeOptional = await question(chalk.cyan('Include optional principles? (yes/no): '));
  projectContext.includeOptionalPrinciples = includeOptional.toLowerCase() === 'yes';

  return selectAgents();
}

async function selectAgents() {
  console.log(chalk.bold.cyan('\n👥 Agent Selection\n'));

  const agentRecommendations = {
    rapid: ['Dev'],
    specDriven: ['Dev', 'QA'],
    bmad: ['Analyst', 'PM', 'Architect', 'SM', 'Dev', 'QA']
  };

  const recommended = agentRecommendations[projectContext.workflow];

  console.log(chalk.bold(`Recommended agents for ${projectContext.workflow}:`));
  recommended.forEach(agent => console.log(chalk.green(`  ✓ ${agent}`)));
  console.log();

  console.log(chalk.gray('Available agents:'));
  console.log(chalk.gray('  • Analyst: Market research, requirements analysis'));
  console.log(chalk.gray('  • PM: PRD creation, epics, stories'));
  console.log(chalk.gray('  • Architect: System design, tech decisions'));
  console.log(chalk.gray('  • SM: Story coordination, context embedding'));
  console.log(chalk.gray('  • Dev: TDD implementation (always included)'));
  console.log(chalk.gray('  • QA: Risk assessment, quality gates'));
  console.log();

  const customize = await question(chalk.cyan('Customize agent selection? (yes/no): '));

  if (customize.toLowerCase() === 'yes') {
    projectContext.customAgents = await customizeAgents();
  } else {
    projectContext.selectedAgents = recommended;
  }

  return selectTemplates();
}

async function customizeAgents() {
  const agents = ['Analyst', 'PM', 'Architect', 'SM', 'Dev', 'QA'];
  const selected = ['Dev']; // Dev always included

  console.log();
  for (const agent of agents) {
    if (agent === 'Dev') continue;
    const include = await question(chalk.cyan(`Include ${agent}? (yes/no): `));
    if (include.toLowerCase() !== 'no') {
      selected.push(agent);
    }
  }

  return selected;
}

async function selectTemplates() {
  console.log(chalk.bold.cyan('\n📄 Template Selection\n'));

  const templateRecommendations = {
    rapid: ['prp'],
    specDriven: ['spec', 'plan', 'tasks'],
    bmad: ['prd', 'spec', 'plan', 'story']
  };

  const recommended = templateRecommendations[projectContext.workflow];

  console.log(chalk.bold('Recommended templates:'));
  recommended.forEach(t => console.log(chalk.green(`  ✓ ${t}-template.md`)));
  console.log();

  console.log(chalk.gray('Available templates:'));
  console.log(chalk.gray('  • prp: Product Requirements Prompt (rapid)'));
  console.log(chalk.gray('  • prd: Product Requirements Document (comprehensive)'));
  console.log(chalk.gray('  • spec: Feature Specification'));
  console.log(chalk.gray('  • plan: Implementation Plan'));
  console.log(chalk.gray('  • tasks: Task Breakdown'));
  console.log(chalk.gray('  • story: Development Story'));
  console.log();

  const useAll = await question(chalk.cyan('Include all templates? (yes/no): '));

  if (useAll.toLowerCase() === 'yes') {
    projectContext.selectedTemplates = ['prp', 'prd', 'spec', 'plan', 'tasks', 'story'];
  } else {
    projectContext.selectedTemplates = recommended;
  }

  return selectMCPTools();
}

async function selectMCPTools() {
  console.log(chalk.bold.cyan('\n🔧 MCP Tools Configuration\n'));

  console.log(chalk.bold('Available MCP tools:'));
  console.log('  1) context7     - Current documentation (Recommended)');
  console.log('  2) brave-search - Market/web research');
  console.log('  3) mem0         - Persistent memory (Recommended)');
  console.log('  4) clear-thought- Complex reasoning');
  console.log('  5) archon       - Knowledge management');
  console.log('  6) openmemory   - Alternative memory');
  console.log('  7) deepwiki     - Codebase exploration (Recommended)');
  console.log();

  const useRecommended = await question(chalk.cyan('Use recommended tools (context7, mem0, deepwiki)? (yes/no): '));

  if (useRecommended.toLowerCase() !== 'no') {
    projectContext.selectedMCPTools = ['context7', 'mem0', 'deepwiki'];
  } else {
    projectContext.selectedMCPTools = await customizeMCPTools();
  }

  return selectDeploymentTool();
}

async function customizeMCPTools() {
  const tools = ['context7', 'brave-search', 'mem0', 'clear-thought', 'archon', 'openmemory', 'deepwiki'];
  const selected = [];

  console.log();
  for (const tool of tools) {
    const include = await question(chalk.cyan(`Include ${tool}? (yes/no): `));
    if (include.toLowerCase() !== 'no') {
      selected.push(tool);
    }
  }

  return selected;
}

async function selectDeploymentTool() {
  console.log(chalk.bold.cyan('\n🚀 Deployment Target\n'));

  console.log(chalk.bold('Available development tools:'));
  console.log('  1) windsurf');
  console.log('  2) cursor');
  console.log('  3) vscode');
  console.log('  4) vscode-insider');
  console.log('  5) claude-code');
  console.log('  6) kiro');
  console.log('  7) trae');
  console.log('  8) gemini-cli');
  console.log('  9) codex-cli');
  console.log();

  const toolChoice = await question(chalk.cyan('Select deployment tool (1-9 or name): '));

  const toolMap = {
    '1': 'windsurf',
    '2': 'cursor',
    '3': 'vscode',
    '4': 'vscode-insider',
    '5': 'claude-code',
    '6': 'kiro',
    '7': 'trae',
    '8': 'gemini-cli',
    '9': 'codex-cli'
  };

  projectContext.deploymentTool = toolMap[toolChoice] || toolChoice.toLowerCase();

  return collectDocumentationURLs();
}

async function collectDocumentationURLs() {
  console.log(chalk.bold.cyan('\n📚 Documentation Collection\n'));

  console.log(chalk.gray('The framework can integrate documentation URLs for @context7 MCP tool.'));
  console.log(chalk.gray('This allows AI to access current docs for your tech stack.\n'));

  const hasURLs = await question(chalk.cyan('Do you have documentation URLs to add? (yes/no): '));

  if (hasURLs.toLowerCase() === 'yes') {
    return await collectURLsInteractively();
  } else {
    const suggest = await question(chalk.cyan('Would you like suggestions based on your tech stack? (yes/no): '));
    if (suggest.toLowerCase() === 'yes') {
      return await suggestDocumentation();
    }
  }

  return generateConfiguration();
}

async function collectURLsInteractively() {
  console.log(chalk.bold('\n📝 Enter documentation URLs (one per line, empty line to finish):\n'));

  const urls = [];
  let index = 1;

  while (true) {
    const url = await question(chalk.cyan(`${index}. URL (or press Enter to finish): `));

    if (!url.trim()) break;

    const label = await question(chalk.cyan(`   Label for this doc (e.g., "React Docs"): `));

    urls.push({
      url: url.trim(),
      label: label.trim() || `Documentation ${index}`,
      addedAt: new Date().toISOString()
    });

    index++;
  }

  projectContext.documentationURLs = urls;

  console.log(chalk.green(`\n✓ Added ${urls.length} documentation URLs\n`));

  return generateConfiguration();
}

async function suggestDocumentation() {
  const { techStack } = projectContext.documentAnalysis?.context || {};

  if (!techStack || techStack.length === 0) {
    console.log(chalk.yellow('\n⚠️  No tech stack detected. Asking questions...\n'));
    return await askTechStackQuestions();
  }

  console.log(chalk.bold('\n💡 Suggested documentation based on detected tech stack:\n'));

  const suggestions = generateDocSuggestions(techStack);

  suggestions.forEach((doc, i) => {
    console.log(`  ${i + 1}) ${doc.label}`);
    console.log(chalk.gray(`     ${doc.url}`));
  });

  console.log();

  const useAll = await question(chalk.cyan('Add all suggested docs? (yes/no/select): '));

  if (useAll.toLowerCase() === 'yes') {
    projectContext.documentationURLs = suggestions;
  } else if (useAll.toLowerCase() === 'select') {
    projectContext.documentationURLs = await selectFromSuggestions(suggestions);
  } else {
    projectContext.documentationURLs = [];
  }

  const addMore = await question(chalk.cyan('\nAdd additional URLs? (yes/no): '));
  if (addMore.toLowerCase() === 'yes') {
    const additional = await collectURLsInteractively();
    projectContext.documentationURLs = [...projectContext.documentationURLs, ...(additional.documentationURLs || [])];
  }

  return generateConfiguration();
}

async function askTechStackQuestions() {
  console.log(chalk.bold('What technologies are you using?\n'));

  const questions = [
    { key: 'frontend', question: 'Frontend framework? (react/vue/angular/svelte/none): ' },
    { key: 'backend', question: 'Backend framework? (express/fastapi/django/spring/none): ' },
    { key: 'database', question: 'Database? (postgresql/mysql/mongodb/sqlite/none): ' },
    { key: 'language', question: 'Primary language? (typescript/javascript/python/java/go/none): ' },
  ];

  const answers = {};

  for (const q of questions) {
    const answer = await question(chalk.cyan(q.question));
    if (answer && answer.toLowerCase() !== 'none') {
      answers[q.key] = answer.toLowerCase();
    }
  }

  const techStack = Object.values(answers).filter(Boolean);
  const suggestions = generateDocSuggestions(techStack);

  projectContext.documentationURLs = suggestions;

  return generateConfiguration();
}

function generateDocSuggestions(techStack) {
  const docMap = {
    // Frontend
    'react': { label: 'React Docs', url: 'https://react.dev' },
    'vue': { label: 'Vue.js Docs', url: 'https://vuejs.org/guide/introduction.html' },
    'angular': { label: 'Angular Docs', url: 'https://angular.io/docs' },
    'svelte': { label: 'Svelte Docs', url: 'https://svelte.dev/docs' },
    'next.js': { label: 'Next.js Docs', url: 'https://nextjs.org/docs' },

    // Backend
    'express': { label: 'Express Docs', url: 'https://expressjs.com/en/4x/api.html' },
    'fastapi': { label: 'FastAPI Docs', url: 'https://fastapi.tiangolo.com' },
    'django': { label: 'Django Docs', url: 'https://docs.djangoproject.com/en/stable/' },
    'spring': { label: 'Spring Boot Docs', url: 'https://spring.io/projects/spring-boot' },

    // Database
    'postgresql': { label: 'PostgreSQL Docs', url: 'https://www.postgresql.org/docs/current/' },
    'mysql': { label: 'MySQL Docs', url: 'https://dev.mysql.com/doc/' },
    'mongodb': { label: 'MongoDB Docs', url: 'https://www.mongodb.com/docs/' },
    'redis': { label: 'Redis Docs', url: 'https://redis.io/docs/' },

    // Languages
    'typescript': { label: 'TypeScript Docs', url: 'https://www.typescriptlang.org/docs/' },
    'javascript': { label: 'MDN JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
    'python': { label: 'Python Docs', url: 'https://docs.python.org/3/' },
    'java': { label: 'Java Docs', url: 'https://docs.oracle.com/en/java/' },
    'go': { label: 'Go Docs', url: 'https://go.dev/doc/' },
  };

  const suggestions = [];

  for (const tech of techStack) {
    const key = tech.toLowerCase().replace(/\s+/g, '');
    if (docMap[key]) {
      suggestions.push({
        ...docMap[key],
        addedAt: new Date().toISOString(),
        source: 'auto-suggested'
      });
    }
  }

  return suggestions;
}

async function selectFromSuggestions(suggestions) {
  console.log(chalk.bold('\nSelect documentation to include:\n'));

  const selected = [];

  for (const [index, doc] of suggestions.entries()) {
    const include = await question(chalk.cyan(`Include "${doc.label}"? (yes/no): `));
    if (include.toLowerCase() !== 'no') {
      selected.push(doc);
    }
  }

  return selected;
}

async function generateConfiguration() {
  console.log(chalk.bold.cyan('\n⚙️  Generating Configuration...\n'));

  // Create condensed context file
  const context = {
    version: '1.0.0',
    framework: 'AgentDevFramework',
    generatedAt: new Date().toISOString(),
    project: {
      type: projectContext.projectType,
      teamSize: projectContext.teamSize,
      complexity: projectContext.complexity,
      developmentStage: projectContext.developmentStage
    },
    workflow: projectContext.workflow,
    principles: gatherPrinciples(),
    agents: projectContext.selectedAgents || projectContext.customAgents,
    templates: projectContext.selectedTemplates,
    mcpTools: projectContext.selectedMCPTools,
    deploymentTool: projectContext.deploymentTool,
    documentationURLs: projectContext.documentationURLs || [],
    previousRun: projectContext.previousRun,
    existingDocs: projectContext.existingDocs?.map(d => ({ name: d.name, type: d.type })) || [],
    documentAnalysis: projectContext.documentAnalysis ? {
      maturity: projectContext.documentAnalysis.maturity,
      detectedWorkflow: projectContext.documentAnalysis.detectedWorkflow,
      existingFramework: projectContext.documentAnalysis.existingFramework
    } : null
  };

  // Save context
  const contextPath = path.join(process.cwd(), '.adf-context.json');
  fs.writeFileSync(contextPath, JSON.stringify(context, null, 2));
  console.log(chalk.green(`✓ Saved context to ${contextPath}`));

  // Generate documentation.json for Context7
  if (context.documentationURLs && context.documentationURLs.length > 0) {
    await generateDocumentationFile(context);
  }

  // Generate tool-specific slash commands (if applicable)
  await generateSlashCommands(context);

  // Generate workflow guide
  await generateWorkflowGuide(context);

  // Generate condensed rules
  await generateCondensedRules(context);

  // Generate tool-specific MCP configuration
  await generateToolMCPConfig(context);

  return showNextSteps(context);
}

function gatherPrinciples() {
  const principles = [...CORE_PRINCIPLES.essential];

  if (projectContext.includeImportantPrinciples) {
    principles.push(...CORE_PRINCIPLES.important);
  }

  if (projectContext.includeOptionalPrinciples) {
    principles.push(...CORE_PRINCIPLES.optional);
  }

  return principles;
}

async function generateWorkflowGuide(context) {
  const guide = generateWorkflowGuideContent(context);
  const guidePath = path.join(process.cwd(), 'WORKFLOW-GUIDE.md');
  fs.writeFileSync(guidePath, guide);
  console.log(chalk.green(`✓ Generated ${guidePath}`));
}

function generateWorkflowGuideContent(context) {
  const workflows = {
    rapid: `# Your Workflow: Rapid Development (PRP)

## Quick Start

1. **Create INITIAL.md** with feature description
2. **Generate PRP** from initial description
3. **Execute with TDD**: Tests first, then implementation

## Process

### Step 1: Describe Feature (5 min)

Create \`INITIAL.md\`:
\`\`\`markdown
# Feature: User Authentication

## What
Users can log in with email and password

## Why
Need secure access to user accounts

## Success
- Users can log in
- Invalid credentials rejected
- Rate limiting prevents brute force
\`\`\`

### Step 2: Generate PRP (Auto)

AI generates detailed PRP with:
- Requirements
- Examples
- Technical context
- Validation criteria

### Step 3: Execute with TDD

\`\`\`typescript
// 1. Write test (RED)
test('should authenticate user', async () => {
  const result = await auth.login('user@test.com', 'password');
  expect(result.success).toBe(true);
});

// 2. Implement (GREEN)
async login(email, password) {
  // Minimal implementation
  return { success: true };
}

// 3. Refactor (keep tests green)
async login(email, password) {
  const user = await this.findUser(email);
  if (!user || !await this.verifyPassword(password, user.hash)) {
    return { success: false };
  }
  return { success: true, token: this.generateToken(user) };
}
\`\`\`

## Your Core Principles

${context.principles.map(p => `- ${p}`).join('\n')}

## Your Agents

${context.agents.map(a => `- **${a}**: Ready to assist`).join('\n')}

## Your Templates

${context.templates.map(t => `- \`shared/templates/${t}-template.md\``).join('\n')}

## MCP Tools Available

${context.mcpTools.map(t => `- @${t}: Ready to use`).join('\n')}
`,

    specDriven: `# Your Workflow: Specification-Driven

## Process Overview

1. Constitution → 2. Specify → 3. Clarify → 4. Plan → 5. Tasks → 6. Implement

## Detailed Steps

### Step 1: Review Constitution (5 min)

Review core principles in \`shared/memory/constitution.md\`

### Step 2: Create Specification (20-30 min)

Use \`shared/templates/spec-template.md\`:
- Feature overview
- User stories
- Acceptance criteria
- Functional requirements
- Non-functional requirements
- Technical design

### Step 3: Clarify (10-15 min)

Answer open questions:
- Technical feasibility?
- Performance targets?
- Security requirements?
- Dependencies?

### Step 4: Create Plan (15-20 min)

Use \`shared/templates/plan-template.md\`:
- Implementation phases
- Test-first approach
- Database changes
- API changes
- Performance optimization

### Step 5: Break Into Tasks (10 min)

Use \`shared/templates/tasks-template.md\`:
- Phase 1: Test setup
- Phase 2: Database layer
- Phase 3: Business logic
- Phase 4: API layer
- Phase 5: Integration

### Step 6: Implement with TDD

Execute tasks with RED-GREEN-REFACTOR cycle

## Your Core Principles

${context.principles.map(p => `- ${p}`).join('\n')}

## Quality Gates

- Specification complete?
- All questions answered?
- Plan approved?
- Tests written first?
- All tests passing?
- Coverage >80%?

## Your Agents

${context.agents.map(a => `- **${a}**: Ready to assist`).join('\n')}

## Your Templates

${context.templates.map(t => `- \`shared/templates/${t}-template.md\``).join('\n')}
`,

    bmad: `# Your Workflow: BMAD Method

## Agent-Based Workflow

Analyst → PM → Architect → SM → Dev → QA

## Phase 1: Analysis (Analyst)

**When**: Project start or unclear requirements

**Activities**:
- Market research
- Competitor analysis
- User research
- Create project brief

**Output**: \`docs/brief/project-brief.md\`

## Phase 2: Product (PM)

**When**: After analysis or with clear concept

**Activities**:
- Create PRD (Product Requirements Document)
- Define epics
- Write user stories
- Define FRs and NFRs

**Output**: \`docs/prd/prd-v1.md\`

## Phase 3: Architecture (Architect)

**When**: After PRD completion

**Activities**:
- System design
- Tech stack selection
- Database schema
- API specifications
- Architecture Decision Records (ADRs)

**Output**: \`docs/architecture/architecture-v1.md\`

## Phase 4: Stories (Scrum Master)

**When**: After architecture approval

**Activities**:
- Create detailed stories with embedded context
- Shard large epics
- Add technical context from architecture
- Coordinate with QA for risk assessment

**Output**: \`stories/EPIC.###-story-name-YYYYMMDD.md\`

## Phase 5: Development (Dev)

**When**: Story is ready

**Activities**:
- TDD implementation (RED-GREEN-REFACTOR)
- Code quality adherence
- Performance optimization
- Security validation

**Process**:
1. Write tests FIRST (must fail)
2. Implement to pass
3. Refactor for quality

## Phase 6: Quality Assurance (QA)

**When**: Multiple checkpoints

**Activities**:
- *risk: Risk assessment before dev
- *design: Test strategy
- *trace: Requirements tracing during dev
- *nfr: NFR validation
- *review: Full review after dev
- *gate: Quality gate decision

**Output**: \`docs/qa/gates/EPIC.###-gate.yml\`

## Your Core Principles

${context.principles.map(p => `- ${p}`).join('\n')}

## Your Agents

${context.agents.map(a => `- **${a}**: Specialized role ready`).join('\n')}

## Your Templates

${context.templates.map(t => `- \`shared/templates/${t}-template.md\``).join('\n')}

## Agent Handoffs

- Analyst → PM: Project brief
- PM → Architect: PRD
- Architect → SM: Architecture docs
- SM → Dev: Stories with context
- Dev → QA: Implementation for review
- QA → Dev: Quality gate results
`
  };

  return workflows[context.workflow] || workflows.rapid;
}

async function generateCondensedRules(context) {
  const rules = generateCondensedRulesContent(context);
  const rulesPath = path.join(process.cwd(), '.adf-rules.md');
  fs.writeFileSync(rulesPath, rules);
  console.log(chalk.green(`✓ Generated ${rulesPath}`));
}

function generateCondensedRulesContent(context) {
  return `# AgentDevFramework - Condensed Rules

**Workflow**: ${context.workflow}
**Generated**: ${new Date().toISOString()}

## Core Principles (Your Selection)

${context.principles.map(p => `- ${p}`).join('\n')}

## TDD Workflow (Always)

1. **RED**: Write test that MUST fail
2. **GREEN**: Write minimal code to pass
3. **REFACTOR**: Improve while keeping tests green

## Code Quality Standards

- Functions <20 lines
- Test coverage >80%
- Single responsibility
- JSDoc for public APIs
- Async/await (no callbacks)

## Error Handling

\`\`\`typescript
export class AppError extends Error {
  constructor(public message: string, public statusCode: number) {
    super(message);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) { super(message, 400); }
}
\`\`\`

## Security Checklist

- [ ] JWT authentication implemented
- [ ] RBAC authorization enforced
- [ ] Input validation (Zod/Joi)
- [ ] Rate limiting active
- [ ] OWASP Top 10 addressed

## Performance Targets

- Response time <200ms (p95)
- Database queries optimized (indexes)
- Redis caching for hot data
- No N+1 queries

## Your Agents

${context.agents.map(a => `### ${a} Agent

See \`shared/agents/${a.toLowerCase()}.md\` for full persona
`).join('\n')}

## Your Templates

${context.templates.map(t => `- \`shared/templates/${t}-template.md\``).join('\n')}

## MCP Tools

${context.mcpTools.map(tool => {
  const descriptions = {
    'context7': 'Current documentation (@context7 <library>)',
    'brave-search': 'Web/market research (automatic)',
    'mem0': 'Persistent memory (/mem0 save/retrieve)',
    'clear-thought': 'Complex reasoning (automatic)',
    'archon': 'Knowledge management (automatic)',
    'openmemory': 'Alternative memory (/openmemory)',
    'deepwiki': 'Codebase exploration (@deepwiki <org/repo>)'
  };
  return `- **${tool}**: ${descriptions[tool] || 'Available'}`;
}).join('\n')}

## Quick Reference

**Start new feature**: See \`WORKFLOW-GUIDE.md\`
**Need template**: Check \`shared/templates/\`
**Agent help**: Check \`shared/agents/\`
**Context**: See \`.adf-context.json\`

---

**Framework**: AgentDevFramework v1.0.0
**Deployment**: ${context.deploymentTool}
`;
}

async function showNextSteps(context) {
  console.log(chalk.bold.cyan('\n✅ Configuration Complete!\n'));

  console.log(chalk.bold('📁 Generated Files:'));
  console.log(chalk.green('  ✓ .adf-context.json') + chalk.gray(' - Your project context'));
  console.log(chalk.green('  ✓ WORKFLOW-GUIDE.md') + chalk.gray(' - Your workflow steps'));
  console.log(chalk.green('  ✓ .adf-rules.md') + chalk.gray(' - Condensed rules'));
  console.log();

  console.log(chalk.bold('🚀 Next Steps:\n'));
  console.log('1. Deploy to your tool:');
  console.log(chalk.cyan(`   npm run deploy -- --tool ${context.deploymentTool}`));
  console.log();
  console.log('2. Configure API keys:');
  console.log(chalk.cyan('   cp .env.template .env'));
  console.log(chalk.cyan('   # Edit .env with your API keys'));
  console.log();
  console.log('3. Start developing:');
  console.log(chalk.cyan('   # Follow WORKFLOW-GUIDE.md'));
  console.log();

  console.log(chalk.bold('📚 Key Resources:\n'));
  console.log(chalk.gray(`  Workflow: WORKFLOW-GUIDE.md`));
  console.log(chalk.gray(`  Rules: .adf-rules.md`));
  console.log(chalk.gray(`  Context: .adf-context.json`));
  console.log(chalk.gray(`  Agents: shared/agents/`));
  console.log(chalk.gray(`  Templates: shared/templates/`));
  console.log();

  if (context.workflow === 'rapid') {
    console.log(chalk.bold.yellow('💡 Quick Start (Rapid Workflow):\n'));
    console.log(chalk.yellow('  1. Create INITIAL.md with feature description'));
    console.log(chalk.yellow('  2. Ask AI to generate PRP'));
    console.log(chalk.yellow('  3. Execute with TDD'));
  } else if (context.workflow === 'specDriven') {
    console.log(chalk.bold.yellow('💡 Quick Start (Spec-Driven):\n'));
    console.log(chalk.yellow('  1. Create specification from template'));
    console.log(chalk.yellow('  2. Clarify open questions'));
    console.log(chalk.yellow('  3. Create plan and tasks'));
    console.log(chalk.yellow('  4. Implement with TDD'));
  } else {
    console.log(chalk.bold.yellow('💡 Quick Start (BMAD):\n'));
    console.log(chalk.yellow('  1. Analyst: Research or skip if clear'));
    console.log(chalk.yellow('  2. PM: Create PRD'));
    console.log(chalk.yellow('  3. Architect: Design system'));
    console.log(chalk.yellow('  4. SM: Create stories'));
    console.log(chalk.yellow('  5. Dev: Implement with TDD'));
    console.log(chalk.yellow('  6. QA: Quality gates'));
  }

  console.log();
  console.log(chalk.bold.green('Ready to build! 🎉\n'));

  rl.close();
}

// Main execution
(async function main() {
  console.log(chalk.bold.cyan('\n╔═══════════════════════════════════════════╗'));
  console.log(chalk.bold.cyan('║  AgentDevFramework Initialization ║'));
  console.log(chalk.bold.cyan('╚═══════════════════════════════════════════╝\n'));

  try {
    const state = await detectProjectState();
    await askInitialQuestions(projectContext.isExisting, projectContext.previousRun);
  } catch (error) {
    console.error(chalk.red('\n❌ Error:'), error.message);
    process.exit(1);
  }
})();

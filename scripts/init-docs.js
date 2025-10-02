#!/usr/bin/env node

/**
 * Interactive Documentation Initialization
 * Guides user through collecting project documentation URLs
 */

const fs = require('fs-extra');
const path = require('path');
const { Command } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');

const program = new Command();

program
  .name('init-docs')
  .description('Initialize project documentation collection')
  .option('-p, --project-root <path>', 'Project root directory', process.cwd())
  .option('--urls <file>', 'File containing URLs (one per line)')
  .option('--non-interactive', 'Skip prompts, use defaults', false)
  .option('--debug', 'Enable debug output', false)
  .parse(process.argv);

const options = program.opts();

const DOCUMENTATION_CATEGORIES = [
  { name: 'Framework Documentation', key: 'framework', example: 'https://react.dev' },
  { name: 'API Documentation', key: 'api', example: 'https://api.example.com/docs' },
  { name: 'Database Documentation', key: 'database', example: 'https://postgresql.org/docs' },
  { name: 'Deployment Platform', key: 'deployment', example: 'https://docs.aws.amazon.com' },
  { name: 'Testing Framework', key: 'testing', example: 'https://jestjs.io/docs' },
  { name: 'Other/Custom', key: 'custom', example: 'https://example.com/docs' }
];

async function welcome() {
  console.log(chalk.bold.cyan('\n📚 Project Documentation Initialization\n'));
  console.log('This tool helps you collect project documentation URLs that will be');
  console.log('integrated with your AI development agents through MCP tools.\n');
  console.log(chalk.gray('Documentation will be accessible via @context7 and stored for reference.\n'));
}

async function askHasUrls() {
  const { hasUrls } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'hasUrls',
      message: 'Do you have documentation URLs to provide for this project?',
      default: true
    }
  ]);
  return hasUrls;
}

async function collectUrlsInteractively() {
  const docs = {};

  for (const category of DOCUMENTATION_CATEGORIES) {
    console.log(chalk.bold(`\n${category.name}:`));
    console.log(chalk.gray(`  Example: ${category.example}`));

    const { hasCategory } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'hasCategory',
        message: `Add ${category.name.toLowerCase()}?`,
        default: false
      }
    ]);

    if (hasCategory) {
      const urls = [];
      let addMore = true;

      while (addMore) {
        const { url } = await inquirer.prompt([
          {
            type: 'input',
            name: 'url',
            message: 'Enter URL:',
            validate: (input) => {
              if (!input) return 'URL cannot be empty';
              try {
                new URL(input);
                return true;
              } catch {
                return 'Please enter a valid URL';
              }
            }
          }
        ]);

        urls.push(url);

        const { more } = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'more',
            message: 'Add another URL for this category?',
            default: false
          }
        ]);

        addMore = more;
      }

      if (urls.length > 0) {
        docs[category.key] = urls;
      }
    }
  }

  return docs;
}

async function collectUrlsFromFile(filePath) {
  const spinner = ora(`Reading URLs from ${filePath}...`).start();

  try {
    const content = await fs.readFile(filePath, 'utf8');
    const urls = content
      .split('\n')
      .map(line => line.trim())
      .filter(line => line && !line.startsWith('#'));

    const docs = { custom: [] };

    for (const url of urls) {
      try {
        new URL(url); // Validate URL
        docs.custom.push(url);
      } catch {
        spinner.warn(`Invalid URL skipped: ${url}`);
      }
    }

    spinner.succeed(`Loaded ${docs.custom.length} URLs from file`);
    return docs;
  } catch (error) {
    spinner.fail('Failed to read URL file');
    throw error;
  }
}

async function askQuestionsForDocs() {
  console.log(chalk.bold('\n🤖 Let me help you identify documentation needs\n'));

  const questions = [
    {
      type: 'input',
      name: 'projectType',
      message: 'What type of project are you building?',
      default: 'web application'
    },
    {
      type: 'input',
      name: 'primaryLanguage',
      message: 'What is your primary programming language?',
      default: 'JavaScript'
    },
    {
      type: 'input',
      name: 'framework',
      message: 'What framework/library are you using? (if any)',
      default: 'React'
    },
    {
      type: 'input',
      name: 'database',
      message: 'What database are you using? (if any)',
      default: 'PostgreSQL'
    },
    {
      type: 'input',
      name: 'deployment',
      message: 'What deployment platform? (if any)',
      default: 'AWS'
    }
  ];

  const answers = await inquirer.prompt(questions);
  return generateDocSuggestions(answers);
}

function generateDocSuggestions(answers) {
  const suggestions = {
    framework: [],
    database: [],
    deployment: [],
    testing: []
  };

  // Framework suggestions
  const frameworkMap = {
    react: ['https://react.dev', 'https://react.dev/reference/react'],
    vue: ['https://vuejs.org/guide', 'https://vuejs.org/api'],
    angular: ['https://angular.io/docs', 'https://angular.io/api'],
    next: ['https://nextjs.org/docs'],
    express: ['https://expressjs.com/en/api.html'],
    fastapi: ['https://fastapi.tiangolo.com'],
    django: ['https://docs.djangoproject.com']
  };

  const frameworkKey = answers.framework.toLowerCase();
  for (const [key, urls] of Object.entries(frameworkMap)) {
    if (frameworkKey.includes(key)) {
      suggestions.framework.push(...urls);
    }
  }

  // Database suggestions
  const dbMap = {
    postgres: ['https://www.postgresql.org/docs/current/'],
    mysql: ['https://dev.mysql.com/doc/'],
    mongodb: ['https://www.mongodb.com/docs/'],
    redis: ['https://redis.io/documentation'],
    sqlite: ['https://www.sqlite.org/docs.html']
  };

  const dbKey = answers.database.toLowerCase();
  for (const [key, urls] of Object.entries(dbMap)) {
    if (dbKey.includes(key)) {
      suggestions.database.push(...urls);
    }
  }

  // Deployment suggestions
  const deployMap = {
    aws: ['https://docs.aws.amazon.com/'],
    azure: ['https://learn.microsoft.com/en-us/azure/'],
    gcp: ['https://cloud.google.com/docs'],
    vercel: ['https://vercel.com/docs'],
    netlify: ['https://docs.netlify.com/'],
    heroku: ['https://devcenter.heroku.com/']
  };

  const deployKey = answers.deployment.toLowerCase();
  for (const [key, urls] of Object.entries(deployMap)) {
    if (deployKey.includes(key)) {
      suggestions.deployment.push(...urls);
    }
  }

  // Testing suggestions based on language
  const langKey = answers.primaryLanguage.toLowerCase();
  if (langKey.includes('javascript') || langKey.includes('typescript')) {
    suggestions.testing.push('https://jestjs.io/docs', 'https://vitest.dev/guide/');
  } else if (langKey.includes('python')) {
    suggestions.testing.push('https://docs.pytest.org/');
  }

  return suggestions;
}

async function confirmSuggestions(suggestions) {
  console.log(chalk.bold('\n📋 Suggested Documentation:\n'));

  const allSuggestions = [];
  for (const [category, urls] of Object.entries(suggestions)) {
    if (urls.length > 0) {
      console.log(chalk.bold(`${category}:`));
      urls.forEach(url => {
        console.log(chalk.gray(`  - ${url}`));
        allSuggestions.push({ category, url });
      });
    }
  }

  if (allSuggestions.length === 0) {
    console.log(chalk.yellow('No suggestions generated. Please add URLs manually.'));
    return {};
  }

  const { useAll } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'useAll',
      message: 'Use all suggested documentation URLs?',
      default: true
    }
  ]);

  if (useAll) {
    const docs = {};
    for (const { category, url } of allSuggestions) {
      if (!docs[category]) docs[category] = [];
      docs[category].push(url);
    }
    return docs;
  }

  // Let user select individually
  const { selected } = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'selected',
      message: 'Select documentation URLs to include:',
      choices: allSuggestions.map(({ category, url }) => ({
        name: `[${category}] ${url}`,
        value: { category, url },
        checked: true
      }))
    }
  ]);

  const docs = {};
  for (const { category, url } of selected) {
    if (!docs[category]) docs[category] = [];
    docs[category].push(url);
  }

  return docs;
}

async function saveDocumentation(docs) {
  const spinner = ora('Saving documentation configuration...').start();

  try {
    const docsPath = path.join(options.projectRoot, '.framework', 'memory', 'documentation.json');
    await fs.ensureDir(path.dirname(docsPath));
    await fs.writeJson(docsPath, docs, { spaces: 2 });

    // Also create markdown version for easy reading
    const mdPath = path.join(options.projectRoot, '.framework', 'memory', 'documentation.md');
    let mdContent = '# Project Documentation\n\n';
    mdContent += 'This file contains project documentation URLs for AI agent reference.\n\n';

    for (const [category, urls] of Object.entries(docs)) {
      mdContent += `## ${category.charAt(0).toUpperCase() + category.slice(1)}\n\n`;
      urls.forEach(url => {
        mdContent += `- ${url}\n`;
      });
      mdContent += '\n';
    }

    mdContent += '---\n\n';
    mdContent += '**Usage with MCP Tools:**\n\n';
    mdContent += '```bash\n';
    mdContent += '# Use Context7 to fetch documentation\n';
    mdContent += '@context7 <library-name>\n\n';
    mdContent += '# Example:\n';
    mdContent += '@context7 react\n';
    mdContent += '@context7 postgresql\n';
    mdContent += '```\n';

    await fs.writeFile(mdPath, mdContent);

    spinner.succeed('Documentation configuration saved');

    console.log(chalk.green('\n  ✅ documentation.json'));
    console.log(chalk.green('  ✅ documentation.md\n'));

    return { jsonPath: docsPath, mdPath };
  } catch (error) {
    spinner.fail('Failed to save documentation');
    throw error;
  }
}

function printSummary(docs, paths) {
  console.log(chalk.bold.green('\n✨ Documentation initialized!\n'));

  let totalUrls = 0;
  for (const urls of Object.values(docs)) {
    totalUrls += urls.length;
  }

  console.log(chalk.bold('Summary:'));
  console.log(`  Total URLs: ${totalUrls}`);
  console.log(`  Categories: ${Object.keys(docs).length}`);

  console.log('\n' + chalk.bold('Files created:'));
  console.log(chalk.gray(`  ${path.relative(options.projectRoot, paths.jsonPath)}`));
  console.log(chalk.gray(`  ${path.relative(options.projectRoot, paths.mdPath)}`));

  console.log('\n' + chalk.bold('Using documentation:'));
  console.log(chalk.gray('  1. Agents automatically reference documentation.md'));
  console.log(chalk.gray('  2. Use @context7 <library> to fetch current docs'));
  console.log(chalk.gray('  3. Documentation URLs help reduce AI errors'));

  console.log('\n' + chalk.bold('Next steps:'));
  console.log(chalk.gray('  - Start your development tool'));
  console.log(chalk.gray('  - Test: @context7 react'));
  console.log(chalk.gray('  - Begin development with agents\n'));
}

async function main() {
  try {
    if (!options.nonInteractive) {
      await welcome();
    }

    let docs = {};

    if (options.urls) {
      // Load from file
      docs = await collectUrlsFromFile(options.urls);
    } else if (options.nonInteractive) {
      // Non-interactive mode - skip
      console.log(chalk.yellow('Non-interactive mode: Skipping documentation collection'));
      process.exit(0);
    } else {
      // Interactive mode
      const hasUrls = await askHasUrls();

      if (hasUrls) {
        docs = await collectUrlsInteractively();
      } else {
        const suggestions = await askQuestionsForDocs();
        docs = await confirmSuggestions(suggestions);
      }
    }

    if (Object.keys(docs).length === 0) {
      console.log(chalk.yellow('\nNo documentation URLs provided. Skipping initialization.'));
      console.log(chalk.gray('You can run this command again later to add documentation.\n'));
      process.exit(0);
    }

    const paths = await saveDocumentation(docs);
    printSummary(docs, paths);
  } catch (error) {
    console.error(chalk.red('\n❌ Initialization failed:'), error.message);
    if (options.debug) {
      console.error(error);
    }
    process.exit(1);
  }
}

main();

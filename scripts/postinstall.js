#!/usr/bin/env node

/**
 * Post-installation script for AgentDevFramework
 * Runs after npm install to set up the environment
 */

const chalk = require('chalk');

console.log(chalk.green('\n✓ AgentDevFramework dependencies installed successfully!\n'));
console.log(chalk.cyan('Next steps:'));
console.log(chalk.gray('  1. Run "npm run init" to initialize the framework'));
console.log(chalk.gray('  2. Run "npm run deploy -- --tool <name>" to deploy to your editor\n'));

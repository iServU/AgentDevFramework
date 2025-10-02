# Troubleshooting Guide

Comprehensive solutions for common issues when using AgentDevFramework.

---

## Table of Contents

1. [Installation Issues](#installation-issues)
2. [Initialization Issues](#initialization-issues)
3. [Deployment Issues](#deployment-issues)
4. [MCP Tools Issues](#mcp-tools-issues)
5. [Agent Issues](#agent-issues)
6. [Template Issues](#template-issues)
7. [Validation Issues](#validation-issues)
8. [Context Management Issues](#context-management-issues)
9. [Platform-Specific Issues](#platform-specific-issues)
10. [Advanced Debugging](#advanced-debugging)

---

## Installation Issues

### Issue 1: `npm install` fails

**Symptoms**:
```bash
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Causes**:
1. Node.js version too old (<18.0.0)
2. npm version too old (<9.0.0)
3. Conflicting package versions
4. Corrupted npm cache

**Solutions**:

```bash
# Check versions
node --version  # Should be >= 18.0.0
npm --version   # Should be >= 9.0.0

# Update Node.js (via nvm recommended)
nvm install 20
nvm use 20

# Update npm
npm install -g npm@latest

# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# If still failing, use legacy peer deps
npm install --legacy-peer-deps
```

---

### Issue 2: Permission denied on npm install (Linux/Mac)

**Symptoms**:
```bash
npm ERR! Error: EACCES: permission denied
```

**Cause**: Trying to install global packages without proper permissions

**Solutions**:

```bash
# Option 1: Fix npm permissions (recommended)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Option 2: Use nvm (better long-term)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 20
nvm use 20

# Never use sudo with npm!
```

---

### Issue 3: Git clone fails

**Symptoms**:
```bash
fatal: repository 'https://github.com/...' not found
```

**Causes**:
1. Repository is private (needs authentication)
2. URL typo
3. Network/firewall issues

**Solutions**:

```bash
# Verify URL is correct
# Check if you need SSH instead of HTTPS
git clone git@github.com:username/AgentDevFramework.git

# Configure git credentials for HTTPS
git config --global credential.helper store

# Check network connectivity
curl https://github.com

# If behind corporate firewall, configure proxy
git config --global http.proxy http://proxy.company.com:8080
```

---

## Initialization Issues

### Issue 4: `npm run init` fails immediately

**Symptoms**:
```bash
npm ERR! Missing script: "init"
```

**Cause**: Running from wrong directory

**Solution**:

```bash
# Ensure you're in the framework root directory
cd AgentDevFramework
ls -la  # Should see package.json, scripts/, shared/

# Verify package.json has init script
grep "init" package.json

# Run again
npm run init
```

---

### Issue 5: Init script asks questions but doesn't generate files

**Symptoms**: Questions answered, but no `.adf-context.json` or `.framework/` created

**Causes**:
1. Deployment step failed silently
2. Target directory permission issues
3. Script crashed after questions

**Solutions**:

```bash
# Check if .adf-context.json was created
cat .adf-context.json

# If not, check for errors in script
npm run init 2>&1 | tee init-debug.log

# Manually check script logs
cat init-debug.log | grep -i error

# Try deployment manually
npm run deploy -- --tool windsurf

# Check permissions
ls -la .framework/  # Should have read/write access
```

---

### Issue 6: Init recommends wrong workflow

**Symptoms**: Script recommends Level 3 (Comprehensive) but you want Level 1 (Rapid)

**Cause**: Answers indicate large/complex project

**Solutions**:

```bash
# Option 1: Re-run and adjust answers
npm run init
# Answer questions differently:
# - Team size: Solo
# - Complexity: Simple
# - Time investment: Minimal

# Option 2: Manually override workflow
# When prompted "Use this workflow? (y/n/rapid/balanced/comprehensive)"
# Type: rapid

# Option 3: Edit .adf-context.json after init
nano .adf-context.json
# Change "workflow": "comprehensive" to "workflow": "rapid"

# Re-deploy with new workflow
npm run deploy -- --tool windsurf --force
```

---

### Issue 7: Document analysis fails on existing project

**Symptoms**:
```bash
Analyzing existing documentation...
Error: ENOENT: no such file or directory, open 'README.md'
```

**Causes**:
1. Running from subdirectory
2. Project has no README.md
3. Documentation in non-standard location

**Solutions**:

```bash
# Ensure running from project root
pwd  # Should be project root
ls README.md  # Should exist if claiming existing project

# If docs are elsewhere, the script should handle gracefully
# This is a bug - report it

# Workaround: Create minimal README.md
echo "# My Project" > README.md
echo "Description here" >> README.md

# Re-run init
npm run init
```

---

## Deployment Issues

### Issue 8: Deployment succeeds but files not visible

**Symptoms**: `npm run deploy` completes, but no `.windsurfrules` or similar files appear

**Causes**:
1. Hidden files not shown in file explorer
2. Files created in wrong directory
3. Deployment script target path incorrect

**Solutions**:

```bash
# Show hidden files
ls -la | grep -E '\.(windsurf|cursor|vscode)'

# Check specific locations
ls -la .framework/
ls -la .windsurfrules
ls -la .cursorrules
ls -la .claude/

# If files missing, check deployment target
npm run deploy -- --tool windsurf --verbose

# Manually verify script execution
cat scripts/deploy.js | grep -A 10 "function deployToWindsurf"
```

---

### Issue 9: "Tool not supported" error

**Symptoms**:
```bash
Error: Tool 'my-editor' is not supported
```

**Cause**: Typo or unsupported tool

**Solutions**:

```bash
# Check supported tools
npm run deploy -- --help

# Supported tools are:
# windsurf, cursor, vscode, vscode-insider, kiro, trae,
# claude-code, gemini-cli, codex-cli

# Use exact name (case-sensitive on some systems)
npm run deploy -- --tool windsurf

# If your tool isn't supported, manually copy files:
cp -r .framework/agents/ .mytool/agents/
cp shared/templates/*.md .mytool/templates/
# Then configure manually
```

---

### Issue 10: Deployment overwrites custom configurations

**Symptoms**: Your custom `.windsurfrules` gets replaced by framework default

**Cause**: Deployment doesn't merge, it overwrites

**Solutions**:

```bash
# Option 1: Backup before deployment
cp .windsurfrules .windsurfrules.backup
npm run deploy -- --tool windsurf
# Manually merge custom rules back in

# Option 2: Use --no-overwrite flag (if implemented)
npm run deploy -- --tool windsurf --no-overwrite

# Option 3: Deploy to separate directory
npm run deploy -- --tool windsurf --output custom-framework/
# Then manually merge

# Option 4: Fork and customize deploy script
cp scripts/deploy.js scripts/deploy-custom.js
# Edit deploy-custom.js to merge instead of overwrite
npm run deploy-custom
```

---

## MCP Tools Issues

### Issue 11: MCP tools not appearing in Claude Desktop

**Symptoms**: After configuration, tools like mem0, brave-search don't show up

**Causes**:
1. Config file syntax error
2. Claude Desktop not restarted
3. Wrong config file location
4. MCP server package not installed

**Solutions**:

```bash
# 1. Verify config location
# Mac: ~/Library/Application Support/Claude/config.json
# Windows: %APPDATA%/Claude/config.json
# Linux: ~/.config/Claude/config.json

# 2. Validate JSON syntax
cat ~/Library/Application\ Support/Claude/config.json | python -m json.tool
# Should output formatted JSON without errors

# 3. Check config format
cat ~/Library/Application\ Support/Claude/config.json
# Should have structure:
{
  "mcpServers": {
    "mem0": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-mem0"],
      "env": {
        "MEM0_API_KEY": "your-key"
      }
    }
  }
}

# 4. Completely restart Claude Desktop
# Close all windows
# Quit from system tray/menu bar
# Reopen

# 5. Test MCP server manually
npx -y @modelcontextprotocol/server-mem0
# Should not error immediately

# 6. Check Claude Desktop logs
# Mac: ~/Library/Logs/Claude/
# Windows: %APPDATA%/Claude/logs/
# Linux: ~/.config/Claude/logs/
tail -f ~/Library/Logs/Claude/main.log | grep -i mcp
```

---

### Issue 12: mem0 returns "Unauthorized" error

**Symptoms**:
```
Error: Unauthorized (401) from mem0 API
```

**Causes**:
1. Invalid API key
2. API key not set in environment
3. Free tier limit exceeded
4. API key expired

**Solutions**:

```bash
# 1. Verify API key at https://app.mem0.ai/settings/api-keys
# Copy fresh API key

# 2. Update config with correct key
nano ~/Library/Application\ Support/Claude/config.json
# Ensure MEM0_API_KEY has correct value (no quotes issues)

# 3. Check usage limits
# Visit https://app.mem0.ai/usage
# Free tier: 10,000 operations/month

# 4. Test API key directly
curl -X POST https://api.mem0.ai/v1/memories \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text": "test memory"}'
# Should return 200 OK, not 401

# 5. Regenerate API key if necessary
# Delete old key, create new one at mem0.ai
# Update config.json
# Restart Claude Desktop
```

---

### Issue 13: brave-search rate limited

**Symptoms**:
```
Error: Rate limit exceeded (429)
```

**Causes**:
1. Exceeded 1 query/second rate limit
2. Exceeded monthly quota (2,000 free tier)
3. Multiple concurrent requests

**Solutions**:

```bash
# 1. Check usage at https://brave.com/search/api/dashboard

# 2. Wait 1 second between searches
# If using in script:
sleep 1
# Then search again

# 3. Reduce search frequency
# Cache results when possible

# 4. Consider upgrading plan
# Free: 2,000/month (~66/day)
# Paid: Higher limits

# 5. Fallback to alternative
# Use regular web search if rate limited
# Or DuckDuckGo API as backup
```

---

### Issue 14: context7 not finding results

**Symptoms**: Queries return empty results despite code existing

**Causes**:
1. Codebase not indexed
2. Index out of date
3. Query too broad/specific
4. Free tier limit reached (50 queries/month)

**Solutions**:

```bash
# 1. Check if indexed
context7 status

# 2. Index codebase
cd /path/to/your/project
context7 index .

# 3. Re-index if stale
context7 reindex

# 4. Check index size
context7 status
# Should show files indexed, last update time

# 5. Try different query phrasing
# Too broad: "find functions"
# Too specific: "find function named calculateUserPermissionsWithRoleBasedAccess"
# Good: "find authentication functions"
# Good: "find error handling patterns"

# 6. Check usage limits
# Visit https://context7.com/dashboard
# Free tier: 50 queries/month

# 7. Fallback to grep for local search
grep -r "search term" src/
```

---

### Issue 15: clear-thought not activating

**Symptoms**: Extended thinking mode doesn't engage

**Causes**:
1. Query not complex enough
2. MCP server not configured
3. Need explicit trigger

**Solutions**:

```bash
# 1. Check clear-thought MCP configured
cat ~/Library/Application\ Support/Claude/config.json | grep clear-thought

# Should have:
{
  "mcpServers": {
    "clear-thought": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-clear-thought"]
    }
  }
}

# 2. Explicitly request extended thinking
# In conversation:
"Use extended thinking to analyze..."
"Activate clear-thought mode for..."

# 3. Ask complex questions
# Simple (won't trigger): "Should I use React or Vue?"
# Complex (will trigger): "Analyze the security, performance, and maintainability tradeoffs between implementing real-time features with WebSockets, Server-Sent Events, or polling, considering our existing Express.js architecture and need for offline support."

# 4. clear-thought is automatic for complex queries
# You'll see [Thinking...] indicator when active
```

---

## Agent Issues

### Issue 16: Agents not responding to commands

**Symptoms**: Typing `/dev` or `/qa` doesn't invoke agents

**Causes**:
1. Tool doesn't support slash commands
2. Agents not deployed to correct location
3. Agent files corrupted

**Solutions**:

```bash
# 1. Check if tool supports slash commands
# Supported: Windsurf (some), Cursor (some), Claude Code
# Not supported: VSCode (use @ mention instead)

# 2. Verify agent files exist
ls -la .framework/agents/
# Should see: analyst.md, pm.md, architect.md, sm.md, dev.md, qa.md

# 3. Check agent file integrity
head -20 .framework/agents/dev.md
# Should start with proper markdown, agent description

# 4. Re-deploy agents
npm run deploy -- --tool windsurf --force

# 5. For VSCode, use @ mentions instead
# Instead of: /dev implement feature
# Use: @dev implement feature

# 6. Check tool-specific configuration
cat .windsurfrules  # or .cursorrules, etc.
# Should reference agents directory
```

---

### Issue 17: Wrong agent responding

**Symptoms**: Asked for Dev agent, but QA agent responds

**Cause**: Agent routing logic unclear in tool

**Solutions**:

```bash
# 1. Be explicit in request
# Instead of: "test this code"
# Use: "/qa *review src/feature.ts"

# 2. Start message with agent command
# Ensure /agent-name is first word

# 3. Use agent-specific keywords
# Dev: implement, build, code, create
# QA: test, validate, review, verify
# Architect: design, structure, pattern, ADR
# PM: prioritize, story, acceptance criteria

# 4. Check agent files for routing keywords
grep -A 5 "You are" .framework/agents/*.md
# See how each agent is prompted

# 5. If persistent, manually copy/paste agent prompt
cat .framework/agents/dev.md
# Copy entire contents
# Paste into conversation with your request
```

---

### Issue 18: Agent context missing project details

**Symptoms**: Agent asks for information already in codebase

**Cause**: Agent doesn't have access to project context

**Solutions**:

```bash
# 1. Ensure CLAUDE.md or PROJECT.md exists
ls CLAUDE.md PROJECT.md README.md
# At least one should exist with project overview

# 2. Create comprehensive project context
cat > CLAUDE.md <<'EOF'
# Project: [Your Project Name]

## Tech Stack
- Frontend: React 18, TypeScript
- Backend: Node.js, Express
- Database: PostgreSQL
- Testing: Jest, Cypress

## Architecture
[Brief description]

## Key Patterns
- Authentication: JWT with refresh tokens
- API: RESTful, src/routes/
- Database: Prisma ORM

## Current Focus
[What you're working on]
EOF

# 3. Use Context Engineering SELECT pattern
# In conversation:
"SELECT relevant files about authentication:
- src/auth/tokenService.ts
- src/middleware/auth.ts
- tests/auth.test.ts"

# 4. Save common patterns to mem0
/mem0 save Architecture: [Pattern description]

# 5. Reference mem0 at start of agent conversation
/mem0 recall "authentication patterns"
```

---

## Template Issues

### Issue 19: Template validation commands fail

**Symptoms**:
```bash
VALIDATE: npx tsc --noEmit
Error: Cannot find module 'typescript'
```

**Causes**:
1. Required dev tools not installed
2. Project uses different tech stack
3. Commands don't match project structure

**Solutions**:

```bash
# 1. Install required dev dependencies
npm install -D typescript eslint prettier jest

# For Python projects:
pip install ruff mypy pytest

# For other stacks, install relevant linters/testers

# 2. Adjust validation commands in PRPs
# Edit your PRP to match your stack:

# Instead of:
VALIDATE: npx tsc --noEmit

# Use:
VALIDATE: python -m mypy src/feature.py  # Python
VALIDATE: cargo check                     # Rust
VALIDATE: go build ./...                  # Go

# 3. Update package.json scripts
{
  "scripts": {
    "type-check": "tsc --noEmit",
    "lint": "eslint src/",
    "test": "jest",
    "test:integration": "jest --testPathPattern=integration"
  }
}

# Then use in PRPs:
VALIDATE: npm run type-check
VALIDATE: npm run test

# 4. Skip validation commands that don't apply
# Not every project needs every level
# It's okay to skip Level 4 (creative) if not applicable
```

---

### Issue 20: Templates reference missing files

**Symptoms**: PRP says "FOLLOW pattern: src/auth/middleware.ts" but file doesn't exist

**Cause**: Template example doesn't match your project structure

**Solutions**:

```bash
# 1. Find equivalent file in your project
find . -name "*auth*" -o -name "*middleware*"

# 2. Update PRP to reference your files
# Edit PRP:
# Change: FOLLOW pattern: src/auth/middleware.ts
# To:     FOLLOW pattern: backend/middlewares/authenticate.js

# 3. Create missing patterns
# If no auth pattern exists, create reference implementation:
mkdir -p src/auth
touch src/auth/middleware.ts
# Implement basic version for future reference

# 4. Use Context Engineering SELECT to find patterns
"Use context7 to find existing authentication middleware"
# Or:
grep -r "authenticate" src/ | grep "function"

# 5. Save found patterns to mem0
/mem0 save Pattern: Authentication middleware in backend/middlewares/authenticate.js uses JWT verification with express-jwt
```

---

### Issue 21: Template too verbose/too terse

**Symptoms**: Base PRP template feels overwhelming, or Task PRP feels insufficient

**Cause**: Using wrong template for complexity level

**Solutions**:

```bash
# Match template to task complexity:

# Simple bug fix or small feature (< 1 hour):
Use: prp_task.md
# Minimal context, fast execution

# Medium feature (1-4 hours):
Use: prp_story.md
# Balance of context and speed

# Complex feature (days/weeks):
Use: prp_base.md or prp_spec.md
# Comprehensive planning

# Strategic initiative (months):
Use: prp_planning.md
# High-level roadmap with phases

# If template feels wrong:
# 1. Check examples/ directory for reference
# 2. Customize template to your needs
# 3. Create project-specific template variants

# Copy and customize:
cp shared/templates/prp_story.md .framework/templates/prp_story_custom.md
# Edit to match your needs
```

---

## Validation Issues

### Issue 22: Level 1 validation (syntax) passes but code doesn't run

**Symptoms**: `tsc --noEmit` succeeds, but runtime errors occur

**Cause**: TypeScript doesn't catch all runtime errors

**Solutions**:

```bash
# 1. Always run Level 2 (unit tests) before considering "done"
npm run test -- src/feature/

# 2. Check for common runtime issues:
# - Async/await not handled
# - Null/undefined checks missing
# - Environment variables not set
# - API calls without error handling

# 3. Add runtime type checking for critical paths
import { z } from 'zod';

const UserSchema = z.object({
  id: z.string(),
  email: z.string().email()
});

// Runtime validation
const user = UserSchema.parse(apiResponse);

# 4. Use Level 3 (integration) validation
npm run test:integration
# Catches issues syntax checking misses

# 5. Add defensive coding
if (!user) {
  throw new Error('User not found');
}
// vs assuming user exists
```

---

### Issue 23: Tests pass individually but fail together

**Symptoms**: `npm test feature.test.ts` passes, but `npm test` fails

**Causes**:
1. Test interdependencies
2. Shared state not cleaned up
3. Database not reset between tests
4. Race conditions in async tests

**Solutions**:

```bash
# 1. Ensure test isolation
// In each test file:
beforeEach(async () => {
  // Reset database
  await db.query('TRUNCATE TABLE users CASCADE');
  // Clear mocks
  jest.clearAllMocks();
  // Reset state
  globalState = {};
});

afterEach(async () => {
  // Cleanup
  await server.close();
});

# 2. Run tests in isolation to find culprit
npm test -- --runInBand  # Run serially, not parallel

# 3. Check for global state mutations
grep -r "global\." tests/
# Global state is red flag

# 4. Use test database
# .env.test
DATABASE_URL=postgresql://localhost:5432/myapp_test

# 5. Add test order randomization
# jest.config.js
module.exports = {
  randomize: true  // Exposes order dependencies
};
```

---

### Issue 24: Integration tests flaky

**Symptoms**: Tests pass sometimes, fail other times

**Causes**:
1. Timing issues (race conditions)
2. External dependencies (APIs, databases)
3. Test data conflicts
4. Insufficient wait conditions

**Solutions**:

```bash
# 1. Add proper wait conditions
// Bad:
await submitForm();
expect(successMessage).toBeVisible();

// Good:
await submitForm();
await waitFor(() => expect(successMessage).toBeVisible(), {
  timeout: 5000
});

# 2. Mock external dependencies
// Instead of calling real API:
jest.mock('./apiClient');
apiClient.post.mockResolvedValue({ status: 200 });

# 3. Use test fixtures
// beforeEach
const testUser = await createTestUser({
  email: `test-${Date.now()}@example.com`  // Unique
});

// afterEach
await deleteTestUser(testUser.id);

# 4. Increase timeouts for CI
// jest.config.js
module.exports = {
  testTimeout: process.env.CI ? 30000 : 10000
};

# 5. Retry flaky tests
// jest.config.js
module.exports = {
  retries: 2  // Retry failed tests
};

# 6. Run multiple times locally to debug
for i in {1..10}; do npm test && echo "Pass $i" || break; done
```

---

## Context Management Issues

### Issue 25: Context window exceeded

**Symptoms**: AI says "context too large" or responses cut off

**Cause**: Too much code/documentation in conversation

**Solutions**:

```bash
# 1. Apply COMPRESS pattern
# Summarize completed work:
"Summarize our work on the authentication feature:
- What we decided
- What we implemented
- Key gotchas discovered
Save this to mem0."

# 2. Save to mem0 and start fresh
/mem0 save Summary: Implemented JWT refresh with queue pattern in src/auth/tokenRefresh.ts. Gotcha: React StrictMode causes double refresh calls.
# Start new conversation
/mem0 recall "authentication"

# 3. Use ISOLATE pattern
# Instead of one massive conversation about entire feature:
# - Conversation 1: Planning and architecture
# - Conversation 2: Implementation of component A
# - Conversation 3: Implementation of component B
# - Conversation 4: Integration and testing

# 4. Reference files instead of pasting
# Instead of: [pastes 500 lines of code]
# Use: "Review src/components/UserDashboard.tsx for optimization opportunities"

# 5. Use context7 for code search
# Instead of pasting multiple files to find pattern:
"Use context7 to find all error handling patterns"
```

---

### Issue 26: Losing important context between sessions

**Symptoms**: Next day, AI doesn't remember yesterday's decisions

**Cause**: Not using mem0 effectively

**Solutions**:

```bash
# 1. Save decisions immediately after making them
/mem0 save Architecture: Chose PostgreSQL over MongoDB because we need ACID transactions for payment processing

# 2. Save gotchas as you discover them
/mem0 save Gotcha: Stripe webhooks must use raw body, not JSON parsed. Add express.raw() middleware before webhook route.

# 3. Save patterns for reuse
/mem0 save Pattern: All API routes follow src/routes/[resource]/[action].ts structure with validation middleware first

# 4. Structure memories for retrieval
# Good:
/mem0 save Architecture: [Decision]
/mem0 save Gotcha: [Problem and solution]
/mem0 save Pattern: [Reusable pattern]

# Bad:
/mem0 save We decided to use PostgreSQL and found a Stripe issue

# 5. Recall at start of each session
/mem0 recall "authentication patterns"
/mem0 recall "database decisions"
/mem0 recall "Stripe gotchas"

# 6. Review memories periodically
/mem0 list
# Update or delete stale memories
```

---

### Issue 27: mem0 retrieves irrelevant memories

**Symptoms**: `/mem0 recall "payments"` returns unrelated results

**Cause**: Vague or overlapping memory tags

**Solutions**:

```bash
# 1. Use specific prefixes
# Instead of:
/mem0 save Using Stripe for payments

# Use:
/mem0 save [Payments-Stripe] Integration: Using Stripe Checkout for subscription billing

# 2. Use structured tags
Prefixes to use:
- Architecture: System design decisions
- Gotcha: Problems and solutions
- Pattern: Reusable code patterns
- API: External API integration notes
- Security: Security considerations
- Performance: Optimization notes

# 3. Be specific in recalls
# Vague:
/mem0 recall "database"

# Specific:
/mem0 recall "PostgreSQL schema design"
/mem0 recall "database migration gotchas"

# 4. Clean up old memories
/mem0 delete [memory-id]  # Remove outdated info

# 5. Consolidate related memories
# If you have 10 memories about Stripe, consolidate:
/mem0 save [Payments-Stripe] Complete Guide: 1) Use Checkout for subscriptions, 2) Verify webhook signatures with raw body, 3) Handle idempotency with event IDs, 4) Store customer_id and subscription_id in DB
# Then delete individual memories
```

---

## Platform-Specific Issues

### Issue 28: Windows path issues

**Symptoms**: Scripts fail with `ENOENT` errors on Windows

**Causes**:
1. Forward slashes vs backslashes
2. Path separators
3. Line endings (CRLF vs LF)

**Solutions**:

```bash
# 1. Use cross-platform path handling
# In scripts, use path.join:
const path = require('path');
const targetPath = path.join(__dirname, 'agents', 'dev.md');
// Not: const targetPath = __dirname + '/agents/dev.md';

# 2. Configure Git for Windows
git config --global core.autocrlf true

# 3. Use cross-env for environment variables
npm install --save-dev cross-env

# package.json:
{
  "scripts": {
    "dev": "cross-env NODE_ENV=development node server.js"
  }
}

# 4. Use PowerShell equivalents
# Instead of: ls -la
# Use: Get-ChildItem -Force

# Instead of: cat file.txt
# Use: Get-Content file.txt

# 5. Install Windows Build Tools if needed
npm install --global --production windows-build-tools
```

---

### Issue 29: Mac permission issues with hidden folders

**Symptoms**: Can't access `.framework/` or `.windsurf/` folders

**Cause**: Finder hides dotfiles by default

**Solutions**:

```bash
# 1. Show hidden files in Finder
# Press: Cmd + Shift + .

# 2. Use Terminal
ls -la .framework/

# 3. Open specific hidden folder
open ~/.windsurf

# 4. Make changes via Terminal
nano .framework/agents/dev.md

# 5. Change permissions if needed
chmod -R 755 .framework/
```

---

### Issue 30: Linux permission issues in home directory

**Symptoms**: Can't write to `~/.config/` or similar

**Cause**: Directory owned by root or wrong user

**Solutions**:

```bash
# 1. Check ownership
ls -la ~/.config/Claude/

# 2. Fix ownership
sudo chown -R $USER:$USER ~/.config/Claude/

# 3. Fix permissions
chmod -R 755 ~/.config/Claude/

# 4. Never run npm as root
# If you accidentally ran: sudo npm install
# Fix it:
sudo rm -rf node_modules
npm install  # Without sudo
```

---

## Advanced Debugging

### Issue 31: Can't figure out what's wrong

**Systematic debugging approach**:

```bash
# 1. Enable verbose logging
npm run deploy -- --tool windsurf --verbose
npm run init -- --verbose

# 2. Check all relevant files
ls -la .framework/
cat .adf-context.json
cat .windsurfrules  # or tool-specific config
cat ~/Library/Application\ Support/Claude/config.json

# 3. Test components individually
# Test MCP tools:
npx -y @modelcontextprotocol/server-mem0
# Should not error immediately

# Test agents:
cat .framework/agents/dev.md
# Should be valid markdown

# Test templates:
cat shared/templates/prp_story.md
# Should be valid markdown

# 4. Check logs
# Claude Desktop logs:
tail -f ~/Library/Logs/Claude/main.log

# Application logs:
npm run dev 2>&1 | tee debug.log

# 5. Isolate the problem
# Try in fresh directory:
mkdir test-framework
cd test-framework
git clone ...
npm install
npm run init
# Does it work in fresh environment?

# 6. Check for environment-specific issues
echo $PATH
echo $NODE_ENV
printenv | grep -i api
```

---

### Issue 32: Performance issues (slow agent responses)

**Symptoms**: Agents take >30 seconds to respond

**Causes**:
1. Context too large
2. Complex query requiring deep analysis
3. Network latency to APIs
4. MCP tool bottlenecks

**Solutions**:

```bash
# 1. Reduce context size
# Apply COMPRESS pattern (see Issue 25)

# 2. Break down complex queries
# Instead of: "Analyze, design, implement, and test this feature"
# Use: "First, analyze requirements and create architecture design"
# Then: "Now implement based on the design"

# 3. Check network
ping api.anthropic.com
# High latency? Check VPN, proxy, firewall

# 4. Profile MCP tool usage
# Check which tool is slow:
time npx -y @modelcontextprotocol/server-mem0

# 5. Use local tools when possible
# Instead of: "Search web for X"
# Use: grep -r "X" docs/  # If already in local docs

# 6. Cache results
# Save frequently accessed info to mem0
/mem0 save [Frequently used information]
```

---

### Issue 33: Validation passing but feature broken

**Symptoms**: All 4 validation levels pass, but feature doesn't work in production

**Causes**:
1. Environment differences (dev vs prod)
2. Edge cases not tested
3. Integration issues with other systems
4. Data differences (test data vs real data)

**Solutions**:

```bash
# 1. Add production-like testing
# Level 4 validation should include:
# - Production data volumes
# - Real API interactions (staging environment)
# - Load testing
# - Security scanning

# 2. Test with production-like data
# Instead of:
const testUser = { id: 1, email: "test@example.com" };

# Use:
const testUser = {
  id: "550e8400-e29b-41d4-a716-446655440000",  // UUID like prod
  email: "test+12345@example.com",  // Real email format
  createdAt: new Date("2023-01-15T10:30:00Z"),  // Real timestamp
  preferences: { theme: "dark", lang: "en-US" }  // Realistic nested data
};

# 3. Add smoke tests for production
# After deployment, run:
npm run test:smoke
# Should hit real endpoints (staging/prod)

# 4. Monitor production
# Use tools like:
# - Sentry for error tracking
# - LogRocket for session replay
# - DataDog for metrics

# 5. Add feature flags
# Deploy with feature disabled:
if (featureFlags.newFeature && process.env.NODE_ENV !== 'production') {
  // New feature code
}
# Enable gradually in production

# 6. Review Level 4 validation checklist
# Security: Penetration testing?
# Performance: Load testing?
# Accessibility: Screen reader testing?
# Cross-browser: Tested in Safari, Firefox, Chrome?
# Mobile: Tested on real devices?
```

---

## Getting Help

If issues persist after troubleshooting:

### 1. Search Existing Issues
```bash
# Check GitHub issues
https://github.com/your-repo/AgentDevFramework/issues
# Search for keywords from your error
```

### 2. Create Detailed Bug Report

Include:
- [ ] Operating system and version
- [ ] Node.js and npm versions (`node -v`, `npm -v`)
- [ ] Tool you're using (Windsurf, Cursor, etc.)
- [ ] Complete error message
- [ ] Steps to reproduce
- [ ] Expected vs actual behavior
- [ ] Output of `npm run deploy -- --verbose`
- [ ] Contents of `.adf-context.json` (redact secrets)

### 3. Ask in Discussions

```bash
# For questions, not bugs:
https://github.com/your-repo/AgentDevFramework/discussions

# Categories:
# - Q&A: General questions
# - Show and tell: Share your success stories
# - Ideas: Feature requests
```

### 4. Community Resources

- **Discord**: [Invite link]
- **Slack**: [Workspace link]
- **Stack Overflow**: Tag with `agentdevframework`

---

## Appendix: Common Error Messages

Quick reference for common errors:

| Error Message | Likely Cause | Quick Fix |
|--------------|--------------|-----------|
| `ENOENT: no such file` | Wrong directory | `cd` to correct directory |
| `EACCES: permission denied` | Permission issue | Fix ownership, never use `sudo npm` |
| `Module not found` | Dependency not installed | `npm install` |
| `Unauthorized (401)` | Invalid API key | Check `.env` or MCP config |
| `Rate limit exceeded (429)` | API quota exceeded | Wait or upgrade plan |
| `Context too large` | Too much text | Apply COMPRESS pattern |
| `Cannot find module 'typescript'` | Dev dependencies missing | `npm install -D typescript` |
| `npm ERR! Missing script` | Wrong directory or script typo | Check `package.json` |
| `TypeError: Cannot read property X of undefined` | Null/undefined not handled | Add null checks |
| `Test suite failed to run` | Test setup issue | Check `jest.config.js` |

---

## Quick Diagnostic Checklist

When something goes wrong:

```bash
# Run this diagnostic script:
echo "=== Environment ==="
node -v
npm -v
git --version

echo "=== Framework Files ==="
ls -la .framework/ 2>/dev/null || echo ".framework/ not found"
ls -la .adf-context.json 2>/dev/null || echo ".adf-context.json not found"

echo "=== MCP Config ==="
cat ~/Library/Application\ Support/Claude/config.json 2>/dev/null | python -m json.tool || echo "MCP config not found or invalid JSON"

echo "=== Dependencies ==="
npm list --depth=0

echo "=== Recent Errors ==="
tail -20 npm-debug.log 2>/dev/null || echo "No npm-debug.log"

# Save output:
# bash diagnostic.sh > diagnostic-output.txt
# Attach to bug report
```

---

**Remember**: Most issues are configuration or environment problems, not framework bugs. Work through troubleshooting systematically, and you'll find the solution.

**Philosophy**: "Errors are opportunities to improve documentation and error messages."

**Next Steps**: If you've resolved an issue not covered here, consider contributing the solution via PR to help others.

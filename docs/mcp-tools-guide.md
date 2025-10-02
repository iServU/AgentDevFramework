# MCP Tools Priority Guide

**Model Context Protocol (MCP)** enables Claude to interact with external tools and data sources for enhanced capabilities. This guide prioritizes MCP tools by value, cost, and setup complexity to help you maximize productivity.

---

## Philosophy

> **Start Essential → Add Value → Expand Strategically**

You don't need all 7 MCP tools to be productive. Start with the free essentials, validate your workflow, then strategically add tools that solve specific pain points.

**Recommended Progression**:
1. **Week 1**: Essential tier (free, immediate value)
2. **Week 2-3**: Validate workflow, identify pain points
3. **Month 2**: Add Highly Recommended tier based on needs
4. **Month 3+**: Evaluate Optional tier for specialized workflows

---

## Priority Tiers

### ⭐ Essential (Start Here)

Tools that provide immediate value, work offline or have generous free tiers, and solve universal problems.

#### 1. mem0 - Institutional Memory

**What it does**: Persistent memory across sessions. Claude remembers architectural decisions, gotchas, patterns, and context from previous work.

**Why essential**:
- Solves "context loss" problem between sessions
- Builds institutional knowledge over time
- Free tier: 10,000 memory operations/month (generous for solo devs)
- Works across all workflow levels

**Use cases**:
- `/mem0 save Architecture: Use PostgreSQL for relational data, Redis for caching`
- `/mem0 save Gotcha: Stripe webhooks require raw body, not JSON parsed`
- `/mem0 save Pattern: All API routes follow src/routes/[resource]/[action].ts`
- `/mem0 recall "authentication patterns"`

**Setup time**: 5 minutes
**Cost**: Free tier sufficient for most solo devs
**Value**: 🔥🔥🔥🔥🔥 (10/10)

**Setup Instructions**:
```bash
# 1. Get API key from https://app.mem0.ai
# 2. Add to Claude Desktop config (~/.claude/config.json or %APPDATA%/Claude/config.json)
{
  "mcpServers": {
    "mem0": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-mem0"],
      "env": {
        "MEM0_API_KEY": "your-api-key-here"
      }
    }
  }
}
# 3. Restart Claude Desktop
```

**Free Tier Limits**:
- 10,000 operations/month
- Unlimited memories stored
- 30-day retention on free tier (upgrade for permanent)

**When to upgrade**: If you exceed 10k ops/month (~330/day) or need permanent retention.

---

#### 2. brave-search - Web Research

**What it does**: Real-time web search for documentation, API references, error messages, and current information.

**Why essential**:
- Claude's knowledge cutoff is January 2025
- Critical for checking latest library versions, docs, APIs
- Free tier: 2,000 searches/month (66/day)
- No credit card required for free tier

**Use cases**:
- "Search for Next.js 15 App Router documentation"
- "Find Stripe webhook signature verification examples"
- "Look up React 19 useFormStatus API"
- "Search for this error: ECONNREFUSED 127.0.0.1:5432"

**Setup time**: 5 minutes
**Cost**: Free tier sufficient for most usage
**Value**: 🔥🔥🔥🔥🔥 (10/10)

**Setup Instructions**:
```bash
# 1. Get API key from https://brave.com/search/api/
# 2. Add to Claude Desktop config
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "your-api-key-here"
      }
    }
  }
}
# 3. Restart Claude Desktop
```

**Free Tier Limits**:
- 2,000 queries/month
- Rate limited to 1 query/second
- No credit card required

**When to upgrade**: If you need >2k searches/month or higher rate limits.

---

### ⭐⭐ Highly Recommended (Add After Validation)

Tools that significantly improve productivity but require setup, have usage limits, or cost money. Add these once you've validated your workflow with essentials.

#### 3. context7 - Codebase Context

**What it does**: Semantic search across your entire codebase. Find functions, patterns, implementations without knowing exact file paths.

**Why highly recommended**:
- Saves hours on "where is this implemented?" questions
- Works across large codebases (100k+ lines)
- Free tier: 50 queries/month (limited but useful)
- Especially valuable for Level 2/3 workflows

**Use cases**:
- "Find all authentication middleware implementations"
- "Show me error handling patterns in API routes"
- "Where do we validate Stripe webhook signatures?"
- "Find examples of database transaction usage"

**Setup time**: 10-15 minutes (requires indexing)
**Cost**: Free tier (50 queries/month), Pro $10/month (500 queries)
**Value**: 🔥🔥🔥🔥 (8/10) - High value for codebases >5k lines

**Setup Instructions**:
```bash
# 1. Install context7 CLI
npm install -g context7-cli

# 2. Get API key from https://context7.com
context7 auth login

# 3. Index your codebase
cd /path/to/your/project
context7 index .

# 4. Add to Claude Desktop config
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-context7"],
      "env": {
        "CONTEXT7_API_KEY": "your-api-key-here"
      }
    }
  }
}
# 5. Restart Claude Desktop
```

**Free Tier Limits**:
- 50 queries/month (~1.6/day)
- 1 project indexed
- 100MB codebase size limit

**When to upgrade**:
- If you exceed 50 queries/month
- If codebase >100MB
- If working across multiple projects

**Alternatives**: If free tier insufficient, use `grep` and `find` commands via bash tool.

---

#### 4. clear-thought - Enhanced Reasoning

**What it does**: Activates Claude's extended thinking mode for complex problem-solving, architectural decisions, and debugging.

**Why highly recommended**:
- Dramatically improves quality of architectural decisions
- Helps catch edge cases and design flaws early
- Especially valuable for Level 3 (Comprehensive) workflows
- No external API, works offline

**Use cases**:
- Architectural decision records (ADRs)
- Complex debugging (race conditions, memory leaks)
- Security vulnerability analysis
- Performance optimization strategy
- Design pattern selection

**Setup time**: 2 minutes
**Cost**: Free (no external service)
**Value**: 🔥🔥🔥🔥 (8/10) - Essential for complex work

**Setup Instructions**:
```bash
# Add to Claude Desktop config
{
  "mcpServers": {
    "clear-thought": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-clear-thought"]
    }
  }
}
# Restart Claude Desktop
```

**Usage Pattern**:
```
You: "Analyze the security implications of storing JWT refresh tokens in localStorage vs httpOnly cookies. Use extended thinking."

Claude: [Activates clear-thought mode]
[Extended reasoning about XSS vs CSRF tradeoffs]
[Considers edge cases: subdomain attacks, mobile apps, CORS]
[Conclusion: httpOnly cookies for web, secure storage for mobile]
```

**When to use**:
- Architectural decisions with security/performance implications
- Complex debugging with multiple potential root causes
- Design pattern selection for non-trivial features
- Code review of security-critical implementations

---

### ⭐⭐⭐ Optional (Specialized Use Cases)

Tools that solve specific problems or require significant setup. Add these when you have a clear need.

#### 5. archon - Production Monitoring

**What it does**: Real-time access to production logs, metrics, and error tracking via Supabase integration.

**Why optional**:
- Requires Supabase setup (database + auth)
- Most valuable for teams with production systems
- Overlaps with existing monitoring tools (Sentry, Datadog)
- Primarily useful for on-call debugging

**Use cases**:
- "Show me errors in production in the last hour"
- "What's the p95 latency for /api/checkout endpoint?"
- "Find logs for user ID abc123's failed payment"
- "Compare error rates before and after deployment"

**Setup time**: 30-60 minutes (requires Supabase project)
**Cost**: Supabase free tier + archon pricing
**Value**: 🔥🔥🔥 (6/10) - High for on-call, low otherwise

**When to add**:
- You have production systems generating logs
- You're frequently debugging production issues
- Your team doesn't have robust monitoring yet
- You want AI-assisted log analysis

**Alternatives**: Integrate with existing tools (Sentry, Datadog, CloudWatch) via their APIs.

---

#### 6. openmemory - Vector Search

**What it does**: Semantic search across documentation, meeting notes, and unstructured text using embeddings.

**Why optional**:
- Overlaps with mem0 for structured knowledge
- Overlaps with context7 for code search
- Best for large documentation repositories
- Requires OpenAI API key (cost)

**Use cases**:
- "Find all discussions about authentication strategy"
- "Search meeting notes for decisions about database choice"
- "Find related documentation for payment processing"

**Setup time**: 15-20 minutes
**Cost**: OpenAI embeddings API usage (~$0.0001/1k tokens)
**Value**: 🔥🔥 (4/10) - Niche use case

**When to add**:
- You have >1000 pages of documentation
- You frequently search meeting notes/decisions
- mem0 isn't sufficient for your needs

**Alternatives**: Use mem0 with structured saves, or grep for documentation search.

---

#### 7. deepwiki - Wikipedia Integration

**What it does**: Deep integration with Wikipedia for research and knowledge gathering.

**Why optional**:
- Very narrow use case (academic/research projects)
- brave-search can access Wikipedia already
- Only useful if you need structured Wikipedia data

**Use cases**:
- Academic research projects
- Building knowledge graphs
- Educational content creation
- Historical data analysis

**Setup time**: 5 minutes
**Cost**: Free
**Value**: 🔥 (2/10) - Extremely niche

**When to add**: Only if your project specifically requires deep Wikipedia integration. Otherwise, use brave-search.

---

## Decision Matrix

| Tool | Priority | Cost | Setup Time | Use When | Skip If |
|------|----------|------|------------|----------|---------|
| **mem0** | Essential | Free tier | 5 min | Always (universal value) | Never skip |
| **brave-search** | Essential | Free tier | 5 min | Always (documentation, errors) | Never skip |
| **context7** | High | Free tier | 15 min | Codebase >5k lines | Small projects, can use grep |
| **clear-thought** | High | Free | 2 min | Complex decisions, architecture | Simple CRUD apps |
| **archon** | Optional | Paid | 60 min | Production debugging | No production system yet |
| **openmemory** | Optional | Paid | 20 min | Massive documentation repos | Can use mem0/grep |
| **deepwiki** | Optional | Free | 5 min | Academic/research projects | General development |

---

## Recommended Configurations by Workflow Level

### Level 1: Rapid Development (PRP)

**Goal**: Fast execution, minimal overhead

**Essential**:
- ✅ mem0 (remember patterns between sessions)
- ✅ brave-search (check latest docs)

**Optional**:
- ⚪ clear-thought (if security-critical features)

**Rationale**: Level 1 prioritizes speed. mem0 and brave-search provide maximum value with minimal setup. Skip context7 (can use grep), skip clear-thought unless high-stakes.

**Total setup time**: 10 minutes
**Monthly cost**: $0

---

### Level 2: Specification-Driven (Balanced)

**Goal**: Balance quality and speed

**Essential**:
- ✅ mem0 (institutional knowledge)
- ✅ brave-search (research and documentation)
- ✅ context7 (find patterns in codebase)
- ✅ clear-thought (architectural decisions)

**Optional**:
- ⚪ archon (if debugging production issues)

**Rationale**: Level 2 invests upfront in quality. context7 helps find existing patterns quickly. clear-thought ensures sound architectural decisions.

**Total setup time**: 30 minutes
**Monthly cost**: $0 (free tiers sufficient)

---

### Level 3: BMAD Comprehensive

**Goal**: Maximum quality, comprehensive governance

**Essential**:
- ✅ mem0 (decision logging via Analyst/Architect)
- ✅ brave-search (research phase)
- ✅ context7 (pattern discovery)
- ✅ clear-thought (all architectural decisions)

**Highly Recommended**:
- ✅ archon (production monitoring for mature systems)

**Optional**:
- ⚪ openmemory (if large documentation repository)

**Rationale**: Level 3 leaves nothing to chance. All quality-enhancing tools active. archon valuable for production systems. openmemory useful for massive documentation.

**Total setup time**: 60-90 minutes
**Monthly cost**: $0-50 depending on usage

---

## Setup Validation

After configuring MCP tools, validate they work:

### Test mem0
```bash
# In Claude conversation
/mem0 save Test: MCP tools validation run on [date]
/mem0 recall "validation"
# Should return your saved memory
```

### Test brave-search
```bash
# In Claude conversation
"Search Brave for Next.js 15 app router documentation"
# Should return recent search results
```

### Test context7
```bash
# In Claude conversation (after indexing your project)
"Use context7 to find authentication implementations"
# Should return relevant code snippets
```

### Test clear-thought
```bash
# In Claude conversation
"Use extended thinking to analyze the tradeoffs between REST and GraphQL for our API"
# Should see [Thinking...] mode activate
```

---

## Common Issues and Troubleshooting

### Issue 1: MCP Tool Not Appearing

**Symptoms**: Tool doesn't show up in Claude's available tools list

**Causes**:
1. Config syntax error in `config.json`
2. Claude Desktop not restarted after config change
3. Environment variable not set correctly

**Fix**:
```bash
# 1. Validate JSON syntax
# Use https://jsonlint.com to check config.json

# 2. Restart Claude Desktop completely
# Close all windows, quit from system tray

# 3. Check environment variables
# In Claude: "Show me your available MCP tools"
```

---

### Issue 2: mem0 "Unauthorized" Error

**Symptoms**: `Error: Unauthorized (401)` when using mem0

**Causes**:
1. Invalid API key
2. API key not set in environment
3. Free tier limit exceeded

**Fix**:
```bash
# 1. Verify API key at https://app.mem0.ai/settings/api-keys
# 2. Check config.json has MEM0_API_KEY set correctly
# 3. Check usage at https://app.mem0.ai/usage
```

---

### Issue 3: brave-search Rate Limited

**Symptoms**: `Error: Rate limit exceeded` from brave-search

**Causes**:
1. Exceeded 1 query/second rate limit
2. Exceeded monthly query limit (2,000 free tier)

**Fix**:
```bash
# 1. Wait 1 second between searches
# 2. Check usage at https://brave.com/search/api/dashboard
# 3. Consider upgrading if consistently hitting limits
```

---

### Issue 4: context7 Not Finding Results

**Symptoms**: context7 returns no results for queries

**Causes**:
1. Codebase not indexed
2. Index out of date
3. Query too broad or too specific

**Fix**:
```bash
# 1. Re-index codebase
cd /path/to/project
context7 index .

# 2. Check index status
context7 status

# 3. Try different query phrasing
# Too broad: "find functions"
# Better: "find authentication middleware functions"
```

---

### Issue 5: clear-thought Not Activating

**Symptoms**: Extended thinking mode doesn't engage

**Causes**:
1. Query not complex enough (Claude uses standard mode)
2. MCP server not configured
3. Explicit trigger needed

**Fix**:
```bash
# 1. Check MCP configuration
# 2. Explicitly request extended thinking:
"Use extended thinking to analyze..."
"Activate clear-thought mode and..."

# 3. Ask complex questions requiring deep analysis
```

---

## Cost Analysis

### Free Tier Summary

| Tool | Free Tier | Sufficient For | Upgrade Trigger |
|------|-----------|----------------|-----------------|
| mem0 | 10k ops/month | Solo dev, small team | >330 ops/day |
| brave-search | 2k queries/month | Most usage | >66 queries/day |
| context7 | 50 queries/month | Occasional use | >1-2 queries/day |
| clear-thought | Unlimited | Everyone | Never |
| archon | N/A (needs Supabase) | N/A | N/A |
| openmemory | Pay per use | N/A | N/A |
| deepwiki | Unlimited | Everyone | Never |

### Paid Tier Recommendations

**Solo Developer**:
- Start with all free tiers
- Upgrade mem0 first ($10/month for permanent storage)
- Upgrade context7 second ($10/month for 500 queries)
- **Total**: $20/month for significant productivity boost

**Small Team (2-5)**:
- mem0 Pro ($20/month for team features)
- context7 Pro ($10/month per seat or $40/month team)
- brave-search Pro if needed ($5/month per seat)
- **Total**: $60-100/month

**Medium/Large Team (6+)**:
- Enterprise plans for mem0, context7
- Self-hosted options for cost control
- Consider alternatives (self-hosted vector DB, etc.)
- **Total**: $200-500/month

---

## Migration Paths

### Path 1: No MCP → Essential Tier

**Current State**: Using framework without MCP tools

**Goal**: Add mem0 and brave-search

**Steps**:
1. Read "Setup Instructions" for mem0 (5 min)
2. Get mem0 API key from https://app.mem0.ai
3. Add to Claude Desktop config.json
4. Restart Claude Desktop
5. Test: `/mem0 save Test: First memory`
6. Repeat for brave-search
7. **Time**: 15 minutes total

**Immediate Value**:
- No more re-explaining architecture between sessions
- Access to latest documentation
- Foundation for all future MCP additions

---

### Path 2: Essential → Highly Recommended

**Current State**: Using mem0 + brave-search

**Goal**: Add context7 + clear-thought

**Steps**:
1. Evaluate need:
   - Is codebase >5k lines? → Add context7
   - Do you make architectural decisions? → Add clear-thought
2. Follow setup instructions above
3. Validate with test queries
4. **Time**: 20 minutes total

**Immediate Value**:
- Find patterns in codebase without manual grepping
- Higher quality architectural decisions
- Catch edge cases earlier

---

### Path 3: Highly Recommended → Optional

**Current State**: Using mem0 + brave-search + context7 + clear-thought

**Goal**: Evaluate archon, openmemory, deepwiki

**Steps**:
1. Identify pain points:
   - Frequent production debugging? → archon
   - Massive documentation? → openmemory
   - Academic/research project? → deepwiki
2. Setup only what solves active problems
3. **Time**: Variable (30-60 min each)

**Immediate Value**:
- Solve specialized pain points
- Diminishing returns vs Essential tier

---

## Advanced Patterns

### Pattern 1: Coordinated mem0 + context7 (Level 2/3)

**Use Case**: Learning new codebase

**Workflow**:
```bash
# 1. Use context7 to discover patterns
"Use context7 to find all API authentication patterns"

# 2. Save insights to mem0
/mem0 save Architecture: API uses JWT with Bearer tokens, validated in middleware/auth.ts

# 3. Use mem0 in future sessions
/mem0 recall "authentication"
# Returns saved pattern without re-searching codebase
```

**Value**: One-time research, permanent institutional knowledge.

---

### Pattern 2: brave-search → mem0 (Research Capture)

**Use Case**: Researching external API integration

**Workflow**:
```bash
# 1. Research with brave-search
"Search for Stripe webhook best practices"

# 2. Save critical findings to mem0
/mem0 save Gotcha: Stripe webhooks require raw body, not JSON parsed
/mem0 save Gotcha: Must verify webhook signature using stripe.webhooks.constructEvent
/mem0 save Pattern: Store stripe_event_id to prevent duplicate processing

# 3. Reference in future integrations
/mem0 recall "webhook gotchas"
```

**Value**: Never make the same mistake twice.

---

### Pattern 3: clear-thought → mem0 (ADR Capture)

**Use Case**: Architectural decision making

**Workflow**:
```bash
# 1. Use clear-thought for deep analysis
"Use extended thinking to choose between PostgreSQL and MongoDB for our e-commerce system"

# [Claude provides detailed analysis via clear-thought]

# 2. Save decision rationale to mem0
/mem0 save ADR: Chose PostgreSQL over MongoDB because: 1) Need ACID for transactions, 2) Relational product catalog, 3) Team expertise, 4) Avoid eventual consistency issues in inventory

# 3. Reference when questioned later
/mem0 recall "database choice"
```

**Value**: Decision rationale preserved, prevents re-litigation.

---

### Pattern 4: Validation Loops with MCP

**Use Case**: High-stakes implementations (Level 2/3)

**Workflow**:
```bash
# Planning Phase
1. brave-search: Research best practices
2. clear-thought: Architectural decision
3. mem0: Save decisions

# Implementation Phase
4. context7: Find existing patterns
5. mem0: Recall gotchas and patterns
6. Implement feature

# Validation Phase
7. mem0: Save new gotchas discovered
8. mem0: Update patterns learned
```

**Value**: Every feature improves institutional knowledge.

---

## Success Metrics

**How to measure MCP tools value:**

### Quantitative Metrics

**mem0 Success**:
- [ ] Memories created per week >10
- [ ] Memories recalled per week >5
- [ ] Context explanations reduced (fewer "let me explain our architecture")
- [ ] Onboarding time reduced (new team members query mem0)

**brave-search Success**:
- [ ] Documentation lookups resolved <2 minutes
- [ ] Error messages researched successfully
- [ ] Library version checks instant
- [ ] Fewer "I need to Google this" moments

**context7 Success**:
- [ ] Pattern discovery time: from 15 min (grep) → 30 sec (context7)
- [ ] "Where is this implemented?" answered in <1 minute
- [ ] Fewer missed patterns (context7 finds what grep misses)

**clear-thought Success**:
- [ ] Architectural decisions have documented rationale
- [ ] Edge cases caught earlier (design phase vs production)
- [ ] Fewer design flaws discovered in review

### Qualitative Metrics

- [ ] Less context re-explaining between sessions
- [ ] Faster onboarding for new team members
- [ ] More confident architectural decisions
- [ ] Fewer production bugs from missed patterns

---

## When NOT to Use MCP Tools

MCP tools are powerful but not always necessary:

### Don't Use If:

1. **Project <500 lines**: Overhead exceeds value
2. **Throwaway prototype**: Won't benefit from institutional memory
3. **Solo script**: No need for context management
4. **Learning exercise**: Tools might obscure learning
5. **Offline/air-gapped**: brave-search and cloud tools won't work

### Alternatives:

- **Small projects**: grep, find, manual notes
- **Air-gapped**: clear-thought (offline), local documentation
- **Learning**: Intentional struggle builds understanding

---

## Summary: Start Smart, Expand Strategically

### Week 1: Essential Foundation
```bash
Setup: mem0 + brave-search
Time: 15 minutes
Cost: $0
Value: 10/10
```

### Week 2-4: Validate Workflow
- Use mem0 daily: save patterns, gotchas, decisions
- Use brave-search for docs and errors
- Measure: Am I re-explaining context less?

### Month 2: Add Quality Enhancers
```bash
Add: context7 + clear-thought (if codebase >5k lines)
Time: 20 minutes
Cost: $0 (free tiers)
Value: 8/10
```

### Month 3+: Solve Specific Pain Points
```bash
Evaluate: archon (production debugging)
Evaluate: openmemory (massive docs)
Time: 30-60 minutes each
Cost: Variable
Value: 4-6/10 (niche)
```

---

## Quick Reference Card

**Copy this to your notes:**

```
MCP TOOLS CHEAT SHEET

ESSENTIAL (Always):
  /mem0 save [knowledge]        Save institutional memory
  /mem0 recall "[query]"         Recall saved knowledge
  "Search Brave for [query]"     Web research

HIGHLY RECOMMENDED (Quality):
  "Use context7 to find [query]" Semantic code search
  "Use clear-thought to..."      Extended reasoning

OPTIONAL (Specialized):
  archon - Production monitoring (needs Supabase)
  openmemory - Vector search (overlaps mem0)
  deepwiki - Wikipedia (use brave-search instead)

SETUP:
  1. Get API keys (mem0, brave-search)
  2. Edit ~/.claude/config.json
  3. Restart Claude Desktop
  4. Test: /mem0 save Test: Setup complete

FREE TIER LIMITS:
  mem0: 10k ops/month (330/day)
  brave-search: 2k queries/month (66/day)
  context7: 50 queries/month (1.6/day)
  clear-thought: Unlimited
```

---

## Next Steps

1. **Start with Essential tier** (mem0 + brave-search): [Setup instructions above]
2. **Read examples** that use MCP tools: [examples/README.md](../examples/README.md)
3. **Validate workflow** for 2 weeks before expanding
4. **Review troubleshooting** if issues arise: [Troubleshooting section above]
5. **Join community** for tips and patterns: [GitHub Discussions]

**Remember**: Tools are multipliers, not magic. The framework works without MCP tools, but they amplify productivity significantly.

**Philosophy**: Start minimal, validate value, expand strategically based on proven pain points.

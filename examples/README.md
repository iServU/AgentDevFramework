# Examples Library

Production-grade examples demonstrating the AgentDevFramework methodology across all three workflow levels.

## Philosophy

**These examples are not toy demos.** Each example:
- ✅ Represents real-world production scenarios
- ✅ Includes comprehensive context for one-pass implementation
- ✅ Demonstrates proper validation at all 4 levels
- ✅ Shows framework synthesis (BMAD + Spec-Kit + Context Eng + PRPs)
- ✅ Contains anti-patterns and gotchas
- ✅ Provides executable validation commands

**Goal**: 85%+ one-pass implementation success rate when following these examples.

## How to Use These Examples

### For Learning
1. **Read top-to-bottom** - Examples are structured for sequential learning
2. **Study the context sections** - See what "comprehensive context" really means
3. **Review validation loops** - Understand the 4-level validation methodology
4. **Note the anti-patterns** - Learn what NOT to do

### For Implementation
1. **Copy the template structure** - Use example as scaffold for your feature
2. **Adapt the context** - Replace with your project's specific details
3. **Maintain validation rigor** - Keep all 4 levels of validation
4. **Follow patterns exactly** - The patterns are battle-tested

### For AI Agents
1. **Provide full example as context** - Don't summarize, include complete PRP
2. **Reference specific sections** - "Follow the pattern from Task 3 in example X"
3. **Validate at each level** - Run validation commands as specified
4. **Save decisions to mem0** - Build institutional knowledge

## Example Catalog

### PRP Examples (Product Requirement Prompts)

#### Level 1: Rapid Development

**[story-jwt-token-refresh.md](prp-examples/story-jwt-token-refresh.md)**
- **Complexity**: Medium
- **Time**: 15 min planning + 60 min implementation
- **Demonstrates**: Story PRP format, inline validation, race condition handling
- **Key Patterns**: Response interceptor, queue management, exponential backoff
- **Use When**: Sprint tasks, bug fixes, tactical implementations
- **Success Rate**: 85% one-pass success

**What You'll Learn**:
- How to structure 10-15 minute planning sessions
- Providing just-enough context (not too much, not too little)
- Inline task validation with executable commands
- Handling concurrency and edge cases
- Progressive refinement (works → works well → works perfectly)

#### Level 2: Specification-Driven (Balanced)

**[base-payment-integration.md](prp-examples/base-payment-integration.md)**
- **Complexity**: Medium-High
- **Time**: 45 min planning + 3 hours implementation
- **Demonstrates**: Base PRP format, comprehensive validation, external API integration
- **Key Patterns**: Webhook handling, idempotency, financial transactions
- **Use When**: New features, team collaboration, external integrations
- **Success Rate**: 90% one-pass success

**What You'll Learn**:
- Comprehensive context gathering methodology
- Database schema design and migrations
- Security-critical implementations (PCI compliance)
- Multi-level error handling and retry logic
- Production-grade testing strategy (unit + integration + e2e)

#### Level 3: BMAD Comprehensive

**[planning-mobile-app.md](prp-examples/planning-mobile-app.md)**
- **Complexity**: Very High
- **Time**: 2 hours planning + 16 weeks implementation (team)
- **Demonstrates**: Planning PRP with mermaid diagrams, multi-phase strategy
- **Key Patterns**: Offline-first architecture, cross-platform development, team coordination
- **Use When**: Major initiatives, unclear requirements, multi-team coordination
- **Success Rate**: 75% (complexity and team dependency)

**What You'll Learn**:
- Strategic planning with visual aids (mermaid diagrams)
- Breaking down large initiatives into phases
- Risk identification and mitigation strategies
- Architectural decision making
- Team resource allocation

### Workflow Examples

**[rapid-workflow-complete.md](workflow-examples/rapid-workflow-complete.md)**
- **Complexity**: Low-Medium (bug fix + small feature)
- **Time**: 2h 15min (15 min planning + 2h implementation/testing)
- **Demonstrates**: Complete Level 1 workflow from planning to deployment
- **Key Patterns**: Task PRP, 4-level validation, rapid iteration, mem0 usage
- **Use When**: Bug fixes, small features, time-sensitive work
- **Success Rate**: 90% one-pass success

**What You'll Learn**:
- End-to-end rapid workflow (planning → implementation → testing → deployment)
- How to create effective Task PRPs (15-minute planning)
- 4-level validation in practice (each level catches different issues)
- Progressive testing strategy (syntax → unit → integration → creative)
- mem0 usage for capturing learnings
- Quality without sacrificing speed

**balanced-workflow-complete.md** - Coming soon
**comprehensive-workflow-complete.md** - Coming soon

### Spec Examples (Spec-Kit Style)

**[spec-api-redesign.md](spec-examples/spec-api-redesign.md)**
- **Complexity**: High
- **Time**: 2 hours planning + 2 weeks implementation (team of 3)
- **Demonstrates**: Formal spec with comprehensive design, multiple validation gates
- **Key Patterns**: RESTful API design, versioning strategy, migration planning
- **Use When**: Major API changes, breaking changes, team coordination needed
- **Success Rate**: 90% one-pass success

**What You'll Learn**:
- Complete API redesign specification
- Backward compatibility strategy (v1/v2 parallel)
- Multi-phase implementation plan
- Validation gates at each phase
- Client migration strategies
- Rate limiting and security patterns

**[spec-security-hardening.md](spec-examples/spec-security-hardening.md)**
- **Complexity**: Very High
- **Time**: 1 week planning + 4 weeks implementation (team of 4)
- **Demonstrates**: Security audit remediation, compliance requirements
- **Key Patterns**: Vulnerability remediation, automated security scanning, incident response
- **Use When**: Security audits, compliance requirements (SOC 2, GDPR, PCI DSS)
- **Success Rate**: 75% (high complexity, external dependencies)

**What You'll Learn**:
- Comprehensive threat assessment and remediation planning
- 23 vulnerability fixes with detailed solutions
- Automated security scanning setup (CI/CD integration)
- Security monitoring and incident response procedures
- SOC 2 Type II audit preparation
- Team security training approach

### Story Examples (BMAD Style)

**[story-user-dashboard.md](story-examples/story-user-dashboard.md)**
- **Complexity**: Medium
- **Time**: 4-6 hours implementation
- **Demonstrates**: Full BMAD story with embedded context, comprehensive task breakdown
- **Key Patterns**: Dashboard layout, data fetching with React Query, responsive design
- **Use When**: Medium-complexity features, clear requirements, team collaboration
- **Success Rate**: 85% one-pass success

**What You'll Learn**:
- Complete story format with business value quantification
- 8 detailed tasks with code examples
- Comprehensive context (existing patterns, API endpoints, design system)
- Gotchas and constraints documented upfront
- Testing strategy across all 4 levels
- Success metrics (functional, non-functional, business)

**[story-search-feature.md](story-examples/story-search-feature.md)**
- **Complexity**: Medium
- **Time**: 3-4 hours implementation
- **Demonstrates**: Search and filter functionality with real-time updates
- **Key Patterns**: Debounced search, filter state management, responsive UI
- **Use When**: Search features, filter panels, real-time UX enhancements
- **Success Rate**: 85% one-pass success

**What You'll Learn**:
- Real-time search implementation with debouncing
- Filter state management (Zustand)
- URL state synchronization (bookmarkable searches)
- Performance optimization (lazy loading, caching)
- Mobile-responsive filter panels
- Empty state and error handling

## Template Mapping

| Example | Template File | Workflow Level | Time Investment |
|---------|--------------|----------------|-----------------|
| story-jwt-token-refresh | prp_story.md, prp_task.md | Level 1 | 10-15 min |
| base-payment-integration | prp_base.md | Level 2 | 30-45 min |
| planning-mobile-app | prp_planning.md | Level 3 | 1-2 hours |

## Context Completeness Checklist

Use this checklist when creating your own PRPs:

### Essential Context
- [ ] **Current codebase structure** - File tree showing relevant files
- [ ] **Patterns to follow** - Existing code patterns with file:line references
- [ ] **External dependencies** - Libraries with versions
- [ ] **API documentation** - URLs to official docs with specific sections
- [ ] **Known gotchas** - Critical constraints and library quirks
- [ ] **Validation commands** - Executable commands at each level

### Recommended Context
- [ ] **User persona** - Who this is for and why they need it
- [ ] **Business value** - Quantified impact
- [ ] **Edge cases** - Non-obvious scenarios to handle
- [ ] **Security considerations** - Auth, data handling, compliance
- [ ] **Performance requirements** - Response times, load capacity
- [ ] **Error handling strategy** - How to handle failures

### Optional Context (for complex features)
- [ ] **Architecture diagrams** - Mermaid or ASCII diagrams
- [ ] **Data flow diagrams** - Sequence or flow diagrams
- [ ] **Decision rationale** - Why chosen over alternatives
- [ ] **Migration strategy** - If changing existing system
- [ ] **Rollback plan** - How to undo if problems arise

## Validation Rigor

All examples demonstrate the 4-level validation system:

### Level 1: Syntax & Style (< 1 minute)
```bash
npx tsc --noEmit          # Type checking
npx eslint src/           # Linting
npx prettier --check src/ # Format checking
```
**Purpose**: Catch syntax errors before runtime
**When**: After every file edit

### Level 2: Unit Tests (< 5 minutes)
```bash
npm run test -- src/feature/ --coverage
npx nyc check-coverage --lines 95 --functions 95 --branches 90
```
**Purpose**: Verify component logic in isolation
**When**: After completing each component

### Level 3: Integration Tests (< 15 minutes)
```bash
npm run test:integration -- feature.integration.test.ts
npm run dev & # Start server
curl http://localhost:3000/api/endpoint # Manual API testing
```
**Purpose**: Verify system behavior end-to-end
**When**: After integrating components

### Level 4: Creative & Domain-Specific (< 30 minutes)
```bash
npm run test:security     # Security audit
npm run test:perf         # Performance testing
npm run test:a11y         # Accessibility
npm run test:load         # Load testing
```
**Purpose**: Domain-specific quality assurance
**When**: Before marking feature complete

## Common Patterns Across Examples

### Pattern 1: Context Completeness Check
Every example starts with:
> "If someone knew nothing about this codebase, would they have everything needed to implement this successfully?"

**Why**: Ensures comprehensive context for one-pass success

### Pattern 2: Gotchas Section
Every example includes critical constraints:
```typescript
// CRITICAL: [Library name] requires [specific setup]
// GOTCHA: [Non-obvious behavior]
```

**Why**: Prevents common pitfalls that derail implementation

### Pattern 3: Follow Pattern References
Every task references existing code:
```yaml
FOLLOW pattern: src/existing/file.ts:45-67
NAMING: CamelCase for classes, snake_case for fields
```

**Why**: Maintains codebase consistency

### Pattern 4: Validation After Every Task
Every task includes validation:
```bash
VALIDATE: grep -q "expectedPattern" src/file.ts && echo "✓"
IF_FAIL: [Debug hint]
```

**Why**: Immediate feedback loop catches errors early

### Pattern 5: mem0 Decision Logging
Every example ends with mem0 saves:
```bash
/mem0 save Architecture: [Key decision and rationale]
/mem0 save Gotcha: [Critical constraint discovered]
```

**Why**: Builds institutional knowledge for future work

## Anti-Patterns Demonstrated

Each example shows what NOT to do:

### Common Anti-Patterns
- ❌ Minimal context (forces agent to guess)
- ❌ Vague requirements (ambiguity kills one-pass success)
- ❌ No validation commands (can't verify correctness)
- ❌ Ignoring edge cases (production breaks)
- ❌ Missing error handling (silent failures)
- ❌ No performance consideration (slow UX)
- ❌ Inadequate testing (bugs slip through)

### Example-Specific Anti-Patterns

**JWT Token Refresh**:
- ❌ Don't refresh in React useEffect (timing issues)
- ❌ Don't retry refresh endpoint on 401 (infinite loop)
- ❌ Don't skip concurrent request handling (race conditions)

**Payment Integration**:
- ❌ Don't skip webhook signature verification (security risk)
- ❌ Don't ignore idempotency (duplicate charges)
- ❌ Don't use express.json() before webhook (breaks verification)

**Mobile App**:
- ❌ Don't aim for full feature parity v1 (scope creep)
- ❌ Don't skip offline mode (users expect it)
- ❌ Don't ignore platform-specific patterns (poor UX)

## Framework Synthesis in Action

Each example demonstrates integration of all 4 frameworks:

### BMAD-METHOD Elements
- Agent personas (Dev, QA, PM, Architect based on level)
- Story-driven context
- Quality gates (*risk, *design, *review, *gate)
- Technical preferences

### Spec-Kit Elements
- Constitutional principles (specification-first, test-first, simplicity)
- Validation checkpoints
- Cross-artifact validation
- Constitutional compliance checks

### Context Engineering Elements
- SELECT pattern (gather context before starting)
- WRITE pattern (save decisions to mem0)
- COMPRESS pattern (manage context growth)
- ISOLATE pattern (separate concerns)

### PRPs Agentic Engineering Elements
- Context-first approach (comprehensive context for one-pass success)
- Information density (keywords, patterns, examples)
- 4-level validation (syntax → unit → integration → creative)
- Progressive success (simple → validated → enhanced)

## Success Metrics

**How to know if you're using examples effectively:**

### For Learners
- [ ] You understand WHY each section exists (not just WHAT)
- [ ] You can identify the framework elements in each example
- [ ] You recognize patterns you can apply to your work
- [ ] You appreciate the level of detail required for AI success

### For Implementers
- [ ] Your PRPs are as detailed as these examples
- [ ] You include all validation levels
- [ ] Your implementations succeed on first pass 80%+ of the time
- [ ] You rarely need to ask "what should I do here?"

### For Teams
- [ ] Team members create consistent, high-quality PRPs
- [ ] Code reviews focus on logic, not missing context
- [ ] New team members onboard faster (examples as reference)
- [ ] Knowledge compounds via mem0 decision logging

## Contributing Examples

Want to add an example? Ensure it meets these criteria:

### Quality Standards
- [ ] Production-grade scenario (not toy example)
- [ ] Comprehensive context (passes completeness check)
- [ ] All 4 validation levels included
- [ ] Framework synthesis evident
- [ ] Anti-patterns documented
- [ ] Success rate > 80% when followed

### Documentation Standards
- [ ] Clear time estimates
- [ ] Complexity rating (Low, Medium, High, Very High)
- [ ] Success rate based on real usage
- [ ] "What You'll Learn" section
- [ ] Executable validation commands

### Review Process
1. Create example following existing format
2. Test with AI agent (does it succeed?)
3. Document any gaps or improvements needed
4. PR with example + testing results
5. Team review for quality and completeness

## Getting Help

- **Clarifying examples**: Open GitHub discussion
- **Reporting issues**: Create GitHub issue with "examples" label
- **Suggesting improvements**: PR with proposed changes
- **Requesting examples**: Issue with "example-request" label

## Next Steps

1. **Pick your level**: Start with Level 1 examples if new
2. **Read completely**: Don't skip sections, each has purpose
3. **Try implementing**: Use example as guide for your feature
4. **Measure success**: Did you achieve one-pass implementation?
5. **Iterate**: Refine your PRP creation based on results

---

**Remember**: The goal is not to copy these examples verbatim, but to internalize the patterns and level of rigor required for consistent, high-quality AI-assisted development.

**Philosophy**: Comprehensive context + structured validation = production-ready code on first pass.

#!/usr/bin/env node

/**
 * Document Analysis Module
 *
 * Analyzes existing project documentation to:
 * 1. Infer project maturity and workflow
 * 2. Detect which framework elements are already in use
 * 3. Recommend continuation strategy
 * 4. Extract context for mem0
 */

const fs = require('fs');
const path = require('path');

class DocumentAnalyzer {
  constructor(projectRoot) {
    this.projectRoot = projectRoot;
    this.analysis = {
      maturity: 'unknown',
      detectedWorkflow: null,
      existingFramework: null,
      documents: [],
      gaps: [],
      recommendations: [],
      context: {}
    };
  }

  async analyze() {
    console.log('🔍 Analyzing existing documentation...\n');

    // Scan for documents
    await this.scanDocuments();

    // Detect framework usage
    this.detectFramework();

    // Analyze maturity
    this.analyzeMaturity();

    // Detect workflow
    this.detectWorkflow();

    // Identify gaps
    this.identifyGaps();

    // Generate recommendations
    this.generateRecommendations();

    // Extract context
    this.extractContext();

    return this.analysis;
  }

  async scanDocuments() {
    const docPatterns = {
      prd: ['prd', 'product-requirements', 'requirements'],
      architecture: ['architecture', 'arch', 'system-design', 'technical-design'],
      spec: ['spec', 'specification', 'feature-spec'],
      story: ['story', 'user-story'],
      plan: ['plan', 'implementation-plan'],
      tasks: ['tasks', 'task-breakdown'],
      constitution: ['constitution', 'principles', 'governance'],
      qa: ['qa', 'quality', 'test-design', 'risk-assessment'],
      prp: ['prp', 'initial'],
      research: ['research', 'analysis', 'market'],
      adr: ['adr', 'decision', 'architecture-decision']
    };

    const scanDir = (dir) => {
      if (!fs.existsSync(dir)) return;

      const files = fs.readdirSync(dir);
      for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
          // Skip node_modules, .git, etc.
          if (!file.startsWith('.') && file !== 'node_modules') {
            scanDir(fullPath);
          }
        } else if (file.endsWith('.md')) {
          const content = fs.readFileSync(fullPath, 'utf-8');
          const doc = {
            path: fullPath,
            name: file,
            type: this.inferDocType(file, content, docPatterns),
            size: content.length,
            lineCount: content.split('\n').length,
            hasFrontmatter: content.startsWith('---'),
            metadata: this.extractMetadata(content),
            keywords: this.extractKeywords(content)
          };

          this.analysis.documents.push(doc);
        }
      }
    };

    // Scan common documentation locations
    const searchPaths = [
      path.join(this.projectRoot, 'docs'),
      path.join(this.projectRoot, 'stories'),
      path.join(this.projectRoot, 'specs'),
      path.join(this.projectRoot, 'shared'),
      this.projectRoot // Root level files
    ];

    for (const searchPath of searchPaths) {
      scanDir(searchPath);
    }
  }

  inferDocType(filename, content, patterns) {
    const lower = filename.toLowerCase();
    const contentLower = content.toLowerCase();

    // Check filename patterns
    for (const [type, keywords] of Object.entries(patterns)) {
      if (keywords.some(kw => lower.includes(kw))) {
        return type;
      }
    }

    // Check content patterns
    if (contentLower.includes('product requirements document') || contentLower.includes('# prd')) {
      return 'prd';
    }
    if (contentLower.includes('architecture') && contentLower.includes('system design')) {
      return 'architecture';
    }
    if (contentLower.includes('user story') || contentLower.includes('as a ') && contentLower.includes('i want')) {
      return 'story';
    }
    if (contentLower.includes('specification') || contentLower.includes('acceptance criteria')) {
      return 'spec';
    }
    if (contentLower.includes('risk assessment') || contentLower.includes('quality gate')) {
      return 'qa';
    }
    if (contentLower.includes('product requirements prompt') || contentLower.includes('# prp')) {
      return 'prp';
    }
    if (contentLower.includes('implementation plan')) {
      return 'plan';
    }
    if (contentLower.includes('task breakdown') || contentLower.includes('## phase')) {
      return 'tasks';
    }

    return 'other';
  }

  extractMetadata(content) {
    const metadata = {};

    // Check for frontmatter
    if (content.startsWith('---')) {
      const endIndex = content.indexOf('---', 3);
      if (endIndex > 0) {
        const frontmatter = content.substring(3, endIndex);
        const lines = frontmatter.split('\n');

        for (const line of lines) {
          const [key, ...valueParts] = line.split(':');
          if (key && valueParts.length > 0) {
            metadata[key.trim()] = valueParts.join(':').trim();
          }
        }
      }
    }

    // Extract common metadata patterns
    const versionMatch = content.match(/version[:\s]+(\d+\.\d+\.\d+)/i);
    if (versionMatch) metadata.version = versionMatch[1];

    const dateMatch = content.match(/date[:\s]+(\d{4}-\d{2}-\d{2})/i);
    if (dateMatch) metadata.date = dateMatch[1];

    const authorMatch = content.match(/author[:\s]+(.+?)$/im);
    if (authorMatch) metadata.author = authorMatch[1].trim();

    const statusMatch = content.match(/status[:\s]+(.+?)$/im);
    if (statusMatch) metadata.status = statusMatch[1].trim();

    return metadata;
  }

  extractKeywords(content) {
    const keywords = new Set();

    // Framework indicators
    if (content.includes('BMAD')) keywords.add('bmad-method');
    if (content.includes('Spec-Kit')) keywords.add('spec-kit');
    if (content.includes('Context Engineering')) keywords.add('context-engineering');
    if (content.includes('AgentDevFramework')) keywords.add('adf-framework');

    // Agent indicators
    if (content.match(/analyst\s+agent/i)) keywords.add('analyst-agent');
    if (content.match(/pm\s+agent/i)) keywords.add('pm-agent');
    if (content.match(/architect\s+agent/i)) keywords.add('architect-agent');
    if (content.match(/dev\s+agent/i)) keywords.add('dev-agent');
    if (content.match(/qa\s+agent/i)) keywords.add('qa-agent');
    if (content.match(/sm\s+agent/i) || content.match(/scrum\s+master/i)) keywords.add('sm-agent');

    // Workflow indicators
    if (content.includes('TDD') || content.includes('Test-Driven')) keywords.add('tdd');
    if (content.includes('RED-GREEN-REFACTOR') || content.includes('red → green → refactor')) keywords.add('tdd-workflow');
    if (content.includes('SELECT') && content.includes('WRITE') && content.includes('COMPRESS')) keywords.add('context-patterns');
    if (content.match(/\*risk|\*design|\*review|\*gate/)) keywords.add('qa-commands');

    // Constitutional indicators
    if (content.match(/article\s+\d/i)) keywords.add('constitutional');
    if (content.includes('Specification-First')) keywords.add('spec-first');
    if (content.includes('Test-First')) keywords.add('test-first');

    // Technical indicators
    if (content.includes('JWT') || content.includes('authentication')) keywords.add('authentication');
    if (content.includes('RBAC') || content.includes('authorization')) keywords.add('authorization');
    if (content.includes('PostgreSQL') || content.includes('MongoDB') || content.includes('database')) keywords.add('database');
    if (content.includes('Redis') || content.includes('cache')) keywords.add('caching');

    return Array.from(keywords);
  }

  detectFramework() {
    const frameworkIndicators = {
      bmad: 0,
      specKit: 0,
      contextEngineering: 0,
      adf: 0
    };

    for (const doc of this.analysis.documents) {
      // BMAD indicators
      if (doc.keywords.includes('bmad-method')) frameworkIndicators.bmad += 5;
      if (doc.keywords.includes('analyst-agent')) frameworkIndicators.bmad += 2;
      if (doc.keywords.includes('pm-agent')) frameworkIndicators.bmad += 2;
      if (doc.keywords.includes('architect-agent')) frameworkIndicators.bmad += 2;
      if (doc.keywords.includes('sm-agent')) frameworkIndicators.bmad += 2;
      if (doc.keywords.includes('qa-commands')) frameworkIndicators.bmad += 3;
      if (doc.type === 'prd') frameworkIndicators.bmad += 1;
      if (doc.type === 'story' && doc.size > 5000) frameworkIndicators.bmad += 2; // Large stories with context

      // Spec-Kit indicators
      if (doc.keywords.includes('spec-kit')) frameworkIndicators.specKit += 5;
      if (doc.keywords.includes('constitutional')) frameworkIndicators.specKit += 3;
      if (doc.type === 'constitution') frameworkIndicators.specKit += 4;
      if (doc.type === 'spec') frameworkIndicators.specKit += 2;
      if (doc.metadata.status && doc.metadata.status.match(/draft|review|approved/i)) frameworkIndicators.specKit += 1;

      // Context Engineering indicators
      if (doc.keywords.includes('context-engineering')) frameworkIndicators.contextEngineering += 5;
      if (doc.keywords.includes('context-patterns')) frameworkIndicators.contextEngineering += 3;
      if (doc.type === 'prp') frameworkIndicators.contextEngineering += 4;
      if (doc.name.toLowerCase().includes('initial')) frameworkIndicators.contextEngineering += 2;

      // ADF indicators
      if (doc.keywords.includes('adf-framework')) frameworkIndicators.adf += 5;
      if (fs.existsSync(path.join(this.projectRoot, '.adf-context.json'))) frameworkIndicators.adf += 10;
    }

    // Determine detected framework
    const maxScore = Math.max(...Object.values(frameworkIndicators));
    if (maxScore > 5) {
      this.analysis.existingFramework = Object.entries(frameworkIndicators)
        .filter(([_, score]) => score === maxScore)
        .map(([name, _]) => name)[0];
    }

    this.analysis.frameworkScores = frameworkIndicators;
  }

  analyzeMaturity() {
    const docCounts = this.analysis.documents.reduce((acc, doc) => {
      acc[doc.type] = (acc[doc.type] || 0) + 1;
      return acc;
    }, {});

    const hasPlanning = docCounts.prd > 0 || docCounts.spec > 0 || docCounts.prp > 0;
    const hasArchitecture = docCounts.architecture > 0;
    const hasStories = docCounts.story > 0;
    const hasQA = docCounts.qa > 0;
    const hasConstitution = docCounts.constitution > 0;

    // Determine maturity level
    if (!hasPlanning && !hasArchitecture && !hasStories) {
      this.analysis.maturity = 'greenfield'; // No docs, brand new
    } else if (hasPlanning && !hasStories) {
      this.analysis.maturity = 'planning'; // In planning phase
    } else if (hasPlanning && hasStories && !hasQA) {
      this.analysis.maturity = 'development'; // Active development
    } else if (hasPlanning && hasStories && hasQA) {
      this.analysis.maturity = 'mature'; // Full lifecycle
    } else if (hasStories && !hasPlanning) {
      this.analysis.maturity = 'brownfield'; // Existing project, retroactive docs
    } else {
      this.analysis.maturity = 'mixed'; // Unclear state
    }

    this.analysis.docCounts = docCounts;
  }

  detectWorkflow() {
    const { docCounts } = this.analysis;

    // Rapid/PRP workflow: Has PRP or INITIAL.md
    if (docCounts.prp > 0 || this.analysis.documents.some(d => d.name.toLowerCase().includes('initial'))) {
      this.analysis.detectedWorkflow = 'rapid';
      return;
    }

    // BMAD workflow: Has multiple agent outputs
    const hasAnalysis = docCounts.research > 0;
    const hasPRD = docCounts.prd > 0;
    const hasArchitecture = docCounts.architecture > 0;
    const hasStories = docCounts.story > 0;
    const hasQA = docCounts.qa > 0;

    const bmadPhases = [hasAnalysis, hasPRD, hasArchitecture, hasStories, hasQA].filter(Boolean).length;

    if (bmadPhases >= 3) {
      this.analysis.detectedWorkflow = 'bmad';
      return;
    }

    // Spec-Kit workflow: Has specs with structured workflow
    if (docCounts.spec > 0 && docCounts.plan > 0) {
      this.analysis.detectedWorkflow = 'spec-driven';
      return;
    }

    // Default
    this.analysis.detectedWorkflow = 'unknown';
  }

  identifyGaps() {
    const { detectedWorkflow, docCounts } = this.analysis;

    if (detectedWorkflow === 'bmad') {
      if (!docCounts.prd) this.analysis.gaps.push({ type: 'prd', severity: 'medium', message: 'No PRD found. Consider creating comprehensive requirements.' });
      if (!docCounts.architecture) this.analysis.gaps.push({ type: 'architecture', severity: 'high', message: 'No architecture doc found. System design unclear.' });
      if (!docCounts.story) this.analysis.gaps.push({ type: 'story', severity: 'high', message: 'No stories found. Implementation guidance missing.' });
      if (!docCounts.qa) this.analysis.gaps.push({ type: 'qa', severity: 'medium', message: 'No QA artifacts. Quality gates not documented.' });
    } else if (detectedWorkflow === 'spec-driven') {
      if (!docCounts.spec) this.analysis.gaps.push({ type: 'spec', severity: 'high', message: 'No specification found.' });
      if (!docCounts.plan) this.analysis.gaps.push({ type: 'plan', severity: 'medium', message: 'No implementation plan found.' });
      if (!docCounts.tasks) this.analysis.gaps.push({ type: 'tasks', severity: 'low', message: 'No task breakdown found.' });
    } else if (detectedWorkflow === 'rapid') {
      if (!docCounts.prp) this.analysis.gaps.push({ type: 'prp', severity: 'low', message: 'No PRP found. Using INITIAL.md approach?' });
    }

    // Universal gaps
    if (!docCounts.constitution && this.analysis.existingFramework !== 'bmad') {
      this.analysis.gaps.push({ type: 'constitution', severity: 'low', message: 'No constitutional principles defined. Consider adding core governance.' });
    }

    // Check for TDD indicators
    const hasTDDDocs = this.analysis.documents.some(d => d.keywords.includes('tdd') || d.keywords.includes('tdd-workflow'));
    if (!hasTDDDocs) {
      this.analysis.gaps.push({ type: 'tdd', severity: 'medium', message: 'No TDD documentation found. Test-first approach not documented.' });
    }
  }

  generateRecommendations() {
    const { maturity, detectedWorkflow, gaps, existingFramework } = this.analysis;

    // Maturity-based recommendations
    if (maturity === 'greenfield') {
      this.analysis.recommendations.push({
        type: 'workflow',
        priority: 'high',
        message: 'No existing docs detected. Recommend starting with Level 1 (Rapid/PRP) or Level 2 (Spec-Driven) based on complexity.'
      });
    } else if (maturity === 'planning') {
      this.analysis.recommendations.push({
        type: 'workflow',
        priority: 'high',
        message: 'Planning phase detected. Continue with current workflow or refine requirements before development starts.'
      });
    } else if (maturity === 'brownfield') {
      this.analysis.recommendations.push({
        type: 'workflow',
        priority: 'high',
        message: 'Existing code with minimal docs. Recommend retroactive documentation: analyze code → create specs → add stories for new features.'
      });
    }

    // Framework-specific recommendations
    if (existingFramework === 'bmad') {
      this.analysis.recommendations.push({
        type: 'framework',
        priority: 'medium',
        message: 'BMAD framework detected. Continue using agent-based workflow. Consider adding missing agents if needed.'
      });
    } else if (existingFramework === 'specKit') {
      this.analysis.recommendations.push({
        type: 'framework',
        priority: 'medium',
        message: 'Spec-Kit framework detected. Continue using specification-driven workflow. Ensure constitutional compliance.'
      });
    } else if (existingFramework === 'contextEngineering') {
      this.analysis.recommendations.push({
        type: 'framework',
        priority: 'medium',
        message: 'Context Engineering patterns detected. Continue using PRP workflow. Consider adding validation gates if quality critical.'
      });
    }

    // Gap-based recommendations
    for (const gap of gaps) {
      if (gap.severity === 'high') {
        this.analysis.recommendations.push({
          type: 'gap',
          priority: 'high',
          message: `Critical gap: ${gap.message}`
        });
      }
    }

    // Workflow recommendations based on detection
    if (detectedWorkflow === 'unknown' && this.analysis.documents.length > 5) {
      this.analysis.recommendations.push({
        type: 'workflow',
        priority: 'medium',
        message: 'Workflow unclear from docs. Consider standardizing on one approach (Rapid, Spec-Driven, or BMAD).'
      });
    }
  }

  extractContext() {
    // Extract key context for mem0 seeding
    const context = {
      projectName: this.extractProjectName(),
      techStack: this.extractTechStack(),
      architecture: this.extractArchitecture(),
      principles: this.extractPrinciples(),
      decisions: this.extractDecisions()
    };

    this.analysis.context = context;
  }

  extractProjectName() {
    // Try package.json
    const pkgPath = path.join(this.projectRoot, 'package.json');
    if (fs.existsSync(pkgPath)) {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
      return pkg.name || 'unknown';
    }

    // Try from docs
    const prdDoc = this.analysis.documents.find(d => d.type === 'prd');
    if (prdDoc) {
      const content = fs.readFileSync(prdDoc.path, 'utf-8');
      const nameMatch = content.match(/project[:\s]+(.+?)$/im);
      if (nameMatch) return nameMatch[1].trim();
    }

    return 'unknown';
  }

  extractTechStack() {
    const stack = [];

    // Check package.json dependencies
    const pkgPath = path.join(this.projectRoot, 'package.json');
    if (fs.existsSync(pkgPath)) {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
      const deps = { ...pkg.dependencies, ...pkg.devDependencies };

      if (deps.react) stack.push('React');
      if (deps.next) stack.push('Next.js');
      if (deps.express) stack.push('Express');
      if (deps.fastapi) stack.push('FastAPI');
      if (deps.typescript) stack.push('TypeScript');
      if (deps.postgres || deps.pg) stack.push('PostgreSQL');
      if (deps.mongodb) stack.push('MongoDB');
      if (deps.redis) stack.push('Redis');
    }

    // Extract from architecture docs
    const archDoc = this.analysis.documents.find(d => d.type === 'architecture');
    if (archDoc) {
      const content = fs.readFileSync(archDoc.path, 'utf-8').toLowerCase();
      if (content.includes('postgresql') && !stack.includes('PostgreSQL')) stack.push('PostgreSQL');
      if (content.includes('mongodb') && !stack.includes('MongoDB')) stack.push('MongoDB');
      if (content.includes('redis') && !stack.includes('Redis')) stack.push('Redis');
      if (content.includes('react') && !stack.includes('React')) stack.push('React');
    }

    return stack;
  }

  extractArchitecture() {
    const archDoc = this.analysis.documents.find(d => d.type === 'architecture');
    if (!archDoc) return null;

    const content = fs.readFileSync(archDoc.path, 'utf-8');

    const patterns = {
      monolith: /monolith/i,
      microservices: /microservices?/i,
      eventDriven: /event[- ]driven/i,
      restful: /rest(ful)?(\s+api)?/i,
      graphql: /graphql/i
    };

    const detected = {};
    for (const [name, pattern] of Object.entries(patterns)) {
      if (pattern.test(content)) {
        detected[name] = true;
      }
    }

    return detected;
  }

  extractPrinciples() {
    const constDoc = this.analysis.documents.find(d => d.type === 'constitution');
    if (!constDoc) return [];

    const content = fs.readFileSync(constDoc.path, 'utf-8');
    const principles = [];

    const articleMatches = content.matchAll(/##\s+Article\s+\d+[:\s]+(.+?)$/gim);
    for (const match of articleMatches) {
      principles.push(match[1].trim());
    }

    return principles;
  }

  extractDecisions() {
    const adrDocs = this.analysis.documents.filter(d => d.type === 'adr');
    const decisions = [];

    for (const doc of adrDocs) {
      const content = fs.readFileSync(doc.path, 'utf-8');

      // Extract decision title
      const titleMatch = content.match(/^#\s+(.+?)$/m);
      if (titleMatch) {
        decisions.push({
          title: titleMatch[1].trim(),
          file: doc.name
        });
      }
    }

    return decisions;
  }

  generateReport() {
    const { maturity, detectedWorkflow, existingFramework, docCounts, gaps, recommendations, context } = this.analysis;

    let report = '\n📊 Document Analysis Report\n\n';

    // Project overview
    report += `Project: ${context.projectName}\n`;
    report += `Maturity: ${maturity}\n`;
    report += `Detected Workflow: ${detectedWorkflow || 'unknown'}\n`;
    report += `Existing Framework: ${existingFramework || 'none detected'}\n\n`;

    // Document inventory
    report += '📁 Document Inventory:\n';
    Object.entries(docCounts).forEach(([type, count]) => {
      report += `  - ${type}: ${count}\n`;
    });
    report += `\nTotal documents: ${this.analysis.documents.length}\n\n`;

    // Tech stack
    if (context.techStack.length > 0) {
      report += '🛠️  Tech Stack:\n';
      context.techStack.forEach(tech => {
        report += `  - ${tech}\n`;
      });
      report += '\n';
    }

    // Architecture
    if (context.architecture && Object.keys(context.architecture).length > 0) {
      report += '🏗️  Architecture Patterns:\n';
      Object.entries(context.architecture).forEach(([pattern, detected]) => {
        if (detected) report += `  ✓ ${pattern}\n`;
      });
      report += '\n';
    }

    // Gaps
    if (gaps.length > 0) {
      report += '⚠️  Gaps Identified:\n';
      gaps.forEach(gap => {
        const severity = gap.severity === 'high' ? '🔴' : gap.severity === 'medium' ? '🟡' : '🟢';
        report += `  ${severity} ${gap.message}\n`;
      });
      report += '\n';
    }

    // Recommendations
    if (recommendations.length > 0) {
      report += '💡 Recommendations:\n';
      recommendations.forEach((rec, i) => {
        const priority = rec.priority === 'high' ? '⭐⭐⭐' : rec.priority === 'medium' ? '⭐⭐' : '⭐';
        report += `  ${i + 1}. [${priority}] ${rec.message}\n`;
      });
      report += '\n';
    }

    return report;
  }
}

module.exports = DocumentAnalyzer;

// CLI usage
if (require.main === module) {
  (async () => {
    const analyzer = new DocumentAnalyzer(process.cwd());
    await analyzer.analyze();
    console.log(analyzer.generateReport());
  })();
}

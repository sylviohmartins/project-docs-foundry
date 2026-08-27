import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const mode = process.argv[2] ?? "template";
const allowedModes = new Set(["template", "golden", "generated"]);
if (!allowedModes.has(mode)) {
  console.error(`Unknown validation mode: ${mode}`);
  process.exit(1);
}

const failures = [];
const notes = [];
const rel = (p) => path.relative(root, p).replaceAll(path.sep, "/");
const exists = (p) => fs.existsSync(path.join(root, p));
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

function fail(message) {
  failures.push(message);
}

function requireFiles(files) {
  for (const file of files) if (!exists(file)) fail(`Missing required file: ${file}`);
}

function walk(dir, callback) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".source", ".git", ".foundry-work"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, callback);
    else callback(full);
  }
}

function collectMdx(contentDir) {
  const files = [];
  walk(contentDir, (full) => {
    if (full.endsWith(".mdx")) files.push(full);
  });
  return files;
}

function slugForFile(contentDir, file) {
  const relative = path.relative(contentDir, file).replaceAll(path.sep, "/").replace(/\.mdx$/, "");
  if (relative === "index") return "/docs";
  if (relative.endsWith("/index")) return `/docs/${relative.slice(0, -6)}`;
  return `/docs/${relative}`;
}

function validateFrontmatter(files) {
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const match = text.match(/^---\n([\s\S]*?)\n---/);
    if (!match) {
      fail(`${rel(file)}: missing frontmatter`);
      continue;
    }
    if (!/^title:\s*.+$/m.test(match[1])) fail(`${rel(file)}: frontmatter missing title`);
    if (!/^description:\s*.+$/m.test(match[1])) fail(`${rel(file)}: frontmatter missing description`);
  }
}

function validateMeta(contentDir) {
  walk(contentDir, (full) => {
    if (path.basename(full) !== "meta.json") return;
    let meta;
    try {
      meta = JSON.parse(fs.readFileSync(full, "utf8"));
    } catch (error) {
      fail(`${rel(full)}: invalid JSON (${error.message})`);
      return;
    }
    if (!Array.isArray(meta.pages)) {
      fail(`${rel(full)}: expected a pages array`);
      return;
    }
    const dir = path.dirname(full);
    for (const page of meta.pages) {
      if (typeof page !== "string" || !page.trim()) {
        fail(`${rel(full)}: invalid page entry ${JSON.stringify(page)}`);
        continue;
      }
      const mdx = path.join(dir, `${page}.mdx`);
      const nested = path.join(dir, page);
      if (!fs.existsSync(mdx) && !fs.existsSync(nested)) {
        fail(`${rel(full)}: page '${page}' does not resolve to ${rel(mdx)} or directory ${rel(nested)}`);
      }
    }
  });
}

function validateInternalLinks(contentDir, files) {
  const slugs = new Set(files.map((file) => slugForFile(contentDir, file)));
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const regex = /\]\((\/docs(?:\/[A-Za-z0-9._~\-/]+)?)(?:#[^)]+)?\)/g;
    for (const match of text.matchAll(regex)) {
      const target = match[1].replace(/\/$/, "") || "/docs";
      if (!slugs.has(target)) fail(`${rel(file)}: unresolved internal docs link ${match[1]}`);
    }
  }
}

function validateContentTree(contentPath, options = {}) {
  const contentDir = path.join(root, contentPath);
  if (!fs.existsSync(contentDir)) {
    fail(`Missing content directory: ${contentPath}`);
    return [];
  }
  const files = collectMdx(contentDir);
  if (files.length === 0) fail(`${contentPath}: no MDX pages found`);
  validateFrontmatter(files);
  validateMeta(contentDir);
  validateInternalLinks(contentDir, files);
  if (options.minPages && files.length < options.minPages) {
    fail(`${contentPath}: expected at least ${options.minPages} MDX pages, found ${files.length}`);
  }
  return files;
}

const coreRequired = [
  "app/layout.tsx",
  "app/docs/[[...slug]]/page.tsx",
  "content/docs/index.mdx",
  "content/docs/meta.json",
  "src/config.ts",
  "src/mdx-components.tsx",
  "src/docs/components/docs-layout.tsx",
  "src/docs/components/docs-header.tsx",
  "src/docs/components/docs-sidebar.tsx",
  "golden-reference/README.md",
  "golden-reference/project-facts.md",
  "golden-reference/content/docs/meta.json",
  ".agents/skills/project-docs-foundry/SKILL.md",
  ".agents/skills/project-docs-foundry/references/operating-model.md",
  ".agents/skills/project-docs-foundry/references/project-analysis.md",
  ".agents/skills/project-docs-foundry/references/stack-discovery.md",
  ".agents/skills/project-docs-foundry/references/site-blueprints.md",
  ".agents/skills/project-docs-foundry/references/project-type-playbook.md",
  ".agents/skills/project-docs-foundry/references/execution-artifacts.md",
  ".agents/skills/project-docs-foundry/references/information-architecture.md",
  ".agents/skills/project-docs-foundry/references/content-templates.md",
  ".agents/skills/project-docs-foundry/references/page-quality-standard.md",
  ".agents/skills/project-docs-foundry/references/golden-reference-guide.md",
  ".agents/skills/project-docs-foundry/references/validation-checklist.md",
  ".agents/skills/project-docs-foundry/references/reader-maturity-review.md",
  ".agents/prompts/generate-project-docs-foundry.md",
  "AGENTS.md",
  "README.md",
];
requireFiles(coreRequired);

if (mode === "template") {
  const agentInstructions = exists("AGENTS.md") ? read("AGENTS.md") : "";
  const skill = exists(".agents/skills/project-docs-foundry/SKILL.md") ? read(".agents/skills/project-docs-foundry/SKILL.md") : "";
  const maturityReview = exists(".agents/skills/project-docs-foundry/references/reader-maturity-review.md") ? read(".agents/skills/project-docs-foundry/references/reader-maturity-review.md") : "";
  const validationChecklist = exists(".agents/skills/project-docs-foundry/references/validation-checklist.md") ? read(".agents/skills/project-docs-foundry/references/validation-checklist.md") : "";
  const prompt = exists(".agents/prompts/generate-project-docs-foundry.md") ? read(".agents/prompts/generate-project-docs-foundry.md") : "";
  const readinessRequirements = [
    ["AGENTS phased workflow", agentInstructions, "Phase 1"],
    ["AGENTS golden-reference boundary", agentInstructions, "Golden-reference rule"],
    ["skill Estagiário review", skill, "Estagiário test"],
    ["skill Trainee review", skill, "Trainee test"],
    ["skill Júnior review", skill, "Júnior test"],
    ["skill Pleno review", skill, "Pleno test"],
    ["skill Sênior review", skill, "Sênior test"],
    ["skill Especialista review", skill, "Especialista test"],
    ["maturity review six-level order", maturityReview, "Estagiário → Trainee → Júnior → Pleno → Sênior → Especialista"],
    ["maturity review Trainee", maturityReview, "## Trainee"],
    ["maturity review Pleno", maturityReview, "## Pleno"],
    ["validation checklist Trainee", validationChecklist, "### Trainee"],
    ["validation checklist Pleno", validationChecklist, "### Pleno"],
    ["prompt six-level review", prompt, "Estagiário, Trainee, Júnior, Pleno, Sênior, and Especialista"],
    ["prompt generated-content gate", prompt, "validate:generated"],
    ["prompt golden-reference use", prompt, "golden-reference/README.md"],
  ];
  for (const [label, text, term] of readinessRequirements) {
    if (!text.includes(term)) fail(`Agent-readiness requirement missing: ${label}`);
  }
}

const forbiddenBaseTerms = ["starter-react-lib", "nicobelle.dev", "@nicobelle/"];
const textExtensions = new Set([".ts", ".tsx", ".js", ".mjs", ".json", ".md", ".mdx", ".css"]);
walk(root, (full) => {
  if (rel(full) === "scripts/validate.mjs") return;
  if (!textExtensions.has(path.extname(full))) return;
  const text = fs.readFileSync(full, "utf8");
  for (const term of forbiddenBaseTerms) {
    if (text.includes(term)) fail(`${rel(full)}: residual reference to base project term '${term}'`);
  }
});

const activeFiles = validateContentTree("content/docs");
const goldenFiles = validateContentTree("golden-reference/content/docs", { minPages: 12 });

if (mode === "golden" || mode === "template") {
  const goldenText = goldenFiles.map((file) => fs.readFileSync(file, "utf8")).join("\n");
  const requiredPatterns = [
    ["Mermaid diagram", /<Mermaid|```mermaid/],
    ["Callout", /<Callout/],
    ["Steps", /<Steps>/],
    ["Tabs", /<Tabs defaultValue=/],
    ["reference table", /^\|.+\|$/m],
    ["code block", /```(?:bash|json|dotenv)/],
    ["troubleshooting symptom", /\*\*Symptom:\*\*/],
  ];
  for (const [label, pattern] of requiredPatterns) {
    if (!pattern.test(goldenText)) fail(`Golden reference does not demonstrate required pattern: ${label}`);
  }

  const goldenReadme = exists("golden-reference/README.md") ? read("golden-reference/README.md") : "";
  if (!/fictional/i.test(goldenReadme) || !/not evidence/i.test(goldenReadme)) {
    fail("golden-reference/README.md must clearly state that the example is fictional and not target evidence");
  }
}

if (mode === "generated") {
  const config = exists("src/config.ts") ? read("src/config.ts") : "";
  const activeText = activeFiles.map((file) => fs.readFileSync(file, "utf8")).join("\n");
  const generatedForbidden = [
    ["starter project identity", "Project Docs Foundry"],
    ["starter canonical URL", "https://example.com"],
    ["starter page instruction", "Replace this starter content"],
    ["golden project name", "Orbit Tasks API"],
    ["golden database name", "orbit_tasks"],
    ["golden example id", "task_123"],
  ];
  for (const [label, term] of generatedForbidden) {
    if (config.includes(term) || activeText.includes(term)) fail(`Generated docs still contain ${label}: '${term}'`);
  }

  if (activeFiles.length === 1 && /Analyze the target repository first/i.test(activeText)) {
    fail("Generated docs still appear to be the untouched starter page");
  }
}

if (failures.length) {
  console.error(`Project Docs Foundry ${mode} validation failed:\n` + failures.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}

notes.push(`active pages: ${activeFiles.length}`);
notes.push(`golden pages: ${goldenFiles.length}`);
console.log(`Project Docs Foundry ${mode} validation passed (${notes.join(", ")}).`);

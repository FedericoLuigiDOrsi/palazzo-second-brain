import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export interface Skill {
  name: string;
  description: string;
  version?: string;
  filePath?: string;
}

export function parseSkillsList(dir: string): Skill[] {
  if (!fs.existsSync(dir)) return [];
  const skills: Skill[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const skillMd = path.join(dir, entry.name, 'SKILL.md');
    if (!fs.existsSync(skillMd)) continue;
    let fm: Record<string, unknown>;
    try {
      fm = matter(fs.readFileSync(skillMd, 'utf-8')).data;
    } catch {
      continue; // skip skills with malformed YAML frontmatter
    }
    if (!fm.name || !fm.description) continue;
    skills.push({
      name: String(fm.name),
      description: String(fm.description).trim(),
      version: fm.version ? String(fm.version) : undefined,
      filePath: skillMd,
    });
  }
  return skills.sort((a, b) => a.name.localeCompare(b.name));
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function generateSkillsHtml(skills: Skill[]): string {
  const rows = skills.length === 0
    ? '<p class="empty">No skills found.</p>'
    : skills.map(s => `
      <article class="skill">
        <header>
          <h3>${escapeHtml(s.name)}</h3>
          ${s.version ? `<span class="version">v${escapeHtml(s.version)}</span>` : ''}
        </header>
        <p>${escapeHtml(s.description)}</p>
      </article>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Studio — Skill Catalog</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="page-header">
    <h1>Studio — Skill Catalog</h1>
    <p>${skills.length} skill canoniche</p>
    <nav><a href="index.html">← back</a></nav>
  </header>
  <main class="skills-grid">${rows}</main>
  <footer><p>Generated ${new Date().toISOString().slice(0, 10)} · Internal use only</p></footer>
</body>
</html>`;
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const sourceDir = process.argv[2] ?? '.claude/skills';
  const outDir = process.argv[3] ?? 'showcase/dist';
  fs.mkdirSync(outDir, { recursive: true });

  const skills = parseSkillsList(sourceDir);
  fs.writeFileSync(path.join(outDir, 'skills.html'), generateSkillsHtml(skills), 'utf-8');

  // Copy all static files from showcase/src/
  const srcDir = 'showcase/src';
  if (fs.existsSync(srcDir)) {
    for (const f of fs.readdirSync(srcDir)) {
      fs.copyFileSync(path.join(srcDir, f), path.join(outDir, f));
    }
  }
  console.log(`Generated showcase/dist/ with ${skills.length} skills`);
}

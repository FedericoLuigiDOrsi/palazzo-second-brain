import fs from 'node:fs';
import path from 'node:path';

interface Chapter { number: string; slug: string; title: string; }

function listChapters(repoRoot: string): Chapter[] {
  const entries = fs.readdirSync(repoRoot, { withFileTypes: true });
  const chapters: Chapter[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const match = entry.name.match(/^(\d{2})_(.+)$/);
    if (!match) continue;
    chapters.push({ number: match[1], slug: entry.name, title: match[2].replace(/_/g, ' ') });
  }
  return chapters.sort((a, b) => a.number.localeCompare(b.number));
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const repoRoot = process.argv[2] ?? '.';
  const chapters = listChapters(repoRoot);
  const lines = ['# Framework — Chapter Index', '', ...chapters.map(c => `- [${c.number} — ${c.title}](./${c.slug}/)`), '', `_Generated ${new Date().toISOString().slice(0, 10)}_`];
  const outPath = path.join(repoRoot, 'INDEX.md');
  fs.writeFileSync(outPath, lines.join('\n'), 'utf-8');
  console.log(`Generated ${outPath} with ${chapters.length} chapters`);
}

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  path: string;
}

export interface DirectoryResult {
  total: number;
  valid: number;
  invalid: number;
  results: ValidationResult[];
}

const SEMVER_REGEX = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?(\+[0-9A-Za-z.-]+)?$/;
const KEBAB_REGEX = /^[a-z][a-z0-9-]*[a-z0-9]$/;
const MIN_DESCRIPTION_CHARS = 50;

export function validateSkill(skillMdPath: string): ValidationResult {
  const errors: string[] = [];

  if (!fs.existsSync(skillMdPath)) {
    return { valid: false, errors: [`File not found: ${skillMdPath}`], path: skillMdPath };
  }

  const content = fs.readFileSync(skillMdPath, 'utf-8');
  const parsed = matter(content);
  const fm = parsed.data;

  if (!fm.name || typeof fm.name !== 'string') {
    errors.push('Missing required field: name');
  } else if (!KEBAB_REGEX.test(fm.name)) {
    errors.push(`Field "name" must be kebab-case (got: ${fm.name})`);
  }

  if (!fm.description || typeof fm.description !== 'string') {
    errors.push('Missing required field: description');
  } else if (fm.description.length < MIN_DESCRIPTION_CHARS) {
    errors.push(`Field "description" too short (${fm.description.length} chars, need >=${MIN_DESCRIPTION_CHARS})`);
  }

  if (fm.version !== undefined) {
    if (typeof fm.version !== 'string' || !SEMVER_REGEX.test(fm.version)) {
      errors.push(`Field "version" must be semver (got: ${fm.version})`);
    }
  }

  return { valid: errors.length === 0, errors, path: skillMdPath };
}

export function validateSkillsDirectory(dir: string): DirectoryResult {
  const results: ValidationResult[] = [];

  if (!fs.existsSync(dir)) {
    return { total: 0, valid: 0, invalid: 0, results: [] };
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const skillMd = path.join(dir, entry.name, 'SKILL.md');
    if (fs.existsSync(skillMd)) {
      results.push(validateSkill(skillMd));
    }
  }

  const valid = results.filter(r => r.valid).length;
  return { total: results.length, valid, invalid: results.length - valid, results };
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const targetDir = process.argv[2] ?? '.claude/skills';
  const result = validateSkillsDirectory(targetDir);
  console.log(`Validated ${result.total} skills in ${targetDir}`);
  console.log(`  Valid:   ${result.valid}`);
  console.log(`  Invalid: ${result.invalid}`);
  if (result.invalid > 0) {
    for (const r of result.results.filter(r => !r.valid)) {
      console.log(`\n  ${r.path}`);
      for (const e of r.errors) console.log(`    - ${e}`);
    }
    process.exit(1);
  }
  process.exit(0);
}

import { describe, it, expect } from 'vitest';
import { validateSkill, validateSkillsDirectory } from '../scripts/validate-frontmatter.js';

describe('validateSkill', () => {
  it('accepts a valid skill', () => {
    const result = validateSkill('tests/fixtures/valid-skill/SKILL.md');
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('rejects a skill missing name field', () => {
    const result = validateSkill('tests/fixtures/missing-name/SKILL.md');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Missing required field: name');
  });

  it('rejects a skill missing description field', () => {
    const result = validateSkill('tests/fixtures/missing-description/SKILL.md');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Missing required field: description');
  });

  it('rejects a skill with invalid semver version', () => {
    const result = validateSkill('tests/fixtures/invalid-version/SKILL.md');
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('version'))).toBe(true);
  });
});

describe('validateSkillsDirectory', () => {
  it('returns aggregated results for directory', () => {
    const result = validateSkillsDirectory('tests/fixtures');
    expect(result.total).toBeGreaterThanOrEqual(4);
    expect(result.invalid).toBeGreaterThanOrEqual(3);
  });
});

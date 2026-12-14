import { describe, it, expect } from 'vitest';
import { parseSkillsList, generateSkillsHtml } from '../scripts/gen-skills-html.js';

describe('parseSkillsList', () => {
  it('returns skill objects from valid fixtures', () => {
    const skills = parseSkillsList('tests/fixtures');
    const valid = skills.find(s => s.name === 'valid-skill');
    expect(valid).toBeDefined();
    expect(valid?.description).toBeTruthy();
    expect(valid?.version).toBe('1.0.0');
  });

  it('skips skills without a name in frontmatter', () => {
    const skills = parseSkillsList('tests/fixtures');
    expect(skills.every(s => typeof s.name === 'string')).toBe(true);
  });
});

describe('generateSkillsHtml', () => {
  it('produces HTML containing all skill names', () => {
    const skills = [
      { name: 'skill-a', description: 'first skill', version: '1.0.0' },
      { name: 'skill-b', description: 'second skill', version: '2.1.0' },
    ];
    const html = generateSkillsHtml(skills);
    expect(html).toContain('<html');
    expect(html).toContain('skill-a');
    expect(html).toContain('skill-b');
    expect(html).toContain('1.0.0');
  });

  it('escapes HTML in descriptions', () => {
    const skills = [{ name: 'evil', description: '<script>alert(1)</script>', version: '1.0.0' }];
    const html = generateSkillsHtml(skills);
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('handles empty skills list with empty-state message', () => {
    const html = generateSkillsHtml([]);
    expect(html).toContain('<html');
    expect(html).toContain('No skills');
  });
});

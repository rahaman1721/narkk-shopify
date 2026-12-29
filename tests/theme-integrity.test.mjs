import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const themeRoot = path.resolve(import.meta.dirname, '..', 'theme');

function parseThemeJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '');
  return JSON.parse(raw);
}

describe('NARKK Shopify Online Store 2.0 Theme Integrity', () => {
  it('validates settings_schema.json color defaults and required theme_info block', () => {
    const schema = parseThemeJson(path.join(themeRoot, 'config', 'settings_schema.json'));
    assert.ok(Array.isArray(schema));
    const info = schema.find((s) => s.name === 'theme_info');
    assert.ok(info && info.theme_name === 'NARKK Theme');

    for (const group of schema) {
      for (const setting of group.settings ?? []) {
        if (setting.type === 'color' && setting.default) {
          assert.match(setting.default, /^#[0-9A-Fa-f]{6}$/, `Invalid color default in ${setting.id}`);
        }
      }
    }
  });

  it('validates all config, locale, and template JSON manifests plus referenced section files', () => {
    parseThemeJson(path.join(themeRoot, 'config', 'settings_data.json'));
    parseThemeJson(path.join(themeRoot, 'locales', 'en.default.json'));

    const templatesDir = path.join(themeRoot, 'templates');
    const templateFiles = fs.readdirSync(templatesDir).filter((f) => f.endsWith('.json'));
    assert.ok(templateFiles.length >= 10);

    for (const file of templateFiles) {
      const tpl = parseThemeJson(path.join(templatesDir, file));
      for (const sectionDef of Object.values(tpl.sections ?? {})) {
        if (sectionDef && typeof sectionDef.type === 'string') {
          const sectionPath = path.join(themeRoot, 'sections', `${sectionDef.type}.liquid`);
          assert.ok(fs.existsSync(sectionPath), `Missing section ${sectionDef.type}.liquid referenced by ${file}`);
        }
      }
    }
  });
});

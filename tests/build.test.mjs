import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
test('production build emits an HTML entry and SPA fallback', () => {
  execFileSync('npm', ['run', 'build'], {stdio: 'inherit'});
  const html = readFileSync('build/index.html', 'utf8');
  assert.match(html, /id="root"/);
  const bundle = html.match(/src="(\/assets\/[^"]+\.js)"/);
  assert.ok(bundle);
  assert.ok(existsSync('build' + bundle[1]));
  assert.match(readFileSync('build/_redirects','utf8'), /\/\*\s+\/index\.html\s+200/);
});

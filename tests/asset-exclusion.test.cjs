'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
test('root static assets exclude repository internals', () => {
  const wrangler = JSON.parse(fs.readFileSync(path.join(root, 'wrangler.jsonc'), 'utf8'));
  assert.equal(wrangler.assets.directory, '.');
  const lines = fs.readFileSync(path.join(root, '.assetsignore'), 'utf8').split(/\r?\n/).map(x => x.trim()).filter(x => x && !x.startsWith('#'));
  for (const entry of ['.git/', '.github/', '.wrangler/', '.qa-dryrun/', 'premium-qa-screenshots/', 'tests/', 'node_modules/', 'wrangler.jsonc', '.assetsignore']) {
    assert.ok(lines.includes(entry), 'Missing exclusion: ' + entry);
  }
});
test('all seven canonical source HTML entrypoints remain present', () => {
  for (const name of ['index','about','products','quality','business','dealer','contact']) {
    assert.ok(fs.existsSync(path.join(root, name + '.html')), name + '.html missing');
  }
});

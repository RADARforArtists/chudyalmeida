import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const artistPage = readFileSync('src/pages/Artist.jsx', 'utf8');
const menu = readFileSync('src/components/EpkMenu.jsx', 'utf8');
const homePage = readFileSync('src/pages/Home.jsx', 'utf8');
const buildScript = readFileSync('scripts/build-epk.mjs', 'utf8');

test('artist profile exposes one reusable EPK menu with PDF, HTML, and new-page actions', () => {
  assert.equal((artistPage.match(/<EpkMenu/g) ?? []).length, 3);
  assert.match(menu, /chudy-almeida-epk\.pdf/);
  assert.match(menu, /chudy-almeida-epk\.html/);
  assert.match(menu, /target="_blank"/);
  assert.match(menu, /download/);
});

test('EPK generator writes the public standalone HTML alongside the PDF', () => {
  assert.match(buildScript, /public\/downloads\/chudy-almeida-epk\.html/);
  assert.equal(existsSync('public/downloads/chudy-almeida-epk.html'), true);
  assert.match(readFileSync('public/downloads/chudy-almeida-epk.html', 'utf8'), /^<!doctype html>/);
  assert.equal(existsSync('public/downloads/chudy-almeida-epk.pdf'), true);
});

test('home release hint carries text without the overlapping arrow icon', () => {
  const hint = homePage.match(/<Link id="hint"[\s\S]*?<\/Link>/)?.[0] ?? '';
  assert.match(hint, /featured\.title\.toUpperCase\(\)/);
  assert.match(hint, /featured\.kind === 'EP'/);
  assert.doesNotMatch(hint, /<ArrowIcon/);
});

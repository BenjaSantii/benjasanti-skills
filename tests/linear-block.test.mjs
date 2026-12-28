import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { readBlock, writeBlock } = await import(
  pathToFileURL(path.join(repoRoot, 'skills', 'benjasanti-pm', 'scripts', 'linear-block.mjs')).href
);

const linearFormatted = [
  'Texto del usuario.',
  '',
  '<!-- turboshop-dev-loop:plan:start -->',
  '',
  '## Plan',
  '',
  '* LOG-665 Puntos de salida.',
  '  <!-- turboshop-dev-loop:plan:end -->',
  '',
  '<!-- turboshop-dev-loop:pm:start -->',
  '',
  '**Estado.** viejo',
  '',
  '<!-- turboshop-dev-loop:pm:end -->',
  '',
  'Texto final del usuario.',
].join('\n');

test('reads a block even when Linear indents its end marker into a list item', () => {
  assert.equal(readBlock(linearFormatted, 'plan'), '## Plan\n\n* LOG-665 Puntos de salida.');
});

test('replaces only the named block and keeps the user text around it', () => {
  const updated = writeBlock(linearFormatted, 'pm', '**Estado.** nuevo');
  assert.equal(readBlock(updated, 'pm'), '**Estado.** nuevo');
  assert.equal(readBlock(updated, 'plan'), '## Plan\n\n* LOG-665 Puntos de salida.');
  assert.ok(updated.startsWith('Texto del usuario.'));
  assert.ok(updated.trimEnd().endsWith('Texto final del usuario.'));
  assert.equal(writeBlock(updated, 'pm', '**Estado.** nuevo'), updated);
});

test('appends a missing block after the user text', () => {
  const updated = writeBlock('Descripción.', 'pm', '**Estado.** inicial');
  assert.equal(updated, 'Descripción.\n\n<!-- turboshop-dev-loop:pm:start -->\n\n**Estado.** inicial\n\n<!-- turboshop-dev-loop:pm:end -->\n');
});

test('refuses to write over broken markers', () => {
  const broken = '<!-- turboshop-dev-loop:pm:start -->\nA\n<!-- turboshop-dev-loop:pm:start -->\nB\n<!-- turboshop-dev-loop:pm:end -->';
  assert.throws(() => writeBlock(broken, 'pm', 'C'), /markers are broken/);
});

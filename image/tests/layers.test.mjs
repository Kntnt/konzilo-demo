// A folder made again in the container's own layer.

import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, test } from 'node:test';

import { intoOwnLayer, RENAMED } from '../runtime/layers.mjs';

describe('the container\'s own layer', () => {
  test('makes a folder again in its place with what it held and its times, and leaves nothing beside it', () => {
    const root = mkdtempSync(join(tmpdir(), 'konzilo-demo-layers-'));
    try {
      const folder = join(root, '.astro');
      mkdirSync(join(folder, 'assets'), { recursive: true });
      writeFileSync(join(folder, 'assets', 'a.webp'), 'picture');
      writeFileSync(join(folder, 'data-store.json'), '{}');
      const then = new Date('2026-11-30T12:00:00Z');
      utimesSync(join(folder, 'data-store.json'), then, then);
      intoOwnLayer(folder);
      assert.deepEqual(readdirSync(root), ['.astro']);
      assert.equal(readFileSync(join(folder, 'assets', 'a.webp'), 'utf8'), 'picture');
      assert.equal(statSync(join(folder, 'data-store.json')).mtimeMs, then.getTime());
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test('passes over a folder that is not there', () => {
    assert.doesNotThrow(() => intoOwnLayer(join(tmpdir(), `konzilo-demo-none-${process.pid}`)));
    assert.deepEqual(RENAMED, ['/builder-work/site/node_modules/.astro']);
  });
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

test('B4: js/synthesis/index.js and per-grade chunks match js/synthesis-content.js 1-to-1', () => {
  const srcBox = { window: { KL: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/synthesis-content.js'), 'utf8'), srcBox);
  const canonical = srcBox.window.KL.synthesisContent;

  const idxBox = { window: { KL: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/synthesis/index.js'), 'utf8'), idxBox);
  const index = idxBox.window.KL.synthesisIndexData;

  assert.equal(index.length, canonical.length, 'index entry count must match canonical synthesis-content.js');
  const idxById = new Map(index.map(e => [e.id, e]));
  for (const d of canonical) {
    const m = idxById.get(d.id);
    assert.ok(m, 'missing index entry for ' + d.id);
    assert.equal(m.grade, d.grade);
    assert.equal(m.course, d.course);
    assert.equal(m.home || null, d.home || null);
  }

  // Load all grade chunks via registerSynthesis and compare every diagram
  const registered = [];
  const grades = [...new Set(canonical.map(d => d.grade))].sort((a, b) => a - b);
  for (const g of grades) {
    const chunkPath = path.join(ROOT, 'js/synthesis/g' + g + '.js');
    assert.ok(fs.existsSync(chunkPath), 'missing chunk ' + chunkPath);
    const chunkBox = {
      window: {
        KL: {
          registerSynthesis(items) { registered.push(...items); }
        }
      }
    };
    vm.runInNewContext(fs.readFileSync(chunkPath, 'utf8'), chunkBox);
  }
  assert.equal(registered.length, canonical.length, 'sum of grade chunks must match canonical count');
  const regIds = new Set(registered.map(d => d.id));
  for (const d of canonical) assert.ok(regIds.has(d.id), 'missing diagram ' + d.id + ' in grade chunks');

  // Index must be substantially smaller than canonical 3 MB file
  const srcBytes = fs.statSync(path.join(ROOT, 'js/synthesis-content.js')).size;
  const idxBytes = fs.statSync(path.join(ROOT, 'js/synthesis/index.js')).size;
  assert.ok(idxBytes < srcBytes * 0.15, `index (${idxBytes} B) should be <15% of canonical (${srcBytes} B)`);
});

test('B4: KL.loader.ensureSynthesis loads only the requested grade chunk', async () => {
  const seen = [];
  const win = {
    KL: {
      synthesisIndexData: [
        { id: 's57', grade: 3, course: 'cross' },
        { id: 's73', grade: 7, course: 'cross' }
      ],
      synthesisContent: []
    },
    location: { search: '' },
    document: {
      head: {
        appendChild(el) {
          seen.push(el.src);
          setImmediate(() => el.onload && el.onload());
        }
      },
      createElement() { return {}; }
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/loader.js'), 'utf8'), { window: win, document: win.document, Promise, setTimeout });
  await win.KL.loader.ensureSynthesis('s73');
  assert.deepEqual(seen, ['js/synthesis/g7.js']);
  await win.KL.loader.ensureSynthesis(3);
  assert.deepEqual(seen, ['js/synthesis/g7.js', 'js/synthesis/g3.js']);
});

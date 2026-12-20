/* [Opus] Pictures inside lesson SVGs (<image href="img/ai|commons/<lesson>/<name>.jpg">):
 * every one is a local JPG that exists, is small, is served by serve-learning.py, belongs to its own lesson,
 * and is listed in the folder's CREDITS.md. Run: node --test tests/lesson-images.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: true });

function svgs(o, out) {
  if (typeof o === 'string') { if (o.indexOf('<svg') === 0) out.push(o); }
  else if (o && typeof o === 'object') Object.keys(o).forEach((k) => svgs(o[k], out));
  return out;
}
const uses = [];
KL.nodeOrder.forEach((id) => {
  assert.ok(KL.lessons[id], 'missing loaded lesson for manifest node ' + id);
  svgs(KL.lessons[id], []).forEach((svg) => {
    (svg.match(/<image\b[^>]*>/g) || []).forEach((tag) => uses.push({ id, tag, href: (/href="([^"]*)"/.exec(tag) || [])[1] }));
  });
});

test('every lesson picture is a plain local <image> tag of the allowed shape', () => {
  uses.forEach((u) => assert.match(u.tag, KL.validate.IMAGE, u.id + ': ' + u.tag));
});

test('every lesson picture lives in its own lesson folder, exists, is a JPEG and is small', () => {
  uses.forEach((u) => {
    assert.equal(u.href.split('/')[2], u.id, u.href + ' is used by ' + u.id);
    const file = path.join(ROOT, u.href);
    assert.ok(fs.existsSync(file), 'missing ' + u.href);
    const b = fs.readFileSync(file);
    assert.ok(b[0] === 0xff && b[1] === 0xd8, u.href + ' is not a JPEG');
    assert.ok(b.length < 60 * 1024, u.href + ' is ' + b.length + ' bytes (keep under 60 KB)');
  });
});

test('every lesson picture is listed in CREDITS.md and served by the hosted server', () => {
  const hrefs = [...new Set(uses.map((u) => u.href))];
  hrefs.forEach((h) => {
    const credits = fs.readFileSync(path.join(ROOT, h.split('/').slice(0, 2).join('/'), 'CREDITS.md'), 'utf8');
    assert.ok(credits.indexOf(h.split('/').slice(2).join('/')) >= 0, h + ' not in CREDITS.md');
  });
  if (!hrefs.length) return;
  const code = 'import importlib.util,sys,pathlib;s=importlib.util.spec_from_file_location("o",sys.argv[1]);o=importlib.util.module_from_spec(s);s.loader.exec_module(o);' +
    'r=pathlib.Path(sys.argv[2]);print("\\n".join(str(o.asset_path(r,"/"+h) is not None) for h in sys.argv[3:]))';
  const out = execFileSync('python3', ['-c', code, path.join(ROOT, 'serve-learning.py'), ROOT].concat(hrefs), { encoding: 'utf8' }).trim().split('\n');
  hrefs.forEach((h, i) => assert.equal(out[i], 'True', h + ' is not served'));
});

test('the validator still refuses outside or unsafe pictures', () => {
  const base = KL.lessons['s3-climate-zones'];
  const errs = (img) => {
    const l = JSON.parse(JSON.stringify(base));
    l.steps.hook.figure = { svg: '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">' + img + '</svg>', alt: base.steps.hook.figure.alt };
    return Array.from(KL.validate.lesson(l)).filter((e) => /external images/.test(e));
  };
  ['<image href="https://example.com/a.jpg"/>', '<image href="img/ai/x/../../a.jpg"/>', '<image href="img/ai/x/a.jpg" onload="x()"/>',
    '<image xlink:href="img/ai/x/a.jpg"/>', '<image href="img/ai/x/a.png"/>', '<image href="data:image/jpeg;base64,AAAA"/>'].forEach((t) => assert.equal(errs(t).length, 1, t));
  assert.deepEqual(errs('<image href="img/ai/x/a.jpg" x="1" y="2" width="3" height="4"/>'), []);
});

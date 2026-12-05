/* Every widget builds elements with KL.ui.h('tag.class.class', ...). When the spec is glued from a variable,
 * the variable must start with "." (or be empty): h('button' + 'wk-btn') asks the browser for a <buttonwk-btn>
 * element and createElement throws, so the whole row never shows (m8-functions-graphs predict buttons, PR #29). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./helpers');

test("h('tag' + spec): a spec glued from a variable starts with a dot", () => {
  const dir = path.join(ROOT, 'lessons');
  let seen = 0;
  const bad = [];
  fs.readdirSync(dir).forEach((id) => {
    ['widgets.js', 'lesson.js'].forEach((f) => {
      const file = path.join(dir, id, f);
      if (!fs.existsSync(file)) return;
      const src = fs.readFileSync(file, 'utf8');
      const re = /\bh\('([a-z][a-z0-9]*)'\s*\+\s*([A-Za-z_$][\w$]*)\b/g;
      let m;
      while ((m = re.exec(src))) {
        seen++;
        const name = m[2];
        const assigns = [...src.matchAll(new RegExp('\\b(?:var|let|const)\\s+' + name + '\\s*=\\s*\'([^\']*)\'', 'g'))].map((a) => a[1]);
        assigns.filter((v) => v && v[0] !== '.').forEach((v) => bad.push(id + '/' + f + ": h('" + m[1] + "' + " + name + ") with " + name + " = '" + v + "'"));
      }
    });
  });
  assert.deepEqual(bad, []);
  assert.ok(seen >= 1, 'the check found the glued specs it is meant to guard');
});

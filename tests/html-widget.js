/* Mounts a widget that redraws itself with container.innerHTML and binds btn.onclick, without a real DOM.
 * Only <button data-…> elements exist; press() clicks a button that is on screen right now, like a child would. */
'use strict';
const assert = require('node:assert/strict');

function mountHtmlWidget(widget) {
  const calls = [];
  let html = '', buttons = [];
  const host = {
    get innerHTML() { return html; },
    set innerHTML(s) {
      html = String(s);
      buttons = [...html.matchAll(/<button ([^>]*)>/g)].map((m) => {
        const attrs = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((a) => [a[1], a[2]]));
        return { onclick: null, getAttribute: (k) => (k in attrs ? attrs[k] : null) };
      });
    },
    querySelectorAll(sel) {
      const m = /^\[([\w-]+)\]$/.exec(sel);
      assert.ok(m, 'selector not supported by this test host: ' + sel);
      return buttons.filter((b) => b.getAttribute(m[1]) !== null);
    },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  };
  /* exactly what js/lesson-view.js supplies: done(taskId), and no onTask */
  widget(host, { props: {}, done: (id) => { calls.push(id); } });
  return {
    calls,
    press(attr, value, times) {
      for (let i = 0; i < (times || 1); i++) {
        const hit = buttons.filter((b) => b.getAttribute(attr) === String(value));
        assert.equal(hit.length, 1, `one button ${attr}="${value}"`);
        assert.equal(typeof hit[0].onclick, 'function', `${attr}="${value}" reacts to a click`);
        hit[0].onclick();
      }
      return this;
    }
  };
}

module.exports = { mountHtmlWidget };

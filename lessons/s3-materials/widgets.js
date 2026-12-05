/* [Qoder-dot9] s3-materials widgets: "s3-materials/material-box" — a box of six samples and four home tests.
 *
 * The child picks a test (bấm thử / soi / thả vào nước / chạm nước ấm), then a sample, then presses "Thử mẫu này".
 * The scene is drawn in a 400-wide card (labels size 22 and up, readable on a phone); the sentences live in HTML.
 * Nothing ticks by itself: ctx.done is called only inside the "Thử mẫu này" click handler.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['s3-materials/material-box'].model
 *   hard(item) -> 'hard' | 'soft'
 *   clears(item) -> boolean (light goes through)
 *   floats(item) -> boolean (floats in water)
 *   heatsFast(item) -> boolean (gets hot fast in warm water)
 *   run(item, test) -> { ok, res: Bi, why: Bi }
 *   tally(list) -> { float, sink }
 *   tasksDone(picked) -> ids of explore tasks the child has really completed
 *   at(item, x, y, opts) / scene(test, item, dropped) -> SVG markup for a 400-wide card
 * Samples are kitchen objects a seven- or eight-year-old can repeat at home. Simplification (said in the lesson's
 * "model" callout): one common sample per material, not every kind of that material — some plastics are clear.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#be123c', GREEN = '#15803d', AMBER = '#b45309';
  var WATER = '#bae6fd', TANK = '#e0f2fe';
  var H = 268, TOP = 66, SURF = 116, BOTTOM = 208, NAMEY = 240;
  var COLOR = {
    wood: { fill: '#c88a4a', line: '#8a5a24' }, plastic: { fill: '#f9a8d4', line: '#be185d' },
    metal: { fill: '#cbd5e1', line: '#475569' }, glass: { fill: '#7dd3fc', line: '#0369a1' },
    paper: { fill: '#f8fafc', line: '#94a3b8' }, rubber: { fill: '#f87171', line: '#b91c1c' }
  };
  var ITEMS = [
    { key: 'wood', name: { vi: 'Gỗ', en: 'Wood' }, sample: { vi: 'muỗng gỗ', en: 'wooden spoon' } },
    { key: 'plastic', name: { vi: 'Nhựa', en: 'Plastic' }, sample: { vi: 'nắp chai nhựa', en: 'plastic cap' } },
    { key: 'metal', name: { vi: 'Kim loại', en: 'Metal' }, sample: { vi: 'thìa inox', en: 'metal spoon' } },
    { key: 'glass', name: { vi: 'Thuỷ tinh', en: 'Glass' }, sample: { vi: 'viên bi kính', en: 'glass marble' } },
    { key: 'paper', name: { vi: 'Giấy', en: 'Paper' }, sample: { vi: 'mảnh giấy vở', en: 'paper sheet' } },
    { key: 'rubber', name: { vi: 'Cao su', en: 'Rubber' }, sample: { vi: 'quả bóng cao su', en: 'rubber ball' } }
  ];
  var TESTS = [
    { key: 'push', name: { vi: 'Bấm thử', en: 'Press it' } },
    { key: 'look', name: { vi: 'Soi ánh sáng', en: 'Light test' } },
    { key: 'drop', name: { vi: 'Thả vào nước', en: 'Water test' } },
    { key: 'warm', name: { vi: 'Nước ấm', en: 'Warm bath' } }
  ];
  var HARD = { wood: 'hard', plastic: 'hard', metal: 'hard', glass: 'hard', paper: 'soft', rubber: 'soft' };
  var CLEAR = { glass: true, wood: false, plastic: false, metal: false, paper: false, rubber: false };
  var FLOAT = { wood: true, plastic: true, paper: true, rubber: true, metal: false, glass: false };
  var FAST = { metal: true, wood: false, plastic: false, glass: false, paper: false, rubber: false };
  var RES = {
    push: {
      hard: { res: { vi: 'Cứng, bấm không lún', en: 'Hard: no dent' }, why: { vi: 'Gỗ, nhựa, kim loại, thuỷ tinh đều cứng.', en: 'Wood, plastic, metal and glass are all hard.' } },
      soft: { res: { vi: 'Mềm, bấm thì lún', en: 'Soft: it dents' }, why: { vi: 'Cao su bóp lún rồi bật lại.', en: 'Rubber dents under a finger and springs back.' } },
      bend: { res: { vi: 'Mềm, uốn cong được', en: 'Soft: it bends' }, why: { vi: 'Giấy mỏng, bấm thì cong, gập được.', en: 'Paper is thin: it bends and folds.' } }
    },
    look: {
      yes: { res: { vi: 'Nhìn xuyên qua được', en: 'You can see through it' }, why: { vi: 'Ánh sáng đi qua nên còn thấy chữ.', en: 'Light passes through, so the letter still shows.' } },
      no: { res: { vi: 'Không nhìn xuyên qua được', en: 'You cannot see through it' }, why: { vi: 'Ánh sáng bị chặn nên mất chữ.', en: 'Light is blocked, so the letter disappears.' } }
    },
    drop: {
      yes: { res: { vi: 'Nổi trên mặt nước', en: 'It floats on the water' }, why: { vi: 'Mẫu này nhẹ hơn nước cùng kích thước.', en: 'This sample is lighter than the same bulk of water.' } },
      no: { res: { vi: 'Chìm xuống đáy', en: 'It sinks to the bottom' }, why: { vi: 'Mẫu này nặng hơn nước cùng kích thước.', en: 'This sample is heavier than the same bulk of water.' } }
    },
    warm: {
      fast: { res: { vi: 'Ấm lên nhanh, dẫn nhiệt tốt', en: 'Warms fast: heat travels well' }, why: { vi: 'Kim loại đưa nhiệt đi nhanh nên tay thấy ấm.', en: 'Metal carries heat along quickly, so the hand feels it.' } },
      slow: { res: { vi: 'Chậm ấm, dẫn nhiệt kém', en: 'Stays cool: heat travels poorly' }, why: { vi: 'Nhiệt qua mẫu này chậm hơn qua thìa inox.', en: 'Heat moves through this sample more slowly than through the metal spoon.' } }
    }
  };
  var NEED = {
    push: [{ vi: 'muỗng gỗ', en: 'the wooden spoon' }, { vi: 'quả bóng cao su', en: 'the rubber ball' }],
    look: [{ vi: 'viên bi kính', en: 'the glass marble' }, { vi: 'muỗng gỗ', en: 'the wooden spoon' }],
    drop: [{ vi: 'cả sáu mẫu', en: 'all six samples' }],
    warm: [{ vi: 'thìa inox', en: 'the metal spoon' }, { vi: 'muỗng gỗ', en: 'the wooden spoon' }]
  };

  function byKey(key) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].key === key) return ITEMS[i]; return null; }
  function n1(v) { return +v.toFixed(1); }
  function lbl(x, y, vi, en, color, anchor) {
    return S.t(x, y, vi, en, { size: 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' });
  }

  /* ---------- shapes, drawn around (0, 0) then placed ---------- */
  function shapeSpoon(c) {
    return '<path d="M-9,-58 q0,-10 9,-10 q9,0 9,10 L9,4 Z" fill="' + c.fill + '" stroke="' + c.line + '" stroke-width="3"/>' +
      '<ellipse cx="0" cy="24" rx="21" ry="26" fill="' + c.fill + '" stroke="' + c.line + '" stroke-width="3"/>';
  }
  function shapeCap(c) {
    return '<rect x="-26" y="-16" width="52" height="26" rx="6" fill="' + c.fill + '" stroke="' + c.line + '" stroke-width="3"/>' +
      '<rect x="-30" y="8" width="60" height="13" rx="5" fill="' + c.fill + '" stroke="' + c.line + '" stroke-width="3"/>' +
      '<path d="M-18,-14 V6 M-6,-16 V6 M6,-16 V6 M18,-14 V6" stroke="' + c.line + '" stroke-width="2"/>';
  }
  function shapeMarble(c, r) {
    r = r || 30;
    return '<circle cx="0" cy="0" r="' + r + '" fill="' + c.fill + '" fill-opacity="0.45" stroke="' + c.line + '" stroke-width="3"/>' +
      '<path d="M' + n1(-r * 0.5) + ',' + n1(-r * 0.45) + ' a' + n1(r * 0.42) + ',' + n1(r * 0.26) + ' 0 0 1 ' + n1(r * 0.55) + ',-' + n1(r * 0.12) + '" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>';
  }
  function shapeSheet(c, w, h, bend) {
    return '<path d="M' + (-w / 2) + ',' + (-h / 2) + ' q' + (w / 2) + ',' + (bend ? -16 : -4) + ' ' + w + ',0 l0,' + h +
      ' q-' + (w / 2) + ',' + (bend ? 14 : 4) + ' -' + w + ',0 Z" fill="' + c.fill + '" stroke="' + c.line + '" stroke-width="3"/>' +
      '<path d="M' + (-w / 2 + 10) + ',' + n1(-h * 0.1) + ' h' + (w - 20) + ' M' + (-w / 2 + 10) + ',' + n1(h * 0.2) + ' h' + (w - 20) + '" stroke="' + MUTED + '" stroke-width="2"/>';
  }
  function shapeBall(c, r, squash) {
    var ry = squash ? r * 0.66 : r;
    return '<ellipse cx="0" cy="' + n1(r - ry) + '" rx="' + r + '" ry="' + n1(ry) + '" fill="' + c.fill + '" stroke="' + c.line + '" stroke-width="3"/>' +
      '<path d="M' + n1(-r * 0.45) + ',' + n1(r - ry - r * 0.3) + ' q' + n1(r * 0.5) + ',-' + n1(r * 0.3) + ' ' + n1(r * 0.85) + ',0" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>';
  }
  /* the sample's own shape, placed at (x, y) */
  function at(item, x, y, opts) {
    opts = opts || {};
    var c = COLOR[item], body;
    if (item === 'wood' || item === 'metal') body = shapeSpoon(c);
    else if (item === 'plastic') body = shapeCap(c);
    else if (item === 'glass') body = shapeMarble(c, opts.r);
    else if (item === 'paper') body = shapeSheet(c, opts.w || 88, opts.h || 54, opts.bend);
    else body = shapeBall(c, opts.r, opts.squash);
    return '<g transform="translate(' + x + ' ' + y + ')' + (opts.rot ? ' rotate(' + opts.rot + ')' : '') + '">' + body + '</g>';
  }
  function thumb(x, y) {
    return '<path d="M' + (x - 15) + ',' + (y - 34) + ' q15,-14 30,0 l0,26 q-15,13 -30,0 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/>' +
      '<path d="M' + (x - 15) + ',' + (y - 18) + ' q15,9 30,0" fill="none" stroke="#c2410c" stroke-width="2.5"/>' +
      S.arrow(x, y + 4, x, y + 26, MUTED, 5);
  }
  function title(testKey) {
    var t = TESTS.filter(function (o) { return o.key === testKey; })[0];
    return lbl(200, 36, t.name.vi, t.name.en, BLUE);
  }
  function tank() {
    return '<rect x="40" y="' + SURF + '" width="320" height="' + (BOTTOM - SURF) + '" fill="' + WATER + '"/>' +
      '<rect x="40" y="' + TOP + '" width="320" height="' + (BOTTOM - TOP) + '" rx="12" fill="none" stroke="' + MUTED + '" stroke-width="4"/>' +
      '<line x1="40" y1="' + SURF + '" x2="360" y2="' + SURF + '" stroke="' + BLUE + '" stroke-width="4"/>' +
      lbl(52, BOTTOM - 12, 'Nước', 'Water', BLUE, 'start');
  }

  /* ---------- the four scenes ---------- */
  function pushScene(item) {
    var soft = HARD[item] === 'soft', it = byKey(item);
    return title('push') + thumb(200, 104) +
      at(item, 200, 170, { squash: soft, bend: soft, r: soft ? 32 : undefined, w: 92, h: 56 }) +
      lbl(200, NAMEY, it.name.vi, it.name.en, INK) +
      (soft ? (item === 'paper' ? lbl(84, 150, 'cong', 'bends', AMBER) : lbl(84, 150, 'lún', 'dents', AMBER)) : lbl(84, 150, 'không lún', 'no dent', GREEN));
  }
  function lookScene(item) {
    var see = CLEAR[item], c = COLOR[item], it = byKey(item);
    var s = title('look') +
      '<rect x="66" y="' + TOP + '" width="268" height="150" rx="10" fill="#ffffff" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<text x="200" y="200" font-size="104" font-weight="800" text-anchor="middle" fill="' + INK + '">A</text>' +
      '<rect x="126" y="102" width="148" height="112" rx="14" fill="' + c.fill + '" fill-opacity="' + (see ? 0.3 : 1) + '" stroke="' + c.line + '" stroke-width="4"/>';
    return s + lbl(200, NAMEY, it.name.vi, it.name.en, INK) +
      lbl(372, 84, see ? 'còn chữ' : 'mất chữ', see ? 'letter shows' : 'letter gone', see ? GREEN : RED, 'end');
  }
  function dropScene(item, dropped) {
    var list = (dropped || []).slice();
    var floats = [], sinks = [];
    list.forEach(function (k) { (FLOAT[k] ? floats : sinks).push(k); });
    var s = title('drop') + tank();
    floats.forEach(function (k, i) { s += at(k, 108 + i * 66, SURF + 2, { r: 17, w: 46, h: 22, squash: true, rot: -6 }); });
    sinks.forEach(function (k, i) { s += at(k, 130 + i * 116, BOTTOM - 30, { r: 17, w: 48, h: 22, rot: 6 }); });
    var t = tally(list);
    return s + lbl(140, NAMEY, 'Nổi: ' + t.float, 'Float: ' + t.float, GREEN) +
      lbl(272, NAMEY, 'Chìm: ' + t.sink, 'Sink: ' + t.sink, RED);
  }
  function warmScene(item) {
    var fast = FAST[item], it = byKey(item);
    var s = title('warm') +
      '<path d="M92,' + (TOP + 16) + ' L308,' + (TOP + 16) + ' L292,200 Q290,212 276,212 L124,212 Q110,212 108,200 Z" fill="' + TANK + '" stroke="' + MUTED + '" stroke-width="4"/>' +
      '<path d="M110,' + (SURF + 8) + ' L290,' + (SURF + 8) + ' L284,198 Q283,208 272,208 L128,208 Q117,208 116,198 Z" fill="' + WATER + '"/>' +
      lbl(360, SURF + 44, 'Nước ấm', 'Warm water', AMBER, 'end') +
      '<path d="M140,' + TOP + ' q11,-13 0,-26 M200,' + n1(TOP + 3) + ' q11,-13 0,-26 M260,' + TOP + ' q11,-13 0,-26" fill="none" stroke="' + AMBER + '" stroke-width="4" stroke-linecap="round"/>' +
      at(item, 200, 150, { r: 22, w: 76, h: 46, rot: 16 });
    return s + lbl(200, NAMEY, it.name.vi, it.name.en, INK) +
      lbl(84, TOP + 44, fast ? 'ấm tay' : 'mát tay', fast ? 'warm' : 'cool', fast ? RED : GREEN);
  }
  function scene(test, item, dropped) {
    if (test === 'push') return pushScene(item);
    if (test === 'look') return lookScene(item);
    if (test === 'drop') return dropScene(item, dropped || []);
    return warmScene(item);
  }
  function tally(list) {
    var t = { float: 0, sink: 0 };
    (list || []).forEach(function (k) { if (FLOAT[k]) t.float++; else t.sink++; });
    return t;
  }

  var model = {
    ITEMS: ITEMS, TESTS: TESTS,
    name: function (key) { var it = byKey(key); return it ? it.name : { vi: key, en: key }; },
    sample: function (key) { var it = byKey(key); return it ? it.sample : { vi: key, en: key }; },
    hard: function (k) { return HARD[k]; },
    clears: function (k) { return !!CLEAR[k]; },
    floats: function (k) { return !!FLOAT[k]; },
    heatsFast: function (k) { return !!FAST[k]; },
    run: function (item, test) {
      var r, ok;
      if (test === 'push') { ok = HARD[item] === 'hard'; r = RES.push[ok ? 'hard' : (item === 'paper' ? 'bend' : 'soft')]; }
      else if (test === 'look') { ok = !!CLEAR[item]; r = RES.look[ok ? 'yes' : 'no']; }
      else if (test === 'drop') { ok = !!FLOAT[item]; r = RES.drop[ok ? 'yes' : 'no']; }
      else { ok = !!FAST[item]; r = RES.warm[ok ? 'fast' : 'slow']; }
      return { ok: ok, res: r.res, why: r.why };
    },
    tally: tally,
    tasksDone: function (picked) {
      picked = picked || {};
      var g = function (t) { return picked[t] || {}; }, out = [];
      if (g('push').wood && g('push').rubber) out.push('push');
      if (g('look').glass && g('look').wood) out.push('look');
      var d = g('drop');
      if (ITEMS.every(function (it) { return d[it.key]; })) out.push('drop');
      if (g('warm').metal && g('warm').wood) out.push('warm');
      return out;
    },
    glyph: at, scene: scene
  };

  /* ---------- the widget ---------- */
  function materialBox(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var test = 'push', item = 'wood', picked = {}, fired = {}, dropped = [];
    var art = h('div', { 'aria-hidden': 'true' });
    var out = h('div.wk-readout', { 'aria-live': 'polite', 'data-role': 'out' });
    var tallyBox = h('div.wk-msg', { 'data-role': 'tally' });
    var msg = h('div.wk-msg', { 'data-role': 'msg' });
    var buttons = { test: [], item: [] };
    KL.ui.addStyle('s3-materials', '.s3-mlab .wk-btn,.s3-mlab .wk-seg button{min-height:48px;font-size:1rem;padding:.35rem .8rem}' +
      '.s3-mlab svg{display:block;width:100%;max-width:400px;margin:auto}' +
      '.s3-mlab .wk-seg{display:flex;flex-wrap:wrap;gap:.4rem;margin:.3rem 0 .6rem}');
    var lab = h('div.s3-mlab');
    host.appendChild(lab);

    function seg(role, list, arr, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      list.forEach(function (o) {
        var b = h('button', {
          type: 'button', 'data-value': o.key, 'aria-pressed': get() === o.key ? 'true' : 'false',
          onclick: function () { set(o.key); draw(); }
        }, bi(o.name));
        arr.push(b);
        box.appendChild(b);
      });
      return box;
    }
    var testSeg = seg('test', TESTS, buttons.test, function () { return test; }, function (k) { test = k; });
    var itemSeg = seg('item', ITEMS, buttons.item, function () { return item; }, function (k) { item = k; });

    var doBtn = h('button.wk-btn', { type: 'button', 'data-role': 'run', onclick: function () { run(); } },
      bi({ vi: 'Thử mẫu này', en: 'Test this sample' }));
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () {
      /* the board is wiped, but a task the child already earned stays ticked */
      picked = {}; dropped = []; draw();
    } }, bi({ vi: 'Làm lại', en: 'Start again' }));

    lab.append(
      h('p.wk-label', null, bi({ vi: '1. Chọn phép thử', en: '1. Choose a test' })), testSeg,
      h('p.wk-label', null, bi({ vi: '2. Chọn đồ vật', en: '2. Choose a sample' })), itemSeg,
      h('div.wk-controls', null, [doBtn, resetBtn]), art, out, tallyBox, msg);

    /* The result line stays hidden until the child really pressed "Thử mẫu này" for this pair,
     * so the readout never spoils the answer of a test that has not been run yet. */
    function renderOut() {
      KL.ui.clear(out);
      if (!(picked[test] && picked[test][item])) {
        out.appendChild(bi({
          vi: 'Chọn mẫu rồi bấm “Thử mẫu này”.',
          en: 'Pick a sample, then press “Test this sample”.'
        }, 'p', 'wk-value'));
        return;
      }
      var r = model.run(item, test);
      out.appendChild(bi({
        vi: model.sample(item).vi + ': ' + r.res.vi,
        en: model.sample(item).en + ': ' + r.res.en
      }, 'p', 'wk-value'));
      out.appendChild(bi(r.why, 'p', 'wk-value'));
    }

    /* the only place that reports progress: reached from the "Thử mẫu này" click handler */
    function run() {
      picked[test] = picked[test] || {};
      picked[test][item] = true;
      if (test === 'drop' && dropped.indexOf(item) < 0) dropped.push(item);
      model.tasksDone(picked).forEach(function (id) {
        if (!fired[id]) { fired[id] = true; ctx.done(id); }
      });
      draw();
    }

    function draw() {
      art.innerHTML = S.card(scene(test, item, dropped), H);
      renderOut();
      var t = tally(dropped);
      KL.ui.clear(tallyBox).appendChild(bi(dropped.length ? {
        vi: 'Đã thả ' + dropped.length + ' mẫu vào nước: ' + t.float + ' mẫu nổi, ' + t.sink + ' mẫu chìm.',
        en: 'Dropped ' + dropped.length + ' samples in water: ' + t.float + ' float, ' + t.sink + ' sink.'
      } : { vi: 'Chưa thả mẫu nào vào nước.', en: 'Nothing dropped in water yet.' }));
      KL.ui.clear(msg).appendChild(bi({
        vi: 'Bấm “Thử mẫu này” với ' + NEED[test].map(function (b) { return b.vi; }).join(' và ') + '.',
        en: 'Press “Test this sample” for ' + NEED[test].map(function (b) { return b.en; }).join(' and ') + '.'
      }));
      buttons.test.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === test ? 'true' : 'false'); });
      buttons.item.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === item ? 'true' : 'false'); });
    }

    draw();
  }

  materialBox.model = model;
  KL.registerWidget('s3-materials/material-box', materialBox);
})(typeof window !== 'undefined' ? window : globalThis);

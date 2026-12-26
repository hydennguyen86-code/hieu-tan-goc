/* Widget for c8-base-properties: guess first, then see. Game 1: litmus and phenolphthalein as two witnesses.
 * Game 2: count H⁺ against OH⁻ and predict the colour of phenolphthalein. Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 4;

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- game 1: which pair of colours ---------- */
  var PAIR = {
    acid: { vi: 'Quỳ đỏ, phenolphthalein không màu', en: 'Litmus red, phenolphthalein colourless' },
    neutral: { vi: 'Quỳ tím, phenolphthalein không màu', en: 'Litmus purple, phenolphthalein colourless' },
    alkali: { vi: 'Quỳ xanh, phenolphthalein hồng', en: 'Litmus blue, phenolphthalein pink' }
  };
  var LIQUIDS = [
    { id: 'H2SO4', name: 'H₂SO₄', kind: { vi: 'một acid, tan trong nước', en: 'an acid, soluble in water' }, result: 'acid', order: ['neutral', 'acid', 'alkali'],
      why: { vi: 'Acid làm quỳ hoá đỏ. Phenolphthalein không đổi màu khi gặp acid, nên chỉ quỳ báo tin.', en: 'An acid turns litmus red. Phenolphthalein does not change in acid, so only litmus tells you.' } },
    { id: 'BaOH2', name: 'Ba(OH)₂', kind: { vi: 'một base tan trong nước', en: 'a base that dissolves in water' }, result: 'alkali', order: ['alkali', 'acid', 'neutral'],
      why: { vi: 'Ba(OH)₂ tan, thả ion OH⁻ vào nước. Cả hai chất chỉ thị đều đổi màu.', en: 'Ba(OH)₂ dissolves and puts OH⁻ ions in the water. Both indicators change colour.' } },
    { id: 'CuOH2', name: 'Cu(OH)₂', solid: '#38bdf8', kind: { vi: 'một base rắn, không tan trong nước', en: 'a solid base that does not dissolve in water' }, result: 'neutral', order: ['neutral', 'alkali', 'acid'],
      why: { vi: 'Cu(OH)₂ là base nhưng nằm im dưới đáy. Trong nước hầu như không có thêm OH⁻, nên không chất chỉ thị nào đổi màu.', en: 'Cu(OH)₂ is a base, but it just sits at the bottom. Hardly any OH⁻ gets into the water, so neither indicator changes.' } },
    { id: 'KNO3', name: 'KNO₃', kind: { vi: 'một muối trung tính, tan trong nước', en: 'a neutral salt, soluble in water' }, result: 'neutral', order: ['alkali', 'acid', 'neutral'],
      why: { vi: 'Dung dịch này trung tính. Phenolphthalein không màu, và quỳ vẫn tím cho biết đây cũng không phải acid.', en: 'This solution is neutral. Phenolphthalein is colourless, and litmus staying purple shows it is not an acid either.' } },
    { id: 'CaOH2', name: 'Ca(OH)₂', kind: { vi: 'nước vôi trong, phần base đã tan', en: 'clear limewater, the part of the base that dissolved' }, result: 'alkali', order: ['acid', 'neutral', 'alkali'],
      why: { vi: 'Ca(OH)₂ tan ít, nhưng phần đã tan thả đủ OH⁻ để cả hai chất chỉ thị đổi màu.', en: 'Ca(OH)₂ dissolves only a little, but that part gives enough OH⁻ to change both indicators.' } },
    { id: 'HNO3', name: 'HNO₃', kind: { vi: 'một acid, tan trong nước', en: 'an acid, soluble in water' }, result: 'acid', order: ['alkali', 'acid', 'neutral'],
      why: { vi: 'HNO₃ cho ion H⁺ nên quỳ hoá đỏ. Nếu chỉ nhìn phenolphthalein thì con không thấy gì khác nước lọc.', en: 'HNO₃ gives H⁺ ions, so litmus turns red. Looking at phenolphthalein alone, you would see no difference from plain water.' } }
  ];

  /* ---------- game 2: nb formula units of base (oh OH⁻ each) meet na units of acid (h H⁺ each) ---------- */
  var END = {
    left: { vi: 'Còn hồng, base còn dư', en: 'Still pink, some base is left' },
    even: { vi: 'Hết hồng, vừa đủ', en: 'Pink gone, exactly enough' },
    over: { vi: 'Hết hồng, acid còn dư', en: 'Pink gone, some acid is left' }
  };
  var MIXES = [
    { id: 'NaOH-HCl', base: 'NaOH', nb: 4, oh: 1, acid: 'HCl', na: 4, h: 1, result: 'even', order: ['left', 'over', 'even'] },
    { id: 'CaOH2-HCl', base: 'Ca(OH)₂', nb: 3, oh: 2, acid: 'HCl', na: 4, h: 1, result: 'left', order: ['left', 'even', 'over'] },
    { id: 'KOH-HCl', base: 'KOH', nb: 3, oh: 1, acid: 'HCl', na: 5, h: 1, result: 'over', order: ['over', 'left', 'even'] },
    { id: 'CaOH2-HCl-b', base: 'Ca(OH)₂', nb: 2, oh: 2, acid: 'HCl', na: 4, h: 1, result: 'even', order: ['over', 'even', 'left'] },
    { id: 'NaOH-H2SO4', base: 'NaOH', nb: 2, oh: 1, acid: 'H₂SO₄', na: 2, h: 2, result: 'over', order: ['even', 'over', 'left'] },
    { id: 'BaOH2-HCl', base: 'Ba(OH)₂', nb: 2, oh: 2, acid: 'HCl', na: 3, h: 1, result: 'left', order: ['even', 'over', 'left'] }
  ];
  /** compares the ions: 'left' (OH⁻ remains), 'even', 'over' (H⁺ remains) */
  function endOf(m) { var d = m.nb * m.oh - m.na * m.h; return d > 0 ? 'left' : d < 0 ? 'over' : 'even'; }
  MIXES.forEach(function (m) {
    var oh = m.nb * m.oh, hp = m.na * m.h, d = Math.abs(oh - hp);
    var tail = { left: [' Còn ' + d + ' OH⁻ chưa ghép, nên màu hồng vẫn còn.', ' ' + d + ' OH⁻ left over, so the pink stays.'],
      even: [' Ghép vừa hết, trong nước chỉ còn ion của muối.', ' All are paired; only the ions of the salt stay in the water.'],
      over: [' Còn ' + d + ' H⁺ thừa. Phenolphthalein không báo điều này, con phải đếm mới biết.', ' ' + d + ' H⁺ left over. Phenolphthalein does not show this; only counting does.'] }[m.result];
    m.why = { vi: 'Có ' + oh + ' OH⁻ và ' + hp + ' H⁺. Mỗi H⁺ ghép với một OH⁻ thành nước.' + tail[0], en: 'There are ' + oh + ' OH⁻ and ' + hp + ' H⁺. Each H⁺ joins one OH⁻ to make water.' + tail[1] };
  });

  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures ---------- */
  var INK = '#0f172a', PINK = '#f9a8d4', CLEAR = '#e8f1fb';
  function bg(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  function text(x, y, vi, en, size) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: INK }); }
  /** tube 60 wide, liquid from y = 96 to 176 */
  function tube(cx, fluid, solid) {
    return '<rect class="liquid" x="' + (cx - 28) + '" y="96" width="56" height="80" rx="10" fill="' + fluid + '"/>' +
      (solid ? '<rect class="solid" x="' + (cx - 28) + '" y="156" width="56" height="20" rx="8" fill="' + solid + '"/>' : '') +
      '<path d="M' + (cx - 30) + ',64 V166 Q' + (cx - 30) + ',178 ' + (cx - 18) + ',178 H' + (cx + 18) + ' Q' + (cx + 30) + ',178 ' + (cx + 30) + ',166 V64" fill="none" stroke="#475569" stroke-width="4"/>';
  }
  var LITMUS = { acid: ['#dc2626', 'Đỏ', 'Red'], neutral: ['#7c3aed', 'Tím', 'Purple'], alkali: ['#2563eb', 'Xanh', 'Blue'] };
  function drawPair(c, open) {
    var s = bg(250) + text(90, 30, 'Quỳ tím', 'Litmus') + text(284, 30, 'Phenolphthalein', 'Phenolphthalein dye');
    s += tube(90, CLEAR, c.solid) + tube(284, open && c.result === 'alkali' ? PINK : CLEAR, c.solid);
    if (!open) return s + text(90, 212, '?', '?', 28) + text(284, 212, '?', '?', 28);
    s += '<rect x="83" y="66" width="14" height="40" fill="#7c3aed"/><rect class="dip" x="83" y="106" width="14" height="40" fill="' + LITMUS[c.result][0] + '"/>';
    return s + text(90, 208, LITMUS[c.result][1], LITMUS[c.result][2]) + (c.result === 'alkali' ? text(284, 208, 'Hồng', 'Pink') : text(284, 208, 'Không màu', 'Colourless'));
  }
  function chip(x, y, s, fill, cls) {
    return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="58" height="36" rx="8" fill="' + fill + '" stroke="#475569" stroke-width="2"/>' + text(x + 29, y + 26, s, s, 22);
  }
  function drawMix(c, open) {
    var s = bg(260), oh = c.nb * c.oh, hp = c.na * c.h, i, x0 = 200 - Math.max(oh, hp) * 31 + 2, pink = !open || c.result === 'left';
    s += '<rect class="liquid" x="38" y="66" width="104" height="64" rx="8" fill="' + (pink ? PINK : CLEAR) + '"/><path d="M36,34 V132 H144 V34" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>';
    if (!open) return s + text(270, 60, c.nb + ' ' + c.base, c.nb + ' ' + c.base) + text(270, 94, '+', '+') + text(270, 126, c.na + ' ' + c.acid, c.na + ' ' + c.acid) + text(200, 204, '?', '?', 30);
    s += pink ? text(270, 84, 'Còn hồng', 'Still pink') : text(270, 84, 'Không màu', 'Colourless');
    for (i = 0; i < oh; i++) s += chip(x0 + i * 62, 158, 'OH⁻', '#fbcfe8', 'oh');
    for (i = 0; i < hp; i++) s += chip(x0 + i * 62, 208, 'H⁺', '#fed7aa', 'h');
    return s;
  }

  var GAMES = {
    pair: { tasks: ['pair-four', 'pair-all'], list: LIQUIDS, height: 250, tab: { vi: 'Hai nhân chứng', en: 'Two witnesses' }, pickCase: { vi: 'Con chọn chất', en: 'Pick a substance' }, labels: PAIR,
      name: function (c) { return c.name; },
      ask: function (c) { return { vi: c.name + ' là ' + c.kind.vi + '. Cô khuấy với nước rồi thử bằng hai chất chỉ thị. Con đoán thấy màu gì?', en: c.name + ' is ' + c.kind.en + '. A teacher stirs it with water and tests with both indicators. What colours will you see?' }; }, draw: drawPair,
      alt: { vi: 'Hai ống nghiệm, một ống nhúng quỳ tím, một ống nhỏ phenolphthalein; đoán xong mới hiện màu', en: 'Two test tubes, one with litmus and one with phenolphthalein; the colours show only after the guess' } },
    mix: { tasks: ['mix-four', 'mix-all'], list: MIXES, height: 260, tab: { vi: 'Đếm H⁺ và OH⁻', en: 'Count H⁺ and OH⁻' }, pickCase: { vi: 'Con chọn cốc', en: 'Pick a beaker' }, labels: END,
      name: function (c) { return c.nb + ' ' + c.base + ' + ' + c.na + ' ' + c.acid; },
      ask: function (c) { return { vi: 'Cốc có ' + c.nb + ' ' + c.base + ' và phenolphthalein, đang hồng. Cho thêm ' + c.na + ' ' + c.acid + ' thì sao?', en: 'The beaker holds ' + c.nb + ' ' + c.base + ' and phenolphthalein, and it is pink. What happens after adding ' + c.na + ' ' + c.acid + '?' }; }, draw: drawMix,
      alt: { vi: 'Một cốc base có phenolphthalein; đoán xong mới hiện màu và các ion H⁺, OH⁻', en: 'A beaker of base with phenolphthalein; the colour and the H⁺ and OH⁻ ions show only after the guess' } }
  };

  function baseLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-base-w', '.c8bs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8bs .wk-seg{flex-wrap:wrap}.c8bs .wk-seg button{min-height:46px;min-width:48px}.c8bs .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8bs'), redraw = [], mode = 'pair';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['pair', 'mix'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return { vi: g.labels[c.result].vi + '. ' + c.why.vi, en: g.labels[c.result].en + '. ' + c.why.en }; }
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = g.name(g.list[i]) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at === i, mark: m, label: { vi: t, en: t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
          reached(g.list, b.ok).forEach(function (yes, k) { if (yes) ctx.done(g.tasks[k]); });
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', en: 'Guess first, then see the result. Right so far: ' + b.count() + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  baseLab.model = { marks: marks, LIQUIDS: LIQUIDS, MIXES: MIXES, NEED: NEED, reached: reached, endOf: endOf, PINK: PINK };
  KL.registerWidget('c8-base-properties/base-lab', baseLab);
})(typeof window !== 'undefined' ? window : globalThis);

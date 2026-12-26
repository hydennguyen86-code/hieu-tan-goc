/* Widget for c9-metals: guess first, then see. Game 1: a metal in cold water and in dilute HCl. Game 2: a metal in a salt solution.
 * Only the first guess of each case counts. Everything is virtual; outcomes are qualitative. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var series = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'];

  function rank(symbol) { return series.indexOf(symbol); }
  function compare(a, b) {
    var left = rank(a), right = rank(b);
    return left < 0 || right < 0 ? null : Math.sign(right - left);
  }
  function predictsHydrogen(symbol) {
    return symbol !== 'H' && compare(symbol, 'H') === 1;
  }
  function predictsDisplacement(metal, saltMetal) {
    return metal !== 'H' && saltMetal !== 'H' && rank(metal) >= 3 && compare(metal, saltMetal) === 1;
  }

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

  var NAME = {
    K: { vi: 'Potassium', en: 'Potassium' }, Na: { vi: 'Sodium', en: 'Sodium' }, Ca: { vi: 'Calcium', en: 'Calcium' }, Zn: { vi: 'Kẽm', en: 'Zinc' },
    Fe: { vi: 'Sắt', en: 'Iron' }, Cu: { vi: 'Đồng', en: 'Copper' }, Au: { vi: 'Vàng', en: 'Gold' }
  };
  var COLOR = { K: '#e2e8f0', Na: '#e2e8f0', Ca: '#cbd5e1', Zn: '#94a3b8', Fe: '#64748b', Cu: '#c2410c', Au: '#eab308', Pb: '#334155', Ag: '#cbd5e1' };

  /* ---------- game 1: result = where hydrogen bubbles appear ---------- */
  var WATER = {
    both: { vi: 'Cả hai cốc', en: 'Both beakers' },
    acid: { vi: 'Chỉ cốc HCl', en: 'Only the HCl beaker' },
    none: { vi: 'Không cốc nào', en: 'Neither beaker' }
  };
  var METALS = [
    { id: 'Zn', metal: 'Zn', result: 'acid', order: ['acid', 'none', 'both'],
      why: { vi: 'Zn đứng trước H nên đẩy được H ra khỏi acid: Zn + 2HCl → ZnCl₂ + H₂. Trong nước nguội thì không có bọt.', en: 'Zn is before H, so it pushes H out of the acid: Zn + 2HCl → ZnCl₂ + H₂. In cold water there are no bubbles.' } },
    { id: 'K', metal: 'K', result: 'both', order: ['none', 'acid', 'both'],
      why: { vi: 'K đứng đầu dãy, gặp nước nguội đã phản ứng dữ dội: 2K + 2H₂O → 2KOH + H₂. Gặp acid còn nguy hiểm hơn, chỉ xem trên hình.', en: 'K is first in the series and reacts violently even with cold water: 2K + 2H₂O → 2KOH + H₂. Acid is more dangerous still: watch it only on screen.' } },
    { id: 'Cu', metal: 'Cu', result: 'none', order: ['acid', 'both', 'none'],
      why: { vi: 'Cu đứng sau H nên không đẩy được H ra khỏi nước hay HCl loãng.', en: 'Cu is after H, so it cannot push H out of water or dilute HCl.' } },
    { id: 'Fe', metal: 'Fe', result: 'acid', order: ['both', 'acid', 'none'],
      why: { vi: 'Fe đứng trước H: Fe + 2HCl → FeCl₂ + H₂. Trong nước nguội, sắt có thể gỉ dần nhưng không sủi bọt.', en: 'Fe is before H: Fe + 2HCl → FeCl₂ + H₂. In cold water iron may slowly rust, but it does not bubble.' } },
    { id: 'Au', metal: 'Au', result: 'none', order: ['both', 'none', 'acid'],
      why: { vi: 'Au đứng cuối dãy, rất khó phản ứng. Vì vậy nhẫn vàng đeo nhiều năm vẫn sáng.', en: 'Au is last in the series and hardly reacts. That is why a gold ring stays bright for years.' } },
    { id: 'Ca', metal: 'Ca', result: 'both', order: ['both', 'acid', 'none'],
      why: { vi: 'Ca đứng thứ ba, ngay sau Na, nên nước nguội đã phản ứng: Ca + 2H₂O → Ca(OH)₂ + H₂.', en: 'Ca is third, right after Na, so even cold water reacts: Ca + 2H₂O → Ca(OH)₂ + H₂.' } }
  ];

  /* ---------- game 2: result = what the metal does in the salt solution ---------- */
  var SALT = {
    coat: { vi: 'Có lớp kim loại mới', en: 'A new metal layer' },
    none: { vi: 'Không có gì xảy ra', en: 'Nothing happens' },
    water: { vi: 'Phản ứng với nước', en: 'It reacts with water' }
  };
  var SALTS = [
    { id: 'Zn-Pb', metal: 'Zn', saltMetal: 'Pb', salt: 'Pb(NO₃)₂', fluid: '#e8f1fb', result: 'coat', order: ['none', 'coat', 'water'],
      why: { vi: 'Zn đứng trước Pb nên đẩy được chì ra, chì bám lên kẽm: Zn + Pb(NO₃)₂ → Zn(NO₃)₂ + Pb.', en: 'Zn is before Pb, so it pushes the lead out and lead coats the zinc: Zn + Pb(NO₃)₂ → Zn(NO₃)₂ + Pb.' } },
    { id: 'Na-Cu', metal: 'Na', saltMetal: 'Cu', salt: 'CuSO₄', fluid: '#bfdbfe', result: 'water', order: ['water', 'coat', 'none'],
      why: { vi: 'Trong dung dịch có nước, Na phản ứng với nước ngay: 2Na + 2H₂O → 2NaOH + H₂. Không thu được lớp đồng.', en: 'There is water in the solution, and Na reacts with it at once: 2Na + 2H₂O → 2NaOH + H₂. No copper layer forms.' } },
    { id: 'Cu-Fe', metal: 'Cu', saltMetal: 'Fe', salt: 'FeSO₄', fluid: '#dcfce7', result: 'none', order: ['none', 'water', 'coat'],
      why: { vi: 'Cu đứng sau Fe nên không đẩy được sắt ra khỏi muối.', en: 'Cu is after Fe, so it cannot push iron out of its salt.' } },
    { id: 'Fe-Ag', metal: 'Fe', saltMetal: 'Ag', salt: 'AgNO₃', fluid: '#e8f1fb', result: 'coat', order: ['water', 'none', 'coat'],
      why: { vi: 'Fe đứng trước Ag nên bạc bám lên sắt: Fe + 2AgNO₃ → Fe(NO₃)₂ + 2Ag.', en: 'Fe is before Ag, so silver coats the iron: Fe + 2AgNO₃ → Fe(NO₃)₂ + 2Ag.' } },
    { id: 'K-Fe', metal: 'K', saltMetal: 'Fe', salt: 'FeSO₄', fluid: '#dcfce7', result: 'water', order: ['coat', 'none', 'water'],
      why: { vi: 'K gặp nước trong dung dịch là phản ứng ngay: 2K + 2H₂O → 2KOH + H₂. Không thu được sắt.', en: 'K reacts at once with the water in the solution: 2K + 2H₂O → 2KOH + H₂. No iron is obtained.' } },
    { id: 'Fe-Mg', metal: 'Fe', saltMetal: 'Mg', salt: 'MgSO₄', fluid: '#e8f1fb', result: 'none', order: ['coat', 'none', 'water'],
      why: { vi: 'Fe đứng sau Mg nên Mg ở yên trong muối.', en: 'Fe is after Mg, so Mg stays in its salt.' } }
  ];
  var NEED = 4;
  /** [four right first guesses, and the right ones also cover all three results] */
  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures ---------- */
  var BG = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>', INK = '#0f172a';
  function text(x, y, vi, en, size) { return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 700, fill: INK }); }
  /** glass 132 wide, liquid from y = 118 to 196 */
  function glass(cx, fluid) {
    return '<rect x="' + (cx - 64) + '" y="118" width="128" height="78" rx="8" fill="' + fluid + '"/>' +
      '<path d="M' + (cx - 66) + ',86 V198 H' + (cx + 66) + ' V86" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>';
  }
  function lump(cx, y, metal, coat) {
    return (coat ? '<rect class="coat" x="' + (cx - 29) + '" y="' + (y - 7) + '" width="58" height="30" rx="8" fill="' + COLOR[coat] + '" stroke="#475569" stroke-width="2"/>' : '') +
      '<rect class="metal" x="' + (cx - 20) + '" y="' + y + '" width="40" height="16" rx="5" fill="' + COLOR[metal] + '" stroke="#334155" stroke-width="2"/>';
  }
  function bubbles(cx, floating) {
    return (floating ? [[-40, 134], [-32, 112], [36, 130], [40, 108], [-14, 142], [16, 146]] : [[-14, 160], [12, 152], [-6, 140], [20, 132], [-20, 128], [4, 108]]).map(function (b) {
      return '<circle class="bubble" cx="' + (cx + b[0]) + '" cy="' + b[1] + '" r="5" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>';
    }).join('');
  }
  function floats(metal) { return metal === 'K' || metal === 'Na'; }   // both are lighter than water
  function drawWater(c, open) {
    var s = BG + text(105, 32, 'Nước nguội', 'Cold water') + text(295, 32, 'HCl loãng', 'Dilute HCl');
    [[105, '#e0f2fe', c.result === 'both'], [295, '#e8f1fb', c.result !== 'none']].forEach(function (b) {
      s += glass(b[0], b[1]);
      if (!open) s += text(b[0], 166, '?', '?', 30);
      else s += (b[2] ? bubbles(b[0], floats(c.metal)) : '') + lump(b[0], floats(c.metal) ? 110 : 174, c.metal);
    });
    return s;
  }
  function drawSalt(c, open) {
    var s = BG + glass(166, c.fluid) + text(312, 160, c.salt, c.salt, 23) + text(56, 160, c.metal, c.metal, 23);
    if (!open) return s + text(166, 166, '?', '?', 30);
    if (c.result === 'water') return s + bubbles(166, true) + lump(166, 110, c.metal);
    return s + lump(166, 168, c.metal, c.result === 'coat' ? c.saltMetal : null);
  }

  function salts(c) { return { vi: c.metal + ' + ' + c.salt, en: c.metal + ' + ' + c.salt }; }
  var GAMES = {
    water: { tasks: ['zinc-acid', 'copper-acid'], list: METALS, tab: { vi: 'Gặp nước và acid', en: 'In water and acid' }, pickCase: { vi: 'Con chọn kim loại', en: 'Pick a metal' },
      name: function (c) { return { vi: NAME[c.metal].vi + (NAME[c.metal].vi === c.metal ? '' : ' ' + c.metal), en: NAME[c.metal].en + ' ' + c.metal }; }, labels: WATER, lit: function (c) { return [c.metal]; },
      ask: function (c) { return { vi: 'Thả một mẩu ' + c.metal + ' vào nước nguội, một mẩu khác vào HCl loãng. Cốc nào có bọt khí?', en: 'Drop one piece of ' + c.metal + ' into cold water and another into dilute HCl. Which beaker shows bubbles?' }; }, draw: drawWater },
    salt: { tasks: ['iron-salt', 'copper-salt'], list: SALTS, tab: { vi: 'Gặp dung dịch muối', en: 'In a salt solution' }, pickCase: { vi: 'Con chọn cặp', en: 'Pick a pair' },
      name: salts, labels: SALT, lit: function (c) { return [c.metal, c.saltMetal]; },
      ask: function (c) { return { vi: 'Thả một mẩu ' + c.metal + ' vào dung dịch ' + c.salt + '. Con đoán sẽ thấy gì?', en: 'Drop a piece of ' + c.metal + ' into ' + c.salt + ' solution. What will you see?' }; }, draw: drawSalt }
  };

  function metalLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-metals-w', '.c9mt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9mt .wk-seg button{min-height:46px;min-width:48px}.c9mt .wk-group{margin-top:.6rem}' +
      '.c9mt .row{display:flex;flex-wrap:wrap;gap:.2rem;margin-top:.3rem}.c9mt .row span{padding:.1rem .32rem;border:2px solid transparent;border-radius:8px;font-weight:700}.c9mt .row span[data-on="1"]{border-color:currentColor;text-decoration:underline}');
    var wrap = h('div.c9mt'), redraw = [], mode = 'water';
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

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['water', 'salt'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));
    var chips = series.map(function (s) { return h('span', { 'data-symbol': s }, [s]); });
    wrap.appendChild(h('div.wk-group', null, [h('span.wk-label', null, [bi({ vi: 'Dãy hoạt động, mạnh nhất ở đầu', en: 'Activity series, most reactive first' })]), h('div.row', { 'data-role': 'series' }, chips)]));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return { vi: g.labels[c.result].vi + '. ' + c.why.vi, en: g.labels[c.result].en + '. ' + c.why.en }; }
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      var pic = S.create(400, 220, { alt: key === 'water' ? { vi: 'Hai cốc, một cốc nước nguội và một cốc HCl loãng; đoán xong mới hiện kết quả', en: 'Two beakers, cold water and dilute HCl; the result shows only after the guess' }
        : { vi: 'Một cốc dung dịch muối và mẩu kim loại đang chọn; đoán xong mới hiện kết quả', en: 'A beaker of salt solution and the chosen metal; the result shows only after the guess' } });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = g.name(g.list[i]);
          return { pressed: st.at === i, mark: m, label: { vi: n.vi + t, en: n.en + t } };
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
        if (mode === key) chips.forEach(function (x) { x.setAttribute('data-on', g.lit(c).indexOf(x.getAttribute('data-symbol')) >= 0 ? '1' : '0'); });
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', en: 'Guess first, then see the result. Right so far: ' + b.count() + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  metalLab.model = { rank: rank, compare: compare, predictsHydrogen: predictsHydrogen, predictsDisplacement: predictsDisplacement, series: series, marks: marks, METALS: METALS, SALTS: SALTS, NEED: NEED, reached: reached, COLOR: COLOR };
  KL.registerWidget('c9-metals/metal-lab', metalLab);
})(typeof window !== 'undefined' ? window : globalThis);

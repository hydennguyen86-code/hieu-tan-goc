/* p8-charges/friction-lab: two guess-first games. Game 1 (rub): the charge after rubbing. Game 2 (pair): do two hanging pieces repel or attract?
 * Only the first guess of a question counts. Charges, arrows and results are drawn only after the guess. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, INK = '#334155', RED = '#dc2626', BLUE = '#2563eb', MAX = 3, NEED = 4, PAIR = 2, HEIGHT = 238;

  /** First tries of a group of questions. A miss locks the question until a NEW one is right the first time;
   *  when every question left is locked, all of them open again. */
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

  /* ---------- physics ---------- */
  var PAIRS = [
    { id: 'plastic-wool', a: { vi: 'Đũa nhựa', en: 'Plastic rod' }, b: { vi: 'Mảnh len', en: 'Wool cloth' }, dir: -1 /* electrons move from b (wool) to a (plastic) */ },
    { id: 'glass-silk', a: { vi: 'Đũa thuỷ tinh', en: 'Glass rod' }, b: { vi: 'Mảnh lụa', en: 'Silk cloth' }, dir: 1 /* electrons move from a (glass) to b (silk) */ }
  ];
  function pairOf(id) { return PAIRS.find(function (p) { return p.id === id; }) || PAIRS[0]; }
  function pairs() { return PAIRS.map(function (p) { return { id: p.id, a: p.a, b: p.b, dir: p.dir }; }); }
  function charge(obj) { return obj.protons - obj.electrons; }
  function rub(pairId, times) {
    var pair = pairOf(pairId), t = Math.max(0, Math.min(MAX, Math.round(times || 0))), base = 4;
    var eA = base - pair.dir * t, eB = base + pair.dir * t;
    return { pairId: pair.id, a: { protons: base, electrons: eA, q: base - eA }, b: { protons: base, electrons: eB, q: base - eB }, transferred: t };
  }
  function interaction(q1, q2) {
    if (!q1 || !q2) return 'none';
    return q1 * q2 > 0 ? 'repel' : 'attract';
  }
  /** Sign of each material after its own rubbing in game 1; "new" pieces were never rubbed. */
  function signOf(m) {
    if (m === 'new') return 0;
    var p = pairOf(m === 'plastic' || m === 'wool' ? 'plastic-wool' : 'glass-silk'), r = rub(p.id, 1);
    return m === 'plastic' || m === 'glass' ? r.a.q : r.b.q;
  }

  /* ---------- questions; order: places of the three buttons ---------- */
  var RUB = [
    { id: 'plastic', pair: 'plastic-wool', of: 'a', moved: 2, order: ['pos', 'neg', 'zero'], name: { vi: 'Nhựa', en: 'Plastic' },
      ask: { vi: 'Nhựa giữ electron chặt hơn len. Cọ đũa nhựa vào len, 2 electron chuyển chỗ. Đũa nhựa có tổng điện tích thế nào?', en: 'Plastic holds electrons more tightly than wool. You rub them and 2 electrons move. What is the total charge of the plastic rod?' },
      why: { vi: 'Nhựa giữ chặt hơn nên 2 electron chạy từ len sang nhựa. Nhựa có 4 dấu + và 6 dấu −, tổng là −2.', en: 'Plastic holds tighter, so 2 electrons go from wool to plastic. It now has 4 plus and 6 minus signs: total −2.' } },
    { id: 'glass', pair: 'glass-silk', of: 'a', moved: 3, order: ['pos', 'zero', 'neg'], name: { vi: 'Thuỷ tinh', en: 'Glass' },
      ask: { vi: 'Lụa giữ electron chặt hơn thuỷ tinh. Cọ đũa thuỷ tinh vào lụa, 3 electron chuyển chỗ. Đũa thuỷ tinh có tổng điện tích thế nào?', en: 'Silk holds electrons more tightly than glass. You rub them and 3 electrons move. What is the total charge of the glass rod?' },
      why: { vi: 'Lụa giữ chặt hơn nên 3 electron rời thuỷ tinh sang lụa. Thuỷ tinh có 4 dấu + và 1 dấu −, tổng là +3.', en: 'Silk holds tighter, so 3 electrons leave the glass for the silk. The glass has 4 plus and 1 minus sign: total +3.' } },
    { id: 'wool', pair: 'plastic-wool', of: 'b', moved: 2, order: ['pos', 'neg', 'zero'], name: { vi: 'Len', en: 'Wool' },
      ask: { vi: 'Vẫn cặp nhựa và len, nhựa giữ electron chặt hơn. Cọ xong, 2 electron đã chuyển chỗ. Mảnh len có tổng điện tích thế nào?', en: 'Plastic and wool again; plastic holds electrons more tightly. After rubbing, 2 electrons have moved. What is the total charge of the wool?' },
      why: { vi: 'Len mất 2 electron cho nhựa. Len còn 4 dấu + và 2 dấu −, tổng là +2.', en: 'The wool lost 2 electrons to the plastic. It has 4 plus and 2 minus signs left: total +2.' } },
    { id: 'plastic-wool', pair: 'plastic-wool', of: 'both', moved: 2, order: ['neg', 'pos', 'zero'], name: { vi: 'Nhựa + len', en: 'Plastic + wool' },
      ask: { vi: 'Trước khi cọ, đũa nhựa và mảnh len đều trung hoà. Cọ xong, gộp cả hai vật lại thì tổng điện tích thế nào?', en: 'Before rubbing, the plastic rod and the wool are both neutral. After rubbing, what is the total charge of the two together?' },
      why: { vi: 'Nhựa −2, len +2, cộng lại bằng 0. Electron chỉ đổi chỗ, không sinh thêm cũng không mất đi.', en: 'Plastic −2 and wool +2 add up to 0. Electrons changed place; none were made or lost.' } },
    { id: 'silk', pair: 'glass-silk', of: 'b', moved: 3, order: ['zero', 'pos', 'neg'], name: { vi: 'Lụa', en: 'Silk' },
      ask: { vi: 'Vẫn cặp thuỷ tinh và lụa, lụa giữ electron chặt hơn. Cọ xong, 3 electron đã chuyển chỗ. Mảnh lụa có tổng điện tích thế nào?', en: 'Glass and silk again; silk holds electrons more tightly. After rubbing, 3 electrons have moved. What is the total charge of the silk?' },
      why: { vi: 'Lụa nhận 3 electron của thuỷ tinh. Lụa có 4 dấu + và 7 dấu −, tổng là −3.', en: 'The silk gained 3 electrons from the glass. It has 4 plus and 7 minus signs: total −3.' } },
    { id: 'glass-silk', pair: 'glass-silk', of: 'both', moved: 3, order: ['pos', 'zero', 'neg'], name: { vi: 'Thuỷ tinh + lụa', en: 'Glass + silk' },
      ask: { vi: 'Trước khi cọ, đũa thuỷ tinh và mảnh lụa đều trung hoà. Cọ xong, gộp cả hai vật lại thì tổng điện tích thế nào?', en: 'Before rubbing, the glass rod and the silk are both neutral. After rubbing, what is the total charge of the two together?' },
      why: { vi: 'Thuỷ tinh +3, lụa −3, cộng lại bằng 0. Vật này mất bao nhiêu electron thì vật kia nhận bấy nhiêu.', en: 'Glass +3 and silk −3 add up to 0. One gains exactly as many electrons as the other loses.' } }
  ];
  var MAT = { plastic: { vi: 'Nhựa', en: 'Plastic' }, glass: { vi: 'Thuỷ tinh', en: 'Glass' }, wool: { vi: 'Len', en: 'Wool' }, silk: { vi: 'Lụa', en: 'Silk' }, 'new': { vi: 'Nhựa mới', en: 'New plastic' } };
  var HANG = [
    { id: 'plastic-glass', two: ['plastic', 'glass'], order: ['attract', 'repel', 'none'],
      ask: { vi: 'Treo hai mẩu nhẹ gần nhau: nhựa đã cọ len và thuỷ tinh đã cọ lụa. Hai mẩu sẽ thế nào?', en: 'Two light pieces hang close together: plastic rubbed with wool, and glass rubbed with silk. What will they do?' },
      why: { vi: 'Nhựa âm, thuỷ tinh dương. Khác dấu.', en: 'Plastic is negative, glass is positive. Opposite signs.' } },
    { id: 'glass-wool', two: ['glass', 'wool'], order: ['none', 'repel', 'attract'],
      ask: { vi: 'Lần này là thuỷ tinh đã cọ lụa và mẩu len đã cọ nhựa. Hai mẩu sẽ thế nào?', en: 'Now it is glass rubbed with silk, and wool that was rubbed on plastic. What will they do?' },
      why: { vi: 'Cả thuỷ tinh lẫn len đều mất electron nên cùng dương. Hai chất khác nhau vẫn có thể cùng dấu.', en: 'Glass and wool both lost electrons, so both are positive. Different materials can still have like signs.' } },
    { id: 'plastic-wool', two: ['plastic', 'wool'], order: ['repel', 'attract', 'none'],
      ask: { vi: 'Lần này là mẩu nhựa và mẩu len vừa cọ vào nhau. Hai mẩu sẽ thế nào?', en: 'Now it is a piece of plastic and a piece of wool that were just rubbed together. What will they do?' },
      why: { vi: 'Nhựa nhận electron của len nên nhựa âm, len dương. Khác dấu.', en: 'Plastic took electrons from wool, so plastic is negative and wool is positive. Opposite signs.' } },
    { id: 'new-new', two: ['new', 'new'], order: ['attract', 'repel', 'none'],
      ask: { vi: 'Lần này là hai mẩu nhựa mới, chưa cọ vào đâu. Hai mẩu sẽ thế nào?', en: 'Now it is two new pieces of plastic that were never rubbed. What will they do?' },
      why: { vi: 'Hai mẩu đều trung hoà. Chưa vật nào nhiễm điện thì chưa thấy hút hay đẩy.', en: 'Both pieces are neutral. With neither one charged, you see no pull and no push.' } },
    { id: 'silk-wool', two: ['silk', 'wool'], order: ['none', 'repel', 'attract'],
      ask: { vi: 'Lần này là hai mẩu vải: lụa đã cọ thuỷ tinh và len đã cọ nhựa. Hai mẩu sẽ thế nào?', en: 'Now it is two pieces of cloth: silk rubbed on glass, and wool rubbed on plastic. What will they do?' },
      why: { vi: 'Lụa nhận electron nên âm, len mất electron nên dương. Khác dấu.', en: 'Silk gained electrons and is negative. Wool lost electrons and is positive. Opposite signs.' } },
    { id: 'plastic-silk', two: ['plastic', 'silk'], order: ['repel', 'none', 'attract'],
      ask: { vi: 'Lần này là nhựa đã cọ len và lụa đã cọ thuỷ tinh. Hai mẩu sẽ thế nào?', en: 'Now it is plastic rubbed with wool, and silk that was rubbed on glass. What will they do?' },
      why: { vi: 'Cả nhựa lẫn lụa đều nhận electron nên cùng âm.', en: 'Plastic and silk both gained electrons, so both are negative.' } }
  ];
  HANG.forEach(function (c, i) { c.name = { vi: 'Câu ' + (i + 1), en: 'Q' + (i + 1) }; });

  var ANSWER = {
    pos: { vi: 'Dương (+)', en: 'Positive (+)' }, neg: { vi: 'Âm (−)', en: 'Negative (−)' }, zero: { vi: 'Bằng 0', en: 'Zero' },
    repel: { vi: 'Đẩy nhau', en: 'They repel' }, attract: { vi: 'Hút nhau', en: 'They attract' }, none: { vi: 'Không hút, không đẩy', en: 'Neither' }
  };
  function rightOf(c) {
    if (c.two) return interaction(signOf(c.two[0]), signOf(c.two[1]));
    var r = rub(c.pair, c.moved), q = c.of === 'both' ? r.a.q + r.b.q : r[c.of].q;
    return q > 0 ? 'pos' : q < 0 ? 'neg' : 'zero';
  }
  /** At least NEED right in a game, and PAIR of them of the task's own kind. */
  function tasksDone(state) {
    var out = {}, a = RUB.filter(function (c) { return (state.rub || {})[c.id]; }), b = HANG.filter(function (c) { return (state.hang || {})[c.id]; });
    if (a.length >= NEED) [['t-plastic', 'plastic-wool'], ['t-glass', 'glass-silk']].forEach(function (t) { if (a.filter(function (c) { return c.pair === t[1]; }).length >= PAIR) out[t[0]] = true; });
    if (b.length >= NEED) [['t-repel', 'repel'], ['t-attract', 'attract']].forEach(function (t) { if (b.filter(function (c) { return rightOf(c) === t[1]; }).length >= PAIR) out[t[0]] = true; });
    return out;
  }
  function signed(q) { return q > 0 ? '+' + q : q < 0 ? '−' + -q : '0'; }

  /* ---------- drawing ---------- */
  function label(x, y, vi, en, fill) { return S.t(x, y, vi, en, { size: 22, weight: 800, fill: fill }); }
  /** One charge: a disc with its sign drawn as strokes. */
  function dot(x, y, plus, r, cls) {
    var k = r * 0.55;
    return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (plus ? RED : BLUE) + '"/>' +
      '<path d="M' + (x - k).toFixed(1) + ',' + y + ' H' + (x + k).toFixed(1) + (plus ? ' M' + x + ',' + (y - k).toFixed(1) + ' V' + (y + k).toFixed(1) : '') + '" fill="none" stroke="#fff" stroke-width="' + (r > 15 ? 4.5 : 3) + '" stroke-linecap="round"/>';
  }
  function rows(x0, y0, count, plus, cls) {
    var out = '';
    for (var i = 0; i < count; i++) out += dot(x0 + (i % 4) * 32, y0 + Math.floor(i / 4) * 28, plus, 11, cls);
    return out;
  }
  function rubScene(c, seen) {
    var res = rub(c.pair, seen ? c.moved : 0), pair = pairOf(c.pair), glass = pair.id === 'glass-silk';
    var out = '<rect x="18" y="20" width="164" height="150" rx="22" fill="' + (glass ? '#f0f9ff' : '#eff6ff') + '" stroke="' + (glass ? '#0284c7' : '#1d4ed8') + '" stroke-width="2.5"/>' +
      '<path d="M222,26 Q260,18 300,26 Q340,34 378,26 L382,164 Q340,174 300,164 Q260,154 218,164 Z" fill="#fff7ed" stroke="#c2410c" stroke-width="2.5" stroke-linejoin="round"/>' +
      rows(52, 54, res.a.protons, true, 'a-plus') + rows(52, 100, res.a.electrons, false, 'a-minus') + rows(252, 54, res.b.protons, true, 'b-plus') + rows(252, 100, res.b.electrons, false, 'b-minus') +
      label(100, 204, pair.a.vi, pair.a.en, '#1e3a8a') + label(300, 204, pair.b.vi, pair.b.en, '#9a3412');
    if (seen) out += '<path class="' + (pair.dir < 0 ? 'to-a' : 'to-b') + '" d="' + (pair.dir < 0 ? 'M214,114 H187 M195,107 L186,114 L195,121' : 'M186,114 H213 M205,107 L214,114 L205,121') + '" fill="none" stroke="#1d4ed8" stroke-width="3.5" stroke-linecap="round"/>';
    return out;
  }
  /** Two light pieces on threads 100 apart; they swing and show their signs only after the guess. */
  function hangScene(c, seen) {
    var way = seen ? rightOf(c) : 'none', shift = way === 'repel' ? -42 : way === 'attract' ? 20 : 0, xs = [150 + shift, 250 - shift];
    var out = '<path d="M110,18 H290" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round"/>' +
      '<path class="thread" d="M150,18 L' + xs[0] + ',94 M250,18 L' + xs[1] + ',94" fill="none" stroke="#64748b" stroke-width="2.5"/>';
    c.two.forEach(function (m, i) {
      var q = signOf(m), x = xs[i];
      out += seen && q ? dot(x, 118, q > 0, 26, 'ball') : '<circle class="ball" cx="' + x + '" cy="118" r="26" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>';
      out += label(i ? 306 : 94, 176, MAT[m].vi, MAT[m].en, INK);
    });
    return out + (seen ? '' : S.t(200, 126, '?', '?', { size: 32, weight: 800, fill: '#b91c1c' }));
  }
  function picture(c, seen) { return S.card(c.two ? hangScene(c, seen) : rubScene(c, seen), HEIGHT); }
  function altText(c, seen) {
    if (c.two) {
      var a = MAT[c.two[0]], b = MAT[c.two[1]], w = seen ? rightOf(c) : '';
      return {
        vi: 'Hai mẩu nhẹ treo trên dây: ' + a.vi.toLowerCase() + ' và ' + b.vi.toLowerCase() + '. ' + (w === 'repel' ? 'Hai mẩu cùng dấu, lệch ra xa nhau.' : w === 'attract' ? 'Hai mẩu khác dấu, lệch lại gần nhau.' : w ? 'Hai mẩu treo thẳng, không có dấu điện tích.' : 'Chưa biết dấu điện tích.'),
        en: 'Two light pieces on threads: ' + a.en.toLowerCase() + ' and ' + b.en.toLowerCase() + '. ' + (w === 'repel' ? 'Like signs, swinging apart.' : w === 'attract' ? 'Opposite signs, swinging together.' : w ? 'They hang straight and show no charge.' : 'Their signs are not shown yet.')
      };
    }
    var r = rub(c.pair, seen ? c.moved : 0), p = pairOf(c.pair);
    return {
      vi: p.a.vi + ' có ' + r.a.protons + ' dấu cộng, ' + r.a.electrons + ' dấu trừ; ' + p.b.vi.toLowerCase() + ' có ' + r.b.protons + ' dấu cộng, ' + r.b.electrons + ' dấu trừ',
      en: p.a.en + ' with ' + r.a.protons + ' plus and ' + r.a.electrons + ' minus signs; ' + p.b.en.toLowerCase() + ' with ' + r.b.protons + ' plus and ' + r.b.electrons + ' minus signs'
    };
  }

  var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This question is waiting. Get a new one right first.' };
  var GAMES = [
    { key: 'rub', list: RUB, name: { vi: 'Trò 1: Cọ xát', en: 'Game 1: Rubbing' }, start: { vi: 'Đoán trước, rồi hình mới cho thấy electron chạy đi đâu.', en: 'Guess first, then the picture shows where the electrons go.' } },
    { key: 'hang', list: HANG, name: { vi: 'Trò 2: Hút hay đẩy?', en: 'Game 2: Pull or push?' }, start: { vi: 'Con nhớ lại dấu của từng vật ở trò 1 rồi đoán.', en: 'Recall the sign of each material from game 1, then guess.' } }
  ];
  function frictionLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-charges-w', '.p8ch .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ch .wk-seg{flex-wrap:wrap}.p8ch .wk-seg button{min-height:46px;min-width:48px}.p8ch .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8ch'), redraw = [], reported = {}, g = 0, was = '';
    var st = GAMES.map(function (x) { return { at: 0, pick: null, seen: false, note: null, b: marks(x.list.map(function (c) { return c.id; })) }; });
    function me() { return st[g]; }
    function now() { return GAMES[g].list[me().at]; }
    function full(c) { var a = ANSWER[rightOf(c)]; return { vi: a.vi + '. ' + c.why.vi, en: a.en + '. ' + c.why.en }; }

    function seg(role, title, n, look, press) {
      var btns = Array.from({ length: n }, function (_, i) { return { was: '', el: h('button', { type: 'button', 'data-value': String(i), onclick: function () { press(i); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x, i) {
          var o = look(i);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    var pic = S.create(400, HEIGHT, { alt: altText(RUB[0], false) });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var games = seg('game', { vi: 'Con chơi trò nào?', en: 'Which game?' }, 2, function (i) { return { pressed: g === i, label: GAMES[i].name }; }, function (i) { g = i; });
    var cases = seg('case', { vi: 'Con chọn câu nào?', en: 'Which question?' }, 6, function (i) {
      var c = GAMES[g].list[i], b = me().b, m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
      return { pressed: me().at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
    }, function (i) {
      var s = me(), c;
      s.at = i; c = now(); s.pick = null; s.seen = !!s.b.ok[c.id];
      s.note = s.seen ? full(c) : s.b.lock[c.id] ? WAIT : null;
      if (s.seen) s.pick = c.order.indexOf(rightOf(c));
    });
    var picks = seg('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (i) {
      return { pressed: me().pick === i, label: ANSWER[now().order[i]] };
    }, function (i) {
      var s = me(), c = now(), right = c.order[i] === rightOf(c), res, f = full(c), tail, done;
      if (s.b.lock[c.id]) { s.note = WAIT; return; }
      if (s.b.ok[c.id]) { s.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      res = s.b.guess(c.id, right); s.pick = i; s.seen = true;
      tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The question you missed is open again.' } : { vi: '', en: '' })
        : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining questions again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new question right, then come back to this one.' };
      s.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
      done = tasksDone({ rub: st[0].b.ok, hang: st[1].b.ok });
      Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
    });
    [games, cases, ask, pic, picks, msg].forEach(function (x) { wrap.appendChild(x); });
    host.appendChild(wrap);

    redraw.push(function () {
      var c = now(), s = me(), n = s.b.count(), start = GAMES[g].start;
      pic.innerHTML = picture(c, s.seen).replace(/^<svg[^>]*>|<\/svg>$/g, '');
      pic.setAttribute('aria-label', KL.i18n.plain(altText(c, s.seen)));
      if (was !== g + c.id) { clear(ask).appendChild(bi(c.ask)); was = g + c.id; }
      clear(msg).appendChild(bi(s.note || { vi: start.vi + ' Đã đúng ' + n + ' câu.', en: start.en + ' Right so far: ' + n + '.' }));
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  frictionLab.model = {
    pairs: pairs, charge: charge, rub: rub, interaction: interaction, tasksDone: tasksDone,
    RUB: RUB, HANG: HANG, NEED: NEED, PAIR: PAIR, marks: marks, rightOf: rightOf, signOf: signOf, signed: signed, picture: picture
  };

  KL.registerWidget('p8-charges/friction-lab', frictionLab);
})(typeof window === 'undefined' ? globalThis : window);

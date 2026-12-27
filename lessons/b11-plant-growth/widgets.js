/* Widget for b11-plant-growth: (1) which growing tissue is at work; (2) whether a plant blooms, from the longest unbroken dark.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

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

  /* ---------- drawings ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  /** place: which growing tissue. Night: dark = longest unbroken dark, need = critical night, kind = short | long | any. */
  function found(c) {
    if (c.game === 'place') return c.wide ? 1 : c.joint ? 2 : 0;
    if (c.kind === 'any') return 2;
    var dark = Math.max.apply(null, c.dark);
    return (c.kind === 'short' ? dark >= c.need : dark <= c.need) ? 0 : 1;
  }
  var PLACE = [q('Ở đỉnh', 'At the tip'), q('Ở vòng bên', 'In the side ring'), q('Ở lóng', 'At the joints')];
  function place(id, wide, joint, answer, ask, why) { return { id: id, game: 'place', wide: wide, joint: joint, opts: PLACE, answer: answer, ask: ask, why: why }; }
  var PLACES = [
    place('a1', 0, 0, 0, q('Dây bầu mỗi ngày bò xa thêm trên giàn. Chỗ nào đang phân chia?', 'A gourd vine creeps further along its frame each day. Where are cells dividing?'), q('Chồi ngọn đẩy dây dài ra.', 'The bud at the end pushes the vine on.')),
    place('a2', 0, 1, 2, q('Măng tre vọt lên, đốt nào cũng cùng dài ra. Chỗ nào đang phân chia?', 'A bamboo shoot soars, every section lengthening at once. Where are cells dividing?'), q('Nhiều chỗ cùng lớn nên tre cao rất nhanh.', 'Many places grow at once, so bamboo is very fast.')),
    place('a3', 0, 1, 2, q('Cỏ bị cắt cụt ngọn, vài hôm lại dài ra từ gốc. Chỗ nào đang phân chia?', 'Mown grass loses its ends, yet lengthens again from below. Where are cells dividing?'), q('Trâu bò gặm hoài mà cỏ vẫn còn là nhờ vậy.', 'That is how grass outlives grazing cattle.')),
    place('a4', 1, 0, 1, q('Gốc cây xà cừ mỗi năm một to, làm nứt vỉa hè. Chỗ nào đang phân chia?', 'A street tree gets thicker each year and cracks the pavement. Where are cells dividing?'), q('Lớp mỏng dưới vỏ thêm gỗ vào trong.', 'A thin layer under the bark adds wood inside.')),
    place('a5', 1, 0, 1, q('Sợi dây thép buộc quanh thân ổi, vài năm sau lún sâu vào vỏ. Chỗ nào đang phân chia?', 'A wire tied round a guava trunk sinks into the bark after some years. Where are cells dividing?'), q('Thân nở ngang mà dây thì không.', 'The trunk widened; the wire did not.')),
    place('a6', 0, 0, 0, q('Rễ đậu đâm sâu dần xuống đất. Chỗ nào đang phân chia?', 'A bean root drives deeper into the soil. Where are cells dividing?'), q('Rễ cũng có đỉnh, nằm sau cái chóp che.', 'Roots have a tip too, behind a protecting cap.'))
  ];
  var BLOOM = [q('Ra hoa', 'It blooms'), q('Chưa ra hoa', 'No bloom yet'), q('Đêm dài ngắn đều được', 'Any night will do')];
  function bloom(id, kind, dark, need, answer, ask, why) { return { id: id, game: 'bloom', kind: kind, dark: dark, need: need, opts: BLOOM, answer: answer, ask: ask, why: why }; }
  var BLOOMS = [
    bloom('b1', 'any', [11], 0, 2, q('Cà chua lớn đủ lá là có hoa, vụ nào cũng vậy. Đêm nay dài 11 giờ. Thế nào?', 'Tomatoes bloom once they have enough leaves, in any season. Tonight lasts 11 hours. What happens?'), q('Cây trung tính nhìn vào tuổi, không nhìn đêm.', 'Day-neutral plants go by age, not by night.')),
    bloom('b2', 'short', [13], 11, 0, q('Giống cúc này cần đêm liền ít nhất 11 giờ. Đêm nay tối liền 13 giờ. Thế nào?', 'This chrysanthemum needs at least 11 unbroken dark hours. Tonight has 13. What happens?'), q('Đêm đủ dài, cây ngày ngắn nhận tín hiệu.', 'The night is long enough for a short-day plant.')),
    bloom('b3', 'long', [4, 5], 12, 0, q('Thanh long cần đêm liền không quá 12 giờ. Đêm đông bị đèn cắt thành 4 và 5 giờ. Thế nào?', 'Dragon fruit needs unbroken dark of 12 hours at most. Lamps cut a winter night into 4 and 5. What happens?'), q('Cây tưởng đang là đêm hè ngắn.', 'The plant takes it for a short summer night.')),
    bloom('b4', 'short', [6, 6], 11, 1, q('Vẫn giống cúc cần 11 giờ tối liền, nhưng đèn bật giữa đêm, còn 6 và 6 giờ. Thế nào?', 'The same chrysanthemum needs 11 dark hours, but a lamp splits the night into 6 and 6. What happens?'), q('Cộng lại không tính, phải tối liền một mạch.', 'Adding up does not count; it must be unbroken.')),
    bloom('b5', 'long', [13], 12, 1, q('Thanh long cần đêm không quá 12 giờ. Đêm đông tối liền 13 giờ, không ai thắp đèn. Thế nào?', 'Dragon fruit needs nights of 12 hours at most. A winter night has 13, with no lamps. What happens?'), q('Vì vậy trái mùa nghịch phải tốn tiền điện.', 'So off-season fruit costs electricity.')),
    bloom('b6', 'any', [9], 0, 2, q('Dưa chuột gieo tháng nào cũng có hoa sau vài tuần. Đêm nay dài 9 giờ. Thế nào?', 'Cucumbers sown in any month bloom within weeks. Tonight lasts 9 hours. What happens?'), q('Nhờ vậy chợ có dưa quanh năm.', 'So markets have cucumbers all year.'))
  ];
  var GAMES = [
    { id: 'place', task: 'b11pg-t1', name: q('Lớn ở đâu', 'Where it grows'), rule: q('Hỏi: cây dài ra hay to ngang? Nếu dài ra, ở một đầu hay ở nhiều đốt?', 'Ask: longer or wider? If longer, at one end or at many joints?'), cases: PLACES },
    { id: 'bloom', task: 'b11pg-t2', name: q('Có ra hoa không', 'Will it bloom'), rule: q('Đo đoạn tối liền dài nhất trong đêm, rồi so với mức cây cần.', 'Measure the longest unbroken dark stretch, then compare it with what the plant needs.'), cases: BLOOMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function flower(x, y) { return [[0, -30], [28, -9], [18, 25], [-18, 25], [-28, -9]].map(function (p) { return dot(x + p[0], y + p[1], 20, '#f9a8d4'); }).join('') + dot(x, y, 18, '#fde047'); }
  function night(c) {
    var x = 20, s = '';
    c.dark.forEach(function (h) { s += '<rect x="' + x + '" y="196" width="' + 24 * h + '" height="48" rx="6" fill="#1e293b"/>' + big(x + 12 * h, 230, '' + h, '#fff', 30); x += 24 * h + 24; });
    return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'bloom') s += night(c);
    if (!done) return s + big(200, c.game === 'bloom' ? 128 : 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'place') {
      if (n === 1) return s + [96, 72, 48, 24].map(function (r) { return '<circle cx="200" cy="137" r="' + r + '" fill="#fde68a" stroke="#a16207" stroke-width="4"/>'; }).join('') + '<circle cx="200" cy="137" r="110" fill="none" stroke="' + RED + '" stroke-width="10"/></g>';
      s += path('M200,250 V60', '#16a34a', 24);
      if (n === 0) return s + dot(200, 48, 22, RED) + '</g>';
      return s + [210, 160, 110, 60].map(function (y) { return path('M184,' + y + ' H216', RED, 12); }).join('') + '</g>';
    }
    s += n === 1 ? path('M200,176 V70', '#16a34a', 12) + path('M200,140 L150,104 M200,110 L250,74', '#16a34a', 14) : flower(200, 100);
    return s + (n === 2 ? path('M290,100 H350 M290,100 L304,86 M290,100 L304,114 M350,100 L336,86 M350,100 L336,114', BLUE, 7) : '') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-plant-growth-w', '.b11pg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11pg .wk-seg{flex-wrap:wrap}.b11pg .wk-seg button{min-height:46px;min-width:48px}.b11pg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11pg'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PLACES: PLACES, BLOOMS: BLOOMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-plant-growth/grow-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

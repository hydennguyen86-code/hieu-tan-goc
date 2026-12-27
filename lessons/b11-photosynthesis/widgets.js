/* Widget for b11-photosynthesis: (1) the scarcest factor limits the rate; (2) C3, C4 or CAM.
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
  /** Supplies on a 0-10 scale: the scarcest one sets the pace. */
  function found(c) {
    if (c.game === 'lack') { var m = Math.min.apply(null, c.has); return c.has.indexOf(m); }
    return c.night ? 2 : c.pump ? 1 : 0;
  }
  var LACK = [q('Ánh sáng', 'Light'), q('CO₂', 'CO₂'), q('Nhiệt độ', 'Temperature')];
  function lack(id, l, c, t, answer, ask, why) { return { id: id, game: 'lack', has: [l, c, t], opts: LACK, answer: answer, ask: ask, why: why }; }
  var LACKS = [
    lack('a1', 2, 7, 8, 0, q('Chậu rau trong phòng ấm, chỉ có một cửa sổ nhỏ. Thứ gì đang kìm cây lại?', 'A pot of greens in a warm room with one small window. What holds it back?'), q('Mắt ta thấy đủ sáng, nhưng với lá thì còn rất ít.', 'It looks bright to us but is very dim for a leaf.')),
    lack('a2', 9, 7, 2, 2, q('Sa Pa giữa đông, nắng trong, sáng sớm 3 °C. Thứ gì đang kìm cây lại?', 'Sa Pa in midwinter: clear sun, 3 °C at dawn. What holds plants back?'), q('Enzyme của chu trình Calvin chạy rất chậm khi lạnh.', 'Calvin cycle enzymes run very slowly in the cold.')),
    lack('a3', 10, 6, 1, 2, q('Đợt nóng 46 °C, ruộng vẫn đủ nước. Thứ gì đang kìm lúa lại?', 'A heatwave of 46 °C, yet the field has water. What holds the rice back?'), q('Nóng quá thì enzyme và màng trong lục lạp bị hỏng.', 'Too much heat damages enzymes and membranes in the chloroplast.')),
    lack('a4', 9, 2, 8, 1, q('Nhà kính đóng kín, đầy cây, nắng đẹp, 28 °C. Đến trưa cây chậm lại. Thiếu gì?', 'A sealed, crowded greenhouse, good sun, 28 °C. By noon plants slow down. What is short?'), q('Cả vườn đã hút gần cạn khí ấy. Mở cửa là có lại.', 'The plants have nearly used it up. Open a window and it returns.')),
    lack('a5', 10, 3, 8, 1, q('Lúa ngoài đồng, 30 °C, đủ nước, nắng đã dư. Thêm thứ gì thì nhanh hơn?', 'Rice outdoors at 30 °C with water and spare sunlight. More of what would speed it up?'), q('Không khí chỉ có khoảng 0,04% khí ấy.', 'Air holds only about 0.04% of it.')),
    lack('a6', 1, 8, 8, 0, q('Cây con dưới tán rừng rậm, ấm, đất nhả nhiều CO₂. Thứ gì đang kìm nó lại?', 'A seedling under dense forest: warm, with soil giving off CO₂. What holds it back?'), q('Khi một cây lớn đổ xuống, cây con lớn vọt lên.', 'When a big tree falls, the seedling shoots up.'))
  ];
  var KIND = [q('Cây C₃', 'C₃ plant'), q('Cây C₄', 'C₄ plant'), q('Cây CAM', 'CAM plant')];
  function kind(id, pump, night, answer, ask, why) { return { id: id, game: 'kind', pump: pump, night: night, opts: KIND, answer: answer, ask: ask, why: why }; }
  var KINDS = [
    kind('b1', 1, 1, 2, q('Xương rồng sa mạc chỉ mở khí khổng ban đêm. Nó thuộc kiểu nào?', 'A desert cactus opens its stomata only at night. Which kind is it?'), q('Đêm mát nên mở cửa ít mất nước.', 'Nights are cool, so open pores lose little water.')),
    kind('b2', 0, 0, 0, q('Ở lúa, Rubisco đón CO₂ thẳng từ không khí trong lá. Lúa thuộc kiểu nào?', 'In rice, Rubisco takes CO₂ straight from air in the leaf. Which kind is rice?'), q('Phần lớn cây trên Trái Đất theo kiểu này.', 'Most plants on Earth are like this.')),
    kind('b3', 0, 0, 0, q('Đậu tương: chất đầu tiên có CO₂ mới là chất 3 carbon. Nó thuộc kiểu nào?', 'Soybean: the first product holding new CO₂ has 3 carbons. Which kind is it?'), q('Tên kiểu cây lấy từ số carbon ấy.', 'The name comes from that carbon number.')),
    kind('b4', 1, 0, 1, q('Ngô: tế bào ngoài gom CO₂, tế bào trong làm đường, cùng lúc ban ngày. Nó thuộc kiểu nào?', 'Maize: outer cells gather CO₂, inner cells make sugar, both by day. Which kind is it?'), q('Hai loại tế bào chia việc theo chỗ.', 'Two cell types split the job by place.')),
    kind('b5', 1, 0, 1, q('Mía: chất đầu tiên có 4 carbon, trưa nắng gắt vẫn mở cửa làm đường. Nó thuộc kiểu nào?', 'Sugar cane: the first product has 4 carbons, and it works through fierce noon sun. Which kind is it?'), q('Mía là một trong những cây lớn nhanh nhất.', 'Cane is among the fastest-growing crops.')),
    kind('b6', 1, 1, 2, q('Dứa: đêm cất CO₂ thành acid, ngày đóng cửa lấy ra dùng. Nó thuộc kiểu nào?', 'Pineapple stores CO₂ as acid by night and uses it behind closed pores by day. Which kind is it?'), q('Một tế bào chia việc theo giờ.', 'One cell splits the job by time.'))
  ];
  var GAMES = [
    { id: 'lack', task: 'b11ps-t1', name: q('Thiếu thứ gì', 'What is short'), rule: q('Thứ thiếu nhất quyết định tốc độ. Thêm thứ khác cũng vô ích.', 'The scarcest thing sets the pace. More of the others is no use.'), cases: LACKS },
    { id: 'kind', task: 'b11ps-t2', name: q('Kiểu cây nào', 'Which kind of plant'), rule: q('Hỏi: gom CO₂ trước không? Chia việc theo chỗ hay theo giờ?', 'Ask: does it gather CO₂ first? Is the job split by place or by time?'), cases: KINDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function sun(x, y) { return path('M' + (x - 38) + ',' + y + ' H' + (x + 38) + ' M' + x + ',' + (y - 38) + ' V' + (y + 38), '#f59e0b', 6) + dot(x, y, 22, '#fde047'); }
  function pore(x, y, open) { return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * (open ? 24 : 11)) + '" cy="' + y + '" rx="11" ry="34" fill="#4ade80" stroke="' + INK + '" stroke-width="4"/>'; }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'lack') {
      s += path('M40,196 H360', INK, 5) + dot(90, 232, 16, '#fde047') + big(200, 242, 'CO₂', INK, 32) + big(310, 242, '°C', INK, 32);
      if (!done) return s + big(200, 128, '?', RED, 64);
      return s + '<g class="found" data-n="' + n + '">' + c.has.map(function (v, i) { return '<rect x="' + (60 + 110 * i) + '" y="' + (194 - 16 * v) + '" width="60" height="' + (16 * v) + '" fill="' + (i === n ? RED : '#4ade80') + '" stroke="' + INK + '" stroke-width="4"/>'; }).join('') + '</g>';
    }
    if (!done) return s + big(200, 156, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 2) return s + '<circle cx="72" cy="80" r="30" fill="#1e293b"/><circle cx="84" cy="70" r="24" fill="#f1f5f9"/>' + pore(72, 180, true) + path('M200,30 V244', '#94a3b8', 4) + sun(310, 80) + pore(310, 180, false) + '</g>';
    s += big(60, 146, 'CO₂', INK, 34) + path('M100,134 H132 M120,122 L132,134 L120,146', INK, 6) + '<rect x="146" y="84" width="96" height="100" rx="16" fill="#bbf7d0" stroke="' + INK + '" stroke-width="5"/>' + big(194, 148, n ? '4C' : '3C', INK, 40);
    return s + (n ? path('M250,134 H274 M264,124 L274,134 L264,144', INK, 6) + '<circle cx="330" cy="134" r="46" fill="#15803d" stroke="' + INK + '" stroke-width="5"/>' + dot(330, 134, 14, '#fde047') : '') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-photosynthesis-w', '.b11ps .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11ps .wk-seg{flex-wrap:wrap}.b11ps .wk-seg button{min-height:46px;min-width:48px}.b11ps .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11ps'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LACKS: LACKS, KINDS: KINDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-photosynthesis/pace-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

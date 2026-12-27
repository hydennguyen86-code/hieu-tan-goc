/* Widget for b12-epigenetics: (1) letters, tags or neither; (2) is a gene read, silent or absent.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** change game: seq = letters changed, mark = chemical tags changed. read game: has = the cell holds the gene, tight = silenced by tags or coiling. */
  function found(c) { return c.game === 'change' ? (c.seq ? 0 : c.mark ? 1 : 2) : (!c.has ? 2 : c.tight ? 1 : 0); }
  var CHANGE = [q('Chữ trong DNA', 'Letters of the DNA'), q('Dấu gắn trên DNA', 'Tags on the DNA'), q('Không đụng tới gene', 'Genes untouched')];
  function g1(id, seq, mark, answer, vi, e, why) { return { id: id, game: 'change', seq: seq, mark: mark, opts: CHANGE, answer: answer, ask: q(vi, e), why: why }; }
  var CHANGES = [
    g1('a1', 1, 0, 0, 'Một chữ G trong gene bị thay bằng chữ A', 'One G in a gene is swapped for an A', q('Đây là đột biến.', 'This is a mutation.')),
    g1('a2', 0, 0, 2, 'Nhuộm tóc màu hạt dẻ', 'Dyeing your hair chestnut', q('Thuốc chỉ đổi màu sợi tóc đã mọc. Tóc mới vẫn màu cũ.', 'Dye colours hair already grown. New hair has the old colour.')),
    g1('a3', 0, 0, 2, 'Bấm lỗ tai', 'Getting your ears pierced', q('Con sinh ra sau này không ai có sẵn lỗ tai.', 'No baby is ever born with pierced ears because of it.')),
    g1('a4', 0, 1, 1, 'Một nhóm nhỏ CH₃ bám thêm vào chữ C, chữ C vẫn là C', 'A small CH₃ group joins a C; the C is still a C', q('Trang sách không đổi chữ, chỉ thêm dấu.', 'The page keeps its letters and gains a mark.')),
    g1('a5', 0, 1, 1, 'Người hút thuốc lâu năm mất bớt nhóm CH₃ ở vài gene', 'A long-time smoker loses CH₃ groups at some genes', q('Nhìn các dấu này, người ta đoán được ai từng hút thuốc.', 'From these tags people can tell who has smoked.')),
    g1('a6', 1, 0, 0, 'Lúc sao chép, cả một đoạn DNA bị rơi mất', 'While copying, a whole stretch of DNA is lost', q('Mất chữ thì nội dung đổi thật.', 'Lost letters really change the text.'))
  ];
  var READ = [q('Đang được đọc', 'Being read'), q('Có nhưng im lặng', 'Present but silent'), q('Không có gene này', 'No such gene')];
  function g2(id, has, tight, answer, vi, e, why) { return { id: id, game: 'read', has: has, tight: tight, opts: READ, answer: answer, ask: q(vi, e), why: why }; }
  var READS = [
    g2('b1', 0, 0, 2, 'Gene làm chất diệp lục, trong da người', 'A gene for chlorophyll, in human skin', q('Bộ gene người không có trang này.', 'The human genome has no such page.')),
    g2('b2', 1, 0, 0, 'Gene hemoglobin, trong tuỷ xương', 'The haemoglobin gene, in bone marrow', q('Tuỷ xương đang làm hồng cầu.', 'Bone marrow is making red cells.')),
    g2('b3', 1, 0, 0, 'Gene insulin, trong tế bào beta của tuỵ', 'The insulin gene, in beta cells of the pancreas', q('Đây là nơi làm ra insulin.', 'This is where insulin is made.')),
    g2('b4', 1, 1, 1, 'Gene insulin, trong tế bào da', 'The insulin gene, in a skin cell', q('Trang này vẫn còn, chỉ bị gấp lại.', 'The page is still there, just folded shut.')),
    g2('b5', 1, 1, 1, 'Gene hemoglobin, trong tế bào thần kinh', 'The haemoglobin gene, in a nerve cell', q('Tế bào thần kinh không vác oxygen đi đâu cả.', 'A nerve cell does not carry oxygen anywhere.')),
    g2('b6', 0, 0, 2, 'Gene làm tơ nhện, trong con bò', 'A gene for spider silk, in a cow', q('Muốn có thì phải ghép gene từ nhện sang.', 'It would have to be added from a spider.'))
  ];
  var GAMES = [
    { id: 'change', task: 'b12eg-t1', name: q('Cái gì vừa đổi', 'What has changed'), rule: q('Chuyện này làm đổi thứ gì?', 'What does this change?'), cases: CHANGES },
    { id: 'read', task: 'b12eg-t2', name: q('Trang mở, trang gấp', 'Open page, folded page'), rule: q('Gene ấy trong tế bào này ra sao?', 'What is this gene doing in this cell?'), cases: READS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function strip(y, odd) { var s = '', i; for (i = 0; i < 7; i++) s += '<rect x="' + (46 + i * 44) + '" y="' + y + '" width="38" height="48" rx="6" fill="' + (odd && i === 3 ? RED : '#bfdbfe') + '" stroke="' + INK + '" stroke-width="5"/>'; return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f7fee7"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'change') return s + strip(138, n === 0) + (n === 1 ? path('M109,136 V104 M241,136 V104', INK, 6) + '<circle cx="109" cy="92" r="15" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="5"/><circle cx="241" cy="92" r="15" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="5"/>' : '') + '</g>';
    if (n === 0) return s + '<path d="M200,86 Q140,58 66,80 V204 Q140,182 200,210 Q260,182 334,204 V80 Q260,58 200,86 Z" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + path('M200,86 V208', INK, 5) + path('M88,108 H176 M88,134 H176 M88,160 H176 M224,108 H312 M224,134 H312 M224,160 H312', GREEN, 7) + '</g>';
    if (n === 1) return s + '<rect x="136" y="66" width="128" height="148" rx="10" fill="#a3a3a3" stroke="' + INK + '" stroke-width="7"/>' + path('M158,66 V214', INK, 6) + '</g>';
    return s + '<rect x="136" y="66" width="128" height="148" rx="10" fill="#fff" stroke="#94a3b8" stroke-width="7"/>' + path('M160,96 L240,184 M240,96 L160,184', RED, 12) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-epigenetics-w', '.b12eg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12eg .wk-seg{flex-wrap:wrap}.b12eg .wk-seg button{min-height:46px;min-width:48px}.b12eg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12eg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CHANGES: CHANGES, READS: READS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-epigenetics/tag-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

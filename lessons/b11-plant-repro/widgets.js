/* Widget for b11-plant-repro: (1) seed, body part or tissue culture; (2) what each flower part becomes.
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
  /** flower: made through flowers (meets pollen). lab: grown from tissue in a jar. Flower parts: ovule -> seed, ovary -> fruit, none -> falls. */
  function found(c) {
    if (c.game === 'way') return c.flower ? 0 : c.lab ? 2 : 1;
    return c.part === 'ovule' ? 1 : c.part === 'ovary' ? 2 : 0;
  }
  var WAY = [q('Hữu tính, qua hạt', 'Sexual, by seed'), q('Sinh dưỡng', 'From a body part'), q('Nuôi cấy mô', 'Tissue culture')];
  function way(id, flower, lab, answer, ask, why) { return { id: id, game: 'way', flower: flower, lab: lab, opts: WAY, answer: answer, ask: ask, why: why }; }
  var WAYS = [
    way('a1', 1, 0, 0, q('Đậu trong vườn già, vỏ nứt, hạt văng ra rồi mọc. Cách nào?', 'Garden beans ripen, pods split, seeds fly out and sprout. Which way?'), q('Hạt là con của hai giao tử gặp nhau.', 'A seed comes from two sex cells that met.')),
    way('a2', 0, 1, 2, q('Từ một đỉnh chồi lan bé xíu, phòng thí nghiệm có hàng nghìn cây trong lọ. Cách nào?', 'From one tiny orchid shoot tip, a lab gets thousands of plants in jars. Which way?'), q('Môi trường sạch, đủ chất và hormone.', 'A clean medium with nutrients and hormones.')),
    way('a3', 0, 1, 2, q('Chuối già lùn giống sạch bệnh, cây nào cũng đều nhau, giao trong bầu nhỏ. Cách nào?', 'Disease-free banana plants, all alike, arrive as small plugs. Which way?'), q('Lấy mô sạch virus nên cây con sạch.', 'Clean tissue gives clean plants.')),
    way('a4', 0, 0, 1, q('Củ khoai lang để quên trong bếp mọc mầm. Cách nào?', 'A sweet potato forgotten in the kitchen sprouts. Which way?'), q('Củ khoai là rễ phình to, không phải hạt.', 'It is a swollen root, not a seed.')),
    way('a5', 0, 0, 1, q('Cắt đoạn thân rau muống, cắm xuống đất ẩm, vài hôm ra rễ. Cách nào?', 'A cut stem of water spinach pushed into wet soil roots within days. Which way?'), q('Cây con là bản sao của cây mẹ.', 'The new plant copies its parent.')),
    way('a6', 1, 0, 0, q('Ong bay qua vườn bưởi, rồi quả bưởi có hạt; đem hạt ấy gieo. Cách nào?', 'Bees visit a pomelo orchard, the fruit has seeds, and you sow them. Which way?'), q('Cây con có thể ngọt hơn hoặc chua hơn cây mẹ.', 'The young tree may be sweeter or sourer than its parent.'))
  ];
  var PART = [q('Rụng hoặc héo', 'Falls or withers'), q('Thành hạt', 'Becomes a seed'), q('Thành quả', 'Becomes the fruit')];
  function part(id, p, answer, ask, why) { return { id: id, game: 'part', part: p, opts: PART, answer: answer, ask: ask, why: why }; }
  var PARTS = [
    part('b1', 'ovary', 2, q('Bầu nhuỵ phình dần, đẩy đài hoa ra. Rồi nó ra sao?', 'The ovary swells and pushes the sepals outward. What does it become?'), q('Phần con ăn ở quả đu đủ chính là vách bầu.', 'The part of a papaya you eat is the ovary wall.')),
    part('b2', 'petal', 0, q('Cánh hoa mướp vàng rực gọi ong. Ong tới rồi, nó ra sao?', 'Bright yellow gourd petals call bees. Once bees have come, what happens to them?'), q('Xong việc thì cây không nuôi nữa.', 'The job is done, so the plant stops feeding them.')),
    part('b3', 'stamen', 0, q('Nhị hoa đã tung hết phấn. Rồi nó ra sao?', 'The stamens have shed all their pollen. What happens to them?'), q('Con vẫn thấy vài sợi khô ở đuôi quả táo.', 'You can still see dry threads at the end of an apple.')),
    part('b4', 'ovule', 1, q('Trong bầu có noãn; noãn đã thụ tinh. Rồi noãn ra sao?', 'Inside the ovary lies an ovule, now fertilised. What does the ovule become?'), q('Hợp tử thành phôi, bên cạnh có đồ ăn dự trữ.', 'The zygote becomes an embryo with stored food beside it.')),
    part('b5', 'ovule', 1, q('Đu đủ có mấy trăm noãn, noãn nào cũng gặp phấn. Chúng ra sao?', 'A papaya has hundreds of ovules, each reached by pollen. What do they become?'), q('Bao nhiêu chấm đen là bấy nhiêu lần thụ tinh.', 'Each black dot was one fertilisation.')),
    part('b6', 'ovary', 2, q('Quả bí non sau khi thụ phấn thì lớn vù vù. Đó là phần nào của hoa, và nó ra sao?', 'After pollination a baby squash grows fast. It was the ovary of the flower. What does it become?'), q('Hoa cái mang sẵn “quả tí hon” dưới cánh.', 'A female flower carries a tiny “fruit” below its petals.'))
  ];
  var GAMES = [
    { id: 'way', task: 'b11pf-t1', name: q('Cách nào', 'Which way'), rule: q('Hỏi: có đi qua hoa và hạt không? Nếu không, làm trong lọ hay ngoài vườn?', 'Ask: does it go through flower and seed? If not, in a jar or in the garden?'), cases: WAYS },
    { id: 'part', task: 'b11pf-t2', name: q('Rồi ra sao', 'What becomes of it'), rule: q('Hỏi: phần này chứa gì? Nó còn việc phải làm sau khi thụ tinh không?', 'Ask: what does this part hold? Does it still have a job after fertilisation?'), cases: PARTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function oval(x, y, a, b, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function sprout(x, y) { return path('M' + x + ',' + y + ' V' + (y - 60) + ' M' + x + ',' + (y - 24) + ' L' + (x - 24) + ',' + (y - 44) + ' M' + x + ',' + (y - 34) + ' L' + (x + 24) + ',' + (y - 56), '#16a34a', 9); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'way') {
      if (n === 0) return s + dot(80, 110, 16, '#fde047') + dot(80, 170, 22, '#f9a8d4') + path('M120,140 H160 M148,128 L160,140 L148,152', INK, 6) + oval(204, 140, 26, 18, '#d6a76a') + path('M246,140 H286 M274,128 L286,140 L274,152', INK, 6) + sprout(334, 176) + '</g>';
      if (n === 1) return s + oval(100, 160, 56, 32, '#c084fc') + path('M176,140 H226 M214,128 L226,140 L214,152', INK, 6) + sprout(270, 190) + sprout(334, 190) + '</g>';
      return s + [70, 200, 330].map(function (x) { return '<rect x="' + (x - 42) + '" y="60" width="84" height="150" rx="12" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/><rect x="' + (x - 40) + '" y="166" width="80" height="42" rx="8" fill="#fde68a"/>' + sprout(x, 170); }).join('') + '</g>';
    }
    if (n === 0) return s + path('M200,40 V110', '#16a34a', 12) + [[120, 190], [180, 220], [250, 196], [310, 224]].map(function (p) { return oval(p[0], p[1], 28, 13, '#f9a8d4'); }).join('') + '</g>';
    if (n === 1) return s + oval(200, 137, 78, 54, '#d6a76a') + path('M176,150 Q196,110 226,128 M196,132 L186,108', '#16a34a', 9) + '</g>';
    return s + oval(200, 145, 92, 74, '#fb923c') + oval(200, 145, 44, 32, '#fed7aa') + [180, 200, 220].map(function (x) { return dot(x, 146, 8, INK); }).join('') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-plant-repro-w', '.b11pf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11pf .wk-seg{flex-wrap:wrap}.b11pf .wk-seg button{min-height:46px;min-width:48px}.b11pf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11pf'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WAYS: WAYS, PARTS: PARTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-plant-repro/flower-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

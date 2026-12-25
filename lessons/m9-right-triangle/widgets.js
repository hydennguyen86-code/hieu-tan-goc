/* m9-right-triangle widget "tree-height" (Toán 9, Chương IV Bài 12). Two games, guess first, then the picture shows the result:
 *   "Góc 45°": type a height (or a distance) when the angle of elevation is 45°.
 *   "Chọn phép tính": pick the calculation that gives the missing side.
 * Only the first answer of each case counts. Every picture has ONE scale for both axes, so each angle is drawn exactly.
 * All cases, numbers and drawings are self-written. Pure data: KL.widgets['m9-right-triangle/tree-height'].model (no DOM).
 */
(function (root) {
  'use strict';
  var KL = root.KL, RAD = Math.PI / 180;

  function r2(v) { return Math.round(v * 100) / 100; }
  /** Height H = eye + d * tan(angle), metres, rounded to 2 decimal places. */
  function height(d, angleDeg, eye) {
    var dist = Number(d), deg = Number(angleDeg), e = eye === undefined ? 0 : Number(eye);
    if (!(dist > 0) || !(deg > 0 && deg < 90)) throw new Error('invalid distance or angle');
    return r2(e + dist * Math.tan(deg * RAD));
  }
  function tasksDone(state) {
    var s = state || {};
    return { tried45: !!s.saw45, triedDist: !!s.changedDist };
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

  /* Game 1. find 'h': the height is asked; find 'd': the distance is asked. */
  var EASY = [
    { id: 'e1', d: 8, eye: 1.5, find: 'h', ask: { vi: 'Con đứng cách cây 8 m, mắt cao 1,5 m, thấy ngọn cây ở góc 45°. Cây cao bao nhiêu mét?', en: 'You stand 8 m from a tree. Your eyes are 1.5 m above the ground and you see the treetop at 45°. How tall is the tree, in metres?' } },
    { id: 'e2', d: 11, eye: 0, find: 'h', ask: { vi: 'Máy ngắm đặt sát đất, cách cây 11 m, thấy ngọn cây ở góc 45°. Cây cao bao nhiêu mét?', en: 'A sighting tool lies on the ground 11 m from a tree and sees the treetop at 45°. How tall is the tree, in metres?' } },
    { id: 'e3', d: 12, eye: 1.5, find: 'd', ask: { vi: 'Cây cao 13,5 m, mắt con cao 1,5 m. Con phải đứng cách cây bao nhiêu mét để thấy ngọn cây ở góc 45°?', en: 'The tree is 13.5 m tall and your eyes are 1.5 m above the ground. How many metres from the tree must you stand to see the top at 45°?' } },
    { id: 'e4', d: 6, eye: 1.5, find: 'h', ask: { vi: 'Con đứng cách cây 6 m, mắt cao 1,5 m, thấy ngọn cây ở góc 45°. Cây cao bao nhiêu mét?', en: 'You stand 6 m from a tree. Your eyes are 1.5 m above the ground and you see the treetop at 45°. How tall is the tree, in metres?' } }
  ];
  function easyAnswer(c) { return c.find === 'h' ? c.d + c.eye : c.d; }

  /* Game 2. have / want: which side of the angle is known / asked (hyp, opp, adj). ops: "s" multiplies, "/s" divides by. */
  var PICK = [
    { id: 'cable', angle: 25, have: 'hyp', len: 50, want: 'opp', scale: 5, ops: ['sin', 'cos', 'tan'],
      ask: { vi: 'Cáp treo dài 50 m, dốc 25°. Đầu trên cao hơn đầu dưới bao nhiêu mét?', en: 'A 50 m cable slopes at 25°. How many metres higher is its top end?' }, name: { vi: 'độ cao', en: 'height' } },
    { id: 'roof', angle: 32, have: 'hyp', len: 6, want: 'adj', scale: 28, ops: ['tan', 'sin', 'cos'],
      ask: { vi: 'Thanh kèo dài 6 m, dốc 32°. Từ mép mái vào tới giữa nhà theo phương ngang là bao nhiêu mét?', en: 'A 6 m roof beam slopes at 32°. How far is it across, from the edge to the middle of the house?' }, name: { vi: 'bề ngang', en: 'width' } },
    { id: 'lamp', angle: 50, have: 'adj', len: 9, want: 'opp', scale: 13, ops: ['sin', 'cos', 'tan'],
      ask: { vi: 'Máy ngắm đặt sát đất, cách cột đèn 9 m, thấy đỉnh cột ở góc 50°. Cột cao bao nhiêu mét?', en: 'A sighting tool on the ground, 9 m from a lamp post, sees its top at 50°. How tall is the post?' }, name: { vi: 'chiều cao', en: 'height' } },
    { id: 'boat', angle: 28, have: 'opp', len: 30, want: 'adj', scale: 4, ops: ['tan', 'cot', 'cos'],
      ask: { vi: 'Vách đá cao 30 m. Từ thuyền nhìn lên đỉnh vách thấy góc 28°. Thuyền cách vách bao nhiêu mét?', en: 'A cliff is 30 m high. From a boat its top is seen at 28°. How far is the boat from the cliff?' }, name: { vi: 'khoảng cách', en: 'distance' } },
    { id: 'stairs', angle: 33, have: 'opp', len: 6, want: 'hyp', scale: 17, ops: ['sin', '/sin', '/cos'],
      ask: { vi: 'Thang cuốn dốc 33°, đưa người lên cao 6 m. Thang dài bao nhiêu mét?', en: 'An escalator slopes at 33° and lifts people 6 m. How long is it?' }, name: { vi: 'chiều dài thang', en: 'length' } },
    { id: 'wire', angle: 55, have: 'hyp', len: 7, want: 'adj', scale: 28, ops: ['cos', 'tan', 'sin'],
      ask: { vi: 'Dây néo cột dài 7 m, tạo với mặt đất góc 55°. Chỗ buộc dây dưới đất cách chân cột bao nhiêu mét?', en: 'A 7 m wire holds a pole and makes 55° with the ground. How far is its lower end from the pole?' }, name: { vi: 'khoảng cách', en: 'distance' } }
  ];
  /* tỉ số = side on top / side below */
  var RATIO = { sin: ['opp', 'hyp'], cos: ['adj', 'hyp'], tan: ['opp', 'adj'], cot: ['adj', 'opp'] };
  var SIDE = { hyp: { vi: 'cạnh huyền', en: 'the hypotenuse' }, opp: { vi: 'cạnh đối', en: 'the opposite leg' }, adj: { vi: 'cạnh kề', en: 'the adjacent leg' } };
  function trig(f, deg) { var t = deg * RAD; return f === 'sin' ? Math.sin(t) : f === 'cos' ? Math.cos(t) : f === 'tan' ? Math.tan(t) : 1 / Math.tan(t); }
  function value(c, op) { return op.charAt(0) === '/' ? c.len / trig(op.slice(1), c.angle) : c.len * trig(op, c.angle); }
  function opText(c, op) { return op.charAt(0) === '/' ? c.len + ' : ' + op.slice(1) + ' ' + c.angle + '°' : c.len + ' · ' + op + ' ' + c.angle + '°'; }
  /** The three sides, worked out from the known one. */
  function sides(c) {
    var hyp = c.have === 'hyp' ? c.len : c.have === 'opp' ? c.len / trig('sin', c.angle) : c.len / trig('cos', c.angle);
    return { hyp: hyp, opp: hyp * trig('sin', c.angle), adj: hyp * trig('cos', c.angle) };
  }
  function pickAnswer(c) {   // the one calculation whose ratio links the two sides
    for (var i = 0; i < c.ops.length; i++) {
      var o = c.ops[i], div = o.charAt(0) === '/', r = RATIO[div ? o.slice(1) : o];
      if (div ? r[0] === c.have && r[1] === c.want : r[0] === c.want && r[1] === c.have) return i;
    }
    return -1;
  }
  var NEED = { easy: 2, pick: 4 };
  var model = { height: height, tasksDone: tasksDone, marks: marks, EASY: EASY, easyAnswer: easyAnswer, PICK: PICK, RATIO: RATIO, sides: sides, value: value, pickAnswer: pickAnswer, opText: opText, NEED: NEED };

  function num(v, digits) { var s = digits === undefined ? String(v) : v.toFixed(digits); return { vi: s.replace('.', ','), en: s }; }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  var AGAIN = { vi: 'Con làm đúng một hình mới rồi quay lại hình này nhé.', en: 'Get a new one right, then come back to this one.' };
  var REOPEN = { vi: 'Các hình còn lại đã mở lại, con thử lại nhé.', en: 'The remaining ones are open again. Have another go.' };
  var FREED = { vi: 'Hình làm sai lúc trước đã mở lại.', en: 'The ones you missed are open again.' };
  var RIGHT = { vi: 'Đúng.', en: 'Right.' }, WRONG = { vi: 'Chưa đúng.', en: 'Not yet.' };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, S = KL.svg;
    ui.addStyle('m9-right-triangle-w', '.m9rt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9rt .wk-seg button,.m9rt .wk-btn{min-height:46px;min-width:48px}' +
      '.m9rt .wk-group{margin-top:.6rem}.m9rt input{width:6.5rem;min-height:46px;font-size:1.25rem;text-align:center;border:2px solid #94a3b8;border-radius:12px}.m9rt .wk-controls{align-items:center;gap:.6rem}');
    var LIST = { easy: EASY, pick: PICK };
    var book = { easy: marks(EASY.map(function (c) { return c.id; })), pick: marks(PICK.map(function (c) { return c.id; })) };
    var st = { mode: 'easy', at: { easy: 0, pick: 0 }, note: {}, seen: {}, pressed: null };   // seen: the case whose result is on show
    var wrap = h('div.m9rt'), redraw = [];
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
    function cur(kind) { return LIST[kind][st.at[kind]]; }
    function caseRow(kind) {
      return seg(kind + '-case', { vi: 'Con chọn hình', en: 'Pick a picture' }, LIST[kind].map(function (_, i) { return i; }), function (i) {
        var id = LIST[kind][i].id, m = book[kind].ok[id] ? 'ok' : book[kind].lock[id] ? 'lock' : '', t = (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[kind] === i, mark: m, label: { vi: t, en: t } };
      }, function (i) {
        if (book[kind].lock[LIST[kind][i].id]) { st.note[kind] = join({ vi: 'Hình ' + (i + 1) + ' đang để sau.', en: 'Picture ' + (i + 1) + ' is waiting.' }, AGAIN); return; }
        st.at[kind] = i; st.note[kind] = null; st.seen[kind] = null; st.pressed = null; input.value = '';
      });
    }
    /** Counts the first answer of the case on screen. Returns false when it was already answered. */
    function open(kind) {
      var id = cur(kind).id, b = book[kind];
      if (b.ok[id]) { st.note[kind] = { vi: 'Hình này con làm đúng rồi. Con chọn hình khác nhé.', en: 'You already have this one. Pick another picture.' }; return false; }
      if (b.lock[id]) { st.note[kind] = join({ vi: 'Hình này đang để sau.', en: 'This one is waiting.' }, AGAIN); return false; }
      return true;
    }
    function close(kind, right, why, task) {
      var b = book[kind], res = b.guess(cur(kind).id, right);
      st.seen[kind] = cur(kind).id;
      st.note[kind] = join(join(right ? RIGHT : WRONG, why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED[kind]) ctx.done(task);
    }

    /* ---------- game 1: 45 degrees ---------- */
    function checkEasy() {
      var c = cur('easy'), raw = String(input.value).trim().replace(',', '.').replace(/\s*m$/i, ''), g = Number(raw), a = easyAnswer(c), H = num(c.d + c.eye);
      if (!open('easy')) return;
      if (!raw || !(g > 0)) { st.note.easy = { vi: 'Con gõ một số mét vào ô trước đã.', en: 'Type a number of metres in the box first.' }; return; }
      var right = Math.abs(g - a) < 1e-9, up = { vi: 'Góc 45° có tan 45° = 1, nên hai cạnh góc vuông bằng nhau.', en: 'tan 45° = 1, so the two legs are equal.' }, end, slip = null;
      if (c.find === 'd') {
        end = { vi: 'Phần cây trên tầm mắt là 13,5 − 1,5 = 12 m, con đứng cách cây đúng 12 m.', en: 'The part above your eyes is 13.5 − 1.5 = 12 m, so you stand 12 m away.' };
        if (g === 13.5 || g === 15) slip = { vi: 'Tam giác chỉ tính từ tầm mắt trở lên.', en: 'The triangle starts at eye level.' };
      } else if (c.eye) {
        end = { vi: 'Phần trên tầm mắt cao ' + c.d + ' m, thêm 1,5 m từ mắt xuống đất là ' + H.vi + ' m.', en: 'The part above your eyes is ' + c.d + ' m. Add the 1.5 m below your eyes: ' + H.en + ' m.' };
        if (g === c.d) slip = { vi: 'Con còn thiếu phần từ mắt xuống đất.', en: 'You left out the part below your eyes.' };
      } else {
        end = { vi: 'Máy sát đất nên cây cao đúng ' + c.d + ' m.', en: 'The tool is on the ground, so the tree is exactly ' + c.d + ' m tall.' };
        if (g === c.d + 1.5) slip = { vi: 'Máy nằm sát đất, không cộng tầm mắt.', en: 'The tool is on the ground, so no eye height is added.' };
      }
      close('easy', right, join(right || !slip ? up : join(slip, up), end), 'measure-45');
    }
    var input = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'data-role': 'easy-input', 'aria-label': 'Số mét / Metres', onkeydown: function (e) { if (e.key === 'Enter') { checkEasy(); render(); } } });
    var ask = { easy: h('div.wk-readout', { 'data-role': 'ask-easy' }), pick: h('div.wk-readout', { 'data-role': 'ask-pick' }) }, asked = {};
    var msg = { easy: h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-easy' }), pick: h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-pick' }) };
    function picture(alt) { var p = S.create(400, 268, { alt: alt }); p.setAttribute('data-role', 'picture'); return p; }
    var pic = {
      easy: picture({ vi: 'Người ngắm ngọn cây ở góc 45°, hai trục vẽ cùng một tỉ lệ', en: 'A person sees a treetop at 45°, drawn to scale' }),
      pick: picture({ vi: 'Tam giác vuông có một cạnh và một góc đã biết, vẽ đúng tỉ lệ', en: 'A right triangle with one side and one angle known, drawn to scale' })
    };
    var panel = {
      easy: h('div', { 'data-role': 'panel-easy' }, [caseRow('easy'), ask.easy, pic.easy,
        h('div.wk-controls', null, [h('span.wk-label', null, [bi({ vi: 'Con đoán (m)', en: 'Your guess (m)' })]), input,
          h('button.wk-btn', { type: 'button', 'data-role': 'easy-check', onclick: function () { checkEasy(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]), msg.easy]),
      pick: h('div', { 'data-role': 'panel-pick' }, [caseRow('pick'), ask.pick, pic.pick,
        seg('pick-op', { vi: 'Phép tính nào đúng?', en: 'Which calculation is right?' }, [0, 1, 2], function (i) {
          var c = cur('pick'), t = opText(c, c.ops[i]);
          return { pressed: st.pressed === i, label: { vi: t, en: t } };
        }, function (i) { if (open('pick')) { st.pressed = i; checkPick(i); } }), msg.pick])
    };

    /* ---------- game 2: choose the calculation ---------- */
    function checkPick(i) {
      var c = cur('pick'), k = pickAnswer(c), op = c.ops[k], f = op.replace('/', ''), v = num(value(c, op), 1), mine = c.ops[i].replace('/', ''), r = RATIO[f], slip = null;
      function side(s) { return s === c.want ? c.name : num(c.len); }
      var why = {
        vi: 'Con cần ' + SIDE[c.want].vi + ', đã biết ' + SIDE[c.have].vi + '. ' + f + ' ' + c.angle + '° = ' + side(r[0]).vi + ' : ' + side(r[1]).vi + ', nên ' + c.name.vi + ' = ' + opText(c, op) + ' ≈ ' + v.vi + ' m.',
        en: 'You need ' + SIDE[c.want].en + ' and know ' + SIDE[c.have].en + '. ' + f + ' ' + c.angle + '° = ' + side(r[0]).en + ' : ' + side(r[1]).en + ', so ' + c.name.en + ' = ' + opText(c, op) + ' ≈ ' + v.en + ' m.'
      };
      if (i !== k) {
        if (mine === f) slip = { vi: 'Nhân như vậy ra số nhỏ hơn ' + c.len + ', mà cạnh huyền phải dài nhất.', en: 'That gives less than ' + c.len + ', but the hypotenuse must be the longest side.' };
        else if (mine === 'tan' && f === 'cot') slip = { vi: 'Phép tính ấy ngược: tan 28° là cạnh đối chia cạnh kề.', en: 'That is upside down: tan 28° is opposite over adjacent.' };
        else slip = { vi: mine + ' nối ' + SIDE[RATIO[mine][0]].vi + ' với ' + SIDE[RATIO[mine][1]].vi + '.', en: mine + ' links ' + SIDE[RATIO[mine][0]].en + ' and ' + SIDE[RATIO[mine][1]].en + '.' };
      }
      close('pick', i === k, slip ? join(slip, why) : why, 'change-dist');
    }

    wrap.appendChild(seg('mode', { vi: 'Con chọn trò nào?', en: 'Which game?' }, ['easy', 'pick'], function (v) {
      return { pressed: st.mode === v, label: v === 'easy' ? { vi: 'Góc 45°', en: '45° angle' } : { vi: 'Chọn phép tính', en: 'Choose the calculation' } };
    }, function (v) { st.mode = v; }));
    wrap.appendChild(panel.easy); wrap.appendChild(panel.pick);

    /* ---------- pictures ---------- */
    var INK = '#0f172a', BLUE = '#1e3a8a', RED = '#b91c1c', AMBER = '#92400e', BG = '<rect width="400" height="268" rx="16" fill="#f8fafc"/>';
    function lab(x, y, t, fill, anchor) { return S.t(r2(x), r2(y), t.vi, t.en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    function line(x1, y1, x2, y2, color, w, cls, dash) { return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' + color + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="7 5"' : '') + ' stroke-linecap="round"/>'; }
    /** Angle at P (ray to the right, ray up): arc of radius r and the label fitted between the two rays. */
    function angle(x, y, deg, r) {
      var t = deg + '°';
      return '<path d="' + S.arcPath(r2(x), r2(y), r, 0, deg) + '" fill="none" stroke="' + AMBER + '" stroke-width="2.5"/>' + lab(x + Math.max(r + 9, 27 / Math.tan(deg * RAD) + 9), y - 8, { vi: t, en: t }, AMBER, 'start');
    }
    function metres(v, digits, about) { var n = num(v, digits), a = about ? '≈ ' : ''; return { vi: a + n.vi + ' m', en: a + n.en + ' m' }; }
    var ASK = { vi: '?', en: '?' };

    function drawEasy() {
      var c = cur('easy'), U = 15, G = 216, x = 96, X = x + c.d * U, e = G - c.eye * U, top = e - c.d * U, seen = st.seen.easy === c.id;
      var H = metres(c.d + c.eye), D = metres(c.d);
      var s = BG + line(14, G, 386, G, '#64748b', 3) + line(X, G, X, top + 6, '#92400e', 8) +
        '<circle cx="' + X + '" cy="' + r2(top + 17) + '" r="17" fill="#86efac" stroke="#166534" stroke-width="2"/>';
      s += c.eye ? line(x, G, x, e + 4, INK, 5) + '<circle cx="' + x + '" cy="' + r2(e) + '" r="6" fill="' + INK + '"/>' : '<rect x="' + (x - 14) + '" y="' + (G - 6) + '" width="14" height="6" fill="' + INK + '"/>';
      if (c.eye) s += line(x, e, X, e, BLUE, 2.5, 'eye', true) + lab(x - 14, G - 31, metres(c.eye), INK, 'end');
      s += line(x, e, X, top, RED, 2.5, 'sight') + angle(x, e, 45, 26);
      s += lab((x + X) / 2, G + 25, c.find === 'd' && !seen ? ASK : D, BLUE) + lab(X + 28, (G + top) / 2 + 12, c.find === 'h' && !seen ? ASK : H, RED, 'start');
      pic.easy.innerHTML = s;
    }
    function drawPick() {
      var c = cur('pick'), L = sides(c), U = c.scale, seen = st.seen.pick === c.id, G = 206, run = L.adj * U, up = L.opp * U;
      var x = c.id === 'roof' ? 46 : Math.max(30, 150 - run / 2), X = x + run, T = G - up, s = BG;
      if (c.id === 'boat') s += '<rect x="14" y="' + G + '" width="372" height="7" fill="#bae6fd"/><path d="M' + r2(x - 16) + ',' + (G - 7) + ' H' + r2(x + 10) + ' L' + r2(x + 4) + ',' + G + ' H' + r2(x - 11) + ' Z" fill="#92400e"/>';
      else if (c.id !== 'roof') s += line(14, G + 3, 386, G + 3, '#94a3b8', 3);
      if (c.id === 'roof') s += '<polygon points="' + r2(X) + ',' + G + ' ' + r2(X + run) + ',' + G + ' ' + r2(X) + ',' + r2(T) + '" fill="#fef3c7" stroke="#d6a56a" stroke-width="2"/>';
      if (c.id === 'lamp') s += '<circle cx="' + r2(X) + '" cy="' + r2(T - 8) + '" r="8" fill="#facc15" stroke="#92400e" stroke-width="2"/>';
      s += '<polygon class="tri" points="' + r2(x) + ',' + G + ' ' + r2(X) + ',' + G + ' ' + r2(X) + ',' + r2(T) + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M' + r2(X - 12) + ',' + G + ' v-12 h12" fill="none" stroke="' + INK + '" stroke-width="2"/>' + angle(x, G, c.angle, 26);
      function text(k) { return k === c.have ? metres(c.len) : k === c.want ? (seen ? metres(L[k], 1, true) : ASK) : null; }
      function color(k) { return k === c.have ? BLUE : RED; }
      if (text('hyp')) s += lab(x + run / 2 - 14, G - up / 2 - (c.want === 'hyp' && seen ? 36 : 12), text('hyp'), color('hyp'), 'end');
      if (text('adj')) s += lab(x + run / 2, G + 31, text('adj'), color('adj'));
      if (text('opp')) s += lab(X + 12, G - up / 2 + 8, text('opp'), color('opp'), 'start');
      pic.pick.innerHTML = s;
    }

    function start(kind) {
      var n = book[kind].count();
      return kind === 'easy' ? { vi: 'Gõ số mét rồi bấm Kiểm tra. Đã đúng ' + n + ' hình.', en: 'Type the metres, then press Check. Right so far: ' + n + '.' }
        : { vi: 'Xem cạnh đã biết và cạnh cần tìm rồi bấm một phép tính. Đã đúng ' + n + ' hình.', en: 'Look at the known side and the missing side, then press a calculation. Right so far: ' + n + '.' };
    }
    function render() {
      ['easy', 'pick'].forEach(function (k) {
        panel[k].hidden = st.mode !== k;
        if (asked[k] !== cur(k).id) { clear(ask[k]).appendChild(bi(cur(k).ask)); asked[k] = cur(k).id; }
        clear(msg[k]).appendChild(bi(st.note[k] || start(k)));
      });
      redraw.forEach(function (f) { f(); });
      drawEasy(); drawPick();
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-right-triangle/tree-height', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for b8-balance: (1) which part of the inner ear reports (loops, small sacs, neither), (2) do the eyes and the inner ear tell the brain the same story.
 * Every guess comes before its result; only the first guess of a case counts. Situations are made up; drawings are simplified, not to scale.
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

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
  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8', OCHRE = '#b45309', SKIN = '#f5d0b0';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function oval(x, y, rx, ry, fill, stroke, w, more) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function box(x, y, w, h, r, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function turn(deg, art) { return '<g transform="rotate(' + deg + ')">' + art + '</g>'; }
  /** Balance part of the inner ear, centre 0,0, about 130 wide: three loops and two small sacs. on = 'canal' | 'sac' | 'none' | undefined (no report shown). */
  function ear(on) {
    var c = on === 'canal', s = on === 'sac', b = c ? BLUE : '#60a5fa', w = c ? 10 : 7;
    return path('M22,22 Q30,50 58,48 Q76,42 70,26 Q60,14 50,26 Q48,36 58,36', '#cbd5e1', 9) +
      '<g class="canals" data-on="' + (c ? 1 : 0) + '">' + oval(-14, -28, 15, 30, 'none', b, w, ' transform="rotate(-32 -14 -28)"') + oval(20, -30, 15, 30, 'none', b, w, ' transform="rotate(28 20 -30)"') + oval(-32, 8, 30, 13, 'none', b, w) + '</g>' +
      '<g class="sacs" data-on="' + (s ? 1 : 0) + '">' + oval(6, 6, 17, 13, s ? '#f59e0b' : '#fde68a', s ? OCHRE : '#d97706', s ? 5 : 3) + oval(20, 28, 11, 13, s ? '#f59e0b' : '#fde68a', s ? OCHRE : '#d97706', s ? 5 : 3) + '</g>' +
      (c ? path('M-56,-52 L-68,-64 M4,-70 V-86 M56,-58 L68,-70', BLUE, 6) : '') + (s ? path('M44,2 L62,-6 M-8,34 L-22,48 M12,52 L8,68', OCHRE, 6) : '');
  }
  function eye() { return shape('M-28,0 Q0,-26 28,0 Q0,26 -28,0 Z', '#ffffff') + dot(0, 0, 11, '#7dd3fc', INK) + dot(0, 0, 4, INK, INK); }
  function earOut() { return shape('M-14,24 Q-22,4 -18,-10 Q-10,-30 8,-26 Q24,-18 16,2 Q8,12 6,20 Q-2,32 -14,24 Z', SKIN) + path('M-8,-8 Q0,-20 8,-10 Q8,0 0,6', LINE, 3); }
  /** Reports: a wavy arrow = "moving", a square = "still". */
  function report(move) { return move ? path('M-34,0 Q-24,-16 -14,0 Q-4,16 6,0 Q16,-16 22,0 M14,-10 L30,0 L14,10', OCHRE, 6) : box(-15, -15, 30, 30, 5, '#e2e8f0', LINE); }
  function face(extra) { return '<path d="M-4,-34 Q34,-36 34,0 Q34,36 0,36 Q-34,36 -34,0 Q-34,-34 -4,-34 Z" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/><path d="M-34,-4 Q-36,-40 0,-40 Q36,-40 34,-4 Q0,-22 -34,-4 Z" fill="#292524"/>' + extra; }
  var SHUT = path('M-18,4 q6,5 12,0 M6,4 q6,5 12,0 M-8,20 Q0,25 8,20', INK, 3), OPEN = dot(-12, 4, 3, INK, INK) + dot(12, 4, 3, INK, INK) + path('M-8,20 Q0,25 8,20', INK, 3);
  function bus(col) { return shape('M-62,-30 H50 Q60,-30 62,-14 V22 H-62 Z', col) + [-50, -24, 2].map(function (x) { return box(x, -20, 20, 18, 3, '#e0f2fe'); }).join('') + box(32, -20, 22, 24, 3, '#e0f2fe') + dot(-36, 24, 10, '#475569', INK) + dot(34, 24, 10, '#475569', INK); }
  /** Dots left behind once a second: even gaps = steady, growing gaps = speeding up. */
  function trail(gaps) { var x = 70, s = path('M-84,42 H84', '#94a3b8', 4), i; for (i = 0; i < gaps.length; i++) { s += '<circle class="mark" cx="' + x + '" cy="58" r="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>'; x -= gaps[i]; } return s + '<circle class="mark" cx="' + x + '" cy="58" r="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>'; }
  function sofa() { return shape('M-46,-6 Q-46,-20 -32,-20 H-22 V20 H44 V48 H-46 Z', '#c4b5fd'); }
  function sit(headArt) { return sofa() + shape('M-18,-22 H10 V24 H-18 Z', '#86efac') + path('M-4,24 H34 V50', '#1e3a8a', 13) + put(-4, -42, 0.55, headArt); }
  var SCENE = {
    chair: put(0, -30, 0.8, face(SHUT)) + shape('M-28,4 H28 V34 H-28 Z', '#86efac') + box(-36, 34, 72, 10, 4, '#64748b') + path('M0,46 V62 M-24,68 L0,60 L24,68', LINE, 6) + path('M-58,20 Q-62,48 -20,54 M-32,44 L-18,54 L-32,64', BLUE, 6),
    tilt: path('M0,-74 V70', '#94a3b8', 3, ' stroke-dasharray="7 8"') + turn(34, put(0, -10, 1, face(SHUT))) + shape('M-50,72 Q-46,44 -22,42 H14 Q46,44 50,72 Z', '#fca5a5'),
    faster: put(0, -12, 1, bus('#fde047')) + trail([48, 36, 24, 14]),
    steady: put(0, -12, 1, bus('#86efac')) + trail([34, 34, 34, 34]),
    shake: put(0, -8, 1.15, face(SHUT)) + path('M-52,-34 Q-66,-8 -52,20 M-62,8 L-52,22 L-42,8 M52,20 Q66,-8 52,-34 M42,-22 L52,-36 L62,-22', BLUE, 6) + shape('M-46,72 Q-42,44 -16,42 H16 Q42,44 46,72 Z', '#93c5fd'),
    screen: put(-44, 14, 0.9, sit(face(OPEN))) + box(16, -56, 74, 62, 5, '#0f172a') + path('M24,-12 Q36,-60 50,-30 Q64,0 82,-14', '#fde047', 5) + path('M53,6 V24 M36,26 H70', LINE, 5),
    read: put(-16, -4, 1, face(OPEN)) + shape('M2,34 L36,24 L70,34 V66 L36,56 L2,66 Z', '#ffffff') + path('M36,24 V56 M12,42 L28,37 M12,52 L28,47 M44,37 L60,42 M44,47 L60,52', LINE, 2.5) + path('M-78,64 Q-82,20 -58,2 Q-34,-16 -50,-60', '#94a3b8', 9),
    road: shape('M-80,-52 H80 V30 H-80 Z', '#e0f2fe') + shape('M-80,2 Q-40,-28 0,-6 Q40,-34 80,2 V30 H-80 Z', '#86efac') + shape('M-34,30 Q-14,6 14,2 Q34,-2 26,-12 Q50,-4 30,14 Q26,20 32,30 Z', '#94a3b8') + path('M-80,40 H80', LINE, 9) + dot(-34, 54, 18, 'none', INK) + path('M-52,54 H-16', INK, 4),
    vr: put(0, 8, 1.15, sit(face(path('M-8,22 Q0,26 8,22', INK, 3) + box(-30, -10, 60, 24, 6, '#1e293b')))) + path('M-34,-68 Q-22,-86 -10,-72 Q2,-58 18,-74 Q34,-90 42,-62', '#7c3aed', 4, ' stroke-dasharray="6 7"'),
    cabin: turn(-8, shape('M-78,-12 H78 L58,44 H-54 Z', '#fca5a5') + box(-34, -54, 66, 42, 4, '#e2e8f0') + put(-2, -28, 0.42, face(OPEN))) + path('M-86,48 Q-70,34 -54,48 Q-38,62 -22,48 Q-6,34 10,48 Q26,62 42,48 Q58,34 74,48', '#0284c7', 6),
    film: turn(-7, box(-70, -66, 140, 74, 4, '#1e293b') + shape('M-60,0 L-22,-40 L0,-14 L22,-34 L60,0 Z', '#64748b')) + path('M-80,-62 L-86,-48 M82,-8 L88,-22', '#7c3aed', 5) + [-40, 0, 40].map(function (x) { return dot(x, 36, 12, '#292524', INK) + shape('M' + (x - 17) + ',68 V54 Q' + x + ',42 ' + (x + 17) + ',54 V68 Z', '#f87171'); }).join(''),
    bike: dot(-40, 40, 24, 'none', INK) + dot(42, 40, 24, 'none', INK) + path('M-40,40 L-18,4 H30 L42,40 M-18,4 L2,40 L30,4 M2,40 H-40 M30,4 L26,-10 H40', BLUE, 5) + path('M-20,-2 L-8,-34 L28,-10 M-14,0 L8,18 L2,40', '#166534', 9) + put(-2, -56, 0.5, face(OPEN)) + path('M52,-48 H82 M70,-58 L84,-48 L70,-38', '#94a3b8', 4)
  };

  /* ---------- cases ---------- */
  var PARTS = { canal: q('Ba ống vòng', 'The three loops'), sac: q('Hai túi nhỏ', 'The two small sacs'), none: q('Không phần nào', 'Neither part') };
  var MATCH = { same: q('Hai tin khớp nhau', 'The two reports agree'), earOnly: q('Tai báo động, mắt báo yên', 'Ear says moving, eyes say still'), eyeOnly: q('Mắt báo động, tai báo yên', 'Eyes say moving, ear says still') };
  function item(names, id, scene, cause, keys, ask, why) { return { id: id, scene: scene, cause: cause, keys: keys, opts: keys.map(function (k) { return names[k]; }), answer: keys.indexOf(cause), ask: ask, why: why }; }
  function part(id, scene, cause, keys, ask, why) { return item(PARTS, id, scene, cause, keys, ask, why); }
  function pair(id, scene, cause, keys, ask, why) { return item(MATCH, id, scene, cause, keys, ask, why); }
  var EARS = [
    part('e1', 'chair', 'canal', ['canal', 'none', 'sac'], q('Lan nhắm mắt ngồi trên ghế xoay. Bố vừa đẩy cho ghế bắt đầu quay chậm. Phần nào báo tin mới?', 'Lan sits on a swivel chair, eyes shut. Dad has just started it turning slowly. Which part sends new news?'), q('Ghế bắt đầu xoay, đầu xoay theo. Ba ống vòng lo chuyện xoay.', 'The chair starts to turn and so does the head. The three loops look after turning.')),
    part('e2', 'tilt', 'sac', ['none', 'canal', 'sac'], q('Minh nhắm mắt, ngả đầu sang một bên rồi giữ yên ở đó. Phần nào vẫn báo là đầu đang nghiêng?', 'Minh shuts both eyes, tips the head to one side and holds it there. Which part keeps reporting the tilt?'), q('Đầu không xoay nữa nhưng vẫn nghiêng. Lớp hạt trong túi nhỏ trượt xuống phía thấp.', 'The head no longer turns, but it is still tilted. The grains in the sacs have slid to the low side.')),
    part('e3', 'faster', 'sac', ['canal', 'none', 'sac'], q('Xe buýt rời bến, chạy thẳng và nhanh dần. Hoa nhắm mắt. Phần nào báo tin?', 'A bus leaves the stop, going straight, faster and faster. Hoa has both eyes shut. Which part reports?'), q('Xe không rẽ, chỉ nhanh lên. Hai túi nhỏ nhận ra chuyện ấy.', 'The bus does not turn, it only speeds up. The two small sacs notice that.')),
    part('e4', 'steady', 'none', ['sac', 'none', 'canal'], q('Xe chạy thẳng, thật êm, nhanh chậm không đổi. Hoa nhắm mắt. Phần nào báo là xe đang đi?', 'The bus goes straight, very smoothly, at one speed. Hoa has both eyes shut. Which part reports that it is moving?'), q('Không xoay, không nhanh lên, không chậm lại thì tai trong chẳng có gì mới để báo.', 'With no turning, no speeding up and no slowing down, the inner ear has nothing new to report.')),
    part('e5', 'shake', 'canal', ['none', 'canal', 'sac'], q('Tuấn nhắm mắt, lắc đầu qua lại như đang nói “không”. Phần nào báo tin nhiều nhất?', 'Tuan shuts both eyes and shakes the head from side to side, as if to say “no”. Which part reports most?'), q('Lắc đầu là xoay sang trái rồi xoay sang phải. Đó là việc của ba ống vòng.', 'Shaking the head means turning left, then right. That is a job for the three loops.')),
    part('e6', 'screen', 'none', ['none', 'sac', 'canal'], q('Vy ngồi yên trên ghế, xem ti-vi chiếu cảnh tàu lượn lao xuống dốc. Phần nào báo là Vy đang lao xuống?', 'Vy sits still on a sofa and watches a roller coaster dive on TV. Which part reports that Vy is diving?'), q('Tai trong chỉ biết cái đầu đang làm gì. Đầu của Vy vẫn đứng yên.', 'The inner ear only knows what the head is doing. Vy’s head stays still.'))
  ];
  var PAIRS = [
    pair('g1', 'read', 'earOnly', ['same', 'earOnly', 'eyeOnly'], q('Xe chạy qua một đoạn cua. Bảo cúi xuống đọc truyện, chỉ thấy trang sách.', 'The car goes round some bends. Bao looks down at a comic and sees only the page.'), q('Trang sách nằm yên trước mắt, còn đầu thì lắc theo xe.', 'The page keeps still before the eyes, while the head sways with the car.')),
    pair('g2', 'road', 'same', ['same', 'eyeOnly', 'earOnly'], q('Vẫn đoạn cua ấy. Bác tài nhìn con đường uốn lượn phía trước.', 'The same bends. The driver watches the winding road ahead.'), q('Mắt thấy đường cong, tai cũng báo xe đang rẽ.', 'The eyes see the bend, and the ear reports the turn too.')),
    pair('g3', 'vr', 'eyeOnly', ['eyeOnly', 'earOnly', 'same'], q('Đức ngồi yên trên ghế, đeo kính thực tế ảo. Trong kính, Đức đang bay qua núi.', 'Duc sits still on a sofa wearing a virtual reality headset. Inside it, Duc is flying over mountains.'), q('Cảnh trong kính bay vù vù, còn cái đầu vẫn ở nguyên chỗ cũ.', 'The view rushes past, but the head stays where it was.')),
    pair('g4', 'cabin', 'earOnly', ['eyeOnly', 'same', 'earOnly'], q('Tàu thuỷ lắc trên sóng. Ngân ngồi trong phòng kín, không có cửa sổ.', 'A ship rocks on the waves. Ngan sits in a closed room with no window.'), q('Phòng lắc cùng với Ngân nên mắt thấy tường đứng yên. Tai thì biết là đang lắc.', 'The room rocks along with Ngan, so the walls look still. The ear knows about the rocking.')),
    pair('g5', 'film', 'eyeOnly', ['same', 'earOnly', 'eyeOnly'], q('Trong rạp, màn hình rất lớn. Đoạn phim quay bằng máy cầm tay nên cảnh lắc dữ dội.', 'In a cinema with a huge screen, the scene was filmed with a hand-held camera and shakes wildly.'), q('Cảnh lắc trước mắt, còn ghế ngồi không hề nhúc nhích.', 'The scene shakes before the eyes, but the seat does not move at all.')),
    pair('g6', 'bike', 'same', ['earOnly', 'same', 'eyeOnly'], q('Hà đạp xe vòng quanh sân trường, mắt nhìn về phía trước.', 'Ha cycles round the school yard, looking ahead.'), q('Mắt thấy sân trôi qua, tai cũng thấy mình đang vòng.', 'The eyes see the yard go by, and the ear feels the circling too.'))
  ];
  var GAMES = [
    { id: 'ears', task: 'b8bl-t1', name: q('Phần nào báo tin?', 'Which part reports?'), rule: q('Sâu trong tai có ba ống vòng (xanh) và hai túi nhỏ (vàng). Ống vòng nhận ra lúc đầu xoay. Túi nhỏ nhận ra lúc đầu nghiêng, lúc đi thẳng mà nhanh lên hay chậm lại. Chấm đỏ là vết xe để lại sau mỗi giây.', 'Deep in the ear are three loops (blue) and two small sacs (yellow). The loops notice turning. The sacs notice tilting, and speeding up or slowing down in a straight line. Red dots mark where the bus was each second.'), cases: EARS },
    { id: 'pairs', task: 'b8bl-t2', name: q('Mắt và tai có khớp không?', 'Do eyes and ear agree?'), rule: q('Hàng trên là tin của mắt, hàng dưới là tin của tai trong. Mũi tên lượn là “đang động”, ô vuông là “đứng yên”.', 'The top row is the report from the eyes, the bottom row from the inner ear. A wavy arrow means “moving”, a square means “still”.'), cases: PAIRS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 44, weight: 800, fill: OCHRE }); }
  function drawEar(c, open) { return put(97, 104, 1.05, SCENE[c.scene]) + (open ? '<g class="found" data-cause="' + c.cause + '">' + put(296, 108, 1.05, ear(c.cause)) + '</g>' : put(284, 108, 1.05, ear()) + big(374, 60, '?')); }
  function drawPair(c, open) {
    var s = put(104, 104, 1.05, SCENE[c.scene]) + put(246, 58, 0.95, eye()) + put(246, 146, 0.95, earOut());
    if (!open) return s + big(320, 72, '?') + big(320, 160, '?');
    var eyes = c.cause !== 'earOnly', ears = c.cause !== 'eyeOnly', ok = eyes === ears;
    return s + '<g class="found" data-cause="' + c.cause + '" data-eyes="' + eyes + '" data-ears="' + ears + '">' + put(318, 58, 0.95, report(eyes)) + put(318, 146, 0.95, report(ears)) + (ok ? path('M362,102 l9,10 l16,-22', '#166534', 7) : path('M364,90 l22,24 M386,90 l-22,24', '#dc2626', 7)) + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="208" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'e' ? drawEar(c, open) : drawPair(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-balance-w', '.b8bl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bl .wk-seg{flex-wrap:wrap}.b8bl .wk-seg button{min-height:46px;min-width:48px}.b8bl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8bl'), redraw = [];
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
    var pic = KL.svg.create(400, 208, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, PARTS: PARTS, MATCH: MATCH, EARS: EARS, PAIRS: PAIRS, GAMES: GAMES, NEED: NEED, draw: { ear: ear, eye: eye, earOut: earOut, report: report, face: face, sit: sit, bus: bus, OPEN: OPEN, SHUT: SHUT, SCENE: SCENE } };
  KL.registerWidget('b8-balance/report-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

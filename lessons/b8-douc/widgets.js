/* Widget: b8-douc/lab — Phòng thử voọc chà vá ở Sơn Trà / Son Tra douc lab
 * Hai trò chơi đoán trước:
 * 1. "Gặp voọc nhiều hay ít?" (6 ca, 3 chọn: 0 ít hơn 20 con, 1 gần như vẫn thế, 2 nhiều hơn 20 con, dãy [1, 0, 0, 2, 2, 1])
 * 2. "Ai đang làm việc này?" (6 ca, 3 chọn A = răng, B = vi khuẩn, C = ruột non, dãy [0, 2, 2, 1, 1, 0])
 * NEED = 4. Helpers exposed on mount.model.draw and reused by lesson.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    FUR = '#64748b', FACE = '#fde68a', LEG = '#9a3412',
    YOUNG = '#86efac', OLD = '#15803d', CANOPY = '#22c55e',
    STOMACH = '#fbcfe8', BACT = '#7e22ce', ROAD = '#94a3b8', BARK = '#78350f';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|km²|m|lần|ngày|tuần|phút|câu|chỗ|cầu|lá|loài|cây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (doucs?|km²|m|times?|days?|weeks?|min|cases?|sites?|bridges?|leaves?|species|trees?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 0) +
      '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  function douc(cx, cy, sc) {
    var k = sc || 1;
    return path('M' + (cx - 26 * k) + ',' + (cy + 20 * k) + ' H' + (cx + 28 * k), BARK, 5 * k) +
      path('M' + (cx + 12 * k) + ',' + (cy + 16 * k) + ' V' + (cy + 58 * k), '#ffffff', 4.5 * k) +
      path('M' + (cx + 12 * k) + ',' + (cy + 16 * k) + ' V' + (cy + 58 * k), SLATE, 1.2 * k) +
      oval(cx, cy, 15 * k, 18 * k, FUR, LINE, 1.6) +
      rect(cx - 12 * k, cy + 12 * k, 8 * k, 14 * k, LEG, LINE, 1.2, 3) +
      rect(cx + 2 * k, cy + 12 * k, 8 * k, 14 * k, LEG, LINE, 1.2, 3) +
      dot(cx, cy - 22 * k, 12 * k, '#ffffff', LINE, 1.4) +
      dot(cx, cy - 22 * k, 8.5 * k, FACE, LINE, 1.1) +
      dot(cx - 3 * k, cy - 24 * k, 1.5 * k, INK) +
      dot(cx + 3 * k, cy - 24 * k, 1.5 * k, INK);
  }

  function leaf(cx, cy, young, sc) {
    var k = sc || 1;
    return oval(cx, cy, 14 * k, 7 * k, young ? YOUNG : OLD, LINE, 1.4) +
      path('M' + (cx - 12 * k) + ',' + cy + ' H' + (cx + 12 * k), LINE, 1.1);
  }

  function stomach(cx, cy) {
    return oval(cx - 24, cy, 24, 18, STOMACH, '#9d174d', 2) +
      oval(cx + 2, cy - 4, 20, 16, STOMACH, '#9d174d', 2) +
      oval(cx + 24, cy + 4, 18, 14, STOMACH, '#9d174d', 2) +
      oval(cx - 30, cy - 4, 4, 2.2, BACT) + oval(cx - 18, cy + 5, 4, 2.2, BACT) +
      oval(cx - 22, cy - 7, 4, 2.2, BACT) + oval(cx - 10, cy - 2, 4, 2.2, BACT);
  }

  var COUNT_OPTS = [
    q('Ít hơn 20 con', 'Fewer than 20'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 20 con', 'More than 20')
  ];
  var COUNT_RES = [
    q('ít hơn 20 con', 'fewer than 20'),
    q('gần như vẫn thế', 'about the same'),
    q('nhiều hơn 20 con', 'more than 20')
  ];

  var COUNT_CASES = [
    { id: 'sign', game: 'count', answer: 1, opts: COUNT_OPTS,
      tag: q('sơn lại bảng tên khu rừng', 'repaint the forest name sign'),
      ask: q('Giả sử tuyến đường mẫu mỗi sáng đếm được 20 con voọc. Nếu sơn lại bảng tên khu rừng thì sao?',
        'Suppose a sample trail averages 20 doucs each morning. If the forest name sign is repainted, what happens?'),
      why: q('Vẫn khoảng 20 con: sơn lại tấm bảng không đổi lượng lá ăn hay diện tích rừng.',
        'Still about 20: repainting a sign does not change food leaves or forest area.') },
    { id: 'cut', game: 'count', answer: 0, opts: COUNT_OPTS,
      tag: q('nhiều cây voọc ăn lá bị đốn', 'many food trees are cut down'),
      ask: q('Giả sử tuyến mẫu mỗi sáng đếm được 20 con. Nếu nhiều cây voọc hay ăn lá bị đốn bỏ thì sao?',
        'Suppose the sample trail averages 20 doucs. If many food trees they eat are cut down, what happens?'),
      why: q('Giả sử giảm dưới 20 con: mất nguồn lá quen thuộc nên bầy voọc ít ở lại quanh tuyến đó.',
        'Suppose under 20: losing food trees leaves fewer leaves, so fewer doucs stay along that trail.') },
    { id: 'fire', game: 'count', answer: 0, opts: COUNT_OPTS,
      tag: q('cháy mất một khoảnh rừng', 'wildfire burns a forest patch'),
      ask: q('Giả sử tuyến mẫu mỗi sáng đếm được 20 con. Nếu cháy mất một khoảnh rừng sát tuyến thì sao?',
        'Suppose the sample trail averages 20 doucs. If wildfire burns a nearby forest patch, what happens?'),
      why: q('Giả sử giảm dưới 20 con: mất tán cây ở và nguồn lá nên số voọc sống ở đó giảm.',
        'Suppose under 20: losing tree canopy and food leaves reduces the number of doucs there.') },
    { id: 'plant', game: 'count', answer: 2, opts: COUNT_OPTS,
      tag: q('trồng thêm nhiều cây thức ăn', 'plant more food trees, grown'),
      ask: q('Giả sử tuyến mẫu mỗi sáng đếm được 20 con. Nếu trồng thêm nhiều cây voọc hay ăn lá và cây đã lớn thì sao?',
        'Suppose the sample trail averages 20 doucs. If many food trees are planted and grow tall, what happens?'),
      why: q('Giả sử tăng vượt 20 con: thêm tán cây và nguồn lá nuôi được nhiều voọc hơn.',
        'Suppose over 20: added canopy and leaf food can support more doucs.') },
    { id: 'safe', game: 'count', answer: 2, opts: COUNT_OPTS,
      tag: q('giữ rừng yên ổn nhiều năm', 'forest kept safe many years'),
      ask: q('Giả sử tuyến mẫu mỗi sáng đếm được 20 con. Nếu rừng được giữ yên nhiều năm nên voọc con lớn lên đông thì sao?',
        'Suppose the sample trail averages 20 doucs. If the forest stays protected for years and young grow up, what happens?'),
      why: q('Giả sử tăng vượt 20 con: nhiều voọc con lớn lên giúp đàn đông thêm theo năm.',
        'Suppose over 20: more young growing to adulthood steadily increases the troop size.') },
    { id: 'book', game: 'count', answer: 1, opts: COUNT_OPTS,
      tag: q('đổi cuốn sổ ghi chép', 'switch the tally notebook'),
      ask: q('Giả sử tuyến mẫu mỗi sáng đếm được 20 con. Nếu người đếm đổi sang cuốn sổ ghi màu khác thì sao?',
        'Suppose the sample trail averages 20 doucs. If the observer switches to a new notebook colour, what happens?'),
      why: q('Vẫn khoảng 20 con: đổi cuốn sổ ghi chép không đổi số voọc sống trong khu rừng.',
        'Still about 20: changing a notebook does not alter how many doucs live in the forest.') }
  ];

  var WORK_OPTS = [
    q('A. Răng', 'A. Teeth'),
    q('B. Vi khuẩn', 'B. Bacteria'),
    q('C. Ruột non', 'C. Small intestine')
  ];

  var WORK_CASES = [
    { id: 'bite', game: 'work', answer: 0, opts: WORK_OPTS,
      tag: q('cắn đứt lá khỏi cành', 'bites leaves off the twig'),
      resTag: q('A. Răng cắn lá', 'A. Teeth bite leaves'),
      ask: q('Bộ phận nào cắn đứt từng chiếc lá khỏi cành cây khi voọc bắt đầu ăn?',
        'Which part bites leaves off the branch when a douc starts eating?'),
      why: q('Răng cắn đứt lá khỏi cành để đưa vào miệng nhai nhỏ trước khi nuốt.',
        'Teeth bite leaves cleanly off branches before chewing them smaller.') },
    { id: 'absorb', game: 'work', answer: 2, opts: WORK_OPTS,
      tag: q('hấp thụ chất dinh dưỡng', 'absorbs nutrients to blood'),
      resTag: q('C. Ruột non hấp thụ', 'C. Small intestine'),
      ask: q('Bộ phận nào hấp thụ chất dinh dưỡng vào máu sau khi thức ăn đã được phân giải?',
        'Which part absorbs nutrients into the blood after food has been broken down?'),
      why: q('Ruột non hấp thụ các chất dinh dưỡng từ thức ăn đã lên men vào máu nuôi cơ thể.',
        'The small intestine absorbs nutrients from fermented leaf matter into the bloodstream.') },
    { id: 'after', game: 'work', answer: 2, opts: WORK_OPTS,
      tag: q('nhận thức ăn sau dạ dày', 'gets food after stomach'),
      resTag: q('C. Ruột non', 'C. Small intestine'),
      ask: q('Bộ phận nào nhận phần thức ăn vừa rời khỏi dạ dày nhiều ngăn để tiếp tục tiêu hoá và hấp thụ?',
        'Which organ receives food leaving the multi-chamber stomach to finish absorbing nutrients?'),
      why: q('Thức ăn rời dạ dày sẽ đi xuống ruột non để hấp thụ chất dinh dưỡng.',
        'Food leaving the stomach enters the small intestine for nutrient absorption.') },
    { id: 'cellu', game: 'work', answer: 1, opts: WORK_OPTS,
      tag: q('phân giải chất xơ lá', 'breaks down leaf fibre'),
      resTag: q('B. Vi khuẩn lên men', 'B. Bacteria ferment'),
      ask: q('Nhóm nào trực tiếp phân giải chất xơ cellulose trong lá mà dịch tiêu hoá thú không tự làm được?',
        'Which partner directly breaks down leaf cellulose that mammal digestive juices cannot?'),
      why: q('Vi khuẩn cộng sinh lên men chất xơ cellulose thành chất mà cơ thể voọc hấp thụ được.',
        'Symbiotic bacteria ferment cellulose into compounds the douc’s body can absorb.') },
    { id: 'live', game: 'work', answer: 1, opts: WORK_OPTS,
      tag: q('sống đông ở ngăn đầu dạ dày', 'lives in first stomach sac'),
      resTag: q('B. Vi khuẩn cộng sinh', 'B. Symbiotic bacteria'),
      ask: q('Nhóm nào sống rất đông đúc ngay trong ngăn đầu của dạ dày voọc và cùng có lợi với voọc?',
        'Which partner lives densely in the first stomach chamber in a mutually helpful relationship?'),
      why: q('Hàng tỉ vi khuẩn sống trong ngăn đầu dạ dày voọc: nhận chỗ ở, lá và giúp voọc lấy dinh dưỡng.',
        'Bacteria live densely in the first stomach chamber, getting shelter and leaves while aiding digestion.') },
    { id: 'grind', game: 'work', answer: 0, opts: WORK_OPTS,
      tag: q('nghiền lá thành miếng nhỏ', 'grinds leaves into bits'),
      resTag: q('A. Răng nghiền lá', 'A. Teeth grind leaves'),
      ask: q('Bộ phận nào nhai và nghiền lá thành nhiều miếng nhỏ trước khi lá trôi xuống dạ dày?',
        'Which part chews and grinds leaves into small pieces before they reach the stomach?'),
      why: q('Răng nghiền lá thành miếng nhỏ giúp tăng diện tích tiếp xúc cho vi khuẩn lên men.',
        'Teeth grind leaves into tiny pieces, helping stomach bacteria ferment them faster.') }
  ];

  var GAMES = [
    {
      id: 'count', task: 'b8sv-t1',
      name: q('Gặp voọc nhiều hay ít?', 'See more doucs or fewer?'),
      rule: q('Mỗi ca đổi đúng một thứ so với tuyến mẫu giả sử mỗi sáng đếm được 20 con. Đoán số voọc đổi thế nào.',
        'Each case changes one thing from a supposed trail averaging 20 doucs each morning. Predict how counts change.'),
      cases: COUNT_CASES
    },
    {
      id: 'work', task: 'b8sv-t2',
      name: q('Ai đang làm việc này?', 'Who is doing this job?'),
      rule: q('Đọc mô tả việc trong đường tiêu hoá của voọc rồi chọn A = răng, B = vi khuẩn hay C = ruột non.',
        'Read the digestion job inside a douc and pick A = teeth, B = bacteria or C = small intestine.'),
      cases: WORK_CASES
    }
  ];

  var NEED = 4;

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'count') {
      if (c.id === 'sign') {
        s += oval(104, 86, 56, 40, CANOPY, GREEN, 2) + rect(96, 120, 16, 46, BARK, LINE, 1.6, 2) +
          rect(192, 92, 74, 38, '#fef08a', INK, 2, 4) + path('M229,130 V168', INK, 3);
      } else if (c.id === 'cut') {
        s += oval(86, 92, 44, 32, CANOPY, GREEN, 2) + rect(78, 120, 16, 46, BARK, LINE, 1.6, 2) +
          rect(164, 146, 28, 20, BARK, LINE, 1.6, 2) + rect(216, 146, 28, 20, BARK, LINE, 1.6, 2);
      } else if (c.id === 'fire') {
        s += oval(86, 92, 44, 32, CANOPY, GREEN, 2) + rect(78, 120, 16, 46, BARK, LINE, 1.6, 2) +
          rect(160, 122, 110, 44, '#e2e8f0', SLATE, 1.8, 6) +
          path('M186,158 L196,130 L206,158 M224,158 L234,126 L244,158', '#ea580c', 3, '#fde047');
      } else if (c.id === 'plant') {
        s += oval(72, 92, 36, 28, CANOPY, GREEN, 2) + rect(66, 116, 12, 50, BARK, LINE, 1.4, 2) +
          oval(146, 86, 40, 30, YOUNG, GREEN, 2) + rect(140, 112, 12, 54, BARK, LINE, 1.4, 2) +
          oval(222, 90, 38, 28, YOUNG, GREEN, 2) + rect(216, 114, 12, 52, BARK, LINE, 1.4, 2);
      } else if (c.id === 'safe') {
        s += oval(152, 82, 98, 42, CANOPY, GREEN, 2) + douc(112, 110, 0.72) + douc(196, 112, 0.6);
      } else {
        s += oval(104, 86, 56, 40, CANOPY, GREEN, 2) + rect(96, 120, 16, 46, BARK, LINE, 1.6, 2) +
          rect(204, 96, 48, 58, '#bfdbfe', BLUE, 2, 4) + path('M214,112 H242 M214,124 H242 M214,136 H236', LINE, 1.8);
      }
      if (!done) {
        s += KL.svg.t(352, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 222, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var col = c.answer === 2 ? GREEN : c.answer === 1 ? BLUE : RED;
        var bg = c.answer === 2 ? '#dcfce7' : c.answer === 1 ? '#dbeafe' : '#fee2e2';
        s += '<g class="found" data-ans="' + c.answer + '">' +
          rect(322, 84, 60, 58, bg, col, 2.5, 10) +
          (c.answer === 2 ? KL.svg.arrow(352, 130, 352, 96, GREEN, 4.5) :
            c.answer === 1 ? path('M337,108 H367 M337,118 H367', BLUE, 4) :
            KL.svg.arrow(352, 96, 352, 130, RED, 4.5)) +
          '</g>';
        s += KL.svg.t(200, 222, COUNT_RES[c.answer].vi, COUNT_RES[c.answer].en, { size: 22, weight: 800, fill: col });
      }
      return s;
    }

    if (c.id === 'bite' || c.id === 'grind') {
      s += rect(74, 68, 152, 74, '#ffffff', LINE, 2, 12) +
        rect(96, 78, 22, 20, '#f8fafc', LINE, 1.8, 3) + rect(124, 78, 22, 20, '#f8fafc', LINE, 1.8, 3) +
        rect(152, 78, 22, 20, '#f8fafc', LINE, 1.8, 3) + rect(180, 78, 22, 20, '#f8fafc', LINE, 1.8, 3) +
        leaf(148, 118, true, 1.3);
    } else if (c.id === 'cellu' || c.id === 'live') {
      s += stomach(156, 104) + rect(102, 78, 108, 54, 'none', AMBER, 2.5, 10);
    } else {
      s += stomach(110, 92) +
        path('M152,98 L194,98 L194,124 L156,124 L156,144 L224,144', '#db2777', 7) +
        rect(150, 88, 84, 66, 'none', AMBER, 2.5, 8);
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 222, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 222, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-douc-w', '.b8sv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8sv .wk-seg{flex-wrap:wrap}.b8sv .wk-seg button{min-height:46px;min-width:48px}.b8sv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8sv'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình khu rừng hoặc cơ quan tiêu hoá của voọc cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed forest or douc digestion picture for the chosen case. Result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, oval: oval, douc: douc, leaf: leaf, stomach: stomach }
  };
  KL.registerWidget('b8-douc/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

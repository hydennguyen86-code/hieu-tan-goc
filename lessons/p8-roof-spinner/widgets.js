/* Widget: p8-roof-spinner/lab — Phòng thử quả cầu thông gió mái xưởng / Roof turbine vent lab
 * Hai trò chơi đoán trước:
 * 1. "Ra nhiều hay ra ít?" (6 ca, 3 chọn: 0 ít hơn 100 m³, 1 gần như vẫn thế, 2 nhiều hơn 100 m³, dãy [1, 0, 0, 2, 2, 1])
 * 2. "Bộ phận này để làm gì?" (6 ca, 3 chọn A/B/C, dãy [1, 0, 2, 2, 1, 0])
 * NEED = 4. Helpers exposed on mount.model.draw and reused by lesson.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    ROOF = '#1e3a8a', SILVER = '#cbd5e1', SILVER_DK = '#94a3b8',
    HOT = '#ea580c', COOL = '#2563eb', WIND = '#0d9488';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m\/s|m|cm|phút|giờ|°C|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m\/s|m|cm|min|h|°C|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function roofLine(x1, y, x2) {
    var d = 'M' + x1 + ',' + y, step = 12;
    for (var x = x1; x < x2; x += step) {
      d += ' L' + (x + step / 2) + ',' + (y - 4) + ' L' + (x + step) + ',' + y;
    }
    return path(d, ROOF, 3.2);
  }

  function turbine(cx, cy, r, clogged) {
    var rr = r || 22;
    var nw = Math.round(rr * 0.7), nh = Math.round(rr * 0.55);
    var s = rect(cx - nw / 2, cy + rr - 2, nw, nh, SILVER_DK, LINE, 1.8, 2);
    s += dot(cx, cy, rr, SILVER, LINE, 2);
    s += path('M' + cx + ',' + (cy - rr) + ' Q' + (cx - rr * 0.55) + ',' + cy + ' ' + cx + ',' + (cy + rr), LINE, 1.6);
    s += path('M' + cx + ',' + (cy - rr) + ' Q' + (cx + rr * 0.55) + ',' + cy + ' ' + cx + ',' + (cy + rr), LINE, 1.6);
    s += path('M' + (cx - rr * 0.85) + ',' + (cy - rr * 0.35) + ' Q' + cx + ',' + (cy - rr * 0.65) + ' ' + (cx + rr * 0.85) + ',' + (cy - rr * 0.35), LINE, 1.5);
    s += path('M' + (cx - rr * 0.85) + ',' + (cy + rr * 0.35) + ' Q' + cx + ',' + (cy + rr * 0.65) + ' ' + (cx + rr * 0.85) + ',' + (cy + rr * 0.35), LINE, 1.5);
    if (clogged) {
      s += oval(cx - rr * 0.35, cy, 7, 4, '#92400e', '#451a03', 1.2) +
        oval(cx + rr * 0.3, cy + 4, 6, 4, '#a16207', '#451a03', 1.2) +
        path('M' + (cx - rr * 0.6) + ',' + (cy - 6) + ' L' + (cx + rr * 0.6) + ',' + (cy + 8), SLATE, 1.2);
    }
    return s;
  }

  function workshop(x, y, w, hh, fill) {
    var s = rect(x, y, w, hh, fill || '#f8fafc', LINE, 2, 4);
    s += rect(x - 2, y + hh - 32, 8, 30, '#e0f2fe', COOL, 1.8, 1);
    s += roofLine(x - 8, y, x + w + 8);
    return s;
  }

  var FLOW_OPTS = [
    q('Ít hơn 100 m³', 'Less than 100 m³'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 100 m³', 'More than 100 m³')
  ];
  var FLOW_RES = [
    q('ít hơn 100 m³', 'less than 100 m³'),
    q('gần như vẫn thế', 'about the same'),
    q('nhiều hơn 100 m³', 'more than 100 m³')
  ];

  var FLOW_CASES = [
    { id: 'paint', game: 'flow', answer: 1, opts: FLOW_OPTS,
      tag: q('sơn lại cổng xưởng', 'repaint workshop gate'),
      ask: q('Giả sử xưởng mẫu đưa ra 100 m³ không khí mỗi giờ. Nếu sơn lại cổng xưởng màu khác thì lượng khí ra sao?',
        'Suppose the model workshop vents 100 m³ of air per hour. If the gate is repainted another colour, what happens?'),
      why: q('Vẫn khoảng 100 m³ mỗi giờ: màu sơn cổng không đổi nhiệt trong xưởng hay đường khí đi ra.',
        'Still about 100 m³ per hour: gate paint does not change workshop heat or airflow paths.') },
    { id: 'leaves', game: 'flow', answer: 0, opts: FLOW_OPTS,
      tag: q('lá khô bít bớt khe', 'leaves clog the gaps'),
      ask: q('Giả sử xưởng mẫu đưa ra 100 m³ không khí mỗi giờ. Nếu lá khô và mạng nhện bít bớt các khe thì sao?',
        'Suppose the model vents 100 m³ of air per hour. If dry leaves and cobwebs block the gaps, what happens?'),
      why: q('Giả sử giảm xuống dưới 100 m³: khe hẹp lại cản dòng không khí nóng thoát ra ngoài.',
        'Suppose it drops below 100 m³: narrower gaps block warm air from escaping.') },
    { id: 'smaller', game: 'flow', answer: 0, opts: FLOW_OPTS,
      tag: q('gắn quả cầu nhỏ hơn', 'fit a smaller turbine'),
      ask: q('Giả sử xưởng mẫu đưa ra 100 m³ không khí mỗi giờ. Nếu thay bằng quả cầu nhỏ hơn hẳn thì sao?',
        'Suppose the model vents 100 m³ of air per hour. If replaced with a much smaller turbine, what happens?'),
      why: q('Giả sử giảm xuống dưới 100 m³: cổ ống và các khe nhỏ hơn nên mỗi giờ thoát ít khí hơn.',
        'Suppose it drops below 100 m³: a smaller neck and gaps let less air out each hour.') },
    { id: 'hotter', game: 'flow', answer: 2, opts: FLOW_OPTS,
      tag: q('trong xưởng nóng hơn', 'hotter inside shop'),
      ask: q('Giả sử xưởng mẫu đưa ra 100 m³ không khí mỗi giờ. Nếu trong xưởng nóng hơn trước thì lượng khí ra sao?',
        'Suppose the model vents 100 m³ of air per hour. If inside the workshop gets hotter, what happens?'),
      why: q('Giả sử tăng vượt 100 m³: không khí trong xưởng nhẹ hơn hẳn ngoài trời nên bay lên mạnh hơn.',
        'Suppose it rises above 100 m³: hotter air is lighter than outside air, so it rises faster.') },
    { id: 'second', game: 'flow', answer: 2, opts: FLOW_OPTS,
      tag: q('gắn thêm một quả nữa', 'add a second turbine'),
      ask: q('Giả sử xưởng mẫu đưa ra 100 m³ không khí mỗi giờ. Nếu gắn thêm một quả cầu nữa ở đầu kia mái thì sao?',
        'Suppose the model vents 100 m³ of air per hour. If another turbine is added at the other roof end, what happens?'),
      why: q('Giả sử tăng vượt 100 m³: thêm một lối thoát trên đỉnh mái giúp đưa nhiều không khí nóng ra hơn.',
        'Suppose it rises above 100 m³: a second roof outlet vents more hot air each hour.') },
    { id: 'desk', game: 'flow', answer: 1, opts: FLOW_OPTS,
      tag: q('đổi cái bàn góc xưởng', 'swap corner desk'),
      ask: q('Giả sử xưởng mẫu đưa ra 100 m³ không khí mỗi giờ. Nếu đổi cái bàn ở góc xưởng sang bàn sắt thì sao?',
        'Suppose the model vents 100 m³ of air per hour. If a corner wooden desk is swapped for a metal one, what happens?'),
      why: q('Vẫn khoảng 100 m³ mỗi giờ: đổi chất liệu cái bàn không làm thay đổi luồng không khí ra trên mái.',
        'Still about 100 m³ per hour: swapping a corner desk does not change roof airflow.') }
  ];

  var PART_CASES = [
    { id: 'fins', game: 'parts', answer: 2,
      tag: q('các lá thép cong', 'curved steel fins'),
      resTag: q('C. hứng gió quay', 'C. catch wind'),
      ask: q('Các lá thép cong quanh quả cầu dùng để làm gì?', 'What are the curved steel fins around the ball for?'),
      opts: [
        q('A. Hút tia nắng làm mát mái tôn', 'A. Absorb sunlight to cool the roof'),
        q('B. Giữ bụi khỏi bay vô trong xưởng', 'B. Trap dust from entering the shop'),
        q('C. Hứng gió ngoài trời làm quả cầu quay', 'C. Catch outdoor wind to spin the ball')
      ],
      why: q('Gió thổi đập vào mặt cong của các lá thép tạo lực đẩy làm quả cầu quay.',
        'Wind pushes against the curved steel fins to spin the turbine.') },
    { id: 'gaps', game: 'parts', answer: 1,
      tag: q('khe hở giữa các lá', 'gaps between fins'),
      resTag: q('B. khí nóng thoát ra', 'B. hot air exits'),
      ask: q('Khe hở giữa các lá thép dùng để làm gì?', 'What are the gaps between the steel fins for?'),
      opts: [
        q('A. Cho dây điện luồn từ mái vào trong', 'A. Run power wires from the roof'),
        q('B. Cho không khí nóng thoát ra ngoài', 'B. Let hot air escape outside'),
        q('C. Chứa nước mưa để làm mát trục quay', 'C. Hold rainwater to cool the shaft')
      ],
      why: q('Không khí nóng bay lên từ xưởng lọt qua các khe hở giữa lá thép để thoát ra ngoài.',
        'Warm air rising from the workshop escapes through the gaps between the fins.') },
    { id: 'cap', game: 'parts', answer: 1,
      tag: q('lá úp chồng phía trên', 'overlapping top fins'),
      resTag: q('B. che bớt nước mưa', 'B. shield from rain'),
      ask: q('Phần lá thép úp chồng lên nhau ở phía trên giúp ích gì?', 'How do the overlapping upper steel fins help?'),
      opts: [
        q('A. Làm quả cầu nặng thêm khỏi bị gió thổi bay', 'A. Add weight so wind cannot blow it off'),
        q('B. Che bớt nước mưa hắt vào lỗ trên mái', 'B. Keep rain from splashing into the roof hole'),
        q('C. Chặn không khí nóng không cho bay lên mái', 'C. Block hot air from rising to the roof')
      ],
      why: q('Các lá thép cong úp chồng phía trên che bớt mưa rơi thẳng vào lỗ mái.',
        'Overlapping curved fins above help shield the roof opening from rain.') },
    { id: 'bearing', game: 'parts', answer: 0,
      tag: q('trục và ổ bi ở giữa', 'central shaft & bearing'),
      resTag: q('A. quay nhẹ ít ma sát', 'A. low-friction spin'),
      ask: q('Trục và ổ bi ở giữa quả cầu có vai trò gì?', 'What do the central shaft and bearing do?'),
      opts: [
        q('A. Giúp quả cầu quay nhẹ, ít ma sát', 'A. Let the ball spin smoothly with low friction'),
        q('B. Tạo ra điện thắp sáng đèn trong xưởng', 'B. Generate electricity for workshop lights'),
        q('C. Làm nóng không khí dưới mái tôn nhanh hơn', 'C. Heat the air under the roof faster')
      ],
      why: q('Trục và ổ bi giảm ma sát để gió nhẹ cũng đủ làm quả cầu quay trơn.',
        'The shaft and bearing cut friction so even a light breeze spins the turbine.') },
    { id: 'neck', game: 'parts', answer: 0,
      tag: q('cổ ống tròn bên dưới', 'round neck below'),
      resTag: q('A. nối lỗ mái với cầu', 'A. links roof & ball'),
      ask: q('Cổ ống tròn bên dưới quả cầu dùng để làm gì?', 'What is the round neck underneath the ball for?'),
      opts: [
        q('A. Nối lỗ tròn trên mái với quả cầu', 'A. Connect the roof opening to the ball'),
        q('B. Chứa bình khí lạnh làm mát sẵn bên trong', 'B. Hold a tank of cold air inside'),
        q('C. Đẩy nước mưa chảy ngược lên mặt mái', 'C. Push rainwater back up the roof')
      ],
      why: q('Cổ ống dẫn luồng không khí nóng từ lỗ tròn trên mái đi thẳng vào trong quả cầu.',
        'The neck channels rising warm air from the roof opening into the turbine.') },
    { id: 'lowdoor', game: 'parts', answer: 2,
      tag: q('cửa thấp ở chân tường', 'low wall opening'),
      resTag: q('C. khí mát tràn vào', 'C. cool air enters'),
      ask: q('Cửa thấp ở chân tường có tác dụng gì trong dòng đối lưu?', 'What does the low wall opening do in convection?'),
      opts: [
        q('A. Hút khói nóng từ đỉnh mái kéo xuống nền', 'A. Pull hot air down from the roof peak'),
        q('B. Ngăn gió bên ngoài thổi ngang qua mái', 'B. Stop outdoor wind from crossing the roof'),
        q('C. Cho không khí mát ngoài sân tràn vào', 'C. Let cool outdoor air flow inside')
      ],
      why: q('Khi không khí nóng thoát lên mái, không khí mát ngoài sân tràn vào qua cửa thấp thay chỗ.',
        'As hot air leaves at the roof, cooler outdoor air flows in through the low opening.') }
  ];

  var GAMES = [
    {
      id: 'flow', task: 'p8qc-t1',
      name: q('Ra nhiều hay ra ít?', 'More air out or less?'),
      rule: q('Mỗi ca đổi đúng một thứ so với xưởng mẫu giả sử đưa ra 100 m³ không khí mỗi giờ. Đoán lượng khí ra đổi thế nào.',
        'Each case changes one thing from an assumed workshop venting 100 m³ per hour. Predict how the airflow changes.'),
      cases: FLOW_CASES
    },
    {
      id: 'parts', task: 'p8qc-t2',
      name: q('Bộ phận này để làm gì?', 'What is this part for?'),
      rule: q('Xem bộ phận được khoanh trên quả cầu hoặc xưởng rồi chọn ý A, B hay C đúng nhất.',
        'Look at the highlighted part of the turbine or workshop and choose A, B or C.'),
      cases: PART_CASES
    }
  ];

  var NEED = 4;

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'flow') {
      if (c.id === 'paint') {
        s += workshop(54, 96, 152, 80, '#f8fafc') + turbine(130, 68, 20, false);
        s += rect(238, 114, 66, 62, '#1d4ed8', INK, 2, 4) + rect(230, 102, 22, 10, '#f59e0b', INK, 1.5, 2);
      } else if (c.id === 'leaves') {
        s += workshop(84, 96, 172, 80, '#f8fafc') + turbine(170, 68, 22, true);
      } else if (c.id === 'smaller') {
        s += workshop(84, 96, 172, 80, '#f8fafc') + turbine(170, 76, 12, false);
      } else if (c.id === 'hotter') {
        s += workshop(84, 96, 172, 80, '#ffedd5') + turbine(170, 68, 20, false);
        s += KL.svg.arrow(138, 162, 138, 122, HOT, 3.5) + KL.svg.arrow(202, 162, 202, 122, HOT, 3.5);
      } else if (c.id === 'second') {
        s += workshop(66, 96, 208, 80, '#f8fafc') + turbine(118, 68, 20, false) + turbine(222, 68, 20, false);
      } else {
        s += workshop(84, 96, 172, 80, '#f8fafc') + turbine(170, 68, 20, false);
        s += rect(186, 146, 48, 8, SLATE, INK, 1.6, 2) + path('M192,154 V174 M228,154 V174', INK, 2);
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
        s += KL.svg.t(200, 222, FLOW_RES[c.answer].vi, FLOW_RES[c.answer].en, { size: 22, weight: 800, fill: col });
      }
      return s;
    }

    if (c.id === 'fins') {
      s += turbine(176, 102, 44, false) + KL.svg.arrow(58, 102, 118, 102, WIND, 4) + dot(176, 102, 50, 'none', AMBER, 2.5);
    } else if (c.id === 'gaps') {
      s += turbine(176, 102, 44, false) + KL.svg.arrow(176, 174, 176, 134, HOT, 3.5) + rect(160, 80, 32, 40, 'none', RED, 2.5, 6);
    } else if (c.id === 'cap') {
      s += turbine(176, 114, 42, false) + path('M130,44 L142,62 M164,38 L176,56 M198,44 L210,62', BLUE, 2.5) + rect(128, 68, 96, 30, 'none', BLUE, 2.5, 8);
    } else if (c.id === 'bearing') {
      s += turbine(176, 106, 44, false) + path('M176,62 V156', INK, 3.5) + dot(176, 106, 9, AMBER, INK, 2);
    } else if (c.id === 'neck') {
      s += roofLine(76, 144, 276) + turbine(176, 92, 34, false) + rect(152, 120, 48, 30, 'none', AMBER, 2.8, 6);
    } else {
      s += workshop(98, 82, 184, 96, '#f8fafc') + turbine(190, 56, 18, false) + KL.svg.arrow(46, 162, 92, 162, COOL, 4) + rect(84, 142, 30, 38, 'none', COOL, 2.8, 6);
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
    KL.ui.addStyle('p8-roof-spinner-w', '.p8qc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8qc .wk-seg{flex-wrap:wrap}.p8qc .wk-seg button{min-height:46px;min-width:48px}.p8qc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8qc'), redraw = [];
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
      alt: q('Hình xưởng giả sử hoặc bộ phận quả cầu cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed workshop or turbine part picture for the chosen case. The result shows only after the guess.')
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
    draw: { path: path, rect: rect, dot: dot, oval: oval, roofLine: roofLine, turbine: turbine, workshop: workshop }
  };
  KL.registerWidget('p8-roof-spinner/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

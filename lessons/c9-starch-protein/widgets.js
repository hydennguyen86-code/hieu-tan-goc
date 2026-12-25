/* Widget for c9-starch-protein: predict (1) the colour with iodine, (2) what happens to proteins and look-alikes.
 * Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var FOODS = [
    {
      id: 'rice',
      vi: 'Cơm gạo',
      en: 'Cooked rice',
      blue: true,
      noteVi: 'Cơm gạo giàu tinh bột nên chuyển màu xanh tím đậm khi nhỏ dung dịch iodine.',
      noteEn: 'Cooked rice is rich in starch and turns deep blue-violet with iodine.'
    },
    {
      id: 'potato',
      vi: 'Lát khoai tây',
      en: 'Potato slice',
      blue: true,
      noteVi: 'Khoai tây chứa nhiều tinh bột, tạo màu xanh tím đặc trưng với iodine.',
      noteEn: 'Potato contains abundant starch and gives a blue-violet color with iodine.'
    },
    {
      id: 'bread',
      vi: 'Bánh mì',
      en: 'Bread',
      blue: true,
      noteVi: 'Bánh mì làm từ bột mì giàu tinh bột nên xuất hiện màu xanh tím.',
      noteEn: 'Bread made from wheat flour is rich in starch and turns blue-violet.'
    },
    {
      id: 'cotton',
      vi: 'Sợi bông',
      en: 'Cotton fiber',
      blue: false,
      noteVi: 'Sợi bông chứa chủ yếu cellulose, không tạo màu xanh tím với iodine.',
      noteEn: 'Cotton is mostly cellulose and does not turn blue-violet with iodine.'
    },
    {
      id: 'egg-white',
      vi: 'Lòng trắng trứng',
      en: 'Egg white',
      blue: false,
      noteVi: 'Lòng trắng trứng giàu protein, không có tinh bột nên giữ màu nâu vàng của iodine.',
      noteEn: 'Egg white is rich in protein with no starch, keeping iodine yellow-brown.'
    },
    {
      id: 'sugar-water',
      vi: 'Nước đường',
      en: 'Sugar water',
      blue: false,
      noteVi: 'Nước đường chứa saccharose, không phải tinh bột nên không đổi sang xanh tím.',
      noteEn: 'Sugar water contains sucrose, not starch, so it does not turn blue-violet.'
    }
  ];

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

  function b(vi, en) { return { vi: vi, en: en }; }
  function f(s) { return { vi: s, en: s }; }

  /* sign, add: the two names in the picture; seen: the label drawn after the check; look: which sample; end: its colour or state after. */
  var I2 = b('Giọt iodine', 'Iodine drop'), BROWN = b('Vẫn nâu vàng', 'Stays brown'), BLUE = b('Xanh tím', 'Blue-violet'), GONE = b('Mất hết màu', 'All colour gone');
  var IODINE = [
    { id: 'i1', look: 'green', end: 'blue', sign: b('Chuối xanh', 'Green banana'), add: I2, seen: BLUE, answer: 1,
      options: [BROWN, BLUE, GONE],
      ask: b('Dung dịch iodine có màu nâu vàng. Cô nhỏ một giọt lên lát chuối còn xanh, cứng và chát. Chỗ đó có màu gì?', 'Iodine solution is yellow-brown. The teacher puts a drop on a slice of green, hard banana. What colour is the spot?'),
      why: b('Chuối xanh chứa rất nhiều tinh bột, nên iodine đổi sang xanh tím.', 'A green banana holds a lot of starch, so the iodine turns blue-violet.') },
    { id: 'i2', look: 'cotton', end: 'brown', sign: b('Bông gòn', 'Cotton wool'), add: I2, seen: BROWN, answer: 0,
      options: [BROWN, BLUE, GONE],
      ask: b('Bông gòn gần như toàn là cellulose. Cô nhỏ một giọt iodine lên miếng bông. Chỗ đó có màu gì?', 'Cotton wool is almost pure cellulose. The teacher puts a drop of iodine on it. What colour is the spot?'),
      why: b('Cellulose không tạo màu xanh tím với iodine, dù công thức viết giống tinh bột.', 'Cellulose gives no blue-violet with iodine, although its formula looks like that of starch.') },
    { id: 'i3', look: 'tube', end: 'blue', sign: b('Hồ tinh bột', 'Starch paste'), add: b('Iodine, đun', 'Iodine, heat'), seen: b('Nhạt, rồi hiện', 'Fades, returns'), answer: 0,
      options: [b('Nhạt đi, rồi hiện lại', 'It fades, then returns'), b('Nhạt đi, rồi mất hẳn', 'It fades for good'), b('Đậm lên, rồi giữ nguyên', 'It darkens and stays')],
      ask: b('Ống hồ tinh bột có iodine đang xanh tím. Cô đun nóng nhẹ một lúc ngắn rồi để nguội. Màu trong ống thay đổi thế nào?', 'A tube of starch paste with iodine is blue-violet. The teacher warms it for a short time, then lets it cool. How does the colour change?'),
      why: b('Nóng lên, vòng xoắn tinh bột lỏng ra, iodine rời khỏi đó nên màu nhạt đi. Nguội lại, iodine vào chỗ cũ. Tinh bột chưa bị cắt.', 'Heat loosens the starch coil and the iodine leaves, so the colour fades. On cooling the iodine goes back in. The starch has not been cut.') },
    { id: 'i4', look: 'paper', end: 'blue', sign: b('Giấy in', 'Printer paper'), add: I2, seen: BLUE, answer: 2,
      options: [GONE, BROWN, BLUE],
      ask: b('Giấy in làm từ sợi gỗ. Để mặt giấy nhẵn, ít nhoè mực, nhà máy phủ thêm một lớp hồ tinh bột. Cô nhỏ iodine lên giấy thì thấy màu gì?', 'Printer paper is made of wood fibres. To make it smooth, so ink does not spread, the factory coats it with starch paste. What colour does a drop of iodine give?'),
      why: b('Sợi gỗ là cellulose nên không lên màu. Màu xanh tím đến từ lớp hồ tinh bột phủ bên ngoài.', 'The wood fibres are cellulose and give no colour. The blue-violet comes from the starch coating.') },
    { id: 'i5', look: 'ripe', end: 'brown', sign: b('Chuối chín kĩ', 'Very ripe banana'), add: I2, seen: b('Gần như nâu vàng', 'Almost all brown'), answer: 2,
      options: [b('Xanh tím đậm hơn chuối xanh', 'Darker than on a green one'), GONE, b('Gần như vẫn nâu vàng', 'Almost still brown')],
      ask: b('Quả chuối đã chín kĩ, mềm và rất ngọt. Cô nhỏ iodine lên một lát. Con sẽ thấy gì?', 'This banana is very ripe, soft and sweet. The teacher puts iodine on a slice. What will you see?'),
      why: b('Khi chuối chín, enzyme cắt gần hết tinh bột thành đường. Vì thế chuối ngọt lên mà iodine hầu như không đổi màu.', 'As a banana ripens, enzymes cut nearly all its starch into sugars. So it gets sweet and iodine hardly changes colour.') },
    { id: 'i6', look: 'tube', end: 'brown', sign: b('Hồ tinh bột', 'Starch paste'), add: b('Acid, đun lâu', 'Acid, long heat'), seen: BROWN, answer: 1,
      options: [BLUE, BROWN, GONE],
      ask: b('Cô đun hồ tinh bột với dung dịch acid đến khi phản ứng xong, để nguội rồi mới nhỏ iodine. Dung dịch có màu gì?', 'The teacher heats starch paste with acid solution until the reaction finishes, lets it cool and only then adds iodine. What colour is it?'),
      why: b('Nước đã cắt tinh bột thành glucose, acid giúp phản ứng nhanh hơn. Không còn vòng xoắn nào cho iodine chui vào.', 'Water has cut the starch into glucose, and the acid sped this up. No coil is left for iodine to slip into.') }
  ];
  var EGG = b('Lòng trắng trứng', 'Egg white');
  var PROTEIN = [
    { id: 'p1', look: 'clear', end: 'lumps', sign: EGG, add: b('Cồn 90°', 'Alcohol, 90%'), seen: b('Vón đục trắng', 'White lumps'), answer: 0,
      options: [b('Vón đục trắng', 'White lumps form'), b('Vẫn trong suốt', 'It stays clear'), b('Hoá xanh tím', 'It turns blue-violet')],
      ask: b('Cô rót cồn 90° vào ống đựng lòng trắng trứng sống, không đun. Con sẽ thấy gì?', 'The teacher pours 90% alcohol into a tube of raw egg white, with no heating. What will you see?'),
      why: b('Cồn làm các chuỗi protein bung ra rồi rối vào nhau. Protein đông tụ được cả khi không đun.', 'Alcohol makes the protein chains open up and tangle. Proteins can coagulate without any heat.') },
    { id: 'p2', look: 'milk', end: 'lumps', sign: b('Sữa đậu nành', 'Soy milk'), add: b('Nước chanh', 'Lemon juice'), seen: b('Vón cục', 'Curds form'), answer: 2,
      options: [b('Không đổi gì', 'Nothing changes'), b('Sủi bọt khí', 'Gas bubbles'), b('Vón cục', 'Curds form')],
      ask: b('Cô vắt nước chanh vào cốc sữa đậu nành ấm rồi để yên. Con sẽ thấy gì?', 'The teacher squeezes lemon juice into warm soy milk and lets it stand. What will you see?'),
      why: b('Nước chanh có acid, làm protein của đậu đông tụ. Nhiều nơi làm đậu phụ bằng nước chua cũng theo cách này.', 'Lemon juice is acidic and makes the soy protein coagulate. Some tofu is made with sour water in the same way.') },
    { id: 'p3', look: 'burn', end: 'hair', sign: b('Sợi tơ tằm', 'Silk thread'), add: b('Lửa đèn cồn', 'Lab flame'), seen: b('Mùi tóc cháy', 'Burnt hair'), answer: 2,
      options: [b('Mùi nhựa cháy', 'Burnt plastic'), b('Mùi giấy cháy', 'Burnt paper'), b('Mùi tóc cháy', 'Burnt hair')],
      ask: b('Trong phòng thí nghiệm, cô kẹp một sợi tơ tằm rồi đốt. Sợi tơ có mùi gì?', 'In the lab the teacher holds a silk thread in tongs and burns it. What does it smell like?'),
      why: b('Con tằm nhả tơ bằng protein. Tóc cũng là protein nên hai thứ cháy có mùi giống nhau.', 'Silkworms spin their silk from protein. Hair is protein too, so the two smell alike when they burn.') },
    { id: 'p4', look: 'solid', end: 'solid', sign: b('Trứng luộc', 'Boiled egg'), add: b('Để nguội', 'Let it cool'), seen: b('Vẫn đông trắng', 'Still white, firm'), answer: 1,
      options: [b('Lỏng và trong trở lại', 'Runny and clear again'), b('Vẫn đông và trắng', 'Still firm and white'), b('Tan ra trong nước', 'It dissolves in water')],
      ask: b('Mỡ đông gặp nóng thì chảy, để nguội lại đông. Còn lòng trắng trứng đã luộc chín, để nguội một ngày trong tủ lạnh thì sao?', 'Lard melts when heated and sets again when cooled. What about cooked egg white after a day in the fridge?'),
      why: b('Các chuỗi protein đã rối chặt vào nhau, để nguội cũng không tự cuộn lại như cũ.', 'The protein chains are tangled tightly. Cooling does not make them fold back the way they were.') },
    { id: 'p5', look: 'clear', end: 'cut', sign: b('Một loại protein', 'A protein'), add: b('Enzyme cắt nó', 'Its enzyme'), seen: b('Amino acid', 'Amino acids'), answer: 1,
      options: [f('Glucose'), f('Amino acid'), f('Glycerol')],
      ask: b('Cô thêm enzyme cắt protein vào ống, giữ ấm đến khi thuỷ phân hoàn toàn. Protein đã thành chất gì?', 'The teacher adds an enzyme that cuts protein and keeps the tube warm until hydrolysis is complete. What has the protein become?'),
      why: b('Protein ghép từ các amino acid. Cắt hết chỗ nối thì được lại amino acid.', 'A protein is built from amino acids. Cut every link and you get the amino acids back.') },
    { id: 'p6', look: 'burn', end: 'melt', sign: b('Sợi nylon', 'Nylon thread'), add: b('Lửa đèn cồn', 'Lab flame'), seen: b('Co lại, chảy ra', 'Shrinks, melts'), answer: 0,
      options: [b('Chảy ra, không có mùi tóc cháy', 'It melts, no burnt-hair smell'), b('Cháy thành than, có mùi tóc cháy', 'It chars, with a burnt-hair smell'), b('Cháy thành tro, có mùi giấy cháy', 'It turns to ash, smells of paper')],
      ask: b('Sợi nylon bóng, mịn, nhìn rất giống tơ tằm. Cô kẹp sợi nylon rồi đốt trong phòng thí nghiệm. Con sẽ thấy gì?', 'Nylon thread is smooth and shiny and looks a lot like silk. The teacher burns it in the lab. What will you see?'),
      why: b('Nylon là tơ tổng hợp, không phải protein. Giọt nylon chảy rất nóng, dính vào da gây bỏng, nên không thử ở nhà.', 'Nylon is a synthetic fibre, not a protein. Its melted drops are very hot and burn skin, so never try this at home.') }
  ];

  var NEED = { iodine: 4, protein: 4 };
  var model = {
    foods: FOODS,
    iodineBlue: function (food) {
      var key = String(food || '').toLowerCase();
      for (var i = 0; i < FOODS.length; i++) {
        if (FOODS[i].id === key) return FOODS[i].blue;
      }
      return false;
    },
    info: function (food) {
      var key = String(food || '').toLowerCase();
      for (var i = 0; i < FOODS.length; i++) {
        if (FOODS[i].id === key) return FOODS[i];
      }
      return FOODS[0];
    },
    marks: marks, IODINE: IODINE, PROTEIN: PROTEIN, NEED: NEED
  };

  var AGAIN = b(' Con làm đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = b(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.');
  var FREED = b(' Câu làm sai lúc trước đã mở lại.', ' The one you missed is open again.');
  function join(x, y) { return y ? b(x.vi + y.vi, x.en + y.en) : x; }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-starch-protein-w', '.c9sp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9sp .wk-seg button,.c9sp .wk-btn{min-height:46px;min-width:48px}.c9sp .wk-group{margin-top:.6rem}');
    var SET = {
      iodine: { list: IODINE, task: 'c9sp-t1' },
      protein: { list: PROTEIN, task: 'c9sp-t2' }
    };
    var mode = 'iodine', redraw = [], wrap = h('div.c9sp', null, []);
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }, []) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }

    wrap.appendChild(seg('mode', b('Con thử phần nào?', 'Which part?'), ['iodine', 'protein'], function (v) {
      return { pressed: mode === v, label: v === 'iodine' ? b('Thử iodine', 'Test with iodine') : b('Thử protein', 'Test proteins') };
    }, function (v) { mode = v; }));
    ['iodine', 'protein'].forEach(function (kind) { SET[kind].panel = panel(kind); wrap.appendChild(SET[kind].panel); });

    function panel(kind) {
      var set = SET[kind], list = set.list, book = marks(list.map(function (c) { return c.id; }));
      var st = { at: 0, pick: null, seen: false, note: null }, asked = '';
      var pic = S.create(400, 210, { alt: b('Mẫu đem thử và tên của nó; bấm nút rồi mới thấy kết quả', 'The sample and its name; the result shows after you press the button') });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': kind + '-ask' }, []), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': kind + '-msg' }, []);
      var WAIT = b('Câu này đang để sau. Con làm đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var SEEN = b('Câu này con thử rồi. Chọn câu khác nhé.', 'You have tried this one. Pick another.');
      function cur() { return list[st.at]; }
      function open(id) { return !book.ok[id] && !book.lock[id]; }
      function go() {
        var c = cur();
        if (st.seen) { st.note = SEEN; return; }
        if (st.pick === null) { st.note = b('Con đoán trước đã.', 'Make a guess first.'); return; }
        var right = st.pick === c.answer, res = book.guess(c.id, right);
        st.seen = true;
        st.note = join(join(b(right ? 'Đúng. ' : 'Chưa đúng. ', right ? 'Right. ' : 'Not yet. '), c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
        if (book.count() >= NEED[kind]) ctx.done(set.task);
      }
      var box = h('div', { 'data-role': 'panel-' + kind }, [
        seg(kind + '-case', b('Chọn câu', 'Pick a case'), list.map(function (_, i) { return i; }), function (i) {
          var id = list[i].id, m = book.ok[id] ? 'ok' : book.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = f(String(i + 1));
          return { pressed: st.at === i, mark: m, label: b(n.vi + t, n.en + t) };
        }, function (i) {
          if (st.at === i && st.seen) return;
          if (book.lock[list[i].id]) { st.note = WAIT; return; }
          st.at = i; st.pick = null; st.note = null; st.seen = !open(list[i].id);
        }),
        ask, pic,
        seg(kind + '-pick', b('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: cur().options[i] }; }, function (i) {
          if (st.seen && open(cur().id)) st.seen = false;   // opened again: a new guess starts it afresh
          if (st.seen) { st.note = SEEN; return; }
          st.pick = i; st.note = null;
        }),
        h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': kind + '-go', onclick: function () { go(); render(); } }, [bi(b('Làm thử và xem', 'Try it and see'))])]),
        msg]);
      redraw.push(function () {
        var c = cur();
        if (asked !== c.id) { asked = c.id; clear(ask).appendChild(bi(c.ask)); }
        pic.innerHTML = draw(c, st.seen);
        clear(msg).appendChild(bi(st.note || (st.seen ? c.why : b('Đoán rồi bấm nút. Đã đúng ' + book.count() + ' câu, cần ' + NEED[kind] + ' câu.', 'Guess, then press the button. Right so far: ' + book.count() + ', you need ' + NEED[kind] + '.'))));
      });
      return box;
    }

    /* ---------- pictures ---------- */
    var INK = '#0f172a', COLOUR = { brown: '#d97706', blue: '#4338ca' };
    function lab(x, y, t, fill) { return S.t(x, y, t.vi, t.en, { size: 22, weight: 700, fill: fill || INK, anchor: 'start' }); }
    function disc(cx, cy, r, fill, line, cls) { return '<circle class="' + (cls || 'part') + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + line + '" stroke-width="3"/>'; }
    function fill(y, colour, cls) { return '<path class="' + cls + '" d="M66,' + y + ' V154 A30,30 0 0 0 126,154 V' + y + ' Z" fill="' + colour + '"/>'; }
    var TUBE = '<path d="M64,24 V154 A32,32 0 0 0 128,154 V24" fill="#ffffff" stroke="#334155" stroke-width="3"/>';
    var CLOUD = [[70, 118, 28], [122, 118, 28], [82, 88, 28], [112, 88, 28], [96, 112, 30]].map(function (p) { return disc(p[0], p[1], p[2], '#ffffff', '#cbd5e1'); }).join('');
    var SAMPLE = {
      green: disc(96, 110, 58, '#4d7c0f', '#365314') + disc(96, 110, 46, '#fefce8', '#a3e635'),
      ripe: disc(96, 110, 58, '#facc15', '#854d0e') + disc(96, 110, 46, '#fef9c3', '#fde047') + disc(48, 84, 4, '#78350f', '#78350f') + disc(140, 142, 4, '#78350f', '#78350f'),
      cotton: CLOUD,
      paper: '<path d="M40,46 H124 L152,74 V172 H40 Z" fill="#ffffff" stroke="#334155" stroke-width="3"/><path d="M124,46 V74 H152" fill="none" stroke="#334155" stroke-width="3"/>'
    };
    function draw(c, done) {
      var out = '<rect width="400" height="210" rx="16" fill="#f8fafc"/>', i;
      if (SAMPLE[c.look]) out += SAMPLE[c.look] + (done ? disc(96, 112, 20, COLOUR[c.end], '#0f172a', 'after') : '<path class="before" d="M96,14 Q110,34 96,42 Q82,34 96,14 Z" fill="#d97706" stroke="#0f172a" stroke-width="2"/>');
      else if (c.look === 'tube') out += TUBE + (done ? fill(76, COLOUR[c.end], 'after') : fill(76, c.id === 'i3' ? COLOUR.blue : '#e2e8f0', 'before'));
      else if (c.look === 'solid') out += '<ellipse cx="96" cy="108" rx="46" ry="60" fill="#ffffff" stroke="#334155" stroke-width="3"/>' + disc(96, 122, 22, '#fbbf24', '#b45309') + (done ? '<path class="after" d="M68,82 Q80,62 96,60" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' : '');
      else if (c.look === 'burn') {
        out += '<path d="M16,56 H70 M16,72 H70" stroke="#475569" stroke-width="6" stroke-linecap="round"/><path d="M96,186 Q72,160 96,128 Q120,160 96,186 Z" fill="#fdba74" stroke="#ea580c" stroke-width="3"/>';
        if (!done) out += '<path class="before" d="M70,64 Q86,58 96,78 Q106,98 96,116" fill="none" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/>';
        else if (c.end === 'hair') out += '<path class="after" d="M70,64 Q86,58 94,78" fill="none" stroke="#1c1917" stroke-width="7" stroke-linecap="round"/>' + [84, 104, 124].map(function (x) { return '<path class="smell" d="M' + x + ',52 Q' + (x + 10) + ',42 ' + x + ',32 Q' + (x - 10) + ',22 ' + x + ',14" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>'; }).join('');
        else out += '<path class="after" d="M70,64 H84" stroke="#7c3aed" stroke-width="6" stroke-linecap="round"/>' + disc(90, 68, 8, '#7c3aed', '#4c1d95', 'after') + disc(96, 104, 6, '#7c3aed', '#4c1d95', 'after');
      } else {
        out += TUBE + fill(76, c.look === 'milk' ? '#fef3c7' : '#e0f2fe', done ? 'after' : 'before');
        if (done && c.end === 'lumps') out += [[82, 100, 10], [106, 92, 9], [96, 118, 12], [112, 134, 10], [82, 142, 11], [100, 164, 12]].map(function (p) { return disc(p[0], p[1], p[2], '#ffffff', '#64748b', 'lump'); }).join('');
        if (done && c.end === 'cut') for (i = 0; i < 9; i++) out += disc([80, 98, 114][i % 3], 94 + 26 * Math.floor(i / 3) + (i % 2) * 8, 6, ['#f9a8d4', '#93c5fd', '#86efac'][(i + Math.floor(i / 3)) % 3], '#334155', 'amino');
      }
      out += lab(172, 46, c.sign, INK) + lab(172, 100, b('+ ' + c.add.vi, '+ ' + c.add.en), '#0369a1');
      return out + (done ? lab(172, 158, c.seen, '#b91c1c') : lab(172, 158, f('?'), '#b91c1c'));
    }

    function render() {
      ['iodine', 'protein'].forEach(function (k) { SET[k].panel.hidden = mode !== k; });
      redraw.forEach(function (fn) { fn(); });
    }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-starch-protein/iodine-test', mount);
})(typeof window !== 'undefined' ? window : globalThis);

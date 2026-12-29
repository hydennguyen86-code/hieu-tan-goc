/* Widget for b8-anemia: (1) why the blood is short of haemoglobin, from what a doctor has found, (2) reading the haemoglobin line of a result against the WHO 2024 limits.
 * Every guess comes before its result; only the first guess of a case counts. People and numbers are made up; drawings are not to scale. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g\/L|tuổi|tháng|years|months)/g, '$1\u00a0$2'); }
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

  var CHOICES = {
    intake: q('Sắt vào ít', 'Little iron comes in'), loss: q('Mất máu dần', 'Slow blood loss'), gene: q('Do gene', 'Genes'),
    fine: q('Không thấp', 'Not low'), low: q('Thấp', 'Low'), very: q('Rất thấp', 'Very low')
  };
  /* Game 1 starts from what a doctor has already found, so the child never names an illness from the way someone looks. */
  var CAUSES = [
    { id: 'c1', cause: 'loss', opts: ['gene', 'loss', 'intake'], answer: 1, ask: q('Bác Năm hay làm vườn chân trần. Bác ăn đủ thịt cá mà vẫn thiếu máu. Bác sĩ tìm thấy giun móc bám trong ruột. Máu bác hụt vì đâu?', 'Nam gardens barefoot. He eats enough meat and fish but still has anaemia. A doctor finds hookworms holding on inside the gut. Why is his blood short?'), why: q('Giun móc hút máu từng chút, sắt đi theo máu. Bác cần thuốc tẩy giun và đi dép.', 'Hookworms take blood bit by bit, and iron goes with it. He needs deworming medicine, and shoes.') },
    { id: 'c2', cause: 'intake', opts: ['intake', 'loss', 'gene'], answer: 0, ask: q('Bé Bi 2 tuổi chỉ chịu ăn cơm trắng chan canh, không ăn thịt, cá, trứng hay đậu. Kho sắt của Bi gần cạn. Máu Bi hụt vì đâu?', 'Bi is 2 years old and eats only white rice with broth, no meat, fish, eggs or beans. The iron store is almost empty. Why is Bi’s blood short?'), why: q('Cơm trắng có rất ít sắt. Nhà cần đổi bữa ăn cho Bi theo lời bác sĩ.', 'White rice has very little iron. The family needs to change Bi’s meals as the doctor advises.') },
    { id: 'c3', cause: 'gene', opts: ['gene', 'intake', 'loss'], answer: 0, ask: q('Bé Na mới 9 tháng đã xanh xao. Na ăn tốt, không chảy máu. Bác sĩ thấy hồng cầu của Na vỡ sớm, anh trai Na cũng thế. Máu Na hụt vì đâu?', 'Na is only 9 months old and already pale. Na eats well and does not bleed. The doctor sees red cells breaking early, and Na’s brother has the same. Why is Na’s blood short?'), why: q('Hai anh em cùng bị từ nhỏ. Bác sĩ sẽ thử thêm để biết rõ loại bệnh.', 'Both children have had it from an early age. The doctor will do more tests to name the illness.') },
    { id: 'c4', cause: 'intake', opts: ['loss', 'gene', 'intake'], answer: 2, ask: q('Anh Quân ở trọ, bữa nào cũng mì gói với trà đặc. Bác sĩ thấy kho sắt cạn, tìm khắp nơi không thấy chỗ nào chảy máu. Máu anh hụt vì đâu?', 'Quan lives alone and has instant noodles with strong tea at every meal. The iron store is empty, and the doctor finds no bleeding anywhere. Why is Quan’s blood short?'), why: q('Mì gói ít sắt, trà đặc còn cản bớt. Sắt dùng dần mà không được bù.', 'Noodles have little iron and strong tea blocks some of it. Iron is used up and not replaced.') },
    { id: 'c5', cause: 'gene', opts: ['intake', 'loss', 'gene'], answer: 2, ask: q('Ông, bố và anh Dũng ăn uống rất khác nhau, không ai mất máu. Vậy mà cả ba người đều có hồng cầu nhỏ. Hồng cầu nhỏ vì đâu?', 'Dung, his father and his grandfather eat very differently, and none of them loses blood. Yet all three have small red cells. Why are the cells small?'), why: q('Ba đời cùng giống nhau gợi ý đó là chuyện di truyền. Thử máu thêm mới biết chắc.', 'The same thing in three generations points to something inherited. More blood tests will tell for sure.') },
    { id: 'c6', cause: 'loss', opts: ['gene', 'loss', 'intake'], answer: 1, ask: q('Ông Hai ăn uống đủ món. Ông có vết loét dạ dày rỉ máu đã mấy tháng nay. Kho sắt của ông gần cạn. Máu ông hụt vì đâu?', 'Hai eats a good mix of food. He has a stomach ulcer that has been bleeding a little for months. His iron store is almost empty. Why is his blood short?'), why: q('Mỗi ngày mất một ít, lâu ngày thành nhiều. Phải chữa vết loét thì máu mới hết hụt.', 'A little each day adds up. The ulcer must be treated before his blood can recover.') }
  ];
  /* WHO 2024: g/L of haemoglobin below which there is anaemia; below 80 it is severe (age 5 and over). */
  function limitOf(age, man) { return age < 12 ? 115 : age < 15 || !man ? 120 : 130; }
  function sheet(id, name, en, age, man, hb, opts, answer, why) {
    var lim = limitOf(age, man), cause = hb < 80 ? 'very' : hb < lim ? 'low' : 'fine';
    return { id: id, cause: cause, opts: opts, answer: answer, age: age, man: man, hb: hb, lim: lim, why: why,
      ask: q(name + ', ' + age + ' tuổi, có huyết sắc tố ' + hb + ' g/L. So với người cùng tuổi thì thế nào?', en + ', ' + age + ' years old, has haemoglobin of ' + hb + ' g/L. How is that for this age?') };
  }
  var SHEETS = [
    sheet('s1', 'Bạn Vy', 'Vy, a girl', 13, false, 124, ['fine', 'low', 'very'], 0, q('Trên mức 120 của tuổi này. Nếu vẫn hay mệt thì bác sĩ tìm lí do khác.', 'Above 120, the level for this age. If tiredness goes on, a doctor looks for another reason.')),
    sheet('s2', 'Bác Tư (nam)', 'Tu, a man', 52, true, 71, ['fine', 'low', 'very'], 2, q('Dưới 80 là thiếu máu nặng. Bác phải tới bệnh viện ngay.', 'Below 80 is severe anaemia. He must go to a hospital now.')),
    sheet('s3', 'Chú Long (nam)', 'Long, a man', 40, true, 124, ['very', 'fine', 'low'], 2, q('Với nam giới người lớn, mức cần có là 130. Chú nên hẹn khám để tìm lí do.', 'For adult men the level is 130. He should book a check-up to find the reason.')),
    sheet('s4', 'Bé Bin', 'Bin, a boy', 8, true, 117, ['low', 'fine', 'very'], 1, q('Trẻ 5 đến 11 tuổi chỉ cần từ 115. Cùng một số ấy, người lớn thì lại là thấp.', 'Children aged 5 to 11 need only 115 or more. For an adult the same number would be low.')),
    sheet('s5', 'Bạn Hoa', 'Hoa, a girl', 14, false, 117, ['fine', 'low', 'very'], 1, q('Tuổi này cần từ 120. Hoa đưa phiếu cho bố mẹ và đi khám.', 'At this age 120 is needed. Hoa should show the result to a parent and see a doctor.')),
    sheet('s6', 'Bạn Khôi', 'Khoi, a boy', 12, true, 76, ['very', 'low', 'fine'], 0, q('Dưới 80 là thiếu máu nặng. Bố mẹ đưa Khôi tới bệnh viện ngay.', 'Below 80 is severe anaemia. Khoi’s parents should go to a hospital with him now.'))
  ];
  var GAMES = [
    { id: 'causes', task: 'b8an-t1', name: q('Máu hụt vì đâu?', 'Why is it short?'), rule: q('Bác sĩ đã khám và thử máu xong. Con để ý ba điều: ăn gì, có mất máu không, người nhà có ai giống thế không.', 'The doctor has finished the check-up and the tests. Look at three things: the food, any blood loss, and whether relatives have the same.'), cases: CAUSES },
    { id: 'sheets', task: 'b8an-t2', name: q('Đọc phiếu máu', 'Read the result'), rule: q('Mức cần có (g/L): 5 đến 11 tuổi từ 115; 12 đến 14 tuổi từ 120; nữ người lớn từ 120; nam người lớn từ 130. Dưới 80 là rất thấp. Phiếu cho biết cao hay thấp, chưa cho biết vì sao.', 'Level needed (g/L): age 5 to 11, 115 or more; 12 to 14, 120 or more; adult women, 120 or more; adult men, 130 or more. Below 80 is very low. A result shows how high or low, not why.'), cases: SHEETS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function txt(x, y, vi, en, size, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: size, weight: 800, fill: fill || INK, anchor: anchor }); }
  function cell(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fecaca" stroke="#b91c1c" stroke-width="4"/><circle cx="' + x + '" cy="' + y + '" r="' + r * 0.5 + '" fill="#fee2e2"/>'; }
  /* Before the guess: a pale red cell and a question mark. After it: the reason, with an arrow to the cell. */
  function drawCause(c, open) {
    var s = cell(306, 104, 52);
    if (!open) return s + txt(140, 120, '?', '?', 48, '#b45309');
    s += path('M196,104 H244 M230,90 L244,104 230,118', LINE, 5) + '<g class="found" data-cause="' + c.cause + '">';
    if (c.cause === 'intake') s += '<path d="M52,92 H168 Q162,148 126,150 H94 Q58,148 52,92 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><path d="M64,92 Q76,56 110,62 Q146,56 156,92 Z" fill="#f8fafc" stroke="' + LINE + '" stroke-width="3"/>';
    else if (c.cause === 'loss') s += '<path d="M110,34 Q152,96 146,122 Q138,158 110,158 Q82,158 74,122 Q68,96 110,34 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="4"/>';
    else s += path('M88,30 Q152,64 88,98 Q24,132 88,166', '#6d28d9', 8) + path('M88,30 Q24,64 88,98 Q152,132 88,166', '#0369a1', 8) + path('M66,52 H110 M58,64 H118 M66,76 H110 M66,120 H110 M58,132 H118 M66,144 H110', LINE, 4);
    return s + '</g>';
  }
  /* The haemoglobin line of the result; after the guess, a scale with the level for this age. */
  function gx(v) { return 40 + (v - 50) * 3.2; }
  function drawSheet(c, open) {
    var head = txt(200, 46, c.hb + ' g/L', c.hb + ' g/L', 34, '#b91c1c');
    if (!open) return '<rect x="70" y="8" width="260" height="188" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + head + txt(200, 78, 'huyết sắc tố', 'haemoglobin', 22) + txt(200, 162, '?', '?', 44, '#b45309');
    var x = gx(c.hb), a = gx(80), b = gx(c.lim);
    return head + '<g class="found" data-cause="' + c.cause + '"><rect x="40" y="96" width="' + (a - 40) + '" height="34" fill="#f87171"/><rect x="' + a + '" y="96" width="' + (b - a) + '" height="34" fill="#fde68a"/><rect x="' + b + '" y="96" width="' + (360 - b) + '" height="34" fill="#86efac"/><rect x="40" y="96" width="320" height="34" fill="none" stroke="' + LINE + '" stroke-width="2.5"/>' +
      path('M' + a + ',96 V140 M' + b + ',96 V140', LINE, 3) + '<path class="mark" data-x="' + x + '" d="M' + x + ',100 l-13,-24 h26 Z" fill="' + INK + '"/></g>' + txt(a, 166, '80', '80', 22) + txt(b, 166, String(c.lim), String(c.lim), 22);
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'c' ? drawCause(c, open) : drawSheet(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-anemia-w', '.b8an .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8an .wk-seg{flex-wrap:wrap}.b8an .wk-seg button{min-height:46px;min-width:48px}.b8an .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8an'), redraw = [];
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
    var pic = KL.svg.create(400, 204, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return { pressed: !!s && s.pick === i, label: CHOICES[now().opts[i]] };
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

  mount.model = { marks: marks, CHOICES: CHOICES, CAUSES: CAUSES, SHEETS: SHEETS, limitOf: limitOf, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-anemia/blood-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

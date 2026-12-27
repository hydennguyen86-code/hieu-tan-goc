/* Widget for b8-allergy: (1) allergy, infection or food intolerance, from what happened and what the doctor found, (2) reading a food label for one person's allergy.
 * Every guess comes before its result; only the first guess of a case counts. Stories and labels are made up; drawings are not to scale. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (°C|phút|ngày|tuần|giờ|minutes|days|weeks|hours)/g, '$1\u00a0$2'); }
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
    allergy: q('Dị ứng', 'Allergy'), germ: q('Lây bệnh', 'Infection'), gut: q('Không dung nạp', 'Intolerance'),
    has: q('Có trong món', 'It is in there'), maybe: q('Có thể lẫn vào', 'It may be mixed in'), none: q('Nhãn không ghi', 'Not on the label')
  };
  var STORIES = [
    { id: 'c1', cause: 'allergy', opts: ['allergy', 'germ', 'gut'], answer: 0, ask: q('Cứ dọn kho đầy bụi là Tú hắt hơi, ngứa mắt. Không sốt. Ra sân một lúc thì hết. Tháng nào dọn kho cũng vậy. Chuyện gì đây?', 'Every time Tu cleans the dusty storeroom, there is sneezing and itchy eyes. No fever. Outside, it soon stops. It is the same every month. What is going on?'), why: q('Gặp đúng thứ ấy thì bị, tránh ra thì hết, lại không sốt. Bác sĩ thử da để tìm xem trong bụi có gì.', 'It comes with one thing, stops away from it, and brings no fever. A skin test can show what in the dust causes it.') },
    { id: 'c2', cause: 'gut', opts: ['germ', 'allergy', 'gut'], answer: 2, ask: q('Chị Lan uống một ngụm sữa thì êm. Uống hai cốc to thì vài giờ sau đầy hơi, sôi bụng. Da và hơi thở vẫn bình thường. Chuyện gì đây?', 'Lan is fine after a sip of milk. After two big glasses, Lan feels gassy and rumbly some hours later. Skin and breathing are normal. What is going on?'), why: q('Uống ít thì êm, nhiều mới khó chịu, và chỉ ở bụng. Ruột chị tiêu hoá đường trong sữa kém.', 'A little is fine, a lot is not, and only the belly complains. Lan’s gut digests milk sugar poorly.') },
    { id: 'c3', cause: 'germ', opts: ['allergy', 'gut', 'germ'], answer: 2, ask: q('Bi sổ mũi, đau họng, sốt 38 °C. Hôm trước hai bạn cùng bàn cũng sổ mũi. Sáu ngày sau cả ba đều khoẻ. Chuyện gì đây?', 'Bi has a runny nose, a sore throat and a fever of 38 °C. Two children at the same table had runny noses just before. After six days all three are well. What is going on?'), why: q('Có sốt, có người lây cho nhau, vài ngày thì khỏi. Đó là cảm lạnh do virus.', 'Fever, passed between friends, over in days. That is a cold caused by a virus.') },
    { id: 'c4', cause: 'germ', opts: ['gut', 'germ', 'allergy'], answer: 1, ask: q('Na sốt rồi nổi nhiều nốt phỏng nước. Hai tuần trước, bạn thân của Na cũng nổi y như thế. Chuyện gì đây?', 'Na has a fever, then many small blisters. Two weeks ago Na’s best friend had just the same. What is going on?'), why: q('Nốt trên da chưa chắc là dị ứng. Có sốt, có người bị trước, nên nhiều khả năng là lây, như thuỷ đậu. Na cần đi khám.', 'Spots on the skin are not always an allergy. With a fever and a friend who had it first, it is likely catching, like chickenpox. Na needs a doctor.') },
    { id: 'c5', cause: 'allergy', opts: ['germ', 'allergy', 'gut'], answer: 1, ask: q('Cô Hoa vừa uống một viên thuốc, 10 phút sau nổi mẩn khắp người. Năm ngoái, cũng loại thuốc ấy, cô bị ngứa. Chuyện gì đây?', 'Ten minutes after taking a pill, Hoa has a rash all over. Last year the same medicine made Hoa itch. What is going on?'), why: q('Cùng một thứ, bị hai lần, tới rất nhanh. Cô phải báo bác sĩ ngay, và từ nay khám ở đâu cũng nói tên thuốc.', 'Same thing, twice, and very fast. Hoa must tell a doctor now, and name this medicine at every future visit.') },
    { id: 'c6', cause: 'gut', opts: ['gut', 'allergy', 'germ'], answer: 0, ask: q('Uống sữa thường thì chú Phi đau bụng, đi ngoài. Uống loại sữa đã bỏ đường lactose thì chú chẳng sao cả. Chuyện gì đây?', 'Ordinary milk gives Phi belly pain and loose stools. Milk with the lactose taken out causes no trouble. What is going on?'), why: q('Bỏ đường lactose ra là êm, còn chất đạm sữa vẫn ở đó. Vậy là ruột thiếu enzyme, không phải hệ miễn dịch báo động.', 'Without lactose all is well, though the milk protein is still there. So the gut lacks an enzyme; the immune system is not raising an alarm.') }
  ];
  /* lines: what the label prints. The third choice speaks only about the label, never about safety. */
  var LABELS = [
    { id: 'l1', cause: 'maybe', opts: ['has', 'maybe', 'none'], answer: 1, food: q('Kẹo dừa', 'Coconut candy'), lines: [q('dừa, đường, mạch nha', 'coconut, sugar, malt'), q('làm chung máy với lạc', 'same machine as peanuts')], ask: q('Bạn Sơn dị ứng lạc. Con đọc nhãn kẹo dừa. Lạc thì sao?', 'Son is allergic to peanuts. Read the candy label. What about peanuts?'), why: q('Công thức không có lạc, nhưng vụn lạc trong máy có thể lẫn sang. Sơn nên chọn loại kẹo khác.', 'There are no peanuts in the recipe, but crumbs in the machine can get in. Son should choose another candy.') },
    { id: 'l2', cause: 'has', opts: ['has', 'none', 'maybe'], answer: 0, food: q('Bánh quy', 'Biscuits'), lines: [q('bột mì, đường, bơ', 'flour, sugar, butter'), q('muối, bột nở', 'salt, baking powder')], ask: q('Em Bin dị ứng sữa. Con đọc nhãn bánh quy. Sữa thì sao?', 'Bin is allergic to milk. Read the biscuit label. What about milk?'), why: q('Bơ làm từ sữa. Nhãn không có chữ “sữa” mà vẫn có sữa ở trong, nên Bin không ăn được.', 'Butter is made from milk. The word “milk” is missing, yet milk is in there, so Bin cannot eat it.') },
    { id: 'l3', cause: 'none', opts: ['none', 'has', 'maybe'], answer: 0, food: q('Bún gạo khô', 'Dried rice noodles'), lines: [q('gạo, nước, muối', 'rice, water, salt'), q('giữ nơi khô ráo', 'keep in a dry place')], ask: q('Bạn Mây dị ứng cá. Con đọc nhãn bún gạo. Cá thì sao?', 'May is allergic to fish. Read the noodle label. What about fish?'), why: q('Cả hai dòng đều không nhắc tới cá. Mây vẫn nhờ người lớn đọc lại, vì có nhãn ghi thiếu.', 'Neither line mentions fish. May still asks an adult to check, as some labels leave things out.') },
    { id: 'l4', cause: 'none', opts: ['maybe', 'has', 'none'], answer: 2, food: q('Khoai lang sấy', 'Sweet potato chips'), lines: [q('khoai lang, dầu cọ', 'sweet potato, palm oil'), q('muối, đường', 'salt, sugar')], ask: q('Chị Thuỷ dị ứng tôm. Con đọc nhãn khoai sấy. Tôm thì sao?', 'Thuy is allergic to shrimp. Read the chips label. What about shrimp?'), why: q('Nhãn không ghi tôm ở dòng nào. Lần sau mua, chị vẫn đọc lại, vì nơi làm có thể đổi công thức.', 'No line mentions shrimp. Thuy still reads the label next time, as recipes can change.') },
    { id: 'l5', cause: 'maybe', opts: ['none', 'has', 'maybe'], answer: 2, food: q('Sô-cô-la đen', 'Dark chocolate'), lines: [q('ca cao, đường, bơ ca cao', 'cocoa, sugar, cocoa butter'), q('có thể chứa vết sữa', 'may contain traces of milk')], ask: q('Bạn Lâm dị ứng sữa. Con đọc nhãn sô-cô-la. Sữa thì sao?', 'Lam is allergic to milk. Read the chocolate label. What about milk?'), why: q('Bơ ca cao lấy từ hạt ca cao, không phải sữa. Nhưng dòng dưới báo có thể dính sữa, nên Lâm đừng ăn.', 'Cocoa butter comes from cocoa beans, not milk. But the lower line warns of traces, so Lam should not eat it.') },
    { id: 'l6', cause: 'has', opts: ['maybe', 'has', 'none'], answer: 1, food: q('Bánh mì kẹp', 'Sandwich'), lines: [q('bánh mì, dưa chuột', 'bread, cucumber'), q('cà chua, mayonnaise', 'tomato, mayonnaise')], ask: q('Cô Dung dị ứng trứng. Con đọc nhãn bánh mì kẹp. Trứng thì sao?', 'Dung is allergic to eggs. Read the sandwich label. What about eggs?'), why: q('Mayonnaise thường làm từ lòng đỏ trứng và dầu. Cô Dung không ăn món này, và hỏi kĩ khi ăn ngoài.', 'Mayonnaise is usually made from egg yolk and oil. Dung does not eat this, and asks carefully when eating out.') }
  ];
  var GAMES = [
    { id: 'stories', task: 'b8al-t1', name: q('Chuyện gì đây?', 'What is going on?'), rule: q('Con để ý ba điều. Có sốt hay có người bị trước không? Có phải cứ gặp đúng một thứ là bị? Có phải chỉ bụng khó chịu khi ăn uống nhiều? Ngoài đời, bác sĩ mới kết luận.', 'Look at three things. Is there fever, or someone who had it first? Does it always come with one thing? Is it only the belly, after a large amount? In real life a doctor decides.'), cases: STORIES },
    { id: 'labels', task: 'b8al-t2', name: q('Đọc nhãn', 'Read the label'), rule: q('Con đọc cả hai dòng. Có món mang tên khác nhưng vẫn làm từ chính thứ gây dị ứng.', 'Read both lines. Some ingredients have another name but are made from the very thing to avoid.'), cases: LABELS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8';
  function path(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function txt(x, y, vi, en, size, fill) { return KL.svg.t(x, y, vi, en, { size: size, weight: 700, fill: fill || INK }); }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function person() { return '<path d="M46,176 Q46,122 100,122 Q154,122 154,176 Z" fill="#bfdbfe" stroke="' + LINE + '" stroke-width="2.5"/>' + dot(100, 76, 44, '#f5c9a3', LINE) + '<path d="M56,70 Q54,26 100,26 Q146,26 144,70 Q100,46 56,70 Z" fill="#292524"/>' + dot(85, 78, 3.5, INK, INK) + dot(115, 78, 3.5, INK, INK) + path('M88,102 Q100,93 112,102', INK, 3.5); }
  /* Before the guess: an unhappy person and a question mark. After it: what is behind the trouble. */
  function drawStory(c, open) {
    var s = person(), i, a;
    if (!open) return s + txt(290, 118, '?', '?', 54, '#b45309');
    s += path('M176,96 H214 M202,84 L214,96 202,108', LINE, 5) + '<g class="found" data-cause="' + c.cause + '">';
    if (c.cause === 'allergy') {
      s += dot(300, 122, 46, '#fef3c7', '#854d0e') + [[-18, -8], [16, -12], [0, 12], [-22, 20], [22, 18]].map(function (p) { return dot(300 + p[0], 122 + p[1], 6, '#a855f7', '#581c87'); }).join('') +
        path('M300,76 V60 M300,60 L288,46 M300,60 L312,46', BLUE, 6) + '<path d="M300,18 L315,42 L285,42 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>';
    } else if (c.cause === 'germ') {
      for (i = 0; i < 10; i++) { a = i * Math.PI / 5; s += path('M' + (300 + 38 * Math.cos(a)).toFixed(1) + ',' + (98 + 38 * Math.sin(a)).toFixed(1) + ' L' + (300 + 56 * Math.cos(a)).toFixed(1) + ',' + (98 + 56 * Math.sin(a)).toFixed(1), '#15803d', 5) + dot((300 + 60 * Math.cos(a)).toFixed(1), (98 + 60 * Math.sin(a)).toFixed(1), 5, '#22c55e', '#15803d'); }
      s += dot(300, 98, 38, '#86efac', '#15803d');
    } else s += path('M244,48 H338 Q360,48 360,66 Q360,84 338,84 H262 Q240,84 240,104 Q240,124 262,124 H338 Q360,124 360,148', '#fda4af', 24) + [[262, 48], [300, 48], [340, 52], [320, 84], [276, 84], [248, 104], [290, 124], [334, 124]].map(function (p, k) { return dot(p[0], p[1], k % 2 ? 7 : 5, '#ffffff', '#0369a1'); }).join('');
    return s + '</g>';
  }
  /* The label; after the guess, a bar and a sign beside the line that matters. */
  function drawLabel(c, open) {
    var s = '<rect x="14" y="8" width="372" height="188" rx="12" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + txt(200, 40, c.food.vi, c.food.en, 24, BLUE) + path('M28,74 H372', '#94a3b8', 2) + txt(206, 104, c.lines[0].vi, c.lines[0].en, 22) + path('M28,134 H372', '#e2e8f0', 2) + txt(206, 162, c.lines[1].vi, c.lines[1].en, 22);
    if (!open) return s;
    var y = c.at === 0 ? 104 : 158;
    s += '<g class="found" data-cause="' + c.cause + '">';
    if (c.cause === 'none') s += path('M30,102 l6,7 l10,-14 M30,158 l6,7 l10,-14', '#64748b', 5);
    else s += '<path d="M38,' + (y - 16) + ' L52,' + (y + 10) + ' H24 Z" fill="' + (c.cause === 'has' ? '#dc2626' : '#fbbf24') + '" stroke="' + INK + '" stroke-width="2.5"/>';
    return s + '</g>';
  }
  LABELS.forEach(function (c) { c.at = c.id === 'l2' ? 0 : 1; });   // the line that decides
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'c' ? drawStory(c, open) : drawLabel(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-allergy-w', '.b8al .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8al .wk-seg{flex-wrap:wrap}.b8al .wk-seg button{min-height:46px;min-width:48px}.b8al .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8al'), redraw = [];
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

  mount.model = { marks: marks, CHOICES: CHOICES, STORIES: STORIES, LABELS: LABELS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-allergy/alarm-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

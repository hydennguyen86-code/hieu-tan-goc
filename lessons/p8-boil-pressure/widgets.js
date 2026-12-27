/* Widget for p8-boil-pressure: guess first, then see. Game 1: does the water in each place boil under, near or over 100 °C?
 * Game 2: look at the flame, the valve and the steam: what should the adult who cooks do? Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 4;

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

  /* ---------- game 1: p = pressure on the water (kPa), t = boiling point (°C), both rounded ---------- */
  var LEVEL = {
    under: { vi: 'Dưới 100 °C', en: 'Under 100 °C' },
    near: { vi: 'Khoảng 100 °C', en: 'About 100 °C' },
    over: { vi: 'Trên 100 °C', en: 'Over 100 °C' }
  };
  var PLACES = [
    { id: 'peak', name: { vi: 'Đỉnh núi', en: 'Mountain top' }, kind: { vi: 'Nồi mở trên đỉnh núi cao 5 000 m, lửa thật to.', en: 'An open pot on a mountain top, 5,000 m up, with a very big flame.' }, p: 54, t: 83, fire: 5, result: 'under', order: ['under', 'over', 'near'],
      why: { vi: 'Không khí ở đó ép rất yếu, nước sôi ở khoảng 83 °C. Lửa to không bù được.', en: 'The air there presses very weakly, so water boils at about 83 °C. A big flame does not make up for it.' } },
    { id: 'flame', name: { vi: 'Bếp ga to', en: 'Big gas ring' }, kind: { vi: 'Nồi mở ở bờ biển, đang sôi, lửa thật to.', en: 'An open pot by the sea, boiling over a very big flame.' }, p: 101, t: 100, fire: 5, result: 'near', order: ['over', 'under', 'near'],
      why: { vi: 'Lửa to làm nước bay hơi nhanh hơn. Sức ép trên mặt nước vẫn thế.', en: 'A big flame turns water into steam faster. The pressure on the water stays the same.' } },
    { id: 'cooker', name: { vi: 'Nồi khoá kín', en: 'Locked cooker' }, kind: { vi: 'Nồi áp suất ở bờ biển, lửa to, van đang reo.', en: 'A pressure cooker by the sea, big flame, valve rocking.' }, p: 200, t: 120, fire: 5, lid: true, result: 'over', order: ['near', 'under', 'over'],
      why: { vi: 'Hơi bị nhốt ép mạnh gần gấp đôi không khí, nước lên tới khoảng 120 °C.', en: 'Trapped steam presses nearly twice as hard as the air, and the water reaches about 120 °C.' } },
    { id: 'lots', name: { vi: 'Nồi thật to', en: 'Huge pot' }, kind: { vi: 'Nồi mở ở bờ biển, nhiều nước gấp ba nồi thường, đang sôi.', en: 'An open pot by the sea with three times the usual water, boiling.' }, p: 101, t: 100, fire: 3, result: 'near', order: ['under', 'near', 'over'],
      why: { vi: 'Nhiều nước thì chờ lâu hơn mới sôi, nhưng vẫn sôi ở mức ấy.', en: 'More water takes longer to boil, but it boils at the same temperature.' } },
    { id: 'valley', name: { vi: 'Bản trên núi', en: 'Hill village' }, kind: { vi: 'Nồi mở trong bản cao 2 500 m, lửa vừa.', en: 'An open pot in a village 2,500 m up, medium flame.' }, p: 75, t: 91, fire: 3, result: 'under', order: ['over', 'under', 'near'],
      why: { vi: 'Càng lên cao không khí ép càng yếu. Ở đó nước sôi ở khoảng 91 °C.', en: 'The higher you go, the less the air presses. Water boils at about 91 °C there.' } },
    { id: 'low', name: { vi: 'Nồi kín, lửa nhỏ', en: 'Locked, low flame' }, kind: { vi: 'Nồi áp suất ở bờ biển, đã vặn nhỏ lửa, van vẫn reo đều.', en: 'A pressure cooker by the sea, flame turned down, valve still rocking steadily.' }, p: 200, t: 120, fire: 1, lid: true, result: 'over', order: ['over', 'near', 'under'],
      why: { vi: 'Van còn reo tức là áp suất chưa giảm, nên nước vẫn nóng như lúc lửa to.', en: 'If the valve still rocks, the pressure has not dropped, so the water is as hot as before.' } }
  ];
  function level(t) { return t < 98 ? 'under' : t > 102 ? 'over' : 'near'; }

  /* ---------- game 2: fire = flames drawn, steam = where steam comes out ---------- */
  var ACT = {
    small: { vi: 'Vặn nhỏ lửa', en: 'Turn the flame down' },
    stop: { vi: 'Tắt bếp ngay', en: 'Turn it off now' },
    wait: { vi: 'Để yên, chờ thêm', en: 'Leave it and wait' }
  };
  var COOKS = [
    { id: 'soup', name: { vi: 'Nồi canh', en: 'Soup pot' }, kind: { vi: 'Nồi canh mở đang sôi sùng sục, lửa to. Canh còn phải nấu 20 phút.', en: 'An open pot of soup is boiling hard on a big flame. It still needs 20 minutes.' }, fire: 5, steam: 'open', result: 'small', order: ['wait', 'small', 'stop'],
      why: { vi: 'Sôi nhẹ hay sôi mạnh thì canh cũng nóng như nhau. Lửa to chỉ làm cạn nước.', en: 'A gentle boil is as hot as a wild one. A big flame only boils the water away.' } },
    { id: 'rim', name: { vi: 'Hơi ở mép nắp', en: 'Steam at the rim' }, kind: { vi: 'Nồi áp suất đang nấu, hơi phì mãi ra ở mép nắp.', en: 'The pressure cooker is on and steam keeps leaking out around the rim of the lid.' }, fire: 5, lid: true, steam: 'rim', result: 'stop', order: ['stop', 'wait', 'small'],
      why: { vi: 'Nắp chưa kín, hơi nóng có thể gây bỏng. Chờ nguội hẳn rồi người lớn xem lại vòng cao su.', en: 'The lid is not sealed and the steam can burn. Once it is cold, an adult checks the rubber ring.' } },
    { id: 'start', name: { vi: 'Vừa bật bếp', en: 'Just lit' }, kind: { vi: 'Nồi áp suất vừa bật bếp được 1 phút. Van chưa reo, chưa có hơi.', en: 'The pressure cooker has been on for 1 minute. The valve is quiet and there is no steam yet.' }, fire: 5, lid: true, steam: '', result: 'wait', order: ['wait', 'small', 'stop'],
      why: { vi: 'Nước chưa kịp nóng nên chưa có hơi. Người nấu vẫn đứng gần để trông.', en: 'The water has not heated up yet, so there is no steam. The cook stays near and watches.' } },
    { id: 'hiss', name: { vi: 'Van reo mạnh', en: 'Valve hissing' }, kind: { vi: 'Lửa đang to, van bắt đầu reo và xì hơi mạnh.', en: 'The flame is big. The valve starts to rock and hisses strongly.' }, fire: 5, lid: true, steam: 'valve', result: 'small', order: ['stop', 'wait', 'small'],
      why: { vi: 'Áp suất đã đủ. Lửa to thêm chỉ làm hơi xì phí. Vặn nhỏ để van reo đều là được.', en: 'The pressure is high enough. More flame only wastes steam. Turn it down until the valve rocks steadily.' } },
    { id: 'plug', name: { vi: 'Van phụ bật', en: 'Back-up valve' }, kind: { vi: 'Đang nấu thì van an toàn bật mở, hơi phụt mạnh lên.', en: 'While cooking, the safety valve pops open and steam shoots up.' }, fire: 5, lid: true, steam: 'plug', result: 'stop', order: ['wait', 'small', 'stop'],
      why: { vi: 'Áp suất đã lên quá mức. Người lớn tắt bếp nếu với tới an toàn, mọi người tránh xa chỗ hơi phụt.', en: 'The pressure has gone too high. An adult turns the stove off if it is safe to reach, and everyone keeps clear of the steam.' } },
    { id: 'after', name: { vi: 'Đã tắt bếp', en: 'Stove off' }, kind: { vi: 'Thịt đã chín, bếp đã tắt. Van vẫn còn xì hơi nhè nhẹ.', en: 'The meat is done and the stove is off. The valve is still hissing softly.' }, fire: 0, lid: true, steam: 'valve', result: 'wait', order: ['small', 'wait', 'stop'],
      why: { vi: 'Còn xì là trong nồi còn hơi ép. Chưa ai được đụng vào nắp.', en: 'If it still hisses, there is still steam pressing inside. Nobody touches the lid yet.' } }
  ];

  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures ---------- */
  var INK = '#0f172a', MUTED = '#475569', RED = '#b91c1c', STEAM = '#64748b';
  function text(x, y, vi, en, size, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#e8edf4"/>'; }
  function path(d, color, w, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function flames(cx, y, k) {
    var s = '', i, x;
    for (i = 0; i < k; i++) { x = cx + (i - (k - 1) / 2) * 26; s += path('M' + x + ',' + y + ' Q' + (x - 15) + ',' + (y + 18) + ' ' + x + ',' + (y + 24) + ' Q' + (x + 15) + ',' + (y + 18) + ' ' + x + ',' + y + ' Z', '#c2410c', 2, '#fb923c', 'flame'); }
    return s;
  }
  function puff(x, y) { return path('M' + x + ',' + y + ' q-8,-8 0,-16 q8,-8 0,-16', STEAM, 4, null, 'steam'); }
  /** pot at x 40 to 220, rim at y */
  function pot(y, h) { return '<rect x="40" y="' + (y + h * 0.45) + '" width="180" height="' + h * 0.55 + '" fill="#bfdbfe"/>' + path('M40,' + y + ' v' + h + ' h180 v' + (-h), MUTED, 4); }
  function lid(y) { return path('M32,' + y + ' Q130,' + (y - 44) + ' 228,' + y + ' Z', MUTED, 4, '#cbd5e1'); }
  /** arrows 0.3 px a kPa */
  function push(y, p) { return [80, 130, 180].map(function (x) { var e = y - p * 0.3; return path('M' + x + ',' + e.toFixed(1) + ' V' + y + ' m-8,-9 l8,9 l8,-9', RED, 5, null, 'push'); }).join(''); }
  /** thermometer 80 to 120 °C, 3.5 px a degree */
  function mark(t) { return 192 - (t - 80) * 3.5; }
  function drawPlace(c, open) {
    var s = back(268) + (c.lid ? lid(70) : '') + pot(70, 134) + push(131, c.p) + flames(130, 214, c.fire);
    s += '<rect x="282" y="42" width="22" height="160" rx="11" fill="#ffffff" stroke="' + MUTED + '" stroke-width="3"/>' + path('M308,' + mark(100) + ' h12', INK, 4) + text(328, mark(100) + 8, '100', '100', 22, INK, 'start') + text(294, 28, '°C', '°C');
    if (!open) return s + text(340, 186, '?', '?', 30, RED);
    return s + '<rect class="level" data-t="' + c.t + '" x="287" y="' + mark(c.t) + '" width="12" height="' + (198 - mark(c.t)) + '" rx="5" fill="' + RED + '"/>' + (c.t === 100 ? '' : text(312, mark(c.t) + 8, String(c.t), String(c.t), 22, RED, 'start'));
  }
  function drawCook(c, open) {
    var up = c.steam === 'valve', s = back(240) + pot(104, 78) + flames(130, 194, c.fire);
    if (c.lid) s += lid(104) + '<rect x="118" y="' + (up ? 54 : 63) + '" width="24" height="18" fill="' + INK + '"/>' + '<rect x="176" y="' + (c.steam === 'plug' ? 64 : 82) + '" width="20" height="9" fill="#15803d"/>';
    if (up) s += puff(130, 46);
    if (c.steam === 'plug') s += puff(178, 56) + puff(194, 56);
    if (c.steam === 'rim') s += path('M20,100 q-6,-10 0,-20 M240,100 q6,-10 0,-20', STEAM, 4, null, 'steam');
    if (c.steam === 'open') s += puff(90, 98) + puff(130, 98) + puff(170, 98);
    if (!open) return s + text(320, 126, '?', '?', 40, RED);
    return s + '<g class="verdict" data-k="' + c.result + '">' + (c.result === 'small' ? flames(320, 96, 1) + path('M352,92 v28 m-8,-9 l8,9 l8,-9', INK, 4) : c.result === 'stop' ? flames(320, 96, 1) + path('M298,88 L342,130 M342,88 L298,130', RED, 5) :
      '<circle cx="320" cy="108" r="24" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + path('M320,94 V108 H331', INK, 4)) + '</g>';
  }

  var GAMES = {
    boil: { tasks: ['boil-four', 'boil-all'], list: PLACES, height: 268, tab: { vi: 'Sôi ở mức nào?', en: 'How hot does it boil?' }, pickCase: { vi: 'Nồi nào?', en: 'Which pot?' }, labels: LEVEL,
      ask: function (c) { return { vi: c.kind.vi + ' Mũi tên đỏ là sức ép lên mặt nước. Nước sôi ở mức nào?', en: c.kind.en + ' Red arrows show the pressure on the water. How hot is it when it boils?' }; }, draw: drawPlace,
      alt: { vi: 'Nồi nước đang đun, mũi tên đỏ cho biết sức ép lên mặt nước, bên cạnh là nhiệt kế; đoán xong nhiệt kế mới hiện số', en: 'A pot on the stove, red arrows for the pressure on the water, and a thermometer that shows its reading only after the guess' } },
    cook: { tasks: ['cook-four', 'cook-all'], list: COOKS, height: 240, tab: { vi: 'Nhắc bếp', en: 'Kitchen helper' }, pickCase: { vi: 'Xem bếp nào?', en: 'Which stove?' }, labels: ACT,
      ask: function (c) { return { vi: c.kind.vi + ' Người lớn nên làm gì?', en: c.kind.en + ' What should the adult do?' }; }, draw: drawCook,
      alt: { vi: 'Bếp và nồi: con xem lửa to hay nhỏ, hơi thoát ra ở đâu; đoán xong mới hiện việc nên làm', en: 'A stove and a pot: see how big the flame is and where steam comes out; the right action shows only after the guess' } }
  };

  function boilLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('p8-boil-pressure-w', '.p8pb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8pb .wk-seg{flex-wrap:wrap}.p8pb .wk-seg button{min-height:46px;min-width:48px}.p8pb .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8pb'), redraw = [], mode = 'boil';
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

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['boil', 'cook'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return { vi: g.labels[c.result].vi + '. ' + c.why.vi, en: g.labels[c.result].en + '. ' + c.why.en }; }
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
          reached(g.list, b.ok).forEach(function (yes, k) { if (yes) ctx.done(g.tasks[k]); });
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', en: 'Guess first, then see the result. Right so far: ' + b.count() + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  boilLab.model = { marks: marks, PLACES: PLACES, COOKS: COOKS, NEED: NEED, level: level, reached: reached };
  KL.registerWidget('p8-boil-pressure/boil-lab', boilLab);
})(typeof window !== 'undefined' ? window : globalThis);

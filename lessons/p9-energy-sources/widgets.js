/* Widget for p9-energy-sources: find the missing link of an energy path, then choose a power source for a place.
 * Every guess comes before its result; only the first guess of a question counts.
 * The places and their figures are made up. The small pictures come from lesson.js (KL.models['p9-energy-sources/art']), read when the widget opens. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- Pure function of the first version: a source with one gain and one cost for each kind of place ---------- */
  var SOURCES = {
    sunny: { id: 'solar', name: q('Điện mặt trời', 'Solar power'), pro: q('Không ồn, lúc phát điện không thải khí nhà kính', 'Quiet, no greenhouse gas while running'), con: q('Đêm không phát, cần chỗ rộng, pin cũ thành rác', 'Nothing at night, needs space, old panels become waste') },
    windy: { id: 'wind', name: q('Điện gió', 'Wind power'), pro: q('Chạy cả đêm lẫn ngày khi có gió', 'Runs day and night when there is wind'), con: q('Gió lúc có lúc không, có tiếng ồn, ảnh hưởng chim và dơi', 'Wind comes and goes; noise; affects birds and bats') },
    river: { id: 'hydro', name: q('Thuỷ điện', 'Hydropower'), pro: q('Trữ được nước để phát lúc cần', 'Water can be kept for when it is needed'), con: q('Hồ chứa làm ngập đất, đập cản cá di chuyển', 'Lakes flood land; dams block fish') },
    wave: { id: 'wave', name: q('Điện sóng biển', 'Ocean wave power'), pro: q('Dồi dào ở vùng biển nhiều gió', 'Plenty on windy seas'), con: q('Tuỳ mùa, máy móc chịu sóng gió và nước mặn', 'Depends on season; machines face storms and salt') }
  };
  function suggest(site) { return SOURCES[site] || SOURCES.sunny; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. Right ones are kept. */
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

  /* path: four small pictures; gap: the hidden one */
  var LINKS = [
    { id: 'l1', path: ['sun', 'land', 'wind', 'turbine'], gap: 1, answer: 0,
      ask: q('Buổi trưa nắng, gió mát từ biển thổi vào làm quay tua-bin ven bờ. Giữa nắng và gió còn thiếu mắt xích nào?', 'On a sunny noon, a cool wind blows in from the sea and turns a turbine on the coast. Which link is missing between sunlight and wind?'),
      picks: [q('Đất nóng hơn biển', 'Land hotter than sea'), q('Sóng đẩy không khí', 'Waves push the air'), q('Mặt Trăng hút khí', 'The Moon pulls air')],
      why: q('Đất nóng nhanh hơn biển. Không khí trên đất nóng lên, bay cao, không khí mát từ biển tràn vào thành gió.', 'Land heats up faster than the sea. Hot air over the land rises, and cool air from the sea moves in as wind.') },
    { id: 'l2', path: ['moon', 'tide', 'wheel', 'bulb'], gap: 0, answer: 2,
      ask: q('Nước biển dâng lên, rút xuống theo thuỷ triều, chảy qua tua-bin rồi thành điện. Mắt xích đầu tiên là gì?', 'The sea rises and falls with the tide, runs through a turbine and makes electricity. What is the first link?'),
      picks: [q('Nắng làm nước nở ra', 'Sun makes water swell'), q('Gió dồn nước vào bờ', 'Wind piles up water'), q('Lực hút của Mặt Trăng', 'The pull of the Moon')],
      why: q('Mặt Trăng, thêm phần của Mặt Trời, hút nước biển trong lúc Trái Đất quay. Ánh nắng không tạo ra thuỷ triều.', 'The Moon, helped by the Sun, pulls on the sea while the Earth turns. Sunlight does not make the tides.') },
    { id: 'l3', path: ['core', 'boil', 'wheel', 'bulb'], gap: 0, answer: 2,
      ask: q('Nước ngầm nóng phun hơi lên, hơi làm quay tua-bin của nhà máy địa nhiệt. Mắt xích đầu tiên là gì?', 'Hot water underground sends up steam, and the steam turns the turbine of a geothermal plant. What is the first link?'),
      picks: [q('Nắng hun nóng mặt đất', 'Sun heats the ground'), q('Mỏ than cháy ngầm', 'Coal burns below'), q('Lòng Trái Đất nóng', 'Earth is hot inside')],
      why: q('Trong lòng Trái Đất rất nóng, nơi vỏ mỏng hoặc nứt thì nhiệt lên gần mặt đất. Nắng chỉ làm ấm vài mét đất trên cùng.', 'The Earth is very hot inside, and where the crust is thin or cracked that heat comes near the surface. Sunlight warms only the top few metres.') },
    { id: 'l4', path: ['sun', 'grass', 'buffalo', 'cart'], gap: 1, answer: 1,
      ask: q('Con trâu kéo xe nhờ năng lượng vốn đến từ nắng. Năng lượng ấy vào người trâu qua mắt xích nào?', 'A buffalo pulls a cart with energy that first came from sunlight. Through which link does that energy enter the buffalo?'),
      picks: [q('Nước suối trâu uống', 'Water it drinks'), q('Cỏ cất năng lượng', 'Grass stores energy'), q('Da trâu hấp thụ nắng', 'Skin takes in sun')],
      why: q('Cỏ quang hợp, cất năng lượng của nắng trong chất hữu cơ. Trâu ăn cỏ mới lấy được. Nước cần cho cơ thể nhưng không cấp năng lượng.', 'Grass stores the energy of sunlight in its food matter by photosynthesis, and the buffalo eats it. Water is needed but gives no energy.') },
    { id: 'l5', path: ['atom', 'boil', 'wheel', 'bulb'], gap: 0, answer: 1,
      ask: q('Trong nhà máy điện hạt nhân, nước sôi thành hơi làm quay tua-bin. Thứ gì làm nước sôi?', 'In a nuclear power plant, water boils into steam that turns a turbine. What makes the water boil?'),
      picks: [q('Than trộn với quặng', 'Coal mixed with ore'), q('Hạt nhân urani vỡ ra', 'Uranium nuclei split'), q('Nắng cất trong quặng', 'Sunlight kept in ore')],
      why: q('Mỗi hạt nhân urani vỡ ra toả nhiệt mà không cần cháy. Urani có sẵn từ khi Trái Đất hình thành, không do nắng tạo ra.', 'Each uranium nucleus that splits gives off heat without any burning. Uranium has been here since the Earth formed; sunlight did not make it.') },
    { id: 'l6', path: ['forest', 'layers', 'coal', 'flame'], gap: 1, answer: 0,
      ask: q('Rừng thời cổ đã thành than để đốt trong lò. Ở giữa có mắt xích nào?', 'Ancient forests became the coal we burn in furnaces. Which link is in between?'),
      picks: [q('Bị vùi hàng triệu năm', 'Buried for ages'), q('Bị núi lửa đốt cháy', 'Burnt by a volcano'), q('Phơi nắng cho khô', 'Dried in the sun')],
      why: q('Cây chết bị bùn đất vùi, ít oxygen nên không mục hết. Nóng và nén chặt hàng triệu năm biến chúng thành than.', 'Dead plants were buried in mud with little oxygen, so they did not rot away. Millions of years of heat and pressure made them coal.') }
  ];

  /* data = [sunlight, kWh/m² a day; wind, m/s; months a year with strong water]; LIMIT = enough; snag = the source with a problem at this place */
  var LIMIT = [4, 6, 10];
  var PLACES = [
    { id: 's1', data: [5, 8, 0], snag: 0, answer: 1,
      ask: q('Hòn đảo nhỏ nắng tốt nhưng phủ kín rừng cần giữ, nhà rất ít. Mũi đá trống lộng gió. Đảo không có suối.', 'A small island has good sunlight, but forest that must be kept covers it, and there are few houses. A bare rocky point is windy. There is no stream.'),
      why: q('Mũi đá trống có gió đủ mạnh. Muốn đặt đủ pin mặt trời thì phải phá rừng.', 'The bare point has strong enough wind. Enough solar panels would mean cutting the forest.') },
    { id: 's2', data: [5, 3, 4], snag: -1, answer: 0,
      ask: q('Bản trên cao nguyên có bãi đất trống. Con suối chỉ chảy mạnh vào mùa mưa.', 'A village on a plateau has empty land. Its stream runs strongly only in the rainy season.'),
      why: q('Chỉ có nắng là đủ. Gió yếu, suối thì cạn gần hết năm. Ban đêm vẫn cần bộ trữ điện.', 'Only sunlight is enough. The wind is weak and the stream is low most of the year. A battery is still needed at night.') },
    { id: 's3', data: [5, 7, 0], snag: 1, answer: 0,
      ask: q('Xã ven biển có nhiều mái nhà kho rộng. Ngọn đồi lộng gió duy nhất là chỗ đàn chim di cư nghỉ chân.', 'A coastal town has many wide storehouse roofs. The only windy hill is where migrating birds stop to rest.'),
      why: q('Mái kho có sẵn, đặt pin không mất thêm đất. Dựng tua-bin trên đồi thì chim dễ va vào cánh quạt.', 'The roofs are already there, so panels take no new land. Turbines on the hill would put the birds at risk.') },
    { id: 's4', data: [2, 2, 12], snag: -1, answer: 2,
      ask: q('Thung lũng sâu quanh năm sương mù. Con suối dốc lúc nào cũng nhiều nước, bờ suối không có nhà hay ruộng.', 'A deep valley is foggy all year. Its steep stream always has plenty of water, with no houses or fields beside it.'),
      why: q('Suối dốc, nước đều quanh năm nên hợp với trạm thuỷ điện nhỏ. Nắng và gió ở đây đều yếu.', 'A steep stream with water all year suits a small hydropower station. Sunlight and wind are both weak here.') },
    { id: 's5', data: [5, 3, 11], snag: 0, answer: 2,
      ask: q('Xã trồng lúa có kênh tưới với bậc nước xây sẵn, chảy gần như quanh năm. Đất trống duy nhất là ruộng đang cấy.', 'A rice-growing village has a canal with a built-in water step that runs almost all year. The only open land is planted fields.'),
      why: q('Đặt tua-bin nhỏ ở bậc nước có sẵn thì không phải đắp đập. Phủ pin lên ruộng thì mất lúa.', 'A small turbine at the existing step needs no new dam. Covering the fields with panels would cost the rice.') },
    { id: 's6', data: [3, 7, 12], snag: 2, answer: 1,
      ask: q('Vùng đồi trống gần biển, trời hay âm u. Muốn có hồ thuỷ điện phải làm ngập 40 ngôi nhà ở thung lũng.', 'Bare hills near the sea, often cloudy. A hydropower lake would flood 40 homes in the valley.'),
      why: q('Đồi trống có gió đủ mạnh, không ai phải dời nhà. Tua-bin vẫn nên đặt xa nhà dân vì có tiếng ồn.', 'The bare hills have strong enough wind and nobody has to move. Turbines should still stand away from homes because of the noise.') }
  ];
  var SOURCE_PICKS = [q('Điện mặt trời', 'Solar'), q('Điện gió', 'Wind'), q('Thuỷ điện', 'Hydropower')];
  var GAMES = [
    { id: 'link', task: 'p9es-t1', name: q('Tìm mắt xích', 'Find the link'), cases: LINKS },
    { id: 'place', task: 'p9es-t2', name: q('Chọn nguồn điện', 'Choose a source'), cases: PLACES }
  ];
  var NEED = 4;

  function ask(c) {
    if (c.path) return c.ask;
    var d = c.data;
    return q(c.ask.vi + ' Nắng ' + d[0] + ' kWh/m² mỗi ngày, gió ' + d[1] + ' m/s, nước chảy mạnh ' + d[2] + ' tháng mỗi năm. Vạch đứt là mức đủ dùng. Nguồn nào hợp nhất?',
      c.ask.en + ' Sunlight ' + d[0] + ' kWh/m² a day, wind ' + d[1] + ' m/s, strong water ' + d[2] + ' months a year. The dashed line means enough. Which source fits best?');
  }

  /* ---------- Pictures ---------- */
  var GREEN = '#15803d', RED = '#b91c1c', AMBER = '#b45309', LINE = '#334155', INK = '#1e293b';
  function text(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 23, weight: 700, fill: fill || INK }); }
  /** Four tiles in a row; the hidden one is dashed with a question mark until the guess. */
  function linkPicture(c, open) {
    var art = KL.models['p9-energy-sources/art'];
    return c.path.map(function (name, i) {
      var x = 10 + 98 * i, hide = i === c.gap && !open;
      return '<rect class="' + (hide ? 'blank' : 'tile') + '" x="' + x + '" y="46" width="78" height="92" rx="12" fill="#ffffff" stroke="' + (i === c.gap ? AMBER : '#94a3b8') + '" stroke-width="' + (i === c.gap ? 4 : 2.5) + '"' + (hide ? ' stroke-dasharray="8 6"' : '') + '/>' +
        (hide ? text(x + 39, 104, '?', AMBER, 34) : art(name, x + 39, 92, 1.1)) + (i < 3 ? '<path d="M' + (x + 82) + ',92 h12 m-6,-6 l6,6 l-6,6" fill="none" stroke="' + LINE + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : '');
    }).join('');
  }
  /** Three bars; 140 px stand for "enough". Marks appear after the guess: tick = best, cross = too little, triangle = enough but with a problem. */
  function placePicture(c, open) {
    var art = KL.models['p9-energy-sources/art'], icons = ['sun', 'turbine', 'drops'], fills = ['#fde68a', '#bae6fd', '#93c5fd'];
    return icons.map(function (name, i) {
      var y = 14 + 58 * i, w = 140 * c.data[i] / LIMIT[i], s = art(name, 36, y + 23, 0.72) + '<path d="M68,' + y + ' v46" stroke="' + LINE + '" stroke-width="3" fill="none"/>';
      if (w) s += '<rect class="bar" data-row="' + i + '" x="68" y="' + (y + 6) + '" width="' + w.toFixed(1) + '" height="34" fill="' + fills[i] + '" stroke="' + LINE + '" stroke-width="2.5"/>';
      s += text(302, y + 31, String(c.data[i]));
      if (!open) return s;
      var m = y + 23;
      if (i === c.answer) return s + '<path class="best" d="M348,' + m + ' l10,11 l18,-24" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
      if (i === c.snag) return s + '<path class="snag" d="M362,' + (m - 17) + ' l19,33 h-38 Z M362,' + (m - 5) + ' v9 M362,' + (m + 10) + ' v1" fill="none" stroke="' + AMBER + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
      return s + '<path class="low" d="M352,' + (m - 10) + ' l20,20 M372,' + (m - 10) + ' l-20,20" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
    }).join('') + '<path class="enough" d="M208,8 V184" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 6" fill="none"/>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new question right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining questions are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function villagePower(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p9-energy-sources-w', '.p9esw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9esw .wk-seg button{min-height:46px;min-width:48px}.p9esw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: the result on screen, if any
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p9esw'), redraw = [];
    host.appendChild(wrap);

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
    var pic = KL.svg.create(400, 192, { alt: q('Hình của câu đang chọn; đoán xong mới hiện kết quả', 'Picture of the chosen question; the result shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: (now().picks || SOURCE_PICKS)[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED && ctx && ctx.done) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Con đọc kĩ rồi đoán. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Read carefully, then guess. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn câu khác nhé.', 'This question already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      var c = now(), open = !!st.shown[st.game];
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(c)));
      pic.innerHTML = '<rect width="400" height="192" rx="16" fill="#f8fafc"/>' + (c.path ? linkPicture(c, open) : placePicture(c, open));
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  villagePower.model = { suggest: suggest, marks: marks, LINKS: LINKS, PLACES: PLACES, LIMIT: LIMIT, GAMES: GAMES, NEED: NEED, ask: ask };
  KL.registerWidget('p9-energy-sources/village-power', villagePower);
})(typeof window !== 'undefined' ? window : globalThis);

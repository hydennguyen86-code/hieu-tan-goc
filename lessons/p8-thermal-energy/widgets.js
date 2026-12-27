/* [Gemini] p8-thermal-energy/heat-lab — Mô phỏng chuyển động nhiệt phân tử và đo năng lượng nhiệt bằng joulemeter
 * Version 3: three games, guess first. "coil": how much warmer does the water get; "speed": in which cup are molecules faster;
 * "total": in which cup does the water hold more internal energy. Only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#1d4ed8';
  var START = 25, POWER = 21;   // assumed: a 21 W coil gives 1 260 J a minute; no heat loss
  var LEVEL = 70;               // drawn height of 100 g of water: 200 g is twice as high in the same cup

  /* Relative thermal motion speed index as temperature increases */
  function speedAt(tempC) {
    var t = Math.max(0, Math.min(100, tempC));
    return Math.round((8 + t * 0.24) * 10) / 10;
  }
  /** Arrow length on the picture: the change of speed is exaggerated so that a few degrees can be seen. */
  function arrowLength(tempC) { return 14 + (speedAt(tempC) - speedAt(START)) * 5.2; }

  /* Energy supplied in joules: power (W = J/s) * minutes * 60 */
  function heat(minutes, power) {
    var m = Math.max(0, minutes || 0);
    var p = Math.max(0, power || 0);
    return Math.round(m * 60 * p);
  }

  /* Temperature rise (°C) for water of mass (g) receiving energy (J), using ~4.2 J/(g·°C) */
  function tempRise(energy, mass) {
    if (!mass || mass <= 0) return 0;
    return Math.round((energy / (mass * 4.2)) * 10) / 10;
  }

  var NEED = 3, TASK = { coil: 't-heat', speed: 't-hot', total: 't-mass' };
  /** right: number of cases right in each game, for example { coil: 3 } */
  function tasksDone(right) {
    var out = {};
    Object.keys(TASK).forEach(function (k) { if (((right || {})[k] || 0) >= NEED) out[TASK[k]] = true; });
    return out;
  }

  /** First tries of a group of cases. A miss locks the case until a NEW one is right the first time;
   *  when every case left is locked, the others open again. The one just missed stays shut unless it is the last one:
   *  with only four cases, opening it at once would let a child press the other buttons until one fits. */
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
          var others = ids.filter(function (k) { return k !== id && !ok[k]; });
          lock[id] = true;
          if (others.every(function (k) { return lock[k]; })) {
            out.reopened = true;
            (others.length ? others : [id]).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- cases: the places of the right button are 0 1 1 2, 2 2 1 1 and 2 2 0 0 (three buttons, fixed order) ---------- */
  function q(vi, en) { return { vi: vi, en: en }; }
  var RISES = [3, 6, 12];
  var CUPS = [q('Cốc A', 'Cup A'), q('Bằng nhau', 'The same'), q('Cốc B', 'Cup B')];
  var COIL = [{ id: 'c1', mass: 200, minutes: 2 }, { id: 'c2', mass: 100, minutes: 2 }, { id: 'c3', mass: 200, minutes: 4 }, { id: 'c4', mass: 100, minutes: 4 }];
  /* a, b: [grams, °C] of the two cups */
  var SPEED = [{ id: 's1', a: [100, 20], b: [200, 45] }, { id: 's2', a: [200, 30], b: [100, 60] }, { id: 's3', a: [200, 40], b: [100, 40] }, { id: 's4', a: [100, 65], b: [200, 65] }];
  var TOTAL = [{ id: 't1', a: [100, 40], b: [200, 40] }, { id: 't2', a: [200, 30], b: [200, 65] }, { id: 't3', a: [200, 70], b: [100, 70] }, { id: 't4', a: [100, 50], b: [100, 20] }];
  function side(d) { return d > 0 ? 0 : d < 0 ? 2 : 1; }
  /** place of the right button */
  function answer(game, c) {
    if (game === 'coil') return RISES.indexOf(tempRise(heat(c.minutes, POWER), c.mass));
    if (game === 'speed') return side(c.a[1] - c.b[1]);
    /* the same substance: more mass and higher temperature both raise the total; a case never sets one against the other */
    return side((c.a[0] - c.b[0]) || (c.a[1] - c.b[1]));
  }

  function fmtVi(num) { return String(num).replace('.', ','); }
  function fmtSpace(n, mark) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, mark || '\u00a0'); }
  function values(state) {
    var E = heat(state.minutes, POWER), dT = tempRise(E, state.mass);
    return { E: E, dT: dT, temp: Math.round((START + dT) * 10) / 10 };
  }

  /* ---------- drawing ---------- */
  /* 6 molecules for each 100 g: place in the lower layer and direction of the arrow; the upper layer is the mirror image */
  var LAYER = [[46, 160, 1, 0.25], [92, 156, 0.4, 0.9], [134, 160, 0.45, 0.9], [44, 186, 0.8, -0.6], [88, 186, -1, -0.05], [134, 186, -1, 0]];
  function molecules(mass) {
    var low = LAYER.map(function (p) { return { x: p[0], y: p[1], dx: p[2], dy: p[3] }; });
    return mass === 200 ? low.concat(low.map(function (p) { return { x: 180 - p.x, y: p.y - LEVEL, dx: -p.dx, dy: p.dy }; })) : low;
  }
  function motionArrow(p, len) {
    var n = Math.sqrt(p.dx * p.dx + p.dy * p.dy), ux = p.dx / n, uy = p.dy / n, x = p.x + ux * len, y = p.y + uy * len;
    function f(v) { return v.toFixed(1); }
    return '<path class="motion" d="M' + p.x + ',' + p.y + ' L' + f(x) + ',' + f(y) + ' M' + f(x - 6 * ux + 4 * uy) + ',' + f(y - 6 * uy - 4 * ux) + ' L' + f(x) + ',' + f(y) + ' L' + f(x - 6 * ux - 4 * uy) + ',' + f(y - 6 * uy + 4 * ux) +
      '" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function label(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || '#0f172a', anchor: anchor }); }
  function scaleY(t) { return 196 - (t - 20) * 7.5; }   // 20 °C at y = 196

  function picture(state) {
    var v = values(state), h = LEVEL * state.mass / 100, top = 212 - h, len = 14 + (arrowLength(v.temp) - 14) * 0.6;   // up to 37 °C here, so a little shorter than arrowLength
    var out = '<rect class="water" x="20" y="' + top + '" width="140" height="' + h + '" fill="' + (state.minutes ? '#ffedd5' : '#dbeafe') + '"/>' +
      '<path class="beaker" d="M20,58 V212 H160 V58" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      /* the joulemeter sits in the wires of the coil: it measures the electrical energy supplied */
      '<path class="wire" d="M280,64 V46 H152 V204 M310,64 V32 H28 V204" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path class="coil" d="M28,204 L40,199 L52,208 L64,199 L76,208 L88,199 L100,208 L112,199 L124,208 L136,199 L152,204" fill="none" stroke="' + (state.minutes ? '#ea580c' : '#64748b') + '" stroke-width="3" stroke-linejoin="round"/>';
    molecules(state.mass).forEach(function (p) { out += motionArrow(p, len) + '<circle class="mol" cx="' + p.x + '" cy="' + p.y + '" r="7" fill="' + BLUE + '"/>'; });
    out += '<rect class="glass" x="178" y="58" width="14" height="150" rx="7" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect class="mercury" x="182" y="' + scaleY(v.temp).toFixed(2) + '" width="6" height="' + (210 - scaleY(v.temp)).toFixed(2) + '" fill="' + RED + '"/><circle class="bulb" cx="185" cy="212" r="10" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
    [25, 30, 35].forEach(function (t) {
      out += '<line class="tick" x1="194" y1="' + scaleY(t) + '" x2="202" y2="' + scaleY(t) + '" stroke="' + INK + '" stroke-width="3"/>' + label(210, scaleY(t) + 7, String(t), String(t), '#475569', 21, 'start');
    });
    out += '<rect class="meter" x="244" y="64" width="148" height="102" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
      label(318, 94, 'Joulemeter', 'Joulemeter', '#1e3a8a', 21) + label(318, 126, fmtSpace(v.E) + ' J', fmtSpace(v.E, ',') + ' J', '#0f172a', 26) +
      label(86, 246, state.mass + '\u00a0g nước', state.mass + ' g of water') + label(206, 246, fmtVi(v.temp) + '\u00a0°C', v.temp + '\u00a0°C', RED) +
      (state.minutes ? label(320, 246, 'Đun ' + state.minutes + '\u00a0phút', 'Heated ' + state.minutes + ' min', BLUE) : label(320, 246, 'Chưa đun', 'Not heated', BLUE) + label(318, 208, '?', '?', RED, 34));
    return S.card(out, 280).replace('<svg ', '<svg class="kl-svg" ');
  }
  function altText(state) {
    var v = values(state);
    return {
      vi: 'Bình có ' + state.mass + '\u00a0g nước và ' + molecules(state.mass).length + ' phân tử có mũi tên chuyển động; nhiệt kế chỉ ' + fmtVi(v.temp) + ' °C; joulemeter chỉ ' + fmtSpace(v.E) + ' J.',
      en: 'A flask with ' + state.mass + ' g of water and ' + molecules(state.mass).length + ' molecules with motion arrows; the thermometer shows ' + v.temp + ' °C; the joulemeter shows ' + fmtSpace(v.E, ',') + ' J.'
    };
  }

  /* ---------- two cups ---------- */
  var CUP = { w: 146, floor: 198, level: 68 };   // 100 g of water stands 68 high, so 200 g is 136 high in the same cup
  var SPOTS = [[24, 20, 1, 0.15], [74, 16, -0.3, 1], [122, 14, -1, 0.35], [22, 52, 0.5, -1], [72, 54, 1, -0.1], [128, 54, -0.5, -1]];
  /** Arrow length in the cups; exaggerated like arrowLength, on a scale that fits 20 to 70 °C. */
  function cupArrow(t) { return 8 + (speedAt(t) - speedAt(0)) * 1.3; }
  function cupMolecules(x, mass) {
    var top = CUP.floor - CUP.level * mass / 100, out = [];
    for (var k = 0; k < mass / 100; k++) SPOTS.forEach(function (p) {   // the second layer is the mirror image
      out.push(k ? { x: x + CUP.w - p[0], y: top + CUP.level + p[1], dx: -p[2], dy: p[3] } : { x: x + p[0], y: top + p[1], dx: p[2], dy: p[3] });
    });
    return out;
  }
  function cups(c, seen, place) {
    var out = '';
    [[20, c.a, CUPS[0]], [234, c.b, CUPS[2]]].forEach(function (z) {
      var x = z[0], h = CUP.level * z[1][0] / 100, mid = x + CUP.w / 2, say = z[1][0] + '\u00a0g, ' + z[1][1] + '\u00a0°C';
      out += '<rect class="water" x="' + x + '" y="' + (CUP.floor - h) + '" width="' + CUP.w + '" height="' + h + '" fill="' + (z[1][1] >= 45 ? '#ffedd5' : '#dbeafe') + '"/>' +
        '<path class="beaker" d="M' + x + ',42 V' + CUP.floor + ' H' + (x + CUP.w) + ' V42" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
      cupMolecules(x, z[1][0]).forEach(function (p) { out += (seen ? motionArrow(p, cupArrow(z[1][1])) : '') + '<circle class="mol" cx="' + p.x + '" cy="' + p.y + '" r="6" fill="' + BLUE + '"/>'; });
      out += label(mid, 252, z[2].vi, z[2].en, INK, 22) + label(mid, 226, say, say, '#0f172a', 21);
    });
    if (!seen) return out + label(200, 132, '?', '?', RED, 34);
    /* the comparison sign, drawn: > = < */
    return out + '<path class="sign" data-sign="' + ['gt', 'eq', 'lt'][place] + '" d="' + ['M190,108 L212,120 L190,132', 'M188,114 H212 M188,128 H212', 'M210,108 L188,120 L210,132'][place] +
      '" fill="none" stroke="' + RED + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function cupsAlt(c, seen) {
    function one(z, name) { return { vi: name + ' có ' + z[0] + '\u00a0g nước ở ' + z[1] + ' °C, vẽ ' + 6 * z[0] / 100 + ' phân tử', en: name + ' holds ' + z[0] + ' g of water at ' + z[1] + ' °C, drawn with ' + 6 * z[0] / 100 + ' molecules' }; }
    var a = one(c.a, 'A'), b = one(c.b, 'B'), tail = !seen ? q('.', '.') : c.a[1] === c.b[1] ? q('; mũi tên ở hai cốc dài như nhau.', '; the arrows are equally long in both cups.')
      : c.a[1] > c.b[1] ? q('; mũi tên ở cốc A dài hơn.', '; the arrows are longer in cup A.') : q('; mũi tên ở cốc B dài hơn.', '; the arrows are longer in cup B.');
    return { vi: 'Cốc ' + a.vi + '. Cốc ' + b.vi + tail.vi, en: 'Cup ' + a.en + '. Cup ' + b.en + tail.en };
  }

  /* ---------- words ---------- */
  function hotter(c) { return c.a[1] > c.b[1] ? 'A' : 'B'; }
  var GAMES = {
    coil: {
      tab: q('Đun nước', 'Heat the water'), list: COIL,
      name: function (c) { return q(c.mass + '\u00a0g, ' + c.minutes + '\u00a0phút', c.mass + '\u00a0g, ' + c.minutes + ' min'); },
      ask: function (c) { return q('Đã thử: 100\u00a0g nước, đun 1 phút thì nóng thêm 3 °C. Vẫn dây đốt ấy, đun ' + c.mass + '\u00a0g nước trong ' + c.minutes + ' phút thì nóng thêm mấy độ?', 'Tried already: 100 g of water heated for 1 minute gets 3 °C warmer. With the same coil, how much warmer do ' + c.mass + ' g of water get in ' + c.minutes + ' minutes?'); },
      label: function (i) { return q(RISES[i] + '\u00a0°C', RISES[i] + '\u00a0°C'); },
      why: function (c) {
        var E = heat(c.minutes, POWER), rise = tempRise(E, c.mass);
        return c.mass === 100
          ? q('Nóng thêm ' + rise + ' °C. Lượng nước như lần thử, thời gian gấp ' + c.minutes + ' lần nên năng lượng cũng gấp ' + c.minutes + ' lần. Joulemeter chỉ ' + fmtSpace(E) + ' J.', rise + ' °C warmer. Same water as in the trial, ' + c.minutes + ' times as long, so ' + c.minutes + ' times the energy. The joulemeter reads ' + fmtSpace(E, ',') + ' J.')
          : q('Nóng thêm ' + rise + ' °C. Năng lượng gấp ' + c.minutes + ' lần lần thử, nhưng chia cho lượng nước gấp đôi. Joulemeter chỉ ' + fmtSpace(E) + ' J.', rise + ' °C warmer. The energy is ' + c.minutes + ' times that of the trial, but it is shared by twice as much water. The joulemeter reads ' + fmtSpace(E, ',') + ' J.');
      },
      draw: function (c, seen) { return picture({ mass: c.mass, minutes: seen ? c.minutes : 0 }); },
      alt: function (c, seen) { return altText({ mass: c.mass, minutes: seen ? c.minutes : 0 }); }
    },
    speed: {
      tab: q('Nhanh hay chậm', 'Fast or slow'), list: SPEED,
      name: function (c, i) { return q('Câu ' + (i + 1), 'Case ' + (i + 1)); },
      ask: function () { return q('Tính trung bình, phân tử nước ở cốc nào chuyển động nhanh hơn?', 'On average, in which cup do the water molecules move faster?'); },
      label: function (i) { return CUPS[i]; },
      why: function (c) {
        return c.a[1] === c.b[1]
          ? q('Nhanh như nhau. Hai cốc cùng nhiệt độ. Nhiều nước hơn chỉ là nhiều phân tử hơn, mỗi phân tử không vì thế mà nhanh lên.', 'Equally fast. Both cups have the same temperature. More water only means more molecules; it does not speed each one up.')
          : q('Cốc ' + hotter(c) + ' nhanh hơn, vì nước ở đó nóng hơn. Nhiều hay ít nước không làm đổi kết quả.', 'Cup ' + hotter(c) + ' is faster, because its water is hotter. The amount of water does not change this.');
      },
      draw: function (c, seen) { return S.card(cups(c, seen, answer('speed', c)), 284); }, alt: cupsAlt
    },
    total: {
      tab: q('So nội năng', 'Compare internal energy'), list: TOTAL,
      name: function (c, i) { return q('Câu ' + (i + 1), 'Case ' + (i + 1)); },
      ask: function () { return q('Nước ở cốc nào có nội năng lớn hơn?', 'In which cup does the water have more internal energy?'); },
      label: function (i) { return CUPS[i]; },
      why: function (c) {
        var w = c.a[0] > c.b[0] ? 'A' : 'B';
        return c.a[1] === c.b[1]
          ? q('Cốc ' + w + ' lớn hơn. Phân tử hai cốc nhanh như nhau, nhưng cốc ' + w + ' có nhiều phân tử hơn, nên cộng lại được nhiều hơn.', 'Cup ' + w + ' has more. The molecules are equally fast, but cup ' + w + ' has more of them, so they add up to more.')
          : q('Cốc ' + hotter(c) + ' lớn hơn. Cùng lượng nước, nhưng ở cốc ' + hotter(c) + ' phân tử chuyển động nhanh hơn, nên cộng lại được nhiều hơn.', 'Cup ' + hotter(c) + ' has more. Same amount of water, but in cup ' + hotter(c) + ' the molecules move faster, so they add up to more.');
      },
      draw: function (c, seen) { return S.card(cups(c, seen, answer('total', c)), 284); }, alt: cupsAlt
    }
  };

  function heatLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, redraw = [], mode = 'coil';
    KL.ui.addStyle('p8-thermal-energy-w', '.p8te .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8te .wk-seg{flex-wrap:wrap}.p8te .wk-seg button{min-height:46px;min-width:48px}.p8te .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8te');
    host.appendChild(wrap);

    function seg(role, title, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], b = marks(g.list.map(function (c) { return c.id; })), st = { at: 0, pick: null, seen: false, note: null }, was = '';
      function now() { return g.list[st.at]; }
      var pic = S.create(400, key === 'coil' ? 280 : 284, { alt: g.alt(g.list[0], false) });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Con xem câu nào?', 'Which case?'), [0, 1, 2, 3], function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = g.name(c, i);
          return { pressed: st.at === i, mark: m, label: q(n.vi + t, n.en + t) };
        }, function (i) {
          st.at = i; st.seen = !!b.ok[now().id]; st.pick = st.seen ? answer(key, now()) : null;
          st.note = st.seen ? g.why(now()) : b.lock[now().id] ? WAIT : null;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(i) }; }, function (i) {
          var c = now(), right = answer(key, c) === i, f = g.why(c), res, tail, count = {};
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = true;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? (b.lock[c.id] ? q(' Con được thử lại các câu sai trước đó.', ' You can try the ones you missed earlier again.') : q(' Con được thử lại câu này.', ' You can try this one again.')) : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          count[key] = b.count();
          Object.keys(tasksDone(count)).forEach(function (id) { ctx.done(id); });
        }),
        msg]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen).replace(/^<svg[^>]*>|<\/svg>$/g, '');
        pic.setAttribute('aria-label', KL.i18n.plain(g.alt(c, st.seen)));
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi hình mới hiện kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then the picture shows the result. Right so far: ' + b.count() + '.')));
      });
    });
    wrap.appendChild(h('p.wk-label', { style: 'margin-top:.6rem', 'data-role': 'hint' }, [bi(q(
      'Mô phỏng: giả sử dây đốt 21 W, bỏ qua hao phí. Mũi tên vẽ phóng đại; mỗi 100\u00a0g nước vẽ 6 phân tử.',
      'Simulation: assume a 21 W coil and no heat loss. The arrows are exaggerated; every 100 g of water is drawn with 6 molecules.'))]));
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  heatLab.model = {
    START: START, POWER: POWER, speedAt: speedAt, arrowLength: arrowLength, heat: heat, tempRise: tempRise, tasksDone: tasksDone,
    values: values, molecules: molecules, picture: picture, scaleY: scaleY,
    NEED: NEED, GAMES: GAMES, RISES: RISES, marks: marks, answer: answer, cupArrow: cupArrow
  };

  KL.registerWidget('p8-thermal-energy/heat-lab', heatLab);
})(typeof window === 'undefined' ? globalThis : window);

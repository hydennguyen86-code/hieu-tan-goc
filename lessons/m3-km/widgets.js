/* [Qoder-dot9] m3-km widgets — "route-lab": ba bàn.
 *  1) "Đơn vị nào?": xem tình huống thật, chọn mm / m / km
 *  2) "Cung đường": xếp mét trên con đường có cột đèn 100 m, đọc ra km
 *  3) "Mi-li-mét": đổ đầy vạch 1 m = 1000 mm
 * Pure model: KL.widgets['m3-km/route-lab'].model — mọi số đổi đơn vị đều tính thật, không phải số minh hoạ.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', DBLUE = '#1e40af', GREEN = '#15803d', ORANGE = '#c2410c', TEAL = '#0f766e', RED = '#dc2626';

  var PER = { mm: 0.001, m: 1, km: 1000 };
  var model = {
    KM_M: 1000,          /* 1 km = 1000 m */
    M_MM: 1000,          /* 1 m = 1000 mm */
    UNITS: ['mm', 'm', 'km'],
    ROAD_MAX: 3000, STEP_M: 100, POSTS: 30,
    MM_STEPS: [1, 10, 100],
    /* tình huống: độ dài thật (mét) + đơn vị người ta vẫn dùng */
    SCENES: [
      { id: 'ant', vi: 'Con kiến dài 8 mm', en: 'An ant is 8 mm long', metres: 0.008, unit: 'mm' },
      { id: 'coin', vi: 'Đồng xu dày 2 mm', en: 'A coin is 2 mm thick', metres: 0.002, unit: 'mm' },
      { id: 'yard', vi: 'Sân trường dài 150 m', en: 'The school yard is 150 m long', metres: 150, unit: 'm' },
      { id: 'board', vi: 'Bảng lớp dài 3 m', en: 'The class board is 3 m long', metres: 3, unit: 'm' },
      { id: 'school', vi: 'Từ nhà tới trường 2 km', en: 'The walk to school is 2 km', metres: 2000, unit: 'km' },
      { id: 'city', vi: 'Hà Nội đi Hải Phòng 110 km', en: 'Hanoi to Hai Phong is 110 km', metres: 110000, unit: 'km' }
    ],
    /** mét -> số theo đơn vị */
    fromMetres: function (metres, unit) {
      if (!(unit in PER)) throw new Error('đơn vị không có trong bài: ' + unit);
      return metres / PER[unit];
    },
    /** số theo đơn vị -> mét */
    toMetres: function (n, unit) {
      if (!(unit in PER)) throw new Error('đơn vị không có trong bài: ' + unit);
      return n * PER[unit];
    },
    /** đổi từ đơn vị này sang đơn vị khác */
    convert: function (n, from, to) { return model.fromMetres(model.toMetres(n, from), to); },
    /** 1750 m -> { km: 1, m: 750 } */
    mixed: function (metres) {
      var m = Math.round(metres);
      return { km: Math.floor(m / model.KM_M), m: m % model.KM_M };
    },
    /** cách đọc "1 km 750 m" (số mét luôn là số nguyên) */
    label: function (metres) {
      var x = model.mixed(metres);
      if (!x.km) return x.m + ' m';
      return x.m ? x.km + ' km ' + x.m + ' m' : x.km + ' km';
    },
    /** đơn vị người ta hay dùng nhất cho một độ dài */
    bestUnit: function (metres) {
      if (!(metres > 0)) throw new Error('độ dài phải lớn hơn 0: ' + metres);
      if (metres < 1) return 'mm';
      if (metres < model.KM_M) return 'm';
      return 'km';
    },
    /** đổi ra số mét tròn nhất có thể mà không dùng số thập phân */
    niceMetres: function (metres) { return Math.round(metres); },
    /** nhóm nghìn bằng dấu cách theo kiểu Toán 3: 1500 -> "1 500" */
    group: function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); },
    /** "Con kiến dài 8 mm" -> "Con kiến dài 8 ?" (en: "An ant is 8 ? long"): câu hỏi không được lộ sẵn đơn vị cần chọn */
    hideUnit: function (text) { return String(text).replace(/(\d) (mm|m|km)\b/, '$1 ?'); },
    judgeScene: function (scene, unit) { return { ok: unit === scene.unit, want: scene.unit }; },
    /** đường: giữ số mét trong khoảng 0..3000 và làm tròn theo bước 100 m */
    clampRoad: function (metres) { return Math.max(0, Math.min(model.ROAD_MAX, Math.round(metres))); },
    addRoad: function (metres, delta) { return model.clampRoad(metres + delta); },
    /** số cột đèn đã đi qua (mỗi cột 100 m) */
    posts: function (metres) { return Math.floor(model.clampRoad(metres) / model.STEP_M); },
    /** mi-li-mét: đổ vào thang 0..1000 */
    clampMm: function (v) { return Math.max(0, Math.min(model.M_MM, Math.round(v))); },
    addMm: function (v, delta) { return model.clampMm(v + delta); },
    sceneAfter: function (id) {
      var i = 0;
      model.SCENES.forEach(function (s, k) { if (s.id === id) i = k; });
      return model.SCENES[(i + 1) % model.SCENES.length];
    }
  };

  /** A wide drawing frame for the widget benches (the lesson cards use KL.svg.card = 400 wide). */
  function frame(w, hgt, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + hgt + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="' + w + '" height="' + hgt + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  function routeLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m3-km',
      '.kk-lab .wk-seg button{min-height:46px}.kk-pane[hidden]{display:none}.kk-row{display:flex;flex-wrap:wrap;gap:.5rem .8rem;margin-top:.6rem;align-items:center}' +
      '.kk-row button{min-height:46px;min-width:56px;font-weight:800}.kk-note{margin:.3rem 0 0;font-size:.9rem}');
    var wrap = h('div.kk-lab');
    host.appendChild(wrap);
    var panes = {}, tabs = {};
    var tabBox = h('div.wk-seg', { role: 'group', 'data-role': 'tabs' });
    var TABS = [{ id: 'unit', vi: 'Đơn vị', en: 'Unit' }, { id: 'road', vi: 'Cung đường', en: 'Road' }, { id: 'mm', vi: 'Mi-li-mét', en: 'Millimetre' }];
    function showTab(id) {
      TABS.forEach(function (t) { panes[t.id].hidden = t.id !== id; tabs[t.id].setAttribute('aria-pressed', t.id === id ? 'true' : 'false'); });
    }
    TABS.forEach(function (t) {
      tabs[t.id] = h('button', { type: 'button', 'data-role': 'tab-' + t.id, 'aria-pressed': 'false', onclick: function () { showTab(t.id); } }, bi({ vi: t.vi, en: t.en }));
      tabBox.appendChild(tabs[t.id]);
      panes[t.id] = h('div.kk-pane', { 'data-role': 'pane-' + t.id });
    });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Ba bàn đo đường', en: 'Three measuring benches' }, 'span', 'wk-label'), tabBox])]));
    TABS.forEach(function (t) { wrap.appendChild(panes[t.id]); });

    function btn(role, label, fn, extra) {
      var attrs = { type: 'button', 'data-role': role, onclick: fn };
      Object.keys(extra || {}).forEach(function (k) { attrs[k] = extra[k]; });
      return h('button.wk-btn', attrs, typeof label === 'string' ? label : bi(label));
    }

    /* ---------------- 1) ĐƠN VỊ NÀO? ---------------- */
    (function () {
      var pane = panes.unit, st = { scene: model.SCENES[0], ok: {} };
      var art = h('div');
      var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'unit-msg' });
      var unitBox = h('div.kk-row', { 'data-role': 'unit-opt' });
      model.UNITS.forEach(function (u) {
        unitBox.appendChild(btn('unit-opt', u, function () { answer(u); }, { 'data-value': u }));
      });
      pane.appendChild(art);
      pane.appendChild(h('div.kk-row', null, [bi({ vi: 'Nói độ dài ấy, người ta dùng đơn vị nào?', en: 'Which unit do people use for it?' }, 'span', 'wk-label'), unitBox]));
      unitBox.appendChild(btn('scene-next', { vi: 'Tình huống sau', en: 'Next scene' }, function () { st.scene = model.sceneAfter(st.scene.id); draw(); }));
      pane.appendChild(msg);
      function answer(u) {
        var r = model.judgeScene(st.scene, u);
        if (r.ok) {
          st.ok[st.scene.id] = true;
          KL.ui.clear(msg).appendChild(bi({ vi: 'Đúng! ' + st.scene.vi + '.', en: 'Yes! ' + st.scene.en + '.' }));
          if (Object.keys(st.ok).length >= 3) ctx.done('unit');
        } else {
          KL.ui.clear(msg).appendChild(bi({
            vi: 'Chưa đúng. mm đo vật bé bằng đốt tay, m đo độ dài trong sân trường, km đo quãng đường đi.',
            en: 'Not yet. mm is for something as small as a fingertip, m for lengths in the school yard, km for a journey.'
          }));
        }
        draw();
      }
      function draw() {
        var done = !!st.ok[st.scene.id];
        art.innerHTML = frame(640, 210, scene(st.scene.id, 320, 116, done) +
          S.t(320, 40, done ? st.scene.vi : model.hideUnit(st.scene.vi), done ? st.scene.en : model.hideUnit(st.scene.en), { size: 28, weight: 800, fill: INK }) +
          (st.ok[st.scene.id] ? '<circle cx="596" cy="46" r="20" fill="' + GREEN + '"/><path d="M586,46 L594,55 L608,38" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>' : ''));
      }
      draw();
      KL.ui.clear(msg).appendChild(bi({ vi: 'Chọn mm, m hoặc km. Đúng ba tình huống là xong.', en: 'Choose mm, m or km. Get three scenes right.' }));
    })();

    /* ---------------- 2) CUNG ĐƯỜNG ---------------- */
    (function () {
      var pane = panes.road, st = { m: 0, got: {} };
      var art = h('div');
      var read = h('span.wk-value', { 'data-role': 'road-read' });
      var kmRead = h('span.wk-value', { 'data-role': 'road-km' });
      var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'road-msg' });
      var row = h('div.kk-row', { 'data-role': 'road-ctrl' });
      row.appendChild(btn('road-add100', { vi: '+100 m', en: '+100 m' }, function () { move(model.STEP_M); }));
      row.appendChild(btn('road-add1km', { vi: '+1 km', en: '+1 km' }, function () { move(model.KM_M); }));
      row.appendChild(btn('road-sub', { vi: '−100 m', en: '−100 m' }, function () { move(-model.STEP_M); }));
      row.appendChild(btn('road-clear', { vi: 'Xoá', en: 'Clear' }, function () { st.m = 0; say({ vi: 'Đường đang trống: 0 m.', en: 'Empty road: 0 m.' }); draw(); }));
      pane.appendChild(art);
      pane.appendChild(h('div.kk-row', null, [bi({ vi: 'Con đã đi', en: 'You walked' }, 'span', 'wk-label'), read, bi({ vi: 'tức là', en: 'that is' }, 'span', 'wk-label'), kmRead]));
      pane.appendChild(row);
      pane.appendChild(msg);
      pane.appendChild(h('p.kk-note', null, bi({ vi: 'Mỗi cột đèn cách nhau 100 m. Đủ 10 khoảng thì được 1 km.', en: 'Lampposts stand 100 m apart. Ten gaps make 1 km.' })));
      function say(m) { KL.ui.clear(msg); if (m) msg.appendChild(bi(m)); }
      function move(d) {
        st.m = model.addRoad(st.m, d);
        draw();
        if (st.m === 1000 && !st.got.km1) { st.got.km1 = true; ctx.done('road-1km'); say({ vi: '10 đoạn 100 m liền nhau: 1 000 m tức là 1 km.', en: 'Ten 100 m stretches in a row: 1 000 m is 1 km.' }); return; }
        if (st.m === 1500 && !st.got.km15) { st.got.km15 = true; ctx.done('road-1500'); say({ vi: '1 km rồi thêm 500 m nữa, tức 1 500 m.', en: '1 km then 500 m more, that is 1 500 m.' }); return; }
        if (st.m >= model.ROAD_MAX) say({ vi: 'Hết đường rồi! Con đi được 3 km, tức 3 000 m.', en: 'End of the road! 3 km means 3 000 m.' });
        else if (!st.m) say({ vi: 'Thêm đoạn nào. Gợi ý: 1 km = 10 đoạn 100 m.', en: 'Add a stretch. Hint: 1 km = 10 stretches of 100 m.' });
        else say({ vi: 'Đang là ' + model.label(st.m) + ' = ' + model.group(st.m) + ' m.', en: 'Now ' + model.label(st.m) + ' = ' + model.group(st.m) + ' m.' });
      }
      function draw() {
        var x0 = 40, x1 = 600, y = 150, w = x1 - x0, s = '';
        s += '<rect x="' + x0 + '" y="' + (y - 3) + '" width="' + w + '" height="26" rx="6" fill="#e2e8f0"/>';
        s += '<rect x="' + x0 + '" y="' + (y + 8) + '" width="' + (w * st.m / model.ROAD_MAX) + '" height="10" rx="5" fill="' + TEAL + '"/>';
        for (var i = 0; i <= model.POSTS; i++) {
          var px = x0 + w * i / model.POSTS, lit = i <= model.posts(st.m);
          s += '<line x1="' + px + '" y1="' + (y - 4) + '" x2="' + px + '" y2="' + (y - 46) + '" stroke="' + (lit ? ORANGE : '#cbd5e1') + '" stroke-width="' + (i % 10 === 0 ? 6 : 3) + '" stroke-linecap="round"/>';
          if (i % 10 === 0 && i) s += S.t(px, y - 62, i / 10 + ' km', i / 10 + ' km', { size: 28, weight: 800, fill: DBLUE });
          if (i % 10 === 0) s += '<circle cx="' + px + '" cy="' + (y - 52) + '" r="7" fill="' + (lit ? ORANGE : '#cbd5e1') + '"/>';
        }
        var car = x0 + w * st.m / model.ROAD_MAX;
        s += '<g transform="translate(' + (car - 18) + ' ' + (y + 12) + ')"><rect width="36" height="16" rx="6" fill="' + BLUE + '"/><path d="M8,0 L12,-9 L24,-9 L28,0 Z" fill="' + BLUE + '"/><circle cx="9" cy="17" r="5" fill="' + INK + '"/><circle cx="27" cy="17" r="5" fill="' + INK + '"/></g>';
        s += S.t(x0 + 4, y + 56, 'nhà (0 m)', 'home (0 m)', { size: 28, weight: 700, fill: MUTED, anchor: 'start' });
        s += S.t(320, 40, 'Cung đường 3 km', 'A 3 km road', { size: 28, weight: 800, fill: INK });
        art.innerHTML = frame(640, 240, s);
        read.textContent = model.group(st.m) + ' m';
        kmRead.textContent = model.label(st.m);
      }
      draw();
      say({ vi: 'Bấm +100 m hoặc +1 km cho tới khi đạt đúng 1 km.', en: 'Press +100 m or +1 km until you reach exactly 1 km.' });
    })();

    /* ---------------- 3) MILIMÉT ---------------- */
    (function () {
      var pane = panes.mm, st = { v: 0, got: false };
      var art = h('div');
      var read = h('span.wk-value', { 'data-role': 'mm-read' });
      var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'mm-msg' });
      var row = h('div.kk-row', { 'data-role': 'mm-ctrl' });
      model.MM_STEPS.forEach(function (d) {
        row.appendChild(btn('mm-add', '+ ' + d + ' mm', function () { move(d); }, { 'data-value': String(d) }));
      });
      row.appendChild(btn('mm-sub', { vi: '−100 mm', en: '−100 mm' }, function () { move(-100); }));
      row.appendChild(btn('mm-clear', { vi: 'Xoá', en: 'Clear' }, function () { st.v = 0; st.got = false; say({ vi: 'Thang đang trống: 0 mm.', en: 'Empty strip: 0 mm.' }); draw(); }));
      pane.appendChild(art);
      pane.appendChild(h('div.kk-row', null, [bi({ vi: 'Đã đổ', en: 'Filled' }, 'span', 'wk-label'), read]));
      pane.appendChild(row);
      pane.appendChild(msg);
      pane.appendChild(h('p.kk-note', null, bi({ vi: '1 m gồm 1 000 mm. Đổ đầy thang thì được đúng 1 m.', en: '1 m holds 1 000 mm. Fill the strip to get exactly 1 m.' })));
      function say(m) { KL.ui.clear(msg); if (m) msg.appendChild(bi(m)); }
      function move(d) {
        st.v = model.addMm(st.v, d);
        draw();
        if (st.v === model.M_MM && !st.got) {
          st.got = true; ctx.done('mm-1000');
          say({ vi: 'Đầy rồi! 1 000 mi-li-mét vừa đúng bằng 1 mét.', en: 'Full! 1 000 millimetres are exactly 1 metre.' });
        } else if (st.v >= model.M_MM) {
          say({ vi: 'Thang đã đầy đúng 1 000 mm, không đổ thêm được nữa.', en: 'The strip is full at 1 000 mm, nothing more fits.' });
        } else if (st.v > model.M_MM - 10 && st.v < model.M_MM) {
          say({ vi: 'Còn ' + (model.M_MM - st.v) + ' mm nữa là đầy 1 m.', en: (model.M_MM - st.v) + ' mm more fills 1 m.' });
        } else if (!st.v) say({ vi: 'Bấm +100 mm để đổ nhanh.', en: 'Press +100 mm to fill fast.' });
        else say({ vi: model.group(st.v) + ' mm còn lâu mới đầy 1 m.', en: model.group(st.v) + ' mm is far from a full metre.' });
      }
      function draw() {
        var x0 = 40, y = 96, cell = 52, s = '';
        s += S.t(320, 40, 'Một mét chia mi-li-mét', 'One metre in millimetres', { size: 28, weight: 800, fill: INK });
        for (var i = 0; i < 10; i++) {
          var cx = x0 + i * cell, full = st.v >= (i + 1) * 100, part = Math.max(0, Math.min(100, st.v - i * 100));
          s += '<rect x="' + cx + '" y="' + y + '" width="' + (cell - 4) + '" height="70" rx="6" fill="#ffffff" stroke="' + MUTED + '" stroke-width="2"/>';
          if (full) s += '<rect x="' + (cx + 2) + '" y="' + (y + 2) + '" width="' + (cell - 8) + '" height="66" rx="5" fill="' + BLUE + '"/>';
          else if (part) s += '<rect x="' + (cx + 2) + '" y="' + (y + 66 - 66 * part / 100) + '" width="' + (cell - 8) + '" height="' + (66 * part / 100) + '" rx="4" fill="' + BLUE + '" opacity="0.7"/>';
          /* chỉ ghi nhãn ở ô đầu: mười nhãn "100" liền nhau dính thành một dãy số khó đọc trên điện thoại */
          if (i === 0) s += S.t(x0, y + 96, 'mỗi ô 100 mm', 'each box 100 mm', { size: 28, weight: 700, fill: full ? BLUE : MUTED, anchor: 'start' });
        }
        s += '<rect x="' + x0 + '" y="' + (y - 22) + '" width="' + (10 * cell - 4) + '" height="14" rx="7" fill="' + (st.v >= model.M_MM ? GREEN : '#e2e8f0') + '"/>';
        s += S.t(560, 60, '1 m', '1 m', { size: 30, weight: 800, fill: st.v >= model.M_MM ? GREEN : INK });
        /* kính lúp: 1 đoạn 10 mm */
        s += '<circle cx="96" cy="270" r="44" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/><line x1="128" y1="302" x2="150" y2="324" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>';
        for (var k = 0; k <= 10; k++) s += '<line x1="' + (60 + k * 7.2) + '" y1="280" x2="' + (60 + k * 7.2) + '" y2="' + (k % 5 === 0 ? 256 : 266) + '" stroke="' + (k === 10 ? BLUE : INK) + '" stroke-width="3"/>';
        s += S.t(176, 256, 'mỗi vạch nhỏ là 1 mm', 'each tick is 1 mm', { size: 28, weight: 700, fill: MUTED, anchor: 'start' });
        s += S.t(176, 314, '10 khoảng vạch là 10 mm', 'ten gaps are 10 mm', { size: 28, weight: 700, fill: INK, anchor: 'start' });
        art.innerHTML = frame(640, 350, s);
        read.textContent = model.group(st.v) + ' mm';
      }
      draw();
      say({ vi: 'Đổ cho tới khi thang đầy đúng 1 000 mm.', en: 'Fill the strip until it holds exactly 1 000 mm.' });
    })();

    showTab('unit');
    return { destroy: function () {} };
  }

  /* hình vẽ nhỏ cho từng tình huống (vẽ bằng path, không dùng ảnh) */
  function scene(id, cx, cy, done) {
    var s = '';
    function u(label) { return done ? label : model.hideUnit(label); }
    function span(w, label) {
      var y = cy + 54;
      return '<line x1="' + (cx - w / 2) + '" y1="' + y + '" x2="' + (cx + w / 2) + '" y2="' + y + '" stroke="' + ORANGE + '" stroke-width="4"/>' +
        '<path d="M' + (cx - w / 2) + ',' + y + ' l10,-6 v12 Z" fill="' + ORANGE + '"/>' +
        '<path d="M' + (cx + w / 2) + ',' + y + ' l-10,-6 v12 Z" fill="' + ORANGE + '"/>' +
        KL.svg.t(cx, y + 30, label[0], label[1], { size: 28, weight: 800, fill: ORANGE });
    }
    if (id === 'ant') {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="14" ry="10" fill="' + INK + '"/><ellipse cx="' + (cx - 22) + '" cy="' + cy + '" rx="9" ry="8" fill="' + INK + '"/><ellipse cx="' + (cx + 24) + '" cy="' + (cy - 2) + '" rx="11" ry="9" fill="' + INK + '"/>';
      for (var i = -1; i <= 1; i++) s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + i * 14 - 6) + '" y2="' + (cy + 22) + '" stroke="' + INK + '" stroke-width="3"/>';
      s += '<line x1="' + (cx + 30) + '" y1="' + (cy - 8) + '" x2="' + (cx + 44) + '" y2="' + (cy - 22) + '" stroke="' + INK + '" stroke-width="3"/><line x1="' + (cx + 32) + '" y1="' + (cy - 4) + '" x2="' + (cx + 48) + '" y2="' + (cy - 12) + '" stroke="' + INK + '" stroke-width="3"/>';
      return s + span(110, ['phóng to 20 lần', 'shown 20x bigger']);
    }
    if (id === 'coin') {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="56" ry="52" fill="#fbbf24" stroke="' + ORANGE + '" stroke-width="4"/>';
      s += '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="40" font-weight="800" fill="' + ORANGE + '">2</text>';
      s += '<rect x="' + (cx + 66) + '" y="' + (cy - 46) + '" width="9" height="94" rx="4" fill="#d97706" stroke="' + ORANGE + '" stroke-width="2"/>';
      return s + span(30, ['bề dày', 'thickness']);
    }
    if (id === 'yard') {
      s += '<rect x="' + (cx - 120) + '" y="' + (cy - 40) + '" width="240" height="86" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>';
      s += '<line x1="' + (cx - 60) + '" y1="' + (cy - 40) + '" x2="' + (cx - 60) + '" y2="' + (cy + 46) + '" stroke="' + GREEN + '" stroke-width="3"/>';
      s += '<line x1="' + (cx + 60) + '" y1="' + (cy - 40) + '" x2="' + (cx + 60) + '" y2="' + (cy + 46) + '" stroke="' + GREEN + '" stroke-width="3"/>';
      s += '<circle cx="' + cx + '" cy="' + (cy + 3) + '" r="20" fill="none" stroke="' + GREEN + '" stroke-width="3"/>';
      s += '<line x1="' + (cx - 120) + '" y1="' + (cy - 54) + '" x2="' + (cx - 120) + '" y2="' + (cy - 96) + '" stroke="' + INK + '" stroke-width="4"/><path d="M' + (cx - 118) + ',' + (cy - 96) + ' l34,10 l-34,12 Z" fill="' + RED + '"/>';
      return s + span(240, [u('150 m'), u('150 m')]);
    }
    if (id === 'board') {
      s += '<rect x="' + (cx - 130) + '" y="' + (cy - 46) + '" width="260" height="96" rx="6" fill="#14532d" stroke="' + INK + '" stroke-width="4"/>';
      s += '<line x1="' + (cx - 104) + '" y1="' + (cy - 16) + '" x2="' + (cx + 90) + '" y2="' + (cy - 16) + '" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>';
      s += '<line x1="' + (cx - 104) + '" y1="' + (cy + 10) + '" x2="' + (cx + 50) + '" y2="' + (cy + 10) + '" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>';
      s += '<rect x="' + (cx - 130) + '" y="' + (cy + 52) + '" width="260" height="10" rx="5" fill="#a16207"/>';
      return s + span(260, [u('3 m'), u('3 m')]);
    }
    if (id === 'school') {
      s += '<rect x="' + (cx - 150) + '" y="' + (cy - 34) + '" width="76" height="66" rx="6" fill="' + BLUE + '"/><path d="M' + (cx - 156) + ',' + (cy - 34) + ' l38,-28 l38,28 Z" fill="' + ORANGE + '"/>';
      s += '<rect x="' + (cx + 78) + '" y="' + (cy - 46) + '" width="82" height="78" rx="6" fill="' + DBLUE + '"/><path d="M' + (cx + 72) + ',' + (cy - 46) + ' l41,-26 l41,26 Z" fill="' + GREEN + '"/>';
      s += '<path d="M' + (cx - 74) + ',' + (cy + 26) + ' q74,-56 152,0" fill="none" stroke="' + MUTED + '" stroke-width="12" stroke-linecap="round"/>';
      s += '<path d="M' + (cx - 74) + ',' + (cy + 26) + ' q74,-56 152,0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="12 12"/>';
      return s + span(240, [u('2 km'), u('2 km')]);
    }
    /* city */
    s += '<rect x="' + (cx - 150) + '" y="' + (cy - 20) + '" width="34" height="56" fill="' + BLUE + '"/><rect x="' + (cx - 112) + '" y="' + (cy - 44) + '" width="26" height="80" fill="' + DBLUE + '"/>';
    s += '<rect x="' + (cx + 96) + '" y="' + (cy - 30) + '" width="30" height="66" fill="' + TEAL + '"/><rect x="' + (cx + 130) + '" y="' + (cy - 12) + '" width="24" height="48" fill="' + GREEN + '"/>';
    s += '<path d="M' + (cx - 80) + ',' + (cy + 30) + ' q50,-40 90,0 q40,40 80,0" fill="none" stroke="' + MUTED + '" stroke-width="10" stroke-linecap="round"/>';
    s += '<rect x="' + (cx - 30) + '" y="' + (cy - 60) + '" width="70" height="34" rx="6" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/><line x1="' + (cx + 5) + '" y1="' + (cy - 26) + '" x2="' + (cx + 5) + '" y2="' + (cy + 30) + '" stroke="' + INK + '" stroke-width="4"/>';
    s += '<text x="' + (cx + 5) + '" y="' + (cy - 38) + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">110</text>';
    return s + span(300, [u('110 km'), u('110 km')]);
  }

  routeLab.model = model;
  KL.registerWidget('m3-km/route-lab', routeLab);
})(typeof window !== 'undefined' ? window : globalThis);


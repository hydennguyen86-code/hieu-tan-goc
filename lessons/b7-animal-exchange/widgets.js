/* [Qoder-dot10] b7-animal-exchange widgets (KHTN 7, Bài 28 phần động vật + Bài 31).
 * "b7-animal-exchange/journey": a ladder of organ boxes. The child taps the organs in the order a substance really
 *   passes them; after every correct tap an arrow with a clear head is drawn from the previous organ to the next one,
 *   so the DIRECTION of travel is the thing being learned. A long arrow at the right shows the whole direction.
 *   Five lanes: oxygen (air -> lung -> blood -> cell), carbon dioxide (the way back out), nutrients
 *   (mouth -> small intestine -> blood -> cell), water (mouth -> gut -> blood -> kidney -> bladder -> urethra;
 *   SGK: water is absorbed along the gut; the small intestine takes the most, though the book prints the large one), oxygen for a fish (water -> gill -> blood -> cell).
 * The buttons (palette) come in a FIXED shuffled order that is neither the journey nor the journey reversed, with one or
 *   two organs that are not on the lane mixed in (deterministic, no randomness, no network). Feedback never names the
 *   next stop: a right tap only counts, a wrong tap only names the place that is wrong.
 * Pure model: KL.widgets['b7-animal-exchange/journey'].model (no DOM, unit-tested).
 * Text rules: Vietnamese inside the 640 frame is size 30 or more; the lane title and every instruction go to HTML
 *   (wk-msg / wk-value / wk-label).
 * Arrows come from KL.svg.arrow (js/svg.js); there is no double-headed arrow anywhere in this widget.
 * Facts: KHTN 7 trang in 119-120 (Hình 28.2, 28.3, 28.4) and 131-133 (Hình 31.1, 31.4, 31.5).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0d9488', CO2 = '#475569', BLUE = '#2563eb', ORANGE = '#ea580c',
    VIOLET = '#4f46e5', RED = '#dc2626';
  var W = 640, H = 600, PITCH = 92, TOP = 74, USABLE = 460, BOX_X = 140, BOX_W = 236, LEG_X = 276, LONG_X = 614;

  /* ---------- the organs (names as the textbook prints them) ---------- */
  var STATIONS = {
    'air': { name: { vi: 'Không khí', en: 'Air' }, side: 'env' },
    'water': { name: { vi: 'Nước quanh cá', en: 'Pond water' }, side: 'env' },
    'lung': { name: { vi: 'Phổi', en: 'Lungs' }, side: 'organ' },
    'gill': { name: { vi: 'Mang cá', en: 'Gills' }, side: 'organ' },
    'mouth': { name: { vi: 'Miệng', en: 'Mouth' }, side: 'organ' },
    'small-intestine': { name: { vi: 'Ruột non', en: 'Small intestine' }, side: 'organ' },
    'gut': { name: { vi: 'Ống tiêu hoá', en: 'Digestive tract' }, side: 'organ' },
    'blood': { name: { vi: 'Máu', en: 'Blood' }, side: 'hub' },
    'kidney': { name: { vi: 'Thận', en: 'Kidney' }, side: 'organ' },
    'bladder': { name: { vi: 'Bàng quang', en: 'Bladder' }, side: 'organ' },
    'urethra': { name: { vi: 'Ống đái', en: 'Urethra' }, side: 'exit' },
    'cell': { name: { vi: 'Tế bào', en: 'Body cells' }, side: 'cell' }
  };

  /* ---------- the five journeys (order = the direction the substance really moves) ---------- */
  var TRACKS = [
    { id: 'oxygen', name: { vi: 'Khí oxygen vào cơ thể', en: 'Oxygen going in' }, cargo: { vi: 'O₂', en: 'O₂' }, color: TEAL,
      steps: ['air', 'lung', 'blood', 'cell'],
      pool: ['blood', 'small-intestine', 'air', 'cell', 'lung'],
      legs: [{ vi: 'hít vào', en: 'breathed in' }, { vi: 'O₂ vào máu', en: 'O₂ into the blood' }, { vi: 'máu chở tới tế bào', en: 'blood takes it to cells' }] },
    { id: 'carbon-dioxide', name: { vi: 'Khí carbon dioxide ra ngoài', en: 'Carbon dioxide going out' }, cargo: { vi: 'CO₂', en: 'CO₂' }, color: CO2,
      steps: ['cell', 'blood', 'lung', 'air'],
      pool: ['lung', 'kidney', 'cell', 'air', 'blood'],
      legs: [{ vi: 'tế bào thải ra máu', en: 'cells give it to blood' }, { vi: 'máu chở về phổi', en: 'blood brings it back' }, { vi: 'thở ra', en: 'breathed out' }] },
    { id: 'glucose', name: { vi: 'Chất dinh dưỡng từ bữa ăn', en: 'Nutrients from a meal' }, cargo: { vi: 'chất dinh dưỡng', en: 'nutrients' }, color: ORANGE,
      steps: ['mouth', 'small-intestine', 'blood', 'cell'],
      pool: ['blood', 'mouth', 'lung', 'cell', 'small-intestine'],
      legs: [{ vi: 'tiêu hoá dần', en: 'digested on the way' }, { vi: 'hấp thụ vào máu', en: 'absorbed into blood' }, { vi: 'máu chở tới tế bào', en: 'blood takes it to cells' }] },
    { id: 'water', name: { vi: 'Nước uống đi tới nơi bị thải', en: 'Drinking water to its exit' }, cargo: { vi: 'nước', en: 'water' }, color: BLUE,
      steps: ['mouth', 'gut', 'blood', 'kidney', 'bladder', 'urethra'],
      pool: ['kidney', 'urethra', 'mouth', 'gill', 'blood', 'bladder', 'gut'],
      legs: [{ vi: 'nuốt xuống', en: 'swallowed' }, { vi: 'hấp thụ vào máu', en: 'absorbed into blood' },
        { vi: 'lọc máu ở thận', en: 'blood filtered in kidney' }, { vi: 'ống dẫn nước tiểu', en: 'through the ureter' }, { vi: 'thải ra ngoài', en: 'passed out' }] },
    { id: 'fish-oxygen', name: { vi: 'Khí oxygen của cá', en: 'Oxygen for a fish' }, cargo: { vi: 'O₂', en: 'O₂' }, color: VIOLET,
      steps: ['water', 'gill', 'blood', 'cell'],
      pool: ['cell', 'lung', 'gill', 'water', 'small-intestine', 'blood'],
      legs: [{ vi: 'nước chảy qua mang', en: 'water flows past gills' }, { vi: 'O₂ vào máu', en: 'O₂ into the blood' }, { vi: 'máu chở tới tế bào', en: 'blood takes it to cells' }] }
  ];
  var BY_ID = {};
  TRACKS.forEach(function (t) { BY_ID[t.id] = t; });

  /* ---------- pure model ---------- */
  function station(id) { var s = STATIONS[id]; return s ? { id: id, name: { vi: s.name.vi, en: s.name.en }, side: s.side } : null; }
  function trackIds() { return TRACKS.map(function (t) { return t.id; }); }
  function track(id) {
    var t = BY_ID[id];
    return t ? { id: t.id, name: { vi: t.name.vi, en: t.name.en }, cargo: { vi: t.cargo.vi, en: t.cargo.en }, color: t.color, steps: t.steps.slice(),
      legs: t.legs.map(function (l) { return { vi: l.vi, en: l.en }; }) } : null;
  }
  /** the buttons: every stop of the lane plus one or two organs that are not on it, in a fixed shuffled order that is
   *  neither the journey nor the journey reversed, so the button row never spells out the answer */
  function palette(id) { var t = BY_ID[id]; return t ? t.pool.slice() : []; }
  /** a tap on any button of this lane is recorded (an off-lane organ too, so it can be marked wrong); repeats are refused */
  function place(id, picked, sid) {
    var t = BY_ID[id], have = (picked || []).slice();
    if (!t || t.pool.indexOf(sid) < 0 || have.indexOf(sid) >= 0 || have.length >= t.steps.length) return have;
    return have.concat([sid]);
  }
  /** index of the first wrong tap; -1 while everything tapped is on the road */
  function wrongAt(id, picked) {
    var t = BY_ID[id];
    if (!t) return -1;
    for (var i = 0; i < (picked || []).length; i++) if (picked[i] !== t.steps[i]) return i;
    return -1;
  }
  function complete(id, picked) {
    var t = BY_ID[id];
    return !!t && (picked || []).length === t.steps.length && wrongAt(id, picked) < 0;
  }
  function exitOf(id) { var t = BY_ID[id]; return t ? t.steps[t.steps.length - 1] : null; }
  /** 1 if a comes before b on this journey, -1 if after, 0 if equal or not on the lane */
  function direction(id, a, b) {
    var t = BY_ID[id];
    if (!t) return 0;
    var ia = t.steps.indexOf(a), ib = t.steps.indexOf(b);
    if (ia < 0 || ib < 0) return 0;
    return ia === ib ? 0 : (ia < ib ? 1 : -1);
  }
  /** one arrow per pair of the correct prefix; from -> to always follows the journey */
  function arrows(id, picked) {
    var t = BY_ID[id], n = Math.min((picked || []).length, t ? t.steps.length : 0), out = [];
    if (!t) return out;
    for (var i = 0; i + 1 < n; i++) {
      if (picked[i] !== t.steps[i] || picked[i + 1] !== t.steps[i + 1]) break;
      out.push({ from: picked[i], to: picked[i + 1], label: { vi: t.legs[i].vi, en: t.legs[i].en } });
    }
    return out;
  }
  function status(id, picked) {
    var t = BY_ID[id];
    if (!t) return { n: 0, wrongAt: -1, complete: false, message: { vi: '', en: '' } };
    var list = picked || [], w = wrongAt(id, list), done = complete(id, list), msg;
    if (done) {
      msg = { vi: 'Đúng đường: ' + t.steps.map(function (s) { return STATIONS[s].name.vi; }).join(' → ') + '. Mũi tên dài bên phải chỉ chiều đi.',
        en: 'That is the road: ' + t.steps.map(function (s) { return STATIONS[s].name.en; }).join(' -> ') + '. The long arrow on the right shows the direction.' };
    } else if (w >= 0) {
      msg = { vi: 'Chỗ thứ ' + (w + 1) + ' chưa đúng: ' + STATIONS[list[w]].name.vi + ' không nằm ở đó. Chất này vừa ở đâu, giờ cần tới đâu?',
        en: 'Place ' + (w + 1) + ' is wrong: ' + STATIONS[list[w]].name.en + ' does not go there. Where was the substance just now, and where must it go next?' };
    } else if (list.length) {
      msg = { vi: 'Đã đúng ' + list.length + ' chặng.', en: list.length + (list.length === 1 ? ' stop is' : ' stops are') + ' right.' };
    } else {
      msg = { vi: 'Bấm cơ quan đầu tiên mà chất này đi qua.', en: 'Tap the first place this substance passes.' };
    }
    return { n: list.length, wrongAt: w, complete: done, message: msg };
  }
  /* the ladder: one box per stop, centred in the frame */
  function slotPos(id, i) {
    var t = BY_ID[id];
    if (!t || i < 0 || i >= t.steps.length) return null;
    var top = TOP + Math.max(0, (USABLE - t.steps.length * PITCH) / 2);
    return { x: BOX_X, y: top + i * PITCH, w: BOX_W, h: 64 };
  }
  /** first and last box centre: the long direction arrow spans them */
  function span(id) {
    var t = BY_ID[id];
    if (!t) return null;
    return { y0: slotPos(id, 0).y, y1: slotPos(id, t.steps.length - 1).y };
  }

  var model = { trackIds: trackIds, track: track, station: station, palette: palette, place: place, wrongAt: wrongAt,
    complete: complete, status: status, arrows: arrows, direction: direction, exitOf: exitOf, slotPos: slotPos, span: span };

  /* ---------- the widget ---------- */
  var T = KL.svg.t, arrow = KL.svg.arrow;
  function chip(p, sid, state) {
    var s = STATIONS[sid];
    return '<rect x="' + (p.x - p.w / 2) + '" y="' + (p.y - p.h / 2) + '" width="' + p.w + '" height="' + p.h + '" rx="18" fill="' +
      (state === 'bad' ? '#fee2e2' : '#e2e8f0') + '" stroke="' + (state === 'bad' ? RED : '#94a3b8') + '" stroke-width="' + (state === 'bad' ? 4 : 2.5) + '"/>' +
      T(p.x, p.y - 8, s.name.vi, s.name.en, { size: 30, weight: 800, fill: state === 'bad' ? RED : INK });
  }
  /* the arrow from one box down to the next, with what happens on that leg written beside it.
   * A leg that ends on a wrong tap is red and carries no words (the words of the right leg would give the answer away). */
  function leg(a, b, color, label, bad) {
    var c = bad ? RED : color;
    return arrow(a.x, a.y + a.h / 2 + 2, b.x, b.y - b.h / 2 - 2, c, 8) +
      (bad ? '' : T(LEG_X, (a.y + b.y) / 2 + 6, label.vi, label.en, { size: 30, weight: 700, fill: c, anchor: 'start' }));
  }

  function journey(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, S = KL.svg;
    var st = { track: 'oxygen', picked: [] };
    KL.ui.addStyle('b7-animal-exchange', '.bax-lab .kl-svg{max-width:560px;display:block;margin:0 auto}' +
      '.bax-lab .wk-seg button,.bax-picks .wk-btn{min-height:46px}' +
      '.bax-picks{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.5rem}');
    var wrap = h('div.bax-lab');
    var svg = S.create(W, H, { alt: { vi: 'Thang các cơ quan trong cơ thể: mỗi ô là một cơ quan, mũi tên chỉ xuống ô kế tiếp theo chiều chất đi.',
      en: 'A ladder of organs in the body: each box is one organ, and an arrow points down to the next box the substance reaches.' } });
    var gG = S.el('g');
    svg.appendChild(gG);
    var picksBox = h('div.bax-picks', { 'data-role': 'picks' });
    var trackBox = h('div.wk-seg', { role: 'group', 'data-role': 'tracks' });
    var val = h('span.wk-value', { 'data-role': 'progress' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var title = h('div.wk-value', { 'data-role': 'lane-title' });

    function say(node, b) { ui.clear(node).appendChild(bi(b)); }

    function lane(t) {
      var s = model.status(t.id, st.picked), out = '', i, p;
      out += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="20" fill="#f8fafc"/>';
      /* ghost boxes: how many stops this lane has */
      for (i = 0; i < t.steps.length; i++) {
        p = model.slotPos(t.id, i);
        out += '<rect x="' + (p.x - p.w / 2) + '" y="' + (p.y - p.h / 2) + '" width="' + p.w + '" height="' + p.h +
          '" rx="18" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="9 8"/>' +
          T(p.x, p.y + 10, String(i + 1), String(i + 1), { size: 30, weight: 800, fill: '#cbd5e1' });
      }
      var shown = Math.min(st.picked.length, t.steps.length);
      var upto = s.wrongAt < 0 ? shown : s.wrongAt + 1;
      for (i = 0; i < upto; i++) {
        p = model.slotPos(t.id, i);
        out += chip(p, st.picked[i], i === s.wrongAt ? 'bad' : 'ok');
      }
      for (i = 0; i + 1 < upto; i++) {
        out += leg(model.slotPos(t.id, i), model.slotPos(t.id, i + 1), t.color, t.legs[i], s.wrongAt >= 0 && i + 1 === s.wrongAt);
      }
      /* one long arrow down the right: the whole direction, shown once the lane is built correctly
       * (its meaning is said in the HTML message, so no word is drawn next to it) */
      if (s.complete) {
        var sp = model.span(t.id);
        out += arrow(LONG_X, sp.y0 - 34, LONG_X, sp.y1 + 34, t.color, 7);
      }
      return out;
    }

    function drawTracks() {
      ui.clear(trackBox);
      model.trackIds().forEach(function (id) {
        var t = model.track(id);
        trackBox.appendChild(h('button', { type: 'button', 'aria-pressed': st.track === id ? 'true' : 'false', 'data-track': id,
          onclick: function () { if (st.track === id) return; st.track = id; st.picked = []; update(); } }, bi(t.name)));
      });
    }
    function drawPicks() {
      var t = model.track(st.track);
      ui.clear(picksBox);
      model.palette(t.id).forEach(function (sid) {
        var used = st.picked.indexOf(sid) >= 0;
        picksBox.appendChild(h('button.wk-btn', { type: 'button', 'data-station': sid, disabled: used,
          style: used ? 'opacity:.4' : '', onclick: function () {
            st.picked = model.place(t.id, st.picked, sid);
            if (model.complete(t.id, st.picked)) ctx.done(t.id);
            update();
          } }, bi(STATIONS[sid].name)));
      });
      picksBox.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'undo', onclick: function () {
        st.picked = st.picked.slice(0, -1); update();
      } }, bi({ vi: 'Bỏ bước cuối', en: 'Undo last' })));
      picksBox.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () {
        st.picked = []; update();
      } }, bi({ vi: 'Làm lại', en: 'Start again' })));
    }
    function update() {
      var t = model.track(st.track), s = model.status(t.id, st.picked);
      gG.innerHTML = lane(t);
      say(title, { vi: t.name.vi + ' · ' + t.cargo.vi, en: t.name.en + ' · ' + t.cargo.en });
      say(msg, s.message);
      say(val, { vi: 'Chặng ' + Math.min(s.n, t.steps.length) + '/' + t.steps.length + (s.wrongAt < 0 ? '' : ' · có chỗ sai'),
        en: 'Stop ' + Math.min(s.n, t.steps.length) + '/' + t.steps.length + (s.wrongAt < 0 ? '' : ' · one is wrong') });
      drawPicks();
    }
    drawTracks();
    update();
    wrap.appendChild(title);
    wrap.appendChild(svg);
    wrap.appendChild(h('div.wk-readout', null, [bi({ vi: 'Tiến độ', en: 'Progress' }, 'span', 'wk-label'), val]));
    wrap.appendChild(msg);
    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Chọn đường đi', en: 'Pick a journey' }, 'div', 'wk-label'), trackBox]));
    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Bấm các cơ quan theo thứ tự chất đi qua', en: 'Tap the organs in the order the substance passes them' }, 'div', 'wk-label'), picksBox]));
    host.appendChild(wrap);
    return { destroy: function () { ui.clear(host); } };
  }
  journey.model = model;
  journey.TRACKS = TRACKS;
  journey.STATIONS = STATIONS;

  KL.registerWidget('b7-animal-exchange/journey', journey);
})(typeof window !== 'undefined' ? window : globalThis);

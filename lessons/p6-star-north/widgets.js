/* p6-star-north/north-star-lab — part 1: how many fists high is Polaris in this city? Part 2: watch the ladle for two hours, then say where it will be.
 * Pure model (no DOM): fistsForLat(lat), check(task, value), starPositions(cx, cy, hours, start), targetOf(night).
 * Only the first guess of a city or a night counts. A miss opens again after a new one is right.
 * Places of the stars: https://en.wikipedia.org/wiki/List_of_stars_in_Ursa_Major ; the sky turns 15 degrees an hour. Nights are
 * about 21 March, 21 April and 21 May (star time 8, 10 and 12 h at 20:00), drawn for latitude 21 (opened 2026-12-25).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  /* The seven stars of the Big Dipper: [right ascension in hours, distance from the pole of the sky in degrees].
   * Merak gets the right ascension of Dubhe (11.06 instead of 11.03 h), less than half a degree away. */
  var LADLE = [[11.06, 28.25], [11.06, 33.62], [11.9, 36.31], [12.26, 32.97], [12.9, 34.04], [13.4, 35.07], [13.79, 40.69]];
  function r2(v) { return Math.round(v * 100) / 100; }
  /* The sky seen facing north: Polaris at cx, cy, k px for a degree, t = star time in hours. Stars turn anticlockwise, 15 degrees an hour. */
  function starsAt(cx, cy, k, t) { return LADLE.map(function (s) { var a = (t - s[0]) * Math.PI / 12; return { x: r2(cx - s[1] * k * Math.sin(a)), y: r2(cy - s[1] * k * Math.cos(a)) }; }); }
  /* Lines from Dubhe round the bowl and along the handle. */
  function ladle(p, r, plain) {
    var d = [0, 1, 2, 3, 0].map(function (i, n) { return (n ? 'L ' : 'M ') + p[i].x + ' ' + p[i].y; }).join(' ') + ' M ' + [3, 4, 5, 6].map(function (i) { return p[i].x + ' ' + p[i].y; }).join(' L ');
    return curve(d, '#7dd3fc', 2.5) + p.map(function (s, i) { var c = i < 2 && !plain; return '<circle' + (i < 2 ? ' data-star="' + ['dubhe', 'merak'][i] + '"' : '') + ' cx="' + s.x + '" cy="' + s.y + '" r="' + (c ? r + 1.5 : r) + '" fill="' + (c ? '#fde047' : '#ffffff') + '"/>'; }).join('');
  }
  function polaris(x, y, r) { return '<circle data-star="polaris" cx="' + r2(x) + '" cy="' + r2(y) + '" r="' + (r || 6) + '" fill="#facc15" stroke="#ffffff" stroke-width="1.5"/>'; }
  function night(x, y, w, h) { return box(x, y, w, h, '#1e3a5f', null, 10); }
  function rayTo(x, y, a, len) { return [r1(x + len * Math.cos(a * Math.PI / 180)), r1(y - len * Math.sin(a * Math.PI / 180))]; }
  function ray(x, y, a, len, col, w) { var p = rayTo(x, y, a, len); return seg(x, y, p[0], p[1], col, w || 2.5); }
  /* A child in profile looking right; the eye is at x, y. */
  function watcher(x, y, k) { return dot(x - 7 * k, y + 1 * k, 13 * k, '#fcd9b6', LINE, 2) + blob('M ' + r1(x - 20 * k) + ' ' + r1(y + 1 * k) + ' Q ' + r1(x - 20 * k) + ' ' + r1(y - 16 * k) + ' ' + r1(x - 4 * k) + ' ' + r1(y - 14 * k) + ' Q ' + r1(x - 10 * k) + ' ' + r1(y - 4 * k) + ' ' + r1(x - 20 * k) + ' ' + r1(y + 1 * k) + ' Z', '#334155') + box(x - 19 * k, y + 14 * k, 24 * k, 34 * k, '#60a5fa', LINE, 5) + dot(x, y, 2 * k, INK); }
  /* A fist that fills the view between the angles a and b, seen from x, y at distance d. */
  function fist(x, y, a, b, d, col) {
    var w = Math.min(30, d * 0.24), p = rayTo(x, y, a, d), q2 = rayTo(x, y, b, d), u = rayTo(x, y, b, d + w), v = rayTo(x, y, a, d + w), s, i;
    s = blob('M ' + p.join(' ') + ' L ' + v.join(' ') + ' L ' + u.join(' ') + ' L ' + q2.join(' ') + ' Z', col || '#fed7aa', RUST, 2);
    for (i = 1; i < 4; i++) { var m = a + (b - a) * i / 4, e = rayTo(x, y, m, d + w * 0.25), f = rayTo(x, y, m, d + w * 0.8); s += seg(e[0], e[1], f[0], f[1], RUST, 1.6); }
    return s;
  }
  function goldStar(x, y, r) { var d = '', i, a, l; for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; l = i % 2 ? r * 0.45 : r; d += (i ? ' L ' : 'M ') + r1(x + l * Math.cos(a)) + ' ' + r1(y + l * Math.sin(a)); } return blob(d + ' Z', '#facc15', '#a16207', 1.5); }
  var CITIES = {
    hanoi: { lat: 21, name: { vi: 'Hà Nội', en: 'Ha Noi' } },
    shanghai: { lat: 31, name: { vi: 'Thượng Hải', en: 'Shanghai' } },
    hcm: { lat: 11, name: { vi: 'TP.HCM', en: 'Ho Chi Minh City' } },
    london: { lat: 52, name: { vi: 'Luân Đôn', en: 'London' } },
    seoul: { lat: 38, name: { vi: 'Seoul', en: 'Seoul' } }
  };
  var CITY_IDS = Object.keys(CITIES), HOURS = 8, FREE = 2, LAT = 21, K = 3.5, CX = 200, CY = 160;
  /* start: star time at 20:00; after: hours to the question; spots: angle of each numbered place, anticlockwise from straight up. */
  var NIGHTS = {
    march: { start: 8, after: 6, name: { vi: 'Đêm tháng 3', en: 'A night in March' }, spots: [105, 70, 37] },
    april: { start: 10, after: 5, name: { vi: 'Đêm tháng 4', en: 'A night in April' }, spots: [52, -60, -98] },
    may: { start: 12, after: 4, name: { vi: 'Đêm tháng 5', en: 'A night in May' }, spots: [105, 67, -60] }
  };
  var NIGHT_IDS = Object.keys(NIGHTS), BOWL = 11.57, REACH = 32.5;

  function fistsForLat(lat) { return Math.round(lat / 10); }
  /* Middle of the bowl in degrees, anticlockwise from straight up. */
  function bowlAngle(night, hours) { return (NIGHTS[night].start + hours - BOWL) * 15; }
  function targetOf(night) {
    var a = bowlAngle(night, NIGHTS[night].after), best = 0;
    NIGHTS[night].spots.forEach(function (s, i, all) { if (Math.abs(s - a) < Math.abs(all[best] - a)) best = i; });
    return best + 1;
  }
  function starPositions(cx, cy, hours, start) { return starsAt(cx, cy, K, (start === undefined ? 8 : start) + hours); }
  function check(task, value) {
    if (task === 'predict-fists' || task === 'right-nights') return value >= 2;
    if (task === 'rotate-sky') return value >= 4;
    return false;
  }
  function clock(hours) { return ('0' + (20 + hours) % 24).slice(-2) + ':00'; }

  function citySvg(id, shown) {
    var lat = CITIES[id].lat, x = 56, y = 196, s = seg(14, 226, 386, 226, '#4d7c0f', 4) + ray(x, y, 0, 230, '#94a3b8', 2) + watcher(x, y, 0.62), e = rayTo(x, y, lat, 180), i;
    if (shown) {
      s += ray(x, y, lat, 165, BLUE);
      for (i = 0; i < fistsForLat(lat); i++) s += fist(x, y, i * 10, i * 10 + 10, 100, i % 2 ? '#fdba74' : '#fed7aa');
      s += goldStar(e[0], e[1], 12);
    }
    return svgWrap(236, s + T(310, 40, 'Vĩ độ ' + lat + '°', 'Latitude ' + lat + '°') + T(310, 98, shown ? 'Sao cao ' + lat + '°' : 'Sao cao: ?', shown ? 'Star: ' + lat + '°' : 'Star: ?', { fill: RED }));
  }
  function skySvg(id, hours, shown) {
    var p = starPositions(CX, CY, hours, NIGHTS[id].start), good = targetOf(id), s = night(8, 8, 384, 240) + box(8, CY + LAT * K, 384, 248 - CY - LAT * K, '#365314');
    NIGHTS[id].spots.forEach(function (a, i) {
      var r = a * Math.PI / 180, x = r1(CX - REACH * K * Math.sin(r)), y = r1(CY - REACH * K * Math.cos(r)), ok = shown && i + 1 === good;
      s += '<circle data-spot="' + (i + 1) + '" cx="' + x + '" cy="' + y + '" r="19" fill="' + (ok ? '#166534' : '#334155') + '" stroke="' + (ok ? '#86efac' : '#cbd5e1') + '" stroke-width="2.5"/>' + T(x, y + 8, String(i + 1), null, { fill: '#ffffff' });
    });
    return svgWrap(256, s + ladle(p, 3.4) + polaris(CX, CY, 6));
  }

  /* First predictions only. rec[key]: 'right', 'missed' (closed) or nothing (open).
   * A right answer on an open case opens the missed ones again. When everything left has been missed, all of it opens
   * again, except the case just seen (if there is another one), so a pupil is never stuck. */
  function createTrack(keys) {
    var rec = {};
    return {
      state: function (k) { return rec[k] || 'open'; },
      answer: function (k, ok) {
        if (rec[k]) return 'closed';
        rec[k] = ok ? 'right' : 'missed';
        var left = keys.filter(function (x) { return rec[x] !== 'right'; });
        if (ok) { left.forEach(function (x) { delete rec[x]; }); return 'right'; }
        if (!left.every(function (x) { return rec[x]; })) return 'missed';
        left.forEach(function (x) { if (x !== k || left.length === 1) delete rec[x]; });
        return 'reopened';
      }
    };
  }
  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-sn-lab',
      '.p6sn-wrap{display:flex;flex-direction:column;gap:.5rem}.p6sn-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.p6sn-wrap .wk-seg button{min-height:44px;min-width:44px}.p6sn-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}' +
      '.p6sn-wrap .wk-range{min-height:44px}.p6sn-part{font-weight:800;margin-top:.4rem}');

    /* One part of the game: a row of cases, a picture, a row of answers, a message. */
    function part(o) {
      var track = createTrack(o.ids), me = { cur: o.ids[0], right: 0 }, chosen = null, cases = {}, marks = {}, answers = {};
      var pic = h('div.p6sn-svg', { 'data-role': o.name + '-picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': o.name + '-msg' }), caseRow = h('div.wk-seg'), ansRow = h('div.wk-seg');
      me.pic = pic; me.caseRow = caseRow; me.ansRow = ansRow; me.msg = msg;
      me.say = function (vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); };
      me.shown = function () { return track.state(me.cur) !== 'open' || chosen !== null; };
      me.good = function () { return track.state(me.cur) === 'right'; };
      me.draw = function () {
        pic.innerHTML = o.draw(me.cur, me.shown());
        o.ids.forEach(function (k) { var st = track.state(k); cases[k].setAttribute('aria-pressed', String(k === me.cur)); marks[k].textContent = st === 'right' ? ' ✓' : st === 'missed' ? ' ✗' : ''; });
        o.keys.forEach(function (k) { answers[k].setAttribute('aria-pressed', String(k === chosen)); });
      };
      function select(k) {
        var st = track.state(k); me.cur = k; chosen = null; if (o.reset) o.reset(k); me.draw();
        if (st === 'missed') me.say('Con đã xem kết quả này. Con đoán đúng một ' + o.thing.vi + ' mới, rồi nó mở lại.', 'You have seen this result. Get a new ' + o.thing.en + ' right, then this one opens again.');
        else if (st === 'right') me.say('Con đã đoán đúng ở đây rồi. Con thử ' + o.thing.vi + ' khác nhé.', 'You already got this one right. Try another ' + o.thing.en + '.');
        else me.say(o.ask(k).vi, o.ask(k).en);
      }
      function guess(k) {
        var ok, out, note;
        if (me.shown()) return me.say('Kết quả đã hiện nên lần này không tính. Con chọn ' + o.thing.vi + ' khác nhé.', 'The result is already shown, so this does not count. Pick another ' + o.thing.en + '.');
        ok = k === o.answer(me.cur); note = o.note(me.cur); chosen = k; out = track.answer(me.cur, ok);
        if (ok) { me.right++; me.say('Đúng ngay lần đầu! ' + note.vi, 'Right the first time! ' + note.en); }
        else if (out === 'missed') me.say('Chưa khớp. ' + note.vi + ' Con đoán đúng một ' + o.thing.vi + ' mới, rồi chỗ này mở lại.', 'Not a match. ' + note.en + ' Get a new ' + o.thing.en + ' right, then this one opens again.');
        else me.say('Chưa khớp. ' + note.vi + ' Những ' + o.thing.vi + ' chưa đúng đã mở lại.', 'Not a match. ' + note.en + ' Each ' + o.thing.en + ' you missed is open again.');
        if (o.after) o.after(ok); me.draw();
      }
      o.ids.forEach(function (k) {
        var at = { type: 'button', onclick: function () { select(k); } }; at['data-' + o.attr] = k;
        marks[k] = h('span', { 'aria-hidden': 'true' }); cases[k] = h('button', at, [bi(o.title(k)), marks[k]]); caseRow.appendChild(cases[k]);
      });
      o.keys.forEach(function (k) {
        var at = { type: 'button', onclick: function () { guess(k); } }; at['data-' + o.pred] = String(k);
        answers[k] = h('button', at, bi(o.label(k))); ansRow.appendChild(answers[k]);
      });
      me.select = select; return me;
    }

    var fists = part({
      name: 'fists', ids: CITY_IDS, keys: [1, 2, 3, 4, 5], attr: 'city', pred: 'pred-fists', thing: { vi: 'thành phố', en: 'city' },
      title: function (k) { return CITIES[k].name; }, draw: citySvg,
      label: function (k) { return { vi: k + ' nắm tay', en: k === 1 ? '1 fist' : k + ' fists' }; },
      answer: function (k) { return fistsForLat(CITIES[k].lat); },
      ask: function () { return { vi: 'Con đọc vĩ độ trong hình, rồi đoán số nắm tay gần đúng nhất.', en: 'Read the latitude in the picture, then guess the nearest number of fists.' }; },
      note: function (k) { var c = CITIES[k], n = fistsForLat(c.lat); return { vi: 'Sao cao ' + c.lat + '°, gần ' + n + ' nắm tay.', en: 'The star is ' + c.lat + '° high, close to ' + n + (n === 1 ? ' fist.' : ' fists.') }; },
      after: function () { if (check('predict-fists', fists.right)) ctx.done('predict-fists'); }
    });

    var hours = 0, slider, timeText = h('div.wk-value', { 'data-role': 'time' });
    var sky = part({
      name: 'sky', ids: NIGHT_IDS, keys: [1, 2, 3], attr: 'night', pred: 'pred-spot', thing: { vi: 'đêm', en: 'night' },
      title: function (k) { return NIGHTS[k].name; }, draw: function (k, shown) { return skySvg(k, hours, shown); },
      label: function (k) { return { vi: 'Chỗ ' + k, en: 'Place ' + k }; }, answer: targetOf,
      ask: function (k) { var t = clock(NIGHTS[k].after); return { vi: 'Con kéo thanh giờ tới 22:00 để xem cái gáo quay. Rồi con đoán: lúc ' + t + ' thân gáo ở chỗ nào?', en: 'Slide to 22:00 and watch the ladle turn. Then guess: where is the bowl at ' + t + '?' }; },
      note: function (k) { var t = clock(NIGHTS[k].after); return { vi: 'Con kéo thanh giờ tới ' + t + ' để kiểm tra.', en: 'Slide to ' + t + ' to check.' }; },
      reset: function (k) { hours = 0; if (slider) setSlider(); }, after: function () { setSlider(); }
    });
    slider = h('input.wk-range', { type: 'range', min: 0, max: FREE, step: 1, value: 0, 'data-role': 'night-hours', 'aria-label': KL.i18n.plain({ vi: 'Giờ trong đêm', en: 'Time of night' }), oninput: slide });
    function setSlider() {
      var t = clock(hours);
      slider.setAttribute('max', String(sky.shown() ? HOURS : FREE)); slider.value = String(hours); slider.setAttribute('aria-valuetext', t);
      ui.clear(timeText).appendChild(bi({ vi: 'Bây giờ là ' + t, en: 'It is ' + t }));
    }
    function slide() {
      hours = Math.max(0, Math.min(sky.shown() ? HOURS : FREE, Number(slider.value) || 0)); setSlider(); sky.draw();
      if (sky.good() && check('right-nights', sky.right) && check('rotate-sky', hours)) {
        ctx.done('rotate-sky'); sky.say('Khớp rồi! Cái gáo quay quanh sao Bắc Cực, mỗi giờ một đoạn đều nhau.', 'It fits! The ladle turns round Polaris by the same step every hour.');
      }
    }

    host.appendChild(h('div.p6sn-wrap', null, [
      h('div.p6sn-part', null, bi({ vi: 'Phần 1. Sao Bắc Cực cao mấy nắm tay?', en: 'Part 1. How many fists high is Polaris?' })), fists.caseRow, fists.pic, fists.ansRow, fists.msg,
      h('div.p6sn-part', null, bi({ vi: 'Phần 2. Cái gáo quay đi đâu? (nhìn về hướng bắc từ Hà Nội)', en: 'Part 2. Where does the ladle go? (facing north in Ha Noi)' })), sky.caseRow, sky.pic, timeText, slider, sky.ansRow, sky.msg]));
    fists.select(CITY_IDS[0]); sky.select(NIGHT_IDS[0]);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { CITIES: CITIES, NIGHTS: NIGHTS, fistsForLat: fistsForLat, bowlAngle: bowlAngle, targetOf: targetOf, starPositions: starPositions, check: check, clock: clock, citySvg: citySvg, skySvg: skySvg, createTrack: createTrack };
  KL.registerWidget('p6-star-north/north-star-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

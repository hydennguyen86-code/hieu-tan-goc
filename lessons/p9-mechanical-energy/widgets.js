/* [Opus] p9-mechanical-energy widgets.
 * "p9-mechanical-energy/slide": guess first, then the child slides down and the bars appear. Four games, one for each task:
 *   bottom   (No friction)   one child: how much Wt (PE), Wd (KE) or W at a marked point?
 *   mass     (Two children)  same or different mass and height: compare speed and Wd at the bottom
 *   double   (Pick a height) which height gives this many times the speed, or the Wd?
 *   friction (With friction) which part became heat?
 * Only the first guess of a question counts; a miss locks it until a NEW one is right.
 * Physics (g = 10 N/kg, ground = zero level of potential energy):
 *   Wt = P.h = 10.m.h        Wd = 1/2.m.v^2        W = Wd + Wt
 *   no friction:   W stays m.g.h0, so Wd = m.g.(h0 - h) and v = sqrt(2.g.(h0 - h))  (v does not depend on m)
 *   with friction: the slide is a straight slope whose run is 1,25 x its height; with a friction coefficient of 0,2 the heat is
 *                  0,2 x m.g x run = 0,25 x m.g x (h0 - h). So a quarter of every joule of PE lost becomes heat (invented slide).
 *                  Wd = 0,75.m.g.(h0 - h), v = sqrt(1,5.g.(h0 - h)); Wd + Wt + heat = m.g.h0 always.
 * Slides and bars are drawn to scale; the child slides in real time (a = g.sin of the slope, less friction).
 * Pure model: KL.widgets['p9-mechanical-energy/slide'].model (no DOM, unit-tested). Numbers are rounded to 2 decimals.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var G = 10;            // N per kg
  var LOSS = 0.25;       // share of the lost PE that friction turns into heat (mu = 0,2 on a slope with run = 1,25 x height)
  var RUN = 1.25;        // horizontal run of the slide per metre of height
  var MASSES = [20, 30, 40], HEIGHTS = [1, 2, 3, 4], STEPS = 4;
  var PX_PER_M = 40, PX_PER_J = 0.2;

  function round2(x) { return Math.round(x * 100 + (x >= 0 ? 1e-9 : -1e-9)) / 100; }

  var model = {
    G: G, LOSS: LOSS, RUN: RUN, MASSES: MASSES, HEIGHTS: HEIGHTS, STEPS: STEPS, PX_PER_M: PX_PER_M, PX_PER_J: PX_PER_J,
    round2: round2,
    /** Kinetic energy in J: Wd = 1/2 . m . v^2 (m in kg, v in m/s). */
    kinetic: function (m, v) { return round2(0.5 * m * v * v); },
    /** Gravitational potential energy in J, ground = zero level: Wt = P.h = 10.m.h (g = 10 N/kg). */
    potential: function (m, h) { return round2(G * m * h); },
    /** Weight P = 10.m in N. */
    weight: function (m) { return round2(G * m); },
    /** Speed (m/s) after going down from height h0 to h, starting at rest. friction: false (default) = no friction. */
    speedAt: function (h0, h, friction) {
      var drop = Math.max(0, h0 - Math.max(0, h));
      return round2(Math.sqrt(2 * G * drop * (friction ? 1 - LOSS : 1)));
    },
    /** Height (m) after `step` of the STEPS equal steps down from h0. */
    heightAt: function (h0, step) { var k = Math.max(0, Math.min(STEPS, step)); return round2(h0 * (STEPS - k) / STEPS); },
    /** Energies (J) of mass m at height h after starting at rest at h0: { wt, wd, w, heat, v }. w = wt + wd; w + heat = m.g.h0. */
    state: function (m, h0, h, friction) {
      h = Math.max(0, Math.min(h0, h));
      var w0 = G * m * h0, wt = G * m * h, lost = w0 - wt, heat = friction ? LOSS * lost : 0, wd = lost - heat;
      return { wt: round2(wt), wd: round2(wd), w: round2(wt + wd), heat: round2(heat), v: model.speedAt(h0, h, friction) };
    },
    /** Number text with at most 2 decimals: Vietnamese decimal comma, English point; from 5 digits on groups of 3 (VI space, EN comma). */
    num: function (x, lang) {
      var s = String(round2(x)), neg = s.charAt(0) === '-', parts = s.replace('-', '').split('.'), int = parts[0];
      if (int.length >= 5) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : ' ');
      return (neg ? '-' : '') + (parts.length > 1 ? int + (lang === 'en' ? '.' : ',') + parts[1] : int);
    }
  };

  function q(vi, en) { return { vi: vi, en: en }; }
  function nv(x) { return model.num(x, 'vi'); }
  function ne(x) { return model.num(x, 'en'); }

  /** First tries of a group of questions. A miss locks the question until a NEW one is right the first time;
   *  when every question left is locked, all of them open again. */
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

  /* One child: m (kg), h0 (m) at the top, h (m) at the flag; ask = what to find; options in J. */
  function start(c) { return q('Bạn nhỏ ' + c.m + ' kg ngồi yên ở đỉnh cầu cao ' + c.h0 + ' m. ', 'A ' + c.m + ' kg child sits still at the top of a ' + c.h0 + ' m slide. '); }
  var FREE = [
    { id: 'b1', m: 20, h0: 4, h: 1, ask: 'wd', options: [200, 800, 600, 400], answer: 2,
      text: q('Ở đỉnh Wt = 800 J. Tới lá cờ, Wt chỉ còn 200 J. Lúc đó Wđ bằng bao nhiêu?', 'At the top PE = 800 J. At the flag PE is down to 200 J. How much is KE there?'),
      why: q('Wt bớt 600 J thì Wđ thêm đúng 600 J.', 'PE lost 600 J, so KE gained exactly 600 J.') },
    { id: 'b2', m: 30, h0: 3, h: 2, ask: 'wd', options: [300, 600, 900, 1500], answer: 0,
      text: q('Ở đỉnh Wt = 900 J. Tới lá cờ ở độ cao 2 m, Wđ bằng bao nhiêu?', 'At the top PE = 900 J. How much is KE at the flag, 2 m up?'),
      why: q('Ở 2 m, Wt còn 600 J. Phần 300 J đã giảm đổi thành Wđ.', 'At 2 m, PE is still 600 J. The 300 J it lost became KE.') },
    { id: 'b3', m: 40, h0: 2, h: 0, ask: 'w', options: [0, 400, 1600, 800], answer: 3,
      text: q('Ở đỉnh Wt = 800 J. Xuống tới chân cầu, tổng W = Wđ + Wt bằng bao nhiêu?', 'At the top PE = 800 J. At the bottom, how much is the total W = KE + PE?'),
      why: q('Ở chân cầu Wt = 0, nhưng Wđ đã lên tới 800 J. Tổng vẫn như ở đỉnh.', 'At the bottom PE = 0, but KE has reached 800 J. The total is the same as at the top.') },
    { id: 'b4', m: 20, h0: 3, h: 1, ask: 'wt', options: [400, 200, 600, 1000], answer: 1,
      text: q('Ở đỉnh Wt = 600 J. Tới lá cờ, Wđ = 400 J. Lúc đó Wt còn bao nhiêu?', 'At the top PE = 600 J. At the flag KE = 400 J. How much PE is left?'),
      why: q('Tổng luôn là 600 J. Wđ chiếm 400 J nên Wt còn 200 J.', 'The total is always 600 J. KE takes 400 J, so 200 J of PE is left.') }
  ];
  var ROUGH = [
    { id: 'f1', m: 20, h0: 4, h: 0, ask: 'heat', options: [200, 600, 800, 1400], answer: 0,
      text: q('Ở đỉnh Wt = 800 J. Tới chân cầu, Wđ chỉ có 600 J. Bao nhiêu jun đã thành nhiệt?', 'At the top PE = 800 J. At the bottom KE is only 600 J. How many joules became heat?'),
      why: q('Còn thiếu 200 J so với lúc ở đỉnh. Ma sát đã đổi phần đó thành nhiệt.', 'Compared with the top, 200 J is missing. Friction turned it into heat.') },
    { id: 'f2', m: 40, h0: 3, h: 0, ask: 'wd', options: [300, 1200, 900, 1500], answer: 2,
      text: q('Ở đỉnh Wt = 1200 J. Trên đường xuống, 300 J thành nhiệt. Wđ ở chân cầu bằng bao nhiêu?', 'At the top PE = 1200 J. On the way down 300 J becomes heat. How much is KE at the bottom?'),
      why: q('Trong 1200 J, 300 J đã thành nhiệt nên Wđ chỉ còn 900 J.', 'Out of 1200 J, 300 J became heat, so KE is only 900 J.') },
    { id: 'f3', m: 40, h0: 4, h: 1, ask: 'heat', options: [700, 300, 1200, 400], answer: 1,
      text: q('Ở đỉnh Wt = 1600 J. Tới lá cờ, Wt còn 400 J và Wđ = 900 J. Bao nhiêu jun đã thành nhiệt?', 'At the top PE = 1600 J. At the flag PE = 400 J and KE = 900 J. How many joules became heat?'),
      why: q('Wt và Wđ cộng lại là 1300 J, thiếu 300 J so với lúc ở đỉnh.', 'PE and KE add up to 1300 J, which is 300 J less than at the top.') },
    { id: 'f4', m: 30, h0: 1, h: 0, ask: 'top', options: [225, 75, 375, 300], answer: 3,
      text: q('Tới chân cầu, Wđ = 225 J và có 75 J đã thành nhiệt. Lúc ở đỉnh, Wt bằng bao nhiêu?', 'At the bottom KE = 225 J, and 75 J has become heat. How much was PE at the top?'),
      why: q('Cả hai phần đều lấy từ thế năng ở đỉnh, nên cộng lại được 300 J.', 'Both parts came from the PE at the top, so together they make 300 J.') }
  ];
  var WORDS = {
    sameMore: q('Cùng tốc độ, Wđ lớn hơn', 'Same speed, more KE'), sameLess: q('Cùng tốc độ, Wđ nhỏ hơn', 'Same speed, less KE'),
    fastSame: q('Nhanh hơn, Wđ bằng nhau', 'Faster, same KE'), fastMore: q('Nhanh hơn, Wđ lớn hơn', 'Faster, more KE')
  };
  /* Two children, no friction: a and b = { m, h0 }. */
  var PAIRS = [
    { id: 'm1', a: { m: 20, h0: 3 }, b: { m: 40, h0: 3 }, options: ['sameLess', 'sameMore', 'fastMore', 'fastSame'], answer: 1,
      why: q('Cùng độ cao thì cùng tốc độ. Bạn 2 nặng gấp đôi nên Wđ gấp đôi.', 'Same height, same speed. Child 2 is twice as heavy, so KE is twice as big.') },
    { id: 'm2', a: { m: 40, h0: 1 }, b: { m: 20, h0: 2 }, options: ['sameMore', 'fastMore', 'sameLess', 'fastSame'], answer: 3,
      why: q('Hai bạn có Wt ở đỉnh bằng nhau, đều 400 J. Bạn 2 nhẹ hơn nên phải nhanh hơn mới đủ Wđ đó.', 'Both start with the same PE, 400 J. Child 2 is lighter, so it takes more speed to hold that KE.') },
    { id: 'm3', a: { m: 40, h0: 4 }, b: { m: 20, h0: 4 }, options: ['sameLess', 'fastSame', 'sameMore', 'fastMore'], answer: 0,
      why: q('Cùng độ cao thì cùng tốc độ. Bạn 2 nhẹ bằng nửa bạn 1 nên Wđ chỉ bằng một nửa.', 'Same height, same speed. Child 2 has half the mass, so half the KE.') },
    { id: 'm4', a: { m: 30, h0: 2 }, b: { m: 30, h0: 3 }, options: ['fastSame', 'sameMore', 'fastMore', 'sameLess'], answer: 2,
      why: q('Cầu của bạn 2 cao hơn nên có nhiều Wt để đổi thành Wđ hơn. Cùng khối lượng, Wđ lớn hơn thì nhanh hơn.', 'Slide 2 is higher, so there is more PE to turn into KE. With equal mass, more KE means more speed.') }
  ];
  /* Pick a height: a = the slide given, options = heights in m. */
  var PICKS = [
    { id: 'd1', a: { m: 20, h0: 1 }, options: [2, 1.5, 3, 4], answer: 3,
      text: q('Cầu 1 cao 1 m. Cầu 2 phải cao bao nhiêu để tốc độ ở chân cầu gấp đôi?', 'Slide 1 is 1 m high. How high must slide 2 be to double the speed at the bottom?'),
      why: q('Muốn v gấp đôi thì Wđ phải gấp 4, nên cầu phải cao gấp 4.', 'Twice the speed needs 4 times the KE, so the slide must be 4 times as high.') },
    { id: 'd2', a: { m: 20, h0: 1.5 }, options: [3, 4, 2, 2.5], answer: 0,
      text: q('Cầu 1 cao 1,5 m. Cầu 2 phải cao bao nhiêu để động năng ở chân cầu gấp đôi?', 'Slide 1 is 1.5 m high. How high must slide 2 be to double the kinetic energy at the bottom?'),
      why: q('Câu này hỏi Wđ, không hỏi v. Wđ lấy từ Wt nên cao gấp đôi là đủ. Tốc độ chỉ tăng 1,4 lần.', 'This one asks for KE, not speed. KE comes from PE, so twice the height is enough. The speed grows only 1.4 times.') },
    { id: 'd3', a: { m: 20, h0: 2 }, options: [1, 1.5, 0.5, 0.25], answer: 2,
      text: q('Cầu 1 cao 2 m. Cầu 2 phải cao bao nhiêu để tốc độ ở chân cầu chỉ còn một nửa?', 'Slide 1 is 2 m high. How high must slide 2 be to halve the speed at the bottom?'),
      why: q('Tốc độ còn một nửa thì Wđ chỉ còn một phần tư, nên độ cao cũng còn một phần tư.', 'Half the speed means a quarter of the KE, so a quarter of the height.') },
    { id: 'd4', a: { m: 20, h0: 3 }, options: [2, 1, 1.5, 0.5], answer: 1,
      text: q('Cầu 1 cao 3 m. Cầu 2 phải cao bao nhiêu để động năng ở chân cầu chỉ còn một phần ba?', 'Slide 1 is 3 m high. How high must slide 2 be to cut the kinetic energy at the bottom to one third?'),
      why: q('Cùng khối lượng, Wđ ở chân cầu tỉ lệ với độ cao. Cao bằng một phần ba thì Wđ cũng còn một phần ba.', 'With equal mass, KE at the bottom is proportional to the height. A third of the height gives a third of the KE.') }
  ];
  var GAMES = [
    { id: 'free', task: 'bottom', name: q('Không ma sát', 'No friction'), cases: FREE },
    { id: 'pair', task: 'mass', name: q('Hai bạn', 'Two children'), cases: PAIRS },
    { id: 'pick', task: 'double', name: q('Chọn độ cao', 'Pick a height'), cases: PICKS },
    { id: 'rough', task: 'friction', name: q('Có ma sát', 'With friction'), cases: ROUGH }
  ];
  var NEED = 3;
  function ask(g, c) {
    if (g === 0) return join(start(c), c.text);
    if (g === 3) return join(join(start(c), q('Cầu có ma sát. ', 'The slide has friction. ')), c.text);
    if (g === 2) return join(q('Hai bạn cùng nặng 20 kg, bỏ qua ma sát. ', 'Both children weigh 20 kg, no friction. '), c.text);
    return q('Bạn 1 nặng ' + c.a.m + ' kg, cầu cao ' + c.a.h0 + ' m. Bạn 2 nặng ' + c.b.m + ' kg, cầu cao ' + c.b.h0 + ' m. Bỏ qua ma sát. Ở chân cầu, bạn 2 thế nào so với bạn 1?',
      'Child 1: ' + c.a.m + ' kg, ' + c.a.h0 + ' m slide. Child 2: ' + c.b.m + ' kg, ' + c.b.h0 + ' m slide. No friction. At the bottom, how does child 2 compare with child 1?');
  }
  function option(g, o) { return g === 1 ? WORDS[o] : g === 2 ? q(nv(o) + ' m', ne(o) + ' m') : q(o + ' J', o + ' J'); }

  /* ---------- pictures (strings) ---------- */
  var INK = '#1e293b', MUTED = '#64748b', C_WT = '#2563eb', C_WD = '#ea580c', C_HEAT = '#dc2626', C_V = '#15803d';
  function T(x, y, vi, en, anchor, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function rect(x, y, w, hh, fill, extra) { return '<rect x="' + round2(x) + '" y="' + round2(y) + '" width="' + round2(w) + '" height="' + round2(hh) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function line(x1, y1, x2, y2, color, w, extra) { return '<line x1="' + round2(x1) + '" y1="' + round2(y1) + '" x2="' + round2(x2) + '" y2="' + round2(y2) + '" stroke="' + color + '" stroke-width="' + w + '"' + (extra || '') + '/>'; }
  /** Real time (s) to slide from h0 down to h along the slope. */
  function slideTime(h0, h, friction) {
    var len = Math.sqrt(1 + RUN * RUN), a = G / len * (friction ? 1 - LOSS : 1);
    return Math.sqrt(2 * (h0 - h) * len / a);
  }
  /** A child sitting at (x, y); from = [dx, dy] and sec: slides in from there. */
  function child(x, y, m, flat, from, sec) {
    var s = 0.8 + (m - 20) / 20 * 0.2, rot = flat ? 0 : round2(Math.atan2(1, RUN) * 180 / Math.PI);
    var move = sec ? '<animateTransform attributeName="transform" type="translate" values="' + round2(from[0]) + ' ' + round2(from[1]) + ';0 0" calcMode="spline" keyTimes="0;1" keySplines="0.3333 0 0.6667 0.3333" dur="' + sec.toFixed(3) + 's"/>' : '';
    return '<g>' + move + '<g class="child" transform="translate(' + round2(x) + ' ' + round2(y - 4) + ') scale(' + round2(s) + ')">' +
      '<g transform="rotate(' + rot + ')">' + rect(-2, -6, 22, 7, '#1e3a8a', ' rx="3"') + '</g>' + rect(-9, -26, 13, 23, '#7c3aed', ' rx="5"') +
      '<circle cx="-3" cy="-33" r="7.5" fill="#fcd9bd" stroke="#c2410c" stroke-width="1.5"/></g></g>';
  }
  /** Ladder, platform and straight slope: height h0 (m) at px per metre. */
  function chute(xt, gy, h0, px) {
    var top = gy - h0 * px, s = line(xt - 24, gy, xt - 24, top - 8, MUTED, 4) + line(xt - 6, gy, xt - 6, top - 8, MUTED, 4);
    for (var y = gy - 12; y > top + 6; y -= 14) s += line(xt - 24, y, xt - 6, y, MUTED, 3);
    return s + rect(xt - 28, top - 3, 30, 7, '#b45309') +
      '<path class="slope" d="M' + xt + ',' + round2(top) + ' L' + round2(xt + h0 * RUN * px) + ',' + gy + ' L' + round2(xt + h0 * RUN * px + 12) + ',' + gy + '" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linejoin="round"/>';
  }
  function bar(kind, x, y, w, fill, extra) { return '<rect class="ebar ' + kind + '" x="' + round2(x) + '" y="' + y + '" width="' + round2(w) + '" height="24" fill="' + fill + '"' + (extra || '') + '/>'; }
  function blank(x, y, w) { return '<rect class="blank" x="' + x + '" y="' + y + '" width="' + w + '" height="24" rx="4" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="7 5"/>'; }

  /** One child on one slide, three energy rows (games 1 and 4). */
  function drawOne(c, friction, open, moving) {
    var px = 36, gy = 196, xt = 108, r = model.state(c.m, c.h0, c.h, friction), w0 = model.potential(c.m, c.h0), k = 0.18, x0 = 90, i;
    var fx = xt + (c.h0 - c.h) * RUN * px, fy = gy - c.h * px;
    var s = '<rect width="400" height="370" rx="16" fill="#f8fafc"/>' + rect(60, gy, 340, 12, '#d6d3d1') + line(64, gy, 64, gy - 4 * px, INK, 2);
    for (i = 0; i <= 4; i++) s += line(58, gy - i * px, 64, gy - i * px, INK, 2) + (i % 2 ? '' : T(50, gy - i * px + 8, i + ' m', i + ' m', 'end'));
    s += chute(xt, gy, c.h0, px);
    /* the foot of the flag stands on the slide exactly h above the ground; the flag flies above the child's head */
    s += '<g class="flag">' + line(fx, fy, fx, fy - 74, C_HEAT, 3) + '<polygon points="' + round2(fx) + ',' + round2(fy - 74) + ' ' + round2(fx + 20) + ',' + round2(fy - 66) + ' ' + round2(fx) + ',' + round2(fy - 58) + '" fill="' + C_HEAT + '"/></g>';
    s += open ? child(fx, fy, c.m, !c.h, [xt - fx, (c.h - c.h0) * px], moving ? slideTime(c.h0, c.h, friction) : 0) : child(xt, gy - c.h0 * px, c.m, false);
    var y = [220, 268, 316];
    s += T(80, y[0] + 20, 'Wt', 'PE', 'end', C_WT) + T(80, y[1] + 20, 'Wđ', 'KE', 'end', C_WD) + (friction ? T(80, y[2] + 20, 'nhiệt', 'heat', 'end', C_HEAT) : T(80, y[2] + 20, 'W', 'W', 'end'));
    if (!open) return s + y.map(function (v) { return blank(x0, v, 288); }).join('');
    s += bar('wt', x0, y[0], r.wt * k, C_WT) + bar('wd', x0 + r.wt * k, y[1], r.wd * k, C_WD);
    s += friction ? bar('heat', x0 + r.w * k, y[2], r.heat * k, '#fecaca', ' stroke="' + C_HEAT + '" stroke-width="2"') : bar('w-wt', x0, y[2], r.wt * k, C_WT) + bar('w-wd', x0 + r.wt * k, y[2], r.wd * k, C_WD);
    return s + line(x0, 214, x0, 346, INK, 2) + line(x0 + w0 * k, 214, x0 + w0 * k, 346, INK, 2, ' class="top" stroke-dasharray="5 4"');
  }
  /** Two slides side by side, speed and Wd at the bottom (games 2 and 3). b = null: slide 2 not known yet. */
  function drawTwo(a, b, open, moving) {
    var px = 26, gy = 166, xs = [46, 252], kv = 30, ke = 0.165, x0 = 84;
    var s = '<rect width="400" height="394" rx="16" fill="#f8fafc"/>' + rect(0, gy, 400, 10, '#d6d3d1');
    [a, b].forEach(function (p, i) {
      if (!p) { s += T(300, 110, '?', '?') + T(300, gy + 34, '20 kg', '20 kg'); return; }
      var end = xs[i] + p.h0 * RUN * px;
      s += chute(xs[i], gy, p.h0, px) + (open ? child(end, gy, p.m, true, [xs[i] - end, -p.h0 * px], moving ? slideTime(p.h0, 0) : 0) : child(xs[i], gy - p.h0 * px, p.m, false));
      s += T(i ? 300 : 98, gy + 34, p.m + ' kg, ' + nv(p.h0) + ' m', p.m + ' kg, ' + ne(p.h0) + ' m');
    });
    var y = [236, 266, 296, 342], lab = [['v₁', 'v₁'], ['v₂', 'v₂'], ['Wđ₁', 'KE₁'], ['Wđ₂', 'KE₂']];
    lab.forEach(function (l, i) {
      s += T(74, y[i] + 19, l[0], l[1], 'end', i < 2 ? C_V : C_WD);
      if (!open) { s += blank(x0, y[i], 270); return; }
      var p = i % 2 ? b : a, r = model.state(p.m, p.h0, 0, false);
      s += i < 2 ? bar('v', x0, y[i], r.v * kv, C_V) : bar('wd', x0, y[i], r.wd * ke, C_WD);
    });
    return s;
  }
  function second(g, c) { return g === 1 ? c.b : { m: 20, h0: c.options[c.answer] }; }
  function draw(g, c, open, moving) {
    if (g === 0 || g === 3) return drawOne(c, g === 3, open, moving);
    return drawTwo(c.a, g === 1 || open ? second(g, c) : null, open, moving);
  }
  /** The numbers behind the bars, said after the guess. */
  function result(g, c) {
    if (g === 0 || g === 3) return q('', '');
    var a = model.speedAt(c.a.h0, 0), p = second(g, c), b = model.speedAt(p.h0, 0);
    return q(' Tốc độ ở chân cầu: ' + nv(Math.round(a * 10) / 10) + ' m/s và ' + nv(Math.round(b * 10) / 10) + ' m/s.', ' Speeds at the bottom: ' + ne(Math.round(a * 10) / 10) + ' m/s and ' + ne(Math.round(b * 10) / 10) + ' m/s.');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function slide(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, still = KL.svg.reducedMotion();
    KL.ui.addStyle('p9-mechanical-energy', '.me9-lab .kl-svg{max-width:460px;display:block;margin:.6rem auto}.me9-lab .wk-seg{flex-wrap:wrap}.me9-lab .wk-seg button{min-height:46px;min-width:48px}.me9-lab .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: GAMES.map(function () { return 0; }), shown: GAMES.map(function () { return null; }) };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.me9-lab'), redraw = [];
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
    var pic = KL.svg.create(400, 370, { alt: q('Cầu trượt vẽ đúng tỉ lệ. Các thanh bên dưới cho biết tốc độ hoặc năng lượng, chỉ hiện sau khi đoán.', 'Slides drawn to scale. The bars below show speed or energy and appear only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1, 2, 3], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2, 3], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: option(st.game, now().options[i]) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now(), why = join(c.why, result(g, c));
      if (!s) return q('Đoán xong, các thanh mới hiện ra. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'The bars appear after your guess. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), why) : join(why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    var drawn = '';
    function render() {
      var c = now(), open = !!st.shown[st.game], key = c.id + open;
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(st.game, c)));
      if (drawn !== key) {
        pic.setAttribute('viewBox', '0 0 400 ' + (st.game === 0 || st.game === 3 ? 370 : 394));
        pic.innerHTML = draw(st.game, c, open, open && !still);
        if (pic.setCurrentTime) pic.setCurrentTime(0);   // both children start together
        drawn = key;
      }
      clear(msg).appendChild(bi(note()));
    }
    render();
  }
  Object.assign(model, { marks: marks, GAMES: GAMES, WORDS: WORDS, NEED: NEED, ask: ask, draw: draw, option: option, second: second, slideTime: slideTime });
  slide.model = model;

  KL.registerWidget('p9-mechanical-energy/slide', slide);
})(typeof window !== 'undefined' ? window : globalThis);

/* [Qoder-dot11] m8-fractions-alg-ops widgets.
 * Hai widget, cả hai có mô hình thuần không đụng DOM nên test được:
 *  - 'mtc-board' (bước 2 Khám phá): ghép MẪU CHUNG từ các nhân tử. Học sinh thấy ngay
 *    mẫu nào đã nằm trong mẫu chung, mẫu nào chưa, và thấy mẫu chung "dùng được nhưng
 *    chưa gọn nhất" khi lấy thừa nhân tử. Đọc ra nhân tử phụ của từng phân thức.
 *  - 'bar-lab' (khối widget ở bước 3): hai thanh ô vuông. Muốn cộng số ô thì hai thanh
 *    phải chia cùng cỡ -> hình ảnh của "muốn cộng phân thức phải cùng mẫu".
 * Quy ước chữ: khung SVG rộng 400, tiếng Việt 21, tiếng Anh và công thức 18; câu hướng dẫn
 * đưa ra HTML (wk-label, wk-value, wk-msg) chứ không vẽ trong SVG. Dấu trừ là U+2212.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  /** Nhãn song ngữ trong SVG: Việt 21, Anh 18 (KL.svg.t thu tiếng Anh còn 0,8 lần nên quá nhỏ). */
  function T(x, y, vi, en, fill) {
    var a = '" text-anchor="middle" font-weight="800" fill="' + fill + '"';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + a + ' font-size="21">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + 26) + a + ' font-size="18">' + en + '</text></g>';
  }
  var MINUS = '−';                     // U+2212, dùng nhất quán với các bài đã hợp nhất
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d',
    RED = '#dc2626', MUTED = '#64748b';

  /* ---------- số học cho thanh ô ---------- */
  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
  function lcm(a, b) { return a && b ? Math.abs(a * b) / gcd(a, b) : 0; }
  /** Đổi hai phân số về mẫu chung D = lcm(d1, d2): nhân tử phụ f1, f2 và tử mới N1, N2. */
  function toCommon(n1, d1, n2, d2) {
    var D = lcm(d1, d2), f1 = D / d1, f2 = D / d2;
    return { D: D, f1: f1, f2: f2, N1: n1 * f1, N2: n2 * f2, S: n1 * f1 + n2 * f2 };
  }

  /* ---------- đại số: mẫu thức là tích các nhân tử ---------- */
  /** Số lần xuất hiện của từng nhân tử trong một danh sách. */
  function counts(list) {
    var map = {};
    (list || []).forEach(function (f) { map[f] = (map[f] || 0) + 1; });
    return map;
  }
  function countsKey(list) {
    var c = counts(list);
    return Object.keys(c).sort().map(function (f) { return f + 'x' + c[f]; }).join('|');
  }
  /** Mẫu chung gọn nhất: mỗi nhân tử lấy với số lần nhiều nhất ở hai mẫu. */
  function mtc(d1, d2) {
    var a = counts(d1), b = counts(d2), out = [];
    Object.keys(a).concat(Object.keys(b)).forEach(function (f) {
      if (out.indexOf(f) >= 0) return;
      var n = Math.max(a[f] || 0, b[f] || 0);
      for (var i = 0; i < n; i++) out.push(f);
    });
    return out;
  }
  /** big có chứa hết small không (kể cả nhân tử lặp). */
  function covers(big, small) {
    var a = counts(big), b = counts(small);
    return Object.keys(b).every(function (f) { return (a[f] || 0) >= b[f]; });
  }
  /** Nhân tử phụ: phần của want chưa có trong have, tức thứ phải nhân thêm vào TỬ khi đổi sang want.
   *  Thí dụ extra(['(x − 2)'], ['(x − 2)', '(x + 2)']) = ['(x + 2)']. */
  function extra(have, want) {
    var a = counts(have), b = counts(want), out = [];
    Object.keys(b).forEach(function (f) {
      for (var i = (a[f] || 0); i < b[f]; i++) out.push(f);
    });
    return out;
  }
  /** Viết danh sách nhân tử thành chuỗi công thức: ['(x − 2)', '(x + 2)'] -> '(x − 2)(x + 2)'. */
  function label(list) { return (list && list.length) ? list.join('') : '?'; }

  /* Ba cặp mẫu thức tự soạn (khác cặp câu luyện tập để không lộ đáp án).
   * x² − 4 = (x − 2)(x + 2); x² + 5x + 4 = (x + 1)(x + 4); x² − 16 = (x − 4)(x + 4);
   * x² − 2x + 1 = (x − 1)(x − 1); x² − 1 = (x − 1)(x + 1). */
  var PAIRS = [
    { id: 'pair1', num1: 5, num2: 3, show1: 'x² − 4', show2: 'x − 2',
      den1: ['(x − 2)', '(x + 2)'], den2: ['(x − 2)'],
      pool: ['(x − 2)', '(x + 2)', 'x'] },
    { id: 'pair2', num1: 1, num2: 4, show1: 'x² + 5x + 4', show2: 'x² − 16',
      den1: ['(x + 1)', '(x + 4)'], den2: ['(x − 4)', '(x + 4)'],
      pool: ['(x + 4)', '(x + 1)', '(x − 4)', 'x'] },
    { id: 'pair3', num1: 2, num2: 7, show1: 'x² − 2x + 1', show2: 'x² − 1',
      den1: ['(x − 1)', '(x − 1)'], den2: ['(x − 1)', '(x + 1)'],
      pool: ['(x − 1)', '(x + 1)', '(x − 2)'] }
  ];

  var model = {
    MINUS: MINUS, PAIRS: PAIRS,
    gcd: gcd, lcm: lcm, toCommon: toCommon,
    counts: counts, countsKey: countsKey, mtc: mtc, covers: covers, extra: extra, label: label,
    /** Mẫu chung học sinh ghép đã dùng được cho cả hai phân thức chưa? */
    usable: function (picked, d1, d2) { return covers(picked, d1) && covers(picked, d2); },
    /** Đã là mẫu chung gọn nhất chưa (không thừa nhân tử nào)? */
    isLeast: function (picked, d1, d2) { return countsKey(picked) === countsKey(mtc(d1, d2)); }
  };

  /* ---------- widget 1: bàn ghép mẫu chung ---------- */
  function mtcBoard(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var st = { pair: 0, picked: [], done: {} };

    var svg = S.create(400, 250, { class: 'fa-svg', alt: {
      vi: 'Các khối nhân tử con đã chọn làm mẫu chung, vẽ lại phía trên từng mẫu thức của cặp; dấu kiểm cho biết phân thức đổi được về mẫu chung ấy, dấu chéo là chưa.',
      en: 'The factor blocks you chose for the common denominator, drawn again above each denominator of the pair; a tick means that fraction can be rewritten over it, a cross means not yet.' } });
    var pairRow = h('div.wk-seg', { role: 'group', 'aria-label': 'Chọn cặp mẫu thức' });
    var poolRow = h('div.wk-seg', { role: 'group', 'aria-label': 'Nhân tử để chọn' });
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    host.appendChild(h('div', null, [
      h('div.wk-group', null, [bi({ vi: 'Cặp mẫu thức', en: 'Denominator pair' }, 'span', 'wk-label'), pairRow]),
      svg,
      h('div.wk-group', null, [bi({ vi: 'Chạm một nhân tử để thêm vào mẫu chung; chạm một khối trong hình để bỏ khối đó ra.', en: 'Tap a factor to add it to the common denominator; tap a block in the picture to take it out.' }, 'span', 'wk-label'), poolRow]),
      h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'clear', onclick: function () { st.picked = []; draw(); } },
        bi({ vi: 'Bỏ hết', en: 'Clear' }))]),
      out, msg
    ]));

    PAIRS.forEach(function (p, i) {
      pairRow.appendChild(h('button.wk-btn', { type: 'button', 'data-pair': p.id, onclick: function () { st.pair = i; st.picked = []; draw(); } },
        bi({ vi: 'Cặp ' + (i + 1), en: 'Pair ' + (i + 1) })));
    });

    /* chạm một khối trong hình: bỏ đúng nhân tử đó ra khỏi mẫu chung */
    svg.addEventListener('click', function (e) {
      var g = e.target && e.target.closest ? e.target.closest('[data-pick]') : null;
      if (!g) return;
      st.picked.splice(Number(g.getAttribute('data-pick')), 1);
      draw();
    });

    /** Một hàng khối nhân tử căn giữa quanh x = 200; fillFor quyết định màu của từng khối. */
    function row(y, list, size, fillFor) {
      var widths = list.map(function (f) { return Math.max(f.length * size * 0.55 + 14, 34); });
      var gap = 6, x = 200 - widths.reduce(function (a, b) { return a + b + gap; }, 0) / 2 + gap / 2, s = '';
      list.forEach(function (f, i) {
        var col = fillFor(f, i);
        s += '<g data-pick="' + i + '" style="cursor:pointer"><rect x="' + x.toFixed(1) + '" y="' + (y - size) + '" width="' + widths[i].toFixed(1) + '" height="' + (size * 1.7) +
          '" rx="7" fill="' + col.fill + '" stroke="' + col.edge + '" stroke-width="2"' + (col.dash ? ' stroke-dasharray="5 4"' : '') + '/>';
        s += '<text x="' + (x + widths[i] / 2).toFixed(1) + '" y="' + (y + size * 0.35).toFixed(1) + '" text-anchor="middle" font-size="' + size +
          '" font-weight="700" fill="' + col.ink + '">' + f + '</text></g>';
        x += widths[i] + gap;
      });
      return s;
    }

    /** Dấu kiểm / dấu chéo: verdict không cần chữ, tiếng nào cũng đọc được. */
    function badge(x, y, ok) {
      var col = ok ? GREEN : RED;
      var s = '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + (ok ? '#dcfce7' : '#fee2e2') + '" stroke="' + col + '" stroke-width="2"/>';
      return s + (ok ? '<path d="M' + (x - 6) + ' ' + (y + 0) + 'l4 5 7 -9" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<path d="M' + (x - 5) + ' ' + (y - 5) + 'l10 10M' + (x + 5) + ' ' + (y - 5) + 'l-10 10" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>');
    }

    /** Công thức một dòng (vi === en nên không cần bản dịch) kèm huy hiệu đổi được / không. */
    function check(y, formula, ok) {
      return '<text x="170" y="' + y + '" text-anchor="middle" font-size="18" font-weight="700" fill="' + (ok ? GREEN : RED) + '">' +
        formula + '</text>' + badge(320, y - 5, ok);
    }

    function draw() {
      var p = PAIRS[st.pair], picked = st.picked, least = mtc(p.den1, p.den2);
      var ok1 = covers(picked, p.den1), ok2 = covers(picked, p.den2);
      var s = T(200, 24, 'Mẫu chung con ghép', 'Your common denominator', INK);
      s += picked.length ? row(84, picked, 18, function () { return { fill: '#e0f2fe', edge: BLUE, ink: '#0c4a6e' }; })
        : '<rect x="140" y="66" width="120" height="30" rx="7" fill="none" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="5 4"/>';
      s += check(128, p.show1, ok1);
      s += picked.length ? row(172, picked, 18, function () { return { fill: '#ffedd5', edge: ORANGE, ink: '#7c2d12' }; })
        : '<rect x="140" y="154" width="120" height="30" rx="7" fill="none" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="5 4"/>';
      s += check(218, p.show2, ok2);
      svg.innerHTML = s;

      var e1 = extra(p.den1, least), e2 = extra(p.den2, least);
      var usable = model.usable(picked, p.den1, p.den2), leastOk = model.isLeast(picked, p.den1, p.den2);
      KL.ui.clear(out);
      out.appendChild(bi({ vi: 'Mẫu con đang ghép: ' + label(picked), en: 'Your current denominator: ' + label(picked) }, 'span', 'wk-value'));
      function line(den, ok, list) {
        var need = label(extra(list, picked));
        return { vi: den + (ok ? ' đổi được, nhân thêm ' + (need === '?' ? '1' : '×' + need) : ' chưa đổi được'),
          en: den + (ok ? ' fits, multiply by ' + (need === '?' ? '1' : '×' + need) : ' does not fit') };
      }
      out.appendChild(bi(line(p.show1, ok1, p.den1), 'span', 'wk-value'));
      out.appendChild(bi(line(p.show2, ok2, p.den2), 'span', 'wk-value'));
      if (leastOk) {
        out.appendChild(bi({ vi: 'Nhân tử phụ tương ứng: ' + (e1.length ? '×' + label(e1) : '1') + ' và ' + (e2.length ? '×' + label(e2) : '1'),
          en: 'Extra factors: ' + (e1.length ? '×' + label(e1) : '1') + ' and ' + (e2.length ? '×' + label(e2) : '1') }, 'span', 'wk-value'));
      }

      var m;
      if (!picked.length) m = { vi: 'Chạm các nhân tử bên dưới để ghép một mẫu chung cho cả hai phân thức.', en: 'Tap the factors below to build one common denominator for both fractions.' };
      else if (!usable) m = { vi: 'Chưa dùng được: vẫn còn một phân thức không đổi về mẫu này.', en: 'Not usable yet: one fraction still cannot be rewritten over this denominator.' };
      else if (!leastOk) m = { vi: 'Cộng được rồi, nhưng mẫu đang thừa nhân tử nên chưa gọn nhất.', en: 'They can be added now, but the denominator carries an extra factor, so it is not the smallest.' };
      else m = { vi: 'Đúng mẫu chung gọn nhất. Muốn đổi mỗi phân thức, nhân cả tử lẫn mẫu với nhân tử phụ của nó.', en: 'The smallest common denominator. To rewrite a fraction, multiply both its top and bottom by its extra factor.' };
      KL.ui.clear(msg).appendChild(bi(m));

      if (st.pair === 0 && leastOk && !st.done.build) { st.done.build = true; ctx.done('build'); }
      if (st.pair === 1 && usable && (e1.length || e2.length) && !st.done.extra) { st.done.extra = true; ctx.done('extra'); }
      if (st.pair === 2 && leastOk && !st.done.repeat) { st.done.repeat = true; ctx.done('repeat'); }
      KL.ui.clear(poolRow);
      p.pool.forEach(function (f) {
        poolRow.appendChild(h('button.wk-btn', { type: 'button', 'data-add': f, onclick: function () {
          if (st.picked.length >= 4) return;
          st.picked.push(f);
          draw();
        } }, f));
      });
      Array.prototype.forEach.call(pairRow.children, function (b, i) {
        b.setAttribute('aria-pressed', i === st.pair ? 'true' : 'false');
      });
    }
    draw();
  }
  mtcBoard.model = model;

  /* ---------- widget 2: hai thanh ô ---------- */
  function barLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var st = { n1: 1, d1: 2, n2: 1, d2: 3, cut: false };
    var svg = S.create(400, 226, { class: 'fa-svg', alt: {
      vi: 'Hai thanh chữ nhật chia ô, tô màu theo tử số; sau khi cắt thì hai thanh có cùng số ô.',
      en: 'Two bars split into cells with the numerators shaded; after recutting both bars have the same number of cells.' } });
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function slider(key, lab, min, max) {
      return h('label.wk-group', null, [bi(lab, 'span', 'wk-label'),
        h('input.wk-range', { type: 'range', min: min, max: max, step: 1, value: st[key], 'data-key': key,
          oninput: function (e) { st[key] = Number(e.target.value); st.cut = false; clampNum(); draw(); } })]);
    }
    function clampNum() {
      st.n1 = Math.max(1, Math.min(st.n1, st.d1 - 1));
      st.n2 = Math.max(1, Math.min(st.n2, st.d2 - 1));
    }

    host.appendChild(h('div', null, [
      svg,
      h('div.wk-controls', null, [
        slider('d1', { vi: 'Số ô thanh 1', en: 'Cells in bar 1' }, 2, 6),
        slider('n1', { vi: 'Ô tô màu thanh 1', en: 'Shaded cells, bar 1' }, 1, 5),
        slider('d2', { vi: 'Số ô thanh 2', en: 'Cells in bar 2' }, 2, 6),
        slider('n2', { vi: 'Ô tô màu thanh 2', en: 'Shaded cells, bar 2' }, 1, 5)
      ]),
      h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'cut', onclick: function () { st.cut = !st.cut; draw(); } },
        bi({ vi: 'Cắt hai thanh về cùng cỡ', en: 'Recut both bars to one size' }))]),
      out, msg
    ]));

    function bar(x, y, w, hh, parts, shaded, fill, edge) {
      var s = '', cw = w / parts, i;
      for (i = 0; i < shaded; i++) s += '<rect x="' + (x + i * cw).toFixed(1) + '" y="' + y + '" width="' + cw.toFixed(1) + '" height="' + hh + '" fill="' + fill + '"/>';
      for (i = 1; i < parts; i++) s += '<line x1="' + (x + i * cw).toFixed(1) + '" y1="' + y + '" x2="' + (x + i * cw).toFixed(1) + '" y2="' + (y + hh) + '" stroke="' + edge + '" stroke-width="1.5"/>';
      return s + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" fill="none" stroke="' + edge + '" stroke-width="2.5"/>';
    }

    function draw() {
      var c = toCommon(st.n1, st.d1, st.n2, st.d2), x = 74, w = 300, hh = 34;
      var p1 = st.cut ? c.D : st.d1, p2 = st.cut ? c.D : st.d2;
      var q1 = st.cut ? c.N1 : st.n1, q2 = st.cut ? c.N2 : st.n2;
      var s = bar(x, 30, w, hh, p1, q1, '#bfdbfe', BLUE);
      s += '<text x="' + (x - 8) + '" y="52" text-anchor="end" font-size="18" font-weight="800" fill="' + BLUE + '">' + q1 + '/' + p1 + '</text>';
      s += bar(x, 86, w, hh, p2, q2, '#fed7aa', ORANGE);
      s += '<text x="' + (x - 8) + '" y="108" text-anchor="end" font-size="18" font-weight="800" fill="' + ORANGE + '">' + q2 + '/' + p2 + '</text>';
      s += '<text x="237" y="152" text-anchor="middle" font-size="18" font-weight="800" fill="' + GREEN + '">' +
        (st.cut ? c.N1 + '/' + c.D + ' + ' + c.N2 + '/' + c.D + ' = ' + c.S + '/' + c.D
               : p1 === p2 ? st.n1 + '/' + st.d1 + ' + ' + st.n2 + '/' + st.d2 + ' = ' + (st.n1 + st.n2) + '/' + st.d1 : '? + ? = ?') + '</text>';
      s += T(200, 186, p1 === p2 ? 'Hai thanh cùng cỡ ô' : 'Ô khác cỡ, chưa cộng ô được',
        p1 === p2 ? 'Same cell size' : 'Different cell sizes, cannot add yet', MUTED);
      svg.innerHTML = s;

      KL.ui.clear(out);
      out.appendChild(bi({ vi: 'Số ô chung nhỏ nhất: ' + c.D, en: 'Smallest common cell count: ' + c.D }, 'span', 'wk-value'));
      out.appendChild(bi({ vi: 'Nhân tử phụ: thanh 1 ×' + c.f1 + ', thanh 2 ×' + c.f2, en: 'Extra factors: bar 1 ×' + c.f1 + ', bar 2 ×' + c.f2 }, 'span', 'wk-value'));
      KL.ui.clear(msg).appendChild(bi(barMessage(st)));
    }
    draw();
  }
  /** Câu thông báo của bar-lab: thanh vốn cùng cỡ thì đếm luôn; đã cắt thì dùng số ô SAU khi cắt. */
  function barMessage(st) {
    var c = toCommon(st.n1, st.d1, st.n2, st.d2);
    if (st.d1 === st.d2) return { vi: 'Hai thanh đã cùng cỡ nên đếm ô luôn được: ' + (st.n1 + st.n2) + ' ô ' + st.d1 + '.', en: 'Same size already, so just count cells: ' + (st.n1 + st.n2) + ' cells of ' + st.d1 + '.' };
    if (st.cut) return { vi: 'Cắt xong mỗi thanh có ' + c.D + ' ô bằng nhau, tổng là ' + c.S + ' ô ' + c.D + '.', en: 'Each bar now has ' + c.D + ' equal cells, so the sum is ' + c.S + ' cells of ' + c.D + '.' };
    return { vi: 'Bấm "Cắt hai thanh về cùng cỡ" để xem mỗi thanh phải nhân thêm bao nhiêu.', en: 'Press "Recut both bars to one size" to see how much each bar grows.' };
  }
  barLab.model = { gcd: gcd, lcm: lcm, toCommon: toCommon, barMessage: barMessage };

  KL.registerWidget('m8-fractions-alg-ops/mtc-board', mtcBoard);
  KL.registerWidget('m8-fractions-alg-ops/bar-lab', barLab);
})(typeof window === 'undefined' ? globalThis : window);

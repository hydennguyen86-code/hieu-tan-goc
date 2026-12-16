/* [Opus-C] c7-elements widgets.
 *
 * "c7-elements/table": the first 20 elements laid out like the A-groups of the periodic table
 * (8 columns IA..VIIIA, 4 rows = periods 1..4). Tap a cell to see its electron shells; colour the table by
 * number of shells / outer electrons / metal-nonmetal-noble gas; play "mystery element": place an element
 * from its shell diagram.
 * Data: IUPAC names (as in the new Vietnamese textbooks), atomic masses rounded as in school tables,
 * shells by the 2, 8, 8, 2 rule (valid for Z = 1..20). Pure model in factory.model (tested in tests/c7-elements.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  // [Z, symbol, name (vi = en, IUPAC), older Vietnamese name or '', rounded atomic mass, kind]
  var DATA = [
    [1, 'H', 'hydrogen', 'hiđro', 1, 'nonmetal'], [2, 'He', 'helium', 'heli', 4, 'noble'],
    [3, 'Li', 'lithium', 'liti', 7, 'metal'], [4, 'Be', 'beryllium', 'beri', 9, 'metal'],
    [5, 'B', 'boron', 'bo', 11, 'nonmetal'], [6, 'C', 'carbon', 'cacbon', 12, 'nonmetal'],
    [7, 'N', 'nitrogen', 'nitơ', 14, 'nonmetal'], [8, 'O', 'oxygen', 'oxi', 16, 'nonmetal'],
    [9, 'F', 'fluorine', 'flo', 19, 'nonmetal'], [10, 'Ne', 'neon', '', 20, 'noble'],
    [11, 'Na', 'sodium', 'natri', 23, 'metal'], [12, 'Mg', 'magnesium', 'magie', 24, 'metal'],
    [13, 'Al', 'aluminium', 'nhôm', 27, 'metal'], [14, 'Si', 'silicon', 'silic', 28, 'nonmetal'],
    [15, 'P', 'phosphorus', 'photpho', 31, 'nonmetal'], [16, 'S', 'sulfur', 'lưu huỳnh', 32, 'nonmetal'],
    [17, 'Cl', 'chlorine', 'clo', 35.5, 'nonmetal'], [18, 'Ar', 'argon', '', 40, 'noble'],
    [19, 'K', 'potassium', 'kali', 39, 'metal'], [20, 'Ca', 'calcium', 'canxi', 40, 'metal']
  ];
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  var CAP = [2, 8, 8, 2];
  var KIND_NAME = {
    metal: { vi: 'kim loại', en: 'metal' },
    nonmetal: { vi: 'phi kim', en: 'non-metal' },
    noble: { vi: 'khí hiếm', en: 'noble gas' }
  };

  var model = {
    DATA: DATA, ROMAN: ROMAN, KIND_NAME: KIND_NAME, COUNT: DATA.length,
    shells: function (z) {
      var out = [], left = z;
      for (var i = 0; i < CAP.length && left > 0; i++) { var k = Math.min(left, CAP[i]); out.push(k); left -= k; }
      return out;
    },
    element: function (z) {
      var d = DATA[z - 1];
      if (!d) return null;
      var sh = model.shells(z);
      return { z: d[0], symbol: d[1], name: d[2], oldVi: d[3], mass: d[4], kind: d[5], shells: sh,
        period: sh.length, outer: sh[sh.length - 1], group: model.group(z) };
    },
    /** A-group number 1..8. Equals the number of outer electrons, except helium (2 electrons, full shell): group VIIIA. */
    group: function (z) {
      if (z === 2) return 8;
      var sh = model.shells(z);
      return sh[sh.length - 1];
    },
    groupName: function (z) { return ROMAN[model.group(z)] + 'A'; },
    /** Grid position: row = period - 1, col = group - 1. */
    position: function (z) { var e = model.element(z); return { row: e.period - 1, col: e.group - 1 }; },
    atPosition: function (row, col) {
      for (var z = 1; z <= DATA.length; z++) { var p = model.position(z); if (p.row === row && p.col === col) return z; }
      return 0;
    },
    /** Order of the table: strictly by proton number. Returns pairs where a heavier element comes first. */
    massInversions: function () {
      var out = [];
      for (var z = 1; z < DATA.length; z++) if (DATA[z - 1][4] > DATA[z][4]) out.push([DATA[z - 1][1], DATA[z][1]]);
      return out;
    },
    /** Compare a guess with the mystery element. */
    check: function (mystery, guess) {
      var a = model.element(mystery), b = model.element(guess);
      return { ok: mystery === guess, samePeriod: a.period === b.period, sameGroup: a.group === b.group, a: a, b: b };
    },
    massText: function (m, lang) { return lang === 'vi' ? String(m).replace('.', ',') : String(m); }
  };

  var PERIOD_COL = ['#fde68a', '#bfdbfe', '#bbf7d0', '#fbcfe8'];
  var OUTER_COL = ['', '#fecaca', '#fed7aa', '#fef08a', '#d9f99d', '#a7f3d0', '#a5f3fc', '#c7d2fe', '#e9d5ff'];
  var KIND_COL = { metal: '#fed7aa', nonmetal: '#bbf7d0', noble: '#e9d5ff' };
  var ABBR = { vi: { metal: 'KL', nonmetal: 'PK', noble: 'KH' }, en: { metal: 'M', nonmetal: 'NM', noble: 'NG' } };
  var MODES = [
    { id: 'none', label: { vi: 'Không tô', en: 'No colour' } },
    { id: 'shells', label: { vi: 'Số lớp electron', en: 'Number of shells' } },
    { id: 'outer', label: { vi: 'Electron lớp ngoài cùng', en: 'Outer electrons' } },
    { id: 'kind', label: { vi: 'Kim loại / phi kim / khí hiếm', en: 'Metal / non-metal / noble gas' } }
  ];

  function table(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var mode = 'none', selected = 0, opened = {}, mystery = 0, solved = 0, lastMystery = 0;
    var LEFT = 44, TOP = 42, CW = 81, CH = 112, W = LEFT + 8 * CW + 8, H = TOP + 4 * CH + 8;
    KL.ui.addStyle('c7-elements', '.el-legend{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.4rem;font-size:.82rem;font-weight:700}' +
      '.el-legend span.el-sw{display:inline-flex;align-items:center;gap:.3rem;background:var(--soft);border-radius:10px;padding:.15rem .5rem}' +
      '.el-legend i{display:inline-block;width:14px;height:14px;border-radius:4px;border:1.5px solid #64748b}' +
      '.el-cell{cursor:pointer}.el-cell:focus{outline:none}.el-cell:focus rect.el-bg{stroke:#0f766e;stroke-width:4}' +
      '.el-detail{margin-top:.6rem;border:2px solid var(--line);border-radius:14px;padding:.4rem;background:#fff}' +
      '.el-pair{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem 1rem;background:#f8fafc;border-radius:10px;padding:.3rem}.el-diagram{flex:0 1 220px;min-width:160px}.el-lines{flex:1 1 220px;min-width:0}' +
      '.el-line{margin:.25rem 0;font-weight:700}.el-title{font-size:1.1rem;font-weight:900}' +
      '.el-ok{background:#dcfce7!important}.el-no{background:#fee2e2!important}');

    var svg = S.create(W, H, { alt: { vi: 'Bảng tuần hoàn 20 nguyên tố đầu: 4 hàng (chu kì) và 8 cột (nhóm IA đến VIIIA)', en: 'Periodic table of the first 20 elements: 4 rows (periods) and 8 columns (groups IA to VIIIA)' } });
    var cellsG = el('g');
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc', rx: 12 }));
    for (var g = 1; g <= 8; g++) svg.appendChild(el('text', { x: LEFT + (g - 0.5) * CW, y: 31, 'text-anchor': 'middle', 'font-size': 29, 'font-weight': 700, fill: '#334155', text: ROMAN[g] + 'A' }));
    for (var r = 1; r <= 4; r++) svg.appendChild(el('text', { x: LEFT / 2, y: TOP + (r - 0.5) * CH + 10, 'text-anchor': 'middle', 'font-size': 29, 'font-weight': 800, fill: '#334155', text: String(r) }));
    svg.appendChild(cellsG);

    var legend = h('div.el-legend', { 'data-role': 'legend' });
    var modeBox = h('div.wk-seg', { role: 'group', 'data-role': 'color' });
    function drawModes() {
      KL.ui.clear(modeBox);
      MODES.forEach(function (m) {
        modeBox.appendChild(h('button', { type: 'button', 'aria-pressed': mode === m.id ? 'true' : 'false', 'data-value': m.id,
          onclick: function () { mode = m.id; if (mode === 'shells') ctx.done('shells'); if (mode === 'outer') ctx.done('outer'); drawModes(); drawCells(); } }, bi(m.label)));
      });
    }
    var detailSvgHost = h('div');
    var detailText = h('div.wk-readout', { 'data-role': 'detail' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var mysteryBtn = h('button.wk-btn', { type: 'button', 'data-role': 'mystery', onclick: function () { newMystery(); } }, bi({ vi: 'Nguyên tố bí ẩn', en: 'Mystery element' }));
    var stopBtn = h('button.wk-btn', { type: 'button', 'data-role': 'mystery-stop', onclick: function () { mystery = 0; drawDetail(); setMsg(null); } }, bi({ vi: 'Thôi chơi', en: 'Stop the game' }));
    var score = h('span.wk-value', { 'data-role': 'score' });
    var detail = h('div.el-detail', { 'data-role': 'panel' }, [detailSvgHost, detailText]);

    host.appendChild(h('div.wk-group', null, [bi({ vi: 'Tô màu theo', en: 'Colour by' }, 'span', 'wk-label'), modeBox]));
    host.appendChild(svg); host.appendChild(legend);
    host.appendChild(detail); host.appendChild(msg);
    host.appendChild(h('div.wk-controls', null, [mysteryBtn, stopBtn, score]));

    function fillFor(e) {
      if (mode === 'shells') return PERIOD_COL[e.period - 1];
      if (mode === 'outer') return OUTER_COL[e.outer];
      if (mode === 'kind') return KIND_COL[e.kind];
      return '#ffffff';
    }
    function badgeFor(e) {
      if (mode === 'shells') return String(e.period);
      if (mode === 'outer') return String(e.outer);
      if (mode === 'kind') return ABBR[KL.i18n.getMode() === 'en' ? 'en' : 'vi'][e.kind];
      return '';
    }
    function drawCells() {
      S.clear(cellsG);
      for (var z = 1; z <= DATA.length; z++) (function (z) {
        var e = model.element(z), p = model.position(z), x = LEFT + p.col * CW + 3, y = TOP + p.row * CH + 3;
        var lang = KL.i18n.getMode() === 'en' ? 'en' : 'vi';
        var sel = z === selected && !mystery;
        var cell = el('g', { class: 'el-cell', 'data-role': 'cell', 'data-z': z, role: 'button', tabindex: 0,
          'aria-label': e.name + ', Z = ' + z });
        cell.appendChild(el('rect', { class: 'el-bg', x: x, y: y, width: CW - 6, height: CH - 6, rx: 10, fill: fillFor(e), stroke: sel ? '#0f766e' : '#64748b', 'stroke-width': sel ? 4.5 : 2 }));
        cell.appendChild(el('text', { x: x + 6, y: y + 28, 'font-size': 29, 'font-weight': 700, fill: '#334155', text: String(z) }));
        var b = badgeFor(e);
        cell.appendChild(el('text', { x: x + (CW - 6) / 2, y: y + 66, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 900, fill: '#0f172a', text: e.symbol }));
        if (b) {
          cell.appendChild(el('text', { x: x + (CW - 6) / 2, y: y + 99, 'text-anchor': 'middle', 'font-size': 29, 'font-weight': 900, fill: '#0f172a', text: b }));
        } else {
          cell.appendChild(el('text', { x: x + (CW - 6) / 2, y: y + 99, 'text-anchor': 'middle', 'font-size': 29, fill: '#475569', text: model.massText(e.mass, lang) }));
        }
        cell.addEventListener('click', function () { pick(z); });
        cell.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(z); } });
        cellsG.appendChild(cell);
      })(z);
      drawLegend();
    }
    function sw(color, label) { return h('span.el-sw', null, [h('i', { style: 'background:' + color }), bi(label)]); }
    function drawLegend() {
      KL.ui.clear(legend);
      if (mode === 'none') legend.appendChild(bi({ vi: 'Mỗi ô ghi số hiệu nguyên tử (góc trái), kí hiệu và khối lượng nguyên tử (amu). Bấm vào một ô.', en: 'Each cell: atomic number (top left), symbol, atomic mass (amu). Tap a cell.' }, 'span'));
      if (mode === 'shells') [1, 2, 3, 4].forEach(function (n) { legend.appendChild(sw(PERIOD_COL[n - 1], { vi: n + ' lớp', en: n + (n > 1 ? ' shells' : ' shell') })); });
      if (mode === 'outer') [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (n) { legend.appendChild(sw(OUTER_COL[n], { vi: n + ' electron ngoài cùng', en: n + ' outer e' })); });
      if (mode === 'kind') ['metal', 'nonmetal', 'noble'].forEach(function (k) {
        legend.appendChild(sw(KIND_COL[k], { vi: ABBR.vi[k] + ' = ' + KIND_NAME[k].vi, en: ABBR.en[k] + ' = ' + KIND_NAME[k].en }));
      });
    }

    function shellSvg(z, hidden) {
      var e = model.element(z), sv = S.create(260, 230, { maxWidth: 260, alt: hidden ? { vi: 'Sơ đồ lớp electron của nguyên tố bí ẩn', en: 'Electron shell diagram of the mystery element' } : { vi: 'Sơ đồ lớp electron của ' + e.name, en: 'Electron shell diagram of ' + e.name } });
      var cx = 130, cy = 115;
      sv.appendChild(el('circle', { cx: cx, cy: cy, r: 22, fill: '#fecaca', stroke: '#dc2626', 'stroke-width': 2.5 }));
      sv.appendChild(el('text', { x: cx, y: cy + 6, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 900, fill: '#7f1d1d', text: hidden ? '?' : z + '+' }));
      e.shells.forEach(function (k, i) {
        var rr = 38 + i * 22;
        sv.appendChild(el('circle', { cx: cx, cy: cy, r: rr, fill: 'none', stroke: i === e.shells.length - 1 ? '#0f766e' : '#94a3b8', 'stroke-width': i === e.shells.length - 1 ? 3 : 2.5, 'stroke-dasharray': '5 5' }));
        for (var j = 0; j < k; j++) {
          var a = -Math.PI / 2 + j / k * Math.PI * 2 + i * 0.35;
          sv.appendChild(el('circle', { cx: cx + rr * Math.cos(a), cy: cy + rr * Math.sin(a), r: 6, fill: '#2563eb' }));
        }
      });
      var lines = hidden ? [
        { vi: 'Nguyên tố bí ẩn', en: 'Mystery element' },
        { vi: 'Đếm số lớp electron: hàng nào?', en: 'Count the shells: which row?' },
        { vi: 'Đếm electron lớp ngoài cùng: cột nào?', en: 'Count the outer electrons: which column?' },
        { vi: 'Rồi bấm vào ô đúng trên bảng.', en: 'Then tap the right cell in the table.' }
      ] : [
        { vi: e.name + ' (' + e.symbol + '), Z = ' + z, en: e.name + ' (' + e.symbol + '), Z = ' + z },
        { vi: 'Các lớp: ' + e.shells.join(', '), en: 'Shells: ' + e.shells.join(', ') },
        { vi: e.period + ' lớp electron \u2192 chu kì ' + e.period, en: e.period + (e.period > 1 ? ' shells' : ' shell') + ' \u2192 period ' + e.period },
        z === 2 ? { vi: '2 electron, lớp duy nhất đã đầy \u2192 nhóm VIIIA', en: '2 electrons, its only shell is full \u2192 group VIIIA' }
          : { vi: e.outer + ' electron lớp ngoài cùng \u2192 nhóm ' + model.groupName(z), en: e.outer + ' outer electron' + (e.outer > 1 ? 's' : '') + ' \u2192 group ' + model.groupName(z) }
      ];
      var list = h('div.el-lines', null, lines.map(function (l, i) { return bi(l, 'div', i === 0 ? 'el-line el-title' : 'el-line'); }));
      return h('div.el-pair', null, [h('div.el-diagram', null, sv), list]);
    }

    function drawDetail() {
      KL.ui.clear(detailSvgHost); KL.ui.clear(detailText);
      detail.setAttribute('data-answer', mystery ? String(mystery) : '');
      if (mystery) { detailSvgHost.appendChild(shellSvg(mystery, true)); }
      else if (selected) {
        var e = model.element(selected);
        detailSvgHost.appendChild(shellSvg(selected, false));
        detailText.appendChild(bi({ vi: 'Loại: ' + KIND_NAME[e.kind].vi, en: 'Type: ' + KIND_NAME[e.kind].en }, 'span', 'wk-value'));
        detailText.appendChild(bi({ vi: 'Khối lượng nguyên tử: ' + model.massText(e.mass, 'vi') + ' amu', en: 'Atomic mass: ' + model.massText(e.mass, 'en') + ' amu' }, 'span', 'wk-value'));
        if (e.oldVi) detailText.appendChild(bi({ vi: 'Tên cũ trong sách tiếng Việt: ' + e.oldVi, en: 'Older Vietnamese name: ' + e.oldVi }, 'span', 'wk-value'));
      } else detailSvgHost.appendChild(bi({ vi: 'Bấm vào một ô để xem nguyên tử của nguyên tố đó xếp electron thế nào.', en: 'Tap a cell to see how that element\'s atom arranges its electrons.' }, 'p'));
      KL.ui.clear(score).appendChild(bi({ vi: 'Đặt đúng: ' + solved + '/3', en: 'Placed right: ' + solved + '/3' }));
      stopBtn.style.display = mystery ? '' : 'none';
    }
    function setMsg(text, tone) {
      msg.className = 'wk-msg' + (tone ? ' el-' + tone : '');
      KL.ui.clear(msg);
      if (text) msg.appendChild(bi(text));
      else msg.appendChild(bi({ vi: 'Gợi ý: so sánh sodium (Na) với potassium (K), rồi với magnesium (Mg).', en: 'Hint: compare sodium (Na) with potassium (K), then with magnesium (Mg).' }));
    }

    function pick(z) {
      if (mystery) { guess(z); return; }
      selected = z; opened[z] = true;
      if (Object.keys(opened).length >= 3) ctx.done('open');
      if (opened[11] && opened[19]) ctx.done('family');
      drawCells(); drawDetail();
      var e = model.element(z);
      if (z === 11 || z === 19) setMsg({ vi: e.name + ' có 1 electron lớp ngoài cùng, nằm ở nhóm IA. Nhóm IA còn ai nữa?', en: e.name + ' has 1 outer electron and sits in group IA. Who else is in group IA?' });
      else if (z === 2) setMsg({ vi: 'Helium chỉ có 2 electron nhưng lớp duy nhất của nó đã đầy, giống cách xếp 8 electron rất bền của neon và argon. Vì thế nó ở nhóm VIIIA.', en: 'Helium has only 2 electrons, but its single shell is full, like the very stable outer 8 of neon and argon. That is why it is in group VIIIA.' });
      else if (z === 1) setMsg({ vi: 'Hydrogen có 1 electron nên đứng ở nhóm IA, nhưng nó là chất khí, một phi kim, không giống các kim loại cùng cột.', en: 'Hydrogen has 1 electron so it stands in group IA, but it is a gas, a non-metal, unlike the metals below it.' });
      else if (z === 18) setMsg({ vi: 'Argon (khoảng 40 amu) nặng hơn potassium (khoảng 39 amu) mà vẫn đứng trước, vì bảng xếp theo số proton chứ không theo khối lượng.', en: 'Argon (about 40 amu) is heavier than potassium (about 39 amu) yet comes BEFORE it: the table is ordered by protons, not by mass.' });
      else setMsg(null);
    }
    function newMystery() {
      var z;
      do { z = 1 + Math.floor(Math.random() * DATA.length); } while (z === lastMystery || z === 2);
      mystery = z; lastMystery = z;
      drawCells(); drawDetail();
      setMsg({ vi: 'Nguyên tố bí ẩn nằm ở ô nào? Số lớp electron cho con biết hàng, số electron lớp ngoài cùng cho con biết cột.', en: 'Which cell holds the mystery element? The number of shells tells you the row, the outer electrons tell you the column.' });
    }
    function guess(z) {
      var r = model.check(mystery, z), a = r.a, b = r.b;
      if (r.ok) {
        solved++;
        mystery = 0; selected = z; opened[z] = true;
        if (solved >= 3) ctx.done('mystery');
        drawCells(); drawDetail();
        setMsg({ vi: 'Đúng! ' + a.period + ' lớp → chu kì ' + a.period + '; ' + a.outer + ' electron ngoài cùng → nhóm ' + model.groupName(a.z) + '. Đó là ' + a.name + '.' + (solved < 3 ? ' Bấm "Nguyên tố bí ẩn" để chơi tiếp.' : ''),
          en: 'Right! ' + a.period + ' shells → period ' + a.period + '; ' + a.outer + ' outer electrons → group ' + model.groupName(a.z) + '. It is ' + a.name + '.' + (solved < 3 ? ' Press "Mystery element" to play again.' : '') }, 'ok');
        return;
      }
      var vi = [], en = [];
      if (!r.samePeriod) { vi.push(b.symbol + ' có ' + b.period + ' lớp electron còn nguyên tố bí ẩn có ' + a.period + ' lớp, nên sai hàng'); en.push(b.symbol + ' has ' + b.period + ' shells, the mystery has ' + a.period + ': wrong row'); }
      else { vi.push('Đúng hàng (cùng ' + a.period + ' lớp)'); en.push('Right row (same ' + a.period + ' shells)'); }
      if (!r.sameGroup) {
        if (b.z === 2) { vi.push('He chỉ có 2 electron nhưng lớp duy nhất của nó đã đầy, nên ở nhóm VIIIA chứ không phải nhóm IIA'); en.push('He has only 2 electrons but its single shell is full, so it sits in group VIIIA, not IIA'); }
        else { vi.push(b.symbol + ' có ' + b.outer + ' electron lớp ngoài cùng còn nguyên tố bí ẩn có ' + a.outer + ', nên sai cột'); en.push(b.symbol + ' has ' + b.outer + ' outer electrons, the mystery has ' + a.outer + ': wrong column'); }
      } else if (b.z === 2) { vi.push('đúng cột, vì He ở nhóm VIIIA (lớp duy nhất đã đầy, dù chỉ có 2 electron)'); en.push('right column: He is in group VIIIA because its single shell is full, even with only 2 electrons'); }
      else { vi.push('đúng cột (cùng ' + a.outer + ' electron ngoài cùng)'); en.push('right column (same ' + a.outer + ' outer electrons)'); }
      setMsg({ vi: vi.join('; ') + '.', en: en.join('; ') + '.' }, 'no');
    }

    ctx.onLang(function () { drawCells(); drawDetail(); });
    drawModes(); drawCells(); drawDetail(); setMsg(null);
    return { destroy: function () {} };
  }
  table.model = model;

  KL.registerWidget('c7-elements/table', table);
})(typeof window !== 'undefined' ? window : globalThis);

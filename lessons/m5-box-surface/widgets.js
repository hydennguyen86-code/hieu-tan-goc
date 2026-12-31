/* m5-box-surface/widgets.js — Xưởng dán giấy hộp quà (m5-box-surface/wrap).
 * Hình trải phẳng gấp lại được thành hộp; mặt đối diện cùng màu và cùng kí hiệu (A, B, C).
 * Trò gồm 5 đề (gói kín 6 mặt, không nắp 5 mặt, dán nhãn 4 mặt bên) và mục Đoán trước (lập phương cạnh 2 cm vs 4 cm).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var el = KL.svg.el;

  var PROBLEMS = [
    { id: 'p-cookie', mode: 'all6', a: 5, b: 3, c: 2,
      name: { vi: 'Hộp bánh quy: gói kín cả hộp', en: 'Biscuit box: wrap the whole box' },
      short: { vi: 'Bánh quy', en: 'Biscuits' },
      required: ['bot', 'top', 'front', 'back', 'left', 'right'] },
    { id: 'p-chalk', mode: 'open5', a: 6, b: 4, c: 2,
      name: { vi: 'Khay phấn không có nắp: dán giấy mặt ngoài', en: 'Chalk tray with no lid: cover the outside' },
      short: { vi: 'Khay phấn', en: 'Chalk tray' },
      required: ['bot', 'front', 'back', 'left', 'right'] },
    { id: 'p-tissue', mode: 'side4', a: 7, b: 3, c: 4,
      name: { vi: 'Hộp khăn giấy: dán nhãn vòng quanh các mặt bên', en: 'Tissue box: a label around the sides' },
      short: { vi: 'Khăn giấy', en: 'Tissues' },
      required: ['front', 'back', 'left', 'right'] },
    { id: 'p-cube6', mode: 'all6', a: 6, b: 6, c: 6,
      name: { vi: 'Hộp lập phương: gói kín cả hộp', en: 'Cube box: wrap the whole box' },
      short: { vi: 'Lập phương', en: 'Cube' },
      required: ['bot', 'top', 'front', 'back', 'left', 'right'] },
    { id: 'p-tool', mode: 'open5', a: 5, b: 2, c: 3,
      name: { vi: 'Hộp bút không có nắp: dán giấy mặt ngoài', en: 'Pencil tray with no lid: cover the outside' },
      short: { vi: 'Hộp bút', en: 'Pencil tray' },
      required: ['bot', 'front', 'back', 'left', 'right'] }
  ];

  function faces(a, b, c) {
    return [
      { id: 'bot',   pair: 'A', w: a, h: b, area: a * b, vi: 'Đáy dưới',  en: 'Bottom' },
      { id: 'top',   pair: 'A', w: a, h: b, area: a * b, vi: 'Nắp trên',  en: 'Top lid' },
      { id: 'front', pair: 'B', w: a, h: c, area: a * c, vi: 'Mặt trước', en: 'Front' },
      { id: 'back',  pair: 'B', w: a, h: c, area: a * c, vi: 'Mặt sau',   en: 'Back' },
      { id: 'left',  pair: 'C', w: b, h: c, area: b * c, vi: 'Mặt trái',  en: 'Left' },
      { id: 'right', pair: 'C', w: b, h: c, area: b * c, vi: 'Mặt phải',  en: 'Right' }
    ];
  }

  function lateral(a, b, c) {
    return 2 * (a + b) * c;
  }

  function total(a, b, c) {
    return lateral(a, b, c) + 2 * a * b;
  }

  function check(problem, selected) {
    var sel = {};
    (selected || []).forEach(function (id) { sel[id] = true; });
    var req = {};
    problem.required.forEach(function (id) { req[id] = true; });
    var missing = problem.required.filter(function (id) { return !sel[id]; });
    var extra = (selected || []).filter(function (id) { return !req[id]; });
    return { ok: missing.length === 0 && extra.length === 0, missing: missing, extra: extra };
  }

  /** How much paper the task needs, told as "side faces, then bases". */
  function paper(p) {
    var side = lateral(p.a, p.b, p.c), base = p.a * p.b;
    var n = p.required.length - 4;
    if (!n) return { area: side, vi: '4 mặt bên cần ' + side + ' cm² giấy.', en: 'The 4 side faces need ' + side + ' cm² of paper.' };
    var all = side + n * base;
    return { area: all,
      vi: '4 mặt bên ' + side + ' cm², thêm ' + (n === 2 ? 'đáy và nắp ' : 'đáy ') + n * base + ' cm²: cần ' + all + ' cm² giấy.',
      en: '4 side faces ' + side + ' cm², plus the ' + (n === 2 ? 'base and lid ' : 'base ') + n * base + ' cm²: ' + all + ' cm² of paper.' };
  }

  function netLayout(a, b, c) {
    // True folding cross-net:
    // Row 1 (top): back (w=a, h=c) at (x=c, y=0)
    // Row 2 (mid): left (w=c, h=b) at (0, c), bot (w=a, h=b) at (c, c), right (w=c, h=b) at (c+a, c), top (w=a, h=b) at (2c+a, c)
    // Row 3 (bot): front (w=a, h=c) at (c, c+b)
    // All touching edges match in length:
    // back(a,c) touches bot(a,b) along edge a; left(c,b) touches bot(a,b) along edge b;
    // right(c,b) touches bot(a,b) and top(a,b) along edge b; front(a,c) touches bot(a,b) along edge a!
    var totalW = 2 * a + 2 * c;
    var totalH = b + 2 * c;
    var pad = 10;
    var scale = Math.min((400 - pad * 2) / totalW, (256 - pad * 2) / totalH);
    var ox = (400 - totalW * scale) / 2;
    var oy = (256 - totalH * scale) / 2;
    return [
      { id: 'back',  pair: 'B', x: ox + c * scale,           y: oy,                 w: a * scale, h: c * scale, dim: a + '×' + c },
      { id: 'left',  pair: 'C', x: ox,                       y: oy + c * scale,     w: c * scale, h: b * scale, dim: b + '×' + c },
      { id: 'bot',   pair: 'A', x: ox + c * scale,           y: oy + c * scale,     w: a * scale, h: b * scale, dim: a + '×' + b },
      { id: 'right', pair: 'C', x: ox + (c + a) * scale,     y: oy + c * scale,     w: c * scale, h: b * scale, dim: b + '×' + c },
      { id: 'top',   pair: 'A', x: ox + (2 * c + a) * scale, y: oy + c * scale,     w: a * scale, h: b * scale, dim: a + '×' + b },
      { id: 'front', pair: 'B', x: ox + c * scale,           y: oy + (c + b) * scale, w: a * scale, h: c * scale, dim: a + '×' + c }
    ];
  }

  var PAIR_STYLE = {
    A: { fill: '#e0f2fe', active: '#0284c7', stroke: '#0369a1' },
    B: { fill: '#fef3c7', active: '#d97706', stroke: '#b45309' },
    C: { fill: '#dcfce7', active: '#16a34a', stroke: '#15803d' }
  };

  function makeBtn(role, vi, en, bg, fg) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('data-role', role);
    b.style.cssText = 'min-height:44px;padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;font-weight:700;cursor:pointer;' +
      (bg ? 'background:' + bg + ';color:' + (fg || '#ffffff') + ';border-color:' + bg + ';' : 'background:#ffffff;color:#1e293b;');
    var sVi = document.createElement('span');
    sVi.className = 'vi';
    sVi.textContent = vi;
    var sEn = document.createElement('span');
    sEn.className = 'en';
    sEn.textContent = en;
    if (bg) sEn.style.color = fg || '#ffffff';
    var box = document.createElement('span');
    box.className = 'bi';
    box.appendChild(sVi);
    box.appendChild(document.createTextNode(' '));
    box.appendChild(sEn);
    b.appendChild(box);
    return b;
  }

  function renderPredictSvg(revealed) {
    var svg = KL.svg.create(400, 240);
    svg.setAttribute('data-role', 'predict-svg');
    svg.appendChild(el('rect', { width: 400, height: 240, fill: '#f8fafc', rx: 10 }, []));
    // Small cube net: edge 2 cm (6 faces of 2x2 = 24 unit squares), unit = 12px
    function drawCubeNet(ox, oy, edge, unit, cls, fill) {
      var g = el('g', { class: cls }, []);
      var cells = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
      cells.forEach(function (pos) {
        var fx = ox + pos[0] * edge * unit;
        var fy = oy + pos[1] * edge * unit;
        for (var r = 0; r < edge; r++) {
          for (var c = 0; c < edge; c++) {
            g.appendChild(el('rect', {
              class: 'unit-sq',
              x: +(fx + c * unit).toFixed(1),
              y: +(fy + r * unit).toFixed(1),
              width: unit,
              height: unit,
              fill: fill,
              stroke: '#0369a1',
              'stroke-width': 1
            }, []));
          }
        }
        g.appendChild(el('rect', {
          x: fx, y: fy, width: edge * unit, height: edge * unit,
          fill: 'none', stroke: '#1e293b', 'stroke-width': 2
        }, []));
      });
      return g;
    }

    svg.appendChild(el('text', { x: 76, y: 28, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#0369a1', text: '2 cm' }, []));
    svg.appendChild(el('text', { x: 274, y: 28, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#b45309', text: '4 cm' }, []));
    if (revealed) {
      svg.appendChild(drawCubeNet(28, 68, 2, 12, 'net-small', '#bae6fd'));
      svg.appendChild(drawCubeNet(180, 44, 4, 12, 'net-large', '#fde68a'));
      svg.appendChild(el('text', { x: 76, y: 196, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#1e293b', text: '24 × 1 cm²' }, []));
      svg.appendChild(el('text', { x: 276, y: 224, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#1e293b', text: '96 × 1 cm²' }, []));
    } else {
      svg.appendChild(el('rect', { x: 46, y: 78, width: 60, height: 60, rx: 6, fill: '#bae6fd', stroke: '#0369a1', 'stroke-width': 2.5 }, []));
      svg.appendChild(el('rect', { x: 214, y: 52, width: 120, height: 120, rx: 6, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 2.5 }, []));
    }
    return svg;
  }

  function mount(host, ctx) {
    var mode = 'build';
    var probIdx = 0;
    var selected = [];
    var predChoice = null;
    var predRevealed = false;
    var statusMsg = null;

    var wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;';
    host.appendChild(wrap);

    function draw() {
      wrap.innerHTML = '';
      // Mode tabs
      var tabBar = document.createElement('div');
      tabBar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
      var bBuild = makeBtn('tab-build', 'Dán giấy hộp', 'Wrap box', mode === 'build' ? '#0369a1' : '', mode === 'build' ? '#ffffff' : '');
      var bPred = makeBtn('tab-predict', 'Đoán trước', 'Predict', mode === 'predict' ? '#7c3aed' : '', mode === 'predict' ? '#ffffff' : '');
      bBuild.onclick = function () { mode = 'build'; statusMsg = null; draw(); };
      bPred.onclick = function () { mode = 'predict'; statusMsg = null; draw(); };
      tabBar.appendChild(bBuild);
      tabBar.appendChild(bPred);
      wrap.appendChild(tabBar);

      if (mode === 'build') {
        var pBar = document.createElement('div');
        pBar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;';
        PROBLEMS.forEach(function (pr, i) {
          var active = i === probIdx;
          var btn = makeBtn('prob-' + pr.id, pr.short.vi, pr.short.en, active ? '#0f766e' : '', active ? '#ffffff' : '');
          btn.onclick = function () { probIdx = i; selected = []; statusMsg = null; draw(); };
          pBar.appendChild(btn);
        });
        wrap.appendChild(pBar);

        var p = PROBLEMS[probIdx];
        var title = document.createElement('div');
        title.style.cssText = 'font-weight:800;font-size:16px;color:#1e293b;';
        title.className = 'bi';
        title.innerHTML = '<span class="vi">' + p.name.vi + ' — ' + p.a + '×' + p.b + '×' + p.c + ' cm</span> ' +
          '<span class="en">' + p.name.en + ' — ' + p.a + '×' + p.b + '×' + p.c + ' cm</span>';
        wrap.appendChild(title);
        var key = document.createElement('div');
        key.className = 'bi';
        key.style.cssText = 'font-size:15px;color:#334155;';
        key.innerHTML = '<span class="vi">A ở giữa là đáy, A ngoài cùng là nắp. B: trước, sau. C: hai bên.</span> ' +
          '<span class="en">Middle A is the base, outer A is the lid. B: front, back. C: left, right.</span>';
        wrap.appendChild(key);

        var svg = KL.svg.create(400, 256);
        svg.setAttribute('data-role', 'net-svg');
        svg.appendChild(el('rect', { width: 400, height: 256, fill: '#f8fafc', rx: 10 }, []));
        var layout = netLayout(p.a, p.b, p.c);
        layout.forEach(function (f) {
          var isSel = selected.indexOf(f.id) !== -1;
          var st = PAIR_STYLE[f.pair];
          var g = el('g', { class: 'obj-face' }, []);
          g.setAttribute('data-face', f.id);
          g.setAttribute('data-role', 'face-' + f.id);
          g.setAttribute('role', 'button');
          g.style.cursor = 'pointer';
          g.appendChild(el('rect', {
            x: +f.x.toFixed(1), y: +f.y.toFixed(1), width: +f.w.toFixed(1), height: +f.h.toFixed(1),
            fill: isSel ? st.active : st.fill, stroke: st.stroke, 'stroke-width': isSel ? 3 : 2
          }, []));
          var cx = +(f.x + f.w / 2).toFixed(1);
          var cy = +(f.y + f.h / 2).toFixed(1);
          g.appendChild(el('text', {
            x: cx, y: +(cy - 3).toFixed(1), 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800,
            fill: isSel ? '#ffffff' : st.stroke, text: f.pair
          }, []));
          g.appendChild(el('text', {
            x: cx, y: +(cy + 17).toFixed(1), 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700,
            fill: isSel ? '#ffffff' : '#1e293b', text: f.dim
          }, []));
          g.onclick = function () {
            var idx = selected.indexOf(f.id);
            if (idx === -1) selected.push(f.id); else selected.splice(idx, 1);
            statusMsg = null;
            draw();
          };
          svg.appendChild(g);
        });
        wrap.appendChild(svg);

        var actBar = document.createElement('div');
        actBar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
        var bCheck = makeBtn('check-btn', 'Kiểm tra', 'Check', '#15803d', '#ffffff');
        var bClear = makeBtn('clear-btn', 'Bỏ dán', 'Clear', '', '');
        bCheck.onclick = function () {
          var res = check(p, selected);
          if (res.ok) {
            statusMsg = {
              ok: true,
              vi: 'Đúng rồi! ' + paper(p).vi,
              en: 'Right! ' + paper(p).en
            };
            if (ctx && ctx.done) {
              if (p.mode === 'all6') ctx.done('t-wrap-all');
              if (p.mode === 'open5' || p.mode === 'side4') ctx.done('t-wrap-part');
            }
          } else {
            var needVi = p.mode === 'all6' ? 'gói kín cả hộp' : (p.mode === 'open5' ? 'gói hộp không có nắp trên' : 'chỉ dán vòng quanh các mặt bên');
            var needEn = p.mode === 'all6' ? 'wrap the whole closed box' : (p.mode === 'open5' ? 'wrap an open-top box' : 'label only the side faces');
            statusMsg = {
              ok: false,
              vi: 'Chưa khớp. Con xem lại đề cần ' + needVi + ' rồi chọn lại các mặt tương ứng.',
              en: 'Not quite. Re-read that you need to ' + needEn + ' and adjust the faces.'
            };
          }
          draw();
        };
        bClear.onclick = function () { selected = []; statusMsg = null; draw(); };
        actBar.appendChild(bCheck);
        actBar.appendChild(bClear);
        wrap.appendChild(actBar);
      } else {
        var qBox = document.createElement('div');
        qBox.className = 'bi';
        qBox.style.cssText = 'font-weight:800;font-size:16px;color:#1e293b;';
        qBox.innerHTML = '<span class="vi">Hộp lập phương cạnh 4 cm cần giấy gói gấp mấy lần hộp cạnh 2 cm?</span> ' +
          '<span class="en">A 4 cm cube needs how many times as much wrapping paper as a 2 cm cube?</span>';
        wrap.appendChild(qBox);
        wrap.appendChild(renderPredictSvg(predRevealed));

        var pBtns = document.createElement('div');
        pBtns.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
        [
          { val: 2, vi: 'Gấp 2 lần', en: '2 times' },
          { val: 4, vi: 'Gấp 4 lần', en: '4 times' },
          { val: 8, vi: 'Gấp 8 lần', en: '8 times' }
        ].forEach(function (opt) {
          var isPicked = predChoice === opt.val;
          var btn = makeBtn('pred-' + opt.val, opt.vi, opt.en, isPicked ? '#7c3aed' : '', isPicked ? '#ffffff' : '');
          btn.onclick = function () {
            if (predRevealed) return;
            predChoice = opt.val;
            statusMsg = null;
            draw();
          };
          pBtns.appendChild(btn);
        });
        var bRev = makeBtn('pred-reveal', 'Xem hình trải phẳng', 'Show unit squares', '#0369a1', '#ffffff');
        bRev.onclick = function () {
          if (predChoice === null) {
            statusMsg = { ok: false, vi: 'Con chọn một dự đoán trước khi bấm xem hình.', en: 'Pick a prediction before showing the unit squares.' };
            draw();
            return;
          }
          predRevealed = true;
          if (predChoice === 4) {
            statusMsg = {
              ok: true,
              vi: 'Đúng rồi! Cạnh gấp đôi thì mỗi mặt rộng gấp 4 lần (16 ô so với 4 ô), cả 6 mặt cũng gấp 4 lần (96 ô so với 24 ô).',
              en: 'Exactly! Doubling the edge makes each face 4 times larger (16 vs 4 squares), so all 6 faces need 4 times the paper (96 vs 24).'
            };
          } else {
            statusMsg = {
              ok: false,
              vi: 'Khác với con đoán rồi. Mỗi mặt từ 2 hàng 2 ô thành 4 hàng 4 ô: 4 ô thành 16 ô. Cả hộp từ 24 ô thành 96 ô, gấp 4 lần.',
              en: 'Not what you guessed. Each face goes from 2 rows of 2 to 4 rows of 4: 4 squares become 16. The whole box goes from 24 to 96, 4 times as many.'
            };
          }
          if (ctx && ctx.done) ctx.done('t-predict');   // guessing, then looking, is the task; a wrong guess counts too
          draw();
        };
        pBtns.appendChild(bRev);
        wrap.appendChild(pBtns);
      }

      if (statusMsg) {
        var msg = document.createElement('div');
        msg.setAttribute('data-role', 'status-msg');
        msg.className = 'bi';
        msg.style.cssText = 'padding:10px 12px;border-radius:10px;font-weight:700;background:' +
          (statusMsg.ok ? '#dcfce7;color:#14532d' : '#fef3c7;color:#92400e');
        msg.innerHTML = '<span class="vi">' + statusMsg.vi + '</span> <span class="en">' + statusMsg.en + '</span>';
        wrap.appendChild(msg);
      }
    }

    draw();
  }

  mount.model = {
    PROBLEMS: PROBLEMS,
    faces: faces,
    lateral: lateral,
    total: total,
    check: check,
    paper: paper,
    netLayout: netLayout,
    renderPredictSvg: renderPredictSvg
  };
  KL.registerWidget('m5-box-surface/wrap', mount);
})(typeof window !== 'undefined' ? window : globalThis);

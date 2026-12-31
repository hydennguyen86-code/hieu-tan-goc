// Interactive widget: m5-pie-charts/build
// Build a pie chart from survey counts (20 equal 5% wedges) + Predict two-schools 50% comparison.
(function () {
  'use strict';

  var NS_STYLE_ID = 'm5-pie-charts-style';

  function injectStyle() {
    if (typeof document === 'undefined') return;
    if (document.getElementById(NS_STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = NS_STYLE_ID;
    s.textContent =
      '.m5pc-wrap{font-family:inherit;max-width:440px;margin:0 auto}' +
      '.m5pc-tabs{display:flex;gap:8px;margin-bottom:10px}' +
      '.m5pc-tab{flex:1;min-height:56px;padding:8px 10px;border:2px solid #cbd5e1;border-radius:12px;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.m5pc-tab.is-active{background:#1d4ed8;border-color:#1e40af;color:#fff}' +
      '.m5pc-tab.is-active .bi > .en{color:#fff !important}' +
      '.m5pc-card{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:12px}' +
      '.m5pc-status{min-height:52px;padding:10px 12px;border-radius:10px;background:#eff6ff;border:1px solid #bfdbfe;margin:10px 0;font-size:15px;line-height:1.4}' +
      '.m5pc-status.is-ok{background:#ecfdf5;border-color:#6ee7b7}' +
      '.m5pc-status.is-warn{background:#fff7ed;border-color:#fdba74}' +
      '.m5pc-rows{display:flex;flex-direction:column;gap:8px;margin-top:8px}' +
      '.m5pc-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;background:#fff;border:1.5px solid #e2e8f0;border-radius:10px;padding:8px 10px}' +
      '.m5pc-dot{width:16px;height:16px;border-radius:4px;flex-shrink:0}' +
      '.m5pc-label{flex:1 1 calc(100% - 40px);font-weight:600;font-size:15px}' +
      '.m5pc-ctrl{flex:1 1 100%;display:flex;align-items:center;justify-content:center;gap:18px}' +
      '.m5pc-step{min-width:56px;min-height:56px;border-radius:10px;border:2px solid #94a3b8;background:#fff;font-size:20px;font-weight:700;cursor:pointer}' +
      '.m5pc-pct{min-width:54px;text-align:center;font-weight:700;font-size:17px}' +
      '.m5pc-actions{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}' +
      '.m5pc-btn{flex:1;min-height:56px;min-width:120px;padding:8px 12px;border-radius:12px;border:2px solid #1e40af;background:#1d4ed8;color:#fff;font-weight:700;font-size:15px;cursor:pointer}' +
      '.m5pc-btn .bi > .en{color:#fff !important}' +
      '.m5pc-btn-sec{background:#fff;color:#0f172a;border-color:#94a3b8}' +
      '.m5pc-btn-sec .bi > .en{color:#475569 !important}' +
      '.m5pc-guesses{display:flex;flex-direction:column;gap:8px;margin:10px 0}' +
      '.m5pc-guess{min-height:56px;padding:8px 12px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;text-align:left;font-weight:600;font-size:15px;cursor:pointer}' +
      '.m5pc-guess.is-picked{background:#0f766e;border-color:#115e59;color:#fff}' +
      '.m5pc-guess.is-picked .bi > .en{color:#fff !important}' +
      '.m5pc-svg-box{display:flex;justify-content:center;background:#fff;border-radius:12px;border:1px solid #e2e8f0;padding:4px}';
    document.head.appendChild(s);
  }

  var PUZZLES = [
    {
      id: 'arts',
      title: { vi: 'Câu lạc bộ nghệ thuật (20 bạn)', en: 'Arts club survey (20 students)' },
      total: 20,
      groups: [
        { id: 'draw', name: { vi: 'Vẽ tranh', en: 'Drawing' }, count: 8, color: '#2563eb' },
        { id: 'sing', name: { vi: 'Hát', en: 'Singing' }, count: 7, color: '#f59e0b' },
        { id: 'dance', name: { vi: 'Múa', en: 'Dancing' }, count: 5, color: '#10b981' }
      ],
      init: [50, 25, 25]
    },
    {
      id: 'drinks',
      title: { vi: 'Đồ uống yêu thích (20 bạn)', en: 'Favourite drinks (20 students)' },
      total: 20,
      groups: [
        { id: 'water', name: { vi: 'Nước lọc', en: 'Water' }, count: 11, color: '#0284c7' },
        { id: 'orange', name: { vi: 'Nước cam', en: 'Orange juice' }, count: 6, color: '#ea580c' },
        { id: 'milk', name: { vi: 'Sữa tươi', en: 'Fresh milk' }, count: 3, color: '#16a34a' }
      ],
      init: [40, 40, 20]
    },
    {
      id: 'recess',
      title: { vi: 'Trò chơi giờ ra chơi (40 bạn)', en: 'Break-time games (40 students)' },
      total: 40,
      groups: [
        { id: 'shuttle', name: { vi: 'Đá cầu', en: 'Shuttlecock' }, count: 18, color: '#7c3aed' },
        { id: 'rope', name: { vi: 'Nhảy dây', en: 'Skipping' }, count: 14, color: '#db2777' },
        { id: 'read', name: { vi: 'Đọc truyện', en: 'Reading' }, count: 8, color: '#0d9488' }
      ],
      init: [30, 50, 20]
    },
    {
      id: 'garden',
      title: { vi: 'Cây trồng bồn hoa (40 bạn)', en: 'Flowerbed plants (40 students)' },
      total: 40,
      groups: [
        { id: 'moss', name: { vi: 'Mười giờ', en: 'Moss rose' }, count: 10, color: '#e11d48' },
        { id: 'rose', name: { vi: 'Hoa hồng', en: 'Rose' }, count: 12, color: '#2563eb' },
        { id: 'daisy', name: { vi: 'Cúc vàng', en: 'Yellow daisy' }, count: 10, color: '#eab308' },
        { id: 'cactus', name: { vi: 'Xương rồng', en: 'Cactus' }, count: 8, color: '#16a34a' }
      ],
      init: [35, 20, 25, 20]
    }
  ];

  function percent(part, total) {
    if (!total) return 0;
    return Math.round((part * 100) / total);
  }

  function count(pct, total) {
    return Math.round((pct * total) / 100);
  }

  function r2(n) {
    return Math.round(n * 100) / 100;
  }

  function sector(startPercent, pct, cx, cy, r) {
    var x0 = typeof cx === 'number' ? cx : 200;
    var y0 = typeof cy === 'number' ? cy : 112;
    var rad = typeof r === 'number' ? r : 78;
    var startAngle = -Math.PI / 2 + (startPercent / 100) * Math.PI * 2;
    var endAngle = -Math.PI / 2 + ((startPercent + pct) / 100) * Math.PI * 2;
    var midAngle = (startAngle + endAngle) / 2;

    if (pct <= 0) {
      return {
        d: '',
        startAngle: startAngle,
        endAngle: endAngle,
        midAngle: midAngle,
        x1: r2(x0 + rad * Math.cos(startAngle)),
        y1: r2(y0 + rad * Math.sin(startAngle)),
        x2: r2(x0 + rad * Math.cos(startAngle)),
        y2: r2(y0 + rad * Math.sin(startAngle)),
        labelX: x0,
        labelY: y0
      };
    }

    if (pct >= 100) {
      var topY = r2(y0 - rad);
      var botY = r2(y0 + rad);
      return {
        d: 'M ' + x0 + ' ' + topY + ' A ' + rad + ' ' + rad + ' 0 1 1 ' + x0 + ' ' + botY +
          ' A ' + rad + ' ' + rad + ' 0 1 1 ' + x0 + ' ' + topY + ' Z',
        startAngle: startAngle,
        endAngle: startAngle + Math.PI * 2,
        midAngle: midAngle,
        x1: x0,
        y1: topY,
        x2: x0,
        y2: topY,
        labelX: x0,
        labelY: y0
      };
    }

    var x1 = r2(x0 + rad * Math.cos(startAngle));
    var y1 = r2(y0 + rad * Math.sin(startAngle));
    var x2 = r2(x0 + rad * Math.cos(endAngle));
    var y2 = r2(y0 + rad * Math.sin(endAngle));
    var largeArc = pct > 50 ? 1 : 0;
    var d = 'M ' + x0 + ' ' + y0 + ' L ' + x1 + ' ' + y1 +
      ' A ' + rad + ' ' + rad + ' 0 ' + largeArc + ' 1 ' + x2 + ' ' + y2 + ' Z';
    var lr = rad * 0.62;
    return {
      d: d,
      startAngle: startAngle,
      endAngle: endAngle,
      midAngle: midAngle,
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      labelX: r2(x0 + lr * Math.cos(midAngle)),
      labelY: r2(y0 + lr * Math.sin(midAngle))
    };
  }

  /** Khung vẽ có gắn dữ liệu để kiểm; KL.svg.create không nhận data-*. */
  function board(w, hgt, data) {
    var s = KL.svg.create(w, hgt);
    Object.keys(data).forEach(function (k) { s.setAttribute(k, data[k]); });
    return s;
  }

  function svgBiText(x, y, vi, en, opts) {
    var o = opts || {};
    var anchor = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var enFill = o.enFill || '#475569';
    var viSize = o.viSize || 20;
    var enSize = o.enSize || 13;
    var gap = typeof o.gap === 'number' ? o.gap : 22;
    return KL.svg.el('g', { 'class': 'bi-svg' }, [
      KL.svg.el('text', {
        'class': 'vi',
        x: x,
        y: y,
        'text-anchor': anchor,
        'font-size': viSize,
        'font-weight': o.weight || '700',
        fill: fill
      }, [vi]),
      KL.svg.el('text', {
        'class': 'en',
        x: x,
        y: y + gap,
        'text-anchor': anchor,
        'font-size': enSize,
        'font-weight': '600',
        fill: enFill
      }, [en])
    ]);
  }

  function mount(host, ctx) {
    injectStyle();
    var h = KL.ui.h;
    var bi = KL.ui.bi;

    var state = {
      tab: 'build',
      puzzleIdx: 0,
      values: PUZZLES.map(function (p) { return p.init.slice(); }),
      solved: PUZZLES.map(function () { return false; }),
      lastStatus: {
        kind: 'info',
        vi: 'Bấm dấu + hoặc − để chia đủ 100%, rồi bấm Kiểm tra.',
        en: 'Tap + or − to build 100%, then press Check.'
      },
      predChoice: null,
      predRan: false,
      predStatus: {
        kind: 'info',
        vi: 'Cả hai trường đều có 50% bạn đi bộ. Con đoán số bạn đi bộ ở hai trường rồi bấm Xem kết quả.',
        en: 'Both schools have 50% walkers. Predict how the walker counts compare, then press View result.'
      }
    };

    function say(pair) {
      if (KL.speak && typeof KL.speak.say === 'function') {
        KL.speak.say(pair);
      }
    }

    function sumArr(arr) {
      var s = 0;
      for (var i = 0; i < arr.length; i++) s += arr[i];
      return s;
    }

    function drawBuildSvg() {
      var p = PUZZLES[state.puzzleIdx];
      var vals = state.values[state.puzzleIdx];
      var totalPct = sumArr(vals);
      var cx = 200;
      var cy = 132;
      var r = 82;

      var svg = board(400, 260, {
        'data-role': 'pie-board',
        'data-puzzle': p.id,
        'data-total-pct': String(totalPct),
        'data-solved': state.solved[state.puzzleIdx] ? '1' : '0'
      });

      svg.appendChild(svgBiText(200, 24, p.title.vi, p.title.en, { viSize: 20, enSize: 13, gap: 18 }));

      svg.appendChild(KL.svg.el('circle', {
        cx: cx, cy: cy, r: r,
        fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': 2
      }, []));

      var cursor = 0;
      for (var i = 0; i < p.groups.length; i++) {
        var g = p.groups[i];
        var pct = vals[i];
        var drawPct = Math.min(pct, Math.max(0, 100 - cursor));
        if (drawPct > 0) {
          var sec = sector(cursor, drawPct, cx, cy, r);
          svg.appendChild(KL.svg.el('path', {
            d: sec.d,
            fill: g.color,
            stroke: '#ffffff',
            'stroke-width': 2,
            'data-role': 'sector-' + i,
            'data-pct': String(pct)
          }, []));
          if (drawPct >= 15) {
            svg.appendChild(KL.svg.el('text', {
              x: sec.labelX,
              y: sec.labelY + 6,
              'text-anchor': 'middle',
              'font-size': 19,
              'font-weight': '700',
              fill: '#ffffff'
            }, [pct + '%']));
          }
          cursor += drawPct;
        }
      }

      // 20 equal 5% tick marks around the circle
      for (var t = 0; t < 20; t++) {
        var ang = -Math.PI / 2 + (t / 20) * Math.PI * 2;
        var tx1 = r2(cx + (r - 6) * Math.cos(ang));
        var ty1 = r2(cy + (r - 6) * Math.sin(ang));
        var tx2 = r2(cx + r * Math.cos(ang));
        var ty2 = r2(cy + r * Math.sin(ang));
        svg.appendChild(KL.svg.el('line', {
          x1: tx1, y1: ty1, x2: tx2, y2: ty2,
          stroke: '#334155', 'stroke-width': t % 5 === 0 ? 2 : 1, opacity: 0.65
        }, []));
      }

      svg.appendChild(svgBiText(
        200, 232,
        'Tổng hiện tại: ' + totalPct + '% (mỗi vạch 5%)',
        'Current total: ' + totalPct + '% (each tick 5%)',
        { viSize: 19, enSize: 13, gap: 18, fill: totalPct === 100 ? '#047857' : '#b45309' }
      ));

      return svg;
    }

    function drawPredictSvg() {
      var svg = board(400, 230, {
        'data-role': 'predict-board',
        'data-choice': state.predChoice || '',
        'data-ran': state.predRan ? '1' : '0'
      });

      svg.appendChild(svgBiText(200, 24, 'Hai trường cùng có 50% bạn đi bộ', 'Both schools have 50% walking', { viSize: 20, enSize: 13, gap: 18 }));

      // School A (left)
      var ax = 105;
      var ay = 115;
      var ar = 48;
      svg.appendChild(KL.svg.el('circle', { cx: ax, cy: ay, r: ar, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2 }, []));
      var secA = sector(0, 50, ax, ay, ar);
      svg.appendChild(KL.svg.el('path', { d: secA.d, fill: '#2563eb', stroke: '#fff', 'stroke-width': 2 }, []));
      svg.appendChild(KL.svg.el('text', { x: ax + 24, y: ay + 6, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': '700', fill: '#fff' }, ['50%']));
      svg.appendChild(svgBiText(
        ax, 186,
        state.predRan ? 'Trường A: 50 bạn' : 'Trường A (100 bạn)',
        state.predRan ? 'School A: 50 walkers' : 'School A (100 total)',
        { viSize: 19, enSize: 13, gap: 18, fill: '#1e3a8a' }
      ));

      // School B (right)
      var bx = 295;
      var by = 115;
      var br = 48;
      svg.appendChild(KL.svg.el('circle', { cx: bx, cy: by, r: br, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2 }, []));
      var secB = sector(0, 50, bx, by, br);
      svg.appendChild(KL.svg.el('path', { d: secB.d, fill: '#0d9488', stroke: '#fff', 'stroke-width': 2 }, []));
      svg.appendChild(KL.svg.el('text', { x: bx + 24, y: by + 6, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': '700', fill: '#fff' }, ['50%']));
      svg.appendChild(svgBiText(
        bx, 186,
        state.predRan ? 'Trường B: 100 bạn' : 'Trường B (200 bạn)',
        state.predRan ? 'School B: 100 walkers' : 'School B (200 total)',
        { viSize: 19, enSize: 13, gap: 18, fill: '#115e59' }
      ));

      return svg;
    }

    function adjustGroup(idx, delta) {
      var vals = state.values[state.puzzleIdx];
      var next = vals[idx] + delta;
      if (next < 0) next = 0;
      if (next > 100) next = 100;
      vals[idx] = next;
      state.solved[state.puzzleIdx] = false;
      var g = PUZZLES[state.puzzleIdx].groups[idx];
      var msg = {
        kind: 'info',
        vi: 'Nhóm ' + g.name.vi + ' đang là ' + next + '%. Tổng hiện tại là ' + sumArr(vals) + '%.',
        en: g.name.en + ' is now ' + next + '%. Current total is ' + sumArr(vals) + '%.'
      };
      state.lastStatus = msg;
      say(msg);
      render();
    }

    function checkPuzzle() {
      var p = PUZZLES[state.puzzleIdx];
      var vals = state.values[state.puzzleIdx];
      var totalPct = sumArr(vals);

      var mismatch = null;
      for (var i = 0; i < p.groups.length; i++) {
        var target = percent(p.groups[i].count, p.total);
        if (vals[i] !== target) {
          mismatch = { group: p.groups[i], dir: vals[i] > target ? 'wide' : 'narrow' };
          break;
        }
      }

      if (!mismatch && totalPct === 100) {
        state.solved[state.puzzleIdx] = true;
        if (ctx && typeof ctx.done === 'function') {
          ctx.done('build-one');
          var allDone = true;
          for (var k = 0; k < state.solved.length; k++) {
            if (!state.solved[k]) allDone = false;
          }
          if (allDone) ctx.done('build-all');
        }
        var okMsg = {
          kind: 'ok',
          vi: 'Đúng rồi! Các phần quạt khớp số liệu khảo sát và cộng đủ 100%.',
          en: 'Correct! Every slice matches the survey counts and adds up to 100%.'
        };
        state.lastStatus = okMsg;
        say(okMsg);
        render();
        return;
      }

      state.solved[state.puzzleIdx] = false;
      var warnMsg;
      if (totalPct !== 100 && mismatch) {
        warnMsg = {
          kind: 'warn',
          vi: 'Tổng đang là ' + totalPct + '%, chưa đúng 100%. Phần ' + mismatch.group.name.vi +
            (mismatch.dir === 'wide' ? ' đang rộng hơn cần có.' : ' đang hẹp hơn cần có.'),
          en: 'Total is ' + totalPct + '%, not 100% yet. ' + mismatch.group.name.en +
            (mismatch.dir === 'wide' ? ' is wider than needed.' : ' is narrower than needed.')
        };
      } else if (mismatch) {
        warnMsg = {
          kind: 'warn',
          vi: 'Tổng đã đủ 100%, nhưng phần ' + mismatch.group.name.vi +
            (mismatch.dir === 'wide' ? ' đang rộng hơn cần có.' : ' đang hẹp hơn cần có.'),
          en: 'Total is 100%, but ' + mismatch.group.name.en +
            (mismatch.dir === 'wide' ? ' is wider than needed.' : ' is narrower than needed.')
        };
      } else {
        warnMsg = {
          kind: 'warn',
          vi: 'Tổng các phần phải bằng 100%. Con kiểm tra lại từng nhóm nhé.',
          en: 'The slices must add up to 100%. Check each group again.'
        };
      }
      state.lastStatus = warnMsg;
      say(warnMsg);
      render();
    }

    function nextPuzzle() {
      state.puzzleIdx = (state.puzzleIdx + 1) % PUZZLES.length;
      var p = PUZZLES[state.puzzleIdx];
      var msg = {
        kind: 'info',
        vi: 'Đề mới: ' + p.title.vi + '. Con chỉnh các phần quạt rồi bấm Kiểm tra.',
        en: 'New puzzle: ' + p.title.en + '. Adjust the slices and press Check.'
      };
      state.lastStatus = msg;
      say(msg);
      render();
    }

    function pickGuess(choice) {
      state.predChoice = choice;
      state.predRan = false;
      var labelMap = {
        equal: { vi: 'Bằng nhau', en: 'Equal' },
        a: { vi: 'Trường A nhiều hơn', en: 'School A has more' },
        b: { vi: 'Trường B nhiều hơn', en: 'School B has more' }
      };
      var msg = {
        kind: 'info',
        vi: 'Con đã đoán: ' + labelMap[choice].vi + '. Giờ bấm Xem kết quả nhé.',
        en: 'Your guess: ' + labelMap[choice].en + '. Now press View result.'
      };
      state.predStatus = msg;
      say(msg);
      render();
    }

    function runPredict() {
      if (!state.predChoice) {
        var askMsg = {
          kind: 'warn',
          vi: 'Con hãy chọn một dự đoán trước khi bấm Xem kết quả nhé.',
          en: 'Pick a prediction first before pressing View result.'
        };
        state.predStatus = askMsg;
        say(askMsg);
        render();
        return;
      }
      state.predRan = true;
      if (ctx && typeof ctx.done === 'function') {
        ctx.done('predict-schools');
      }
      var resMsg = state.predChoice === 'b'
        ? {
            kind: 'ok',
            vi: 'Đúng như con đoán! 50% của 100 là 50 bạn, còn 50% của 200 là 100 bạn.',
            en: 'Spot on! 50% of 100 is 50 walkers, while 50% of 200 is 100 walkers.'
          }
        : {
            kind: 'info',
            vi: 'Nhìn kết quả nhé: 50% của 100 là 50 bạn, còn 50% của 200 là 100 bạn. Tổng lớn hơn nên cùng 50% vẫn nhiều bạn hơn.',
            en: 'Look at the result: 50% of 100 is 50 walkers, while 50% of 200 is 100 walkers. A larger total gives more walkers for the same 50%.'
          };
      state.predStatus = resMsg;
      say(resMsg);
      render();
    }

    function render() {
      KL.ui.clear(host);

      var tabBar = h('div', { 'class': 'm5pc-tabs' }, [
        h('button', {
          type: 'button',
          'class': 'm5pc-tab' + (state.tab === 'build' ? ' is-active' : ''),
          'data-role': 'tab-build',
          onclick: function () {
            state.tab = 'build';
            say(state.lastStatus);
            render();
          }
        }, [bi({ vi: 'Chia hình quạt', en: 'Build pie' })]),
        h('button', {
          type: 'button',
          'class': 'm5pc-tab' + (state.tab === 'predict' ? ' is-active' : ''),
          'data-role': 'tab-predict',
          onclick: function () {
            state.tab = 'predict';
            say(state.predStatus);
            render();
          }
        }, [bi({ vi: 'Đoán trước', en: 'Predict' })])
      ]);

      var body;
      if (state.tab === 'build') {
        var p = PUZZLES[state.puzzleIdx];
        var vals = state.values[state.puzzleIdx];
        var solvedCount = 0;
        for (var s = 0; s < state.solved.length; s++) if (state.solved[s]) solvedCount++;

        var rows = [];
        for (var i = 0; i < p.groups.length; i++) {
          (function (idx) {
            var g = p.groups[idx];
            rows.push(h('div', { 'class': 'm5pc-row' }, [
              h('span', { 'class': 'm5pc-dot', style: 'background:' + g.color }, []),
              h('div', { 'class': 'm5pc-label' }, [
                bi({
                  vi: g.name.vi + ': ' + g.count + ' / ' + p.total + ' bạn',
                  en: g.name.en + ': ' + g.count + ' / ' + p.total + ' students'
                })
              ]),
              h('div', { 'class': 'm5pc-ctrl' }, [
                h('button', {
                  type: 'button',
                  'class': 'm5pc-step',
                  'data-role': 'dec-' + idx,
                  'aria-label': 'Bớt 5% ' + g.name.vi + ' / 5% less ' + g.name.en,
                  onclick: function () { adjustGroup(idx, -5); }
                }, ['−']),
                h('span', { 'class': 'm5pc-pct', 'data-role': 'val-' + idx }, [vals[idx] + '%']),
                h('button', {
                  type: 'button',
                  'class': 'm5pc-step',
                  'data-role': 'inc-' + idx,
                  'aria-label': 'Thêm 5% ' + g.name.vi + ' / 5% more ' + g.name.en,
                  onclick: function () { adjustGroup(idx, 5); }
                }, ['+'])
              ])
            ]));
          })(i);
        }

        var statusCls = 'm5pc-status' +
          (state.lastStatus.kind === 'ok' ? ' is-ok' : state.lastStatus.kind === 'warn' ? ' is-warn' : '');

        body = h('div', { 'class': 'm5pc-card' }, [
          h('div', { 'class': 'm5pc-svg-box' }, [drawBuildSvg()]),
          h('div', { 'class': statusCls, 'data-role': 'status' }, [
            bi({ vi: state.lastStatus.vi, en: state.lastStatus.en })
          ]),
          h('div', { 'class': 'm5pc-rows' }, rows),
          h('div', { 'class': 'm5pc-actions' }, [
            h('button', {
              type: 'button',
              'class': 'm5pc-btn',
              'data-role': 'check-btn',
              onclick: checkPuzzle
            }, [bi({ vi: 'Kiểm tra', en: 'Check' })]),
            h('button', {
              type: 'button',
              'class': 'm5pc-btn m5pc-btn-sec',
              'data-role': 'next-puzzle',
              onclick: nextPuzzle
            }, [bi({
              vi: 'Đề tiếp (' + solvedCount + '/' + PUZZLES.length + ')',
              en: 'Next (' + solvedCount + '/' + PUZZLES.length + ')'
            })])
          ])
        ]);
      } else {
        var pCls = 'm5pc-status' +
          (state.predStatus.kind === 'ok' ? ' is-ok' : state.predStatus.kind === 'warn' ? ' is-warn' : '');

        body = h('div', { 'class': 'm5pc-card' }, [
          h('div', { 'class': 'm5pc-svg-box' }, [drawPredictSvg()]),
          h('div', { 'class': pCls, 'data-role': 'pred-status' }, [
            bi({ vi: state.predStatus.vi, en: state.predStatus.en })
          ]),
          h('div', { 'class': 'm5pc-guesses' }, [
            h('button', {
              type: 'button',
              'class': 'm5pc-guess' + (state.predChoice === 'equal' ? ' is-picked' : ''),
              'data-role': 'pred-equal',
              onclick: function () { pickGuess('equal'); }
            }, [bi({ vi: 'Số bạn đi bộ hai trường bằng nhau', en: 'Both schools have the same walkers' })]),
            h('button', {
              type: 'button',
              'class': 'm5pc-guess' + (state.predChoice === 'a' ? ' is-picked' : ''),
              'data-role': 'pred-a',
              onclick: function () { pickGuess('a'); }
            }, [bi({ vi: 'Trường A có nhiều bạn đi bộ hơn', en: 'School A has more walkers' })]),
            h('button', {
              type: 'button',
              'class': 'm5pc-guess' + (state.predChoice === 'b' ? ' is-picked' : ''),
              'data-role': 'pred-b',
              onclick: function () { pickGuess('b'); }
            }, [bi({ vi: 'Trường B có nhiều bạn đi bộ hơn', en: 'School B has more walkers' })])
          ]),
          h('div', { 'class': 'm5pc-actions' }, [
            h('button', {
              type: 'button',
              'class': 'm5pc-btn',
              'data-role': 'pred-run',
              onclick: runPredict
            }, [bi({ vi: 'Xem kết quả', en: 'View result' })])
          ])
        ]);
      }

      host.appendChild(h('div', { 'class': 'm5pc-wrap' }, [tabBar, body]));
    }

    render();
  }

  mount.model = {
    PUZZLES: PUZZLES,
    percent: percent,
    count: count,
    sector: sector
  };

  KL.registerWidget('m5-pie-charts/build', mount);
})();

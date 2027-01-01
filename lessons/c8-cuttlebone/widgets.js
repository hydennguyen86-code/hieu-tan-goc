/* Interactive lab for c8-cuttlebone:
 * Two predict-before-result games (6 cases x 3 picks each, need 4 first-try hits):
 *  - Game 1 (gas): "Thu được bao nhiêu khí?" — sample supposed 2 g cuttlebone in 200 ml excess vinegar yields 400 ml gas.
 *  - Game 2 (sub): "Chất nào đây?" — calcium carbonate vs stomach acid vs carbon dioxide.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    BONE = '#fefce8', BIRD = '#22c55e', VINEGAR = '#fef08a',
    BUBBLE = '#2563eb', CALC = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|ml|mL|phút|tuần|lần|lượt|câu|ly|muỗng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|ml|mL|min|minutes?|weeks?|times?|trials?|runs?|cases?|cups?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, r, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || INK) + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  /* Shared drawing helpers exported via MODEL.draw */
  function cuttlebone(cx, cy, rx, ry) {
    return path('M' + cx + ',' + (cy - ry) + ' Q' + (cx + rx) + ',' + (cy - ry * 0.4) + ' ' + (cx + rx * 0.9) + ',' + cy + ' Q' + (cx + rx) + ',' + (cy + ry * 0.4) + ' ' + cx + ',' + (cy + ry) + ' Q' + (cx - rx) + ',' + (cy + ry * 0.4) + ' ' + (cx - rx * 0.9) + ',' + cy + ' Q' + (cx - rx) + ',' + (cy - ry * 0.4) + ' ' + cx + ',' + (cy - ry) + ' Z', SLATE, 2, BONE);
  }
  function bird(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="16" ry="11" fill="' + BIRD + '" stroke="#15803d" stroke-width="1.6"/>' +
      dot(cx + 12, cy - 8, 8, BIRD, '#15803d', 1.6) +
      dot(cx + 15, cy - 9, 1.8, INK, 'none', 0) +
      path('M' + (cx + 20) + ',' + (cy - 8) + ' L' + (cx + 27) + ',' + (cy - 6) + ' L' + (cx + 20) + ',' + (cy - 4) + ' Z', AMBER, 1.2, '#f59e0b') +
      path('M' + (cx - 14) + ',' + (cy + 2) + ' L' + (cx - 26) + ',' + (cy + 8) + ' L' + (cx - 14) + ',' + (cy + 8) + ' Z', '#15803d', 1.3, '#16a34a');
  }
  function cageBars(x, y, w, h) {
    var s = rect(x, y, w, h, '#f8fafc', SLATE, 2, 10);
    for (var bx = x + 22; bx < x + w - 12; bx += 24) {
      s += path('M' + bx + ',' + y + ' V' + (y + h), '#cbd5e1', 1.8);
    }
    return s;
  }
  function cup(x, y, w, h, liquid, wallColor) {
    var wall = wallColor || LINE;
    return rect(x + 4, y + Math.round(h * 0.4), w - 8, Math.round(h * 0.56), liquid || VINEGAR, 'none', 0, 4) +
      path('M' + x + ',' + y + ' V' + (y + h - 6) + ' Q' + x + ',' + (y + h) + ' ' + (x + 6) + ',' + (y + h) + ' H' + (x + w - 6) + ' Q' + (x + w) + ',' + (y + h) + ' ' + (x + w) + ',' + (y + h - 6) + ' V' + y, wall, 3, 'none');
  }
  function bubbles(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], p[2] || 3.5, '#ffffff', BUBBLE, 1.6); }).join('');
  }
  function crumbs(x, y, count, color) {
    var s = '';
    for (var i = 0; i < count; i++) {
      s += dot(x + (i % 4) * 9, y - Math.floor(i / 4) * 6, 3.2, color || BONE, SLATE, 1.1);
    }
    return s;
  }
  function calciumDots(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], 4, CALC, '#9a3412', 1.1); }).join('');
  }

  var NEED = 4;
  var GAS_PICKS = [
    q('Ít hơn 400 ml', 'Less than 400 mL'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 400 ml', 'More than 400 mL')
  ];
  var SUB_PICKS = [
    q('Calcium carbonate', 'Calcium carbonate'),
    q('Acid dạ dày', 'Stomach acid'),
    q('Carbon dioxide', 'Carbon dioxide')
  ];

  /* Game 1: exact answer sequence [1, 0, 0, 2, 2, 1] */
  var GAS_CASES = [
    {
      name: q('Đổi màu cái ly', 'Swap cup colour'),
      ans: 1,
      res: q('~400 ml', '~400 mL'),
      note: q('Giả sử vẫn chừng 400 ml: màu cái ly ở ngoài không đổi lượng mai mực tham gia phản ứng.', 'Still ~400 mL (supposed): cup colour does not change how much cuttlebone reacts.'),
      scene: function () {
        return cup(48, 28, 96, 102, VINEGAR, '#9333ea') + crumbs(80, 118, 4) + bubbles([[76, 86], [96, 74], [112, 90]]);
      }
    },
    {
      name: q('Chỉ bỏ 1 g vụn', 'Only 1 g crumbs'),
      ans: 0,
      res: q('~200 ml', '~200 mL'),
      note: q('Giả sử còn chừng 200 ml: lượng vụn mai mực giảm nửa nên khí sinh ra cũng giảm nửa.', 'Down to ~200 mL (supposed): halving the cuttlebone crumbs halves the gas produced.'),
      scene: function () {
        return cup(48, 28, 96, 102, VINEGAR) + crumbs(88, 118, 2) + bubbles([[88, 86], [102, 78]]);
      }
    },
    {
      name: q('Nửa vụn là cát', 'Half is sand'),
      ans: 0,
      res: q('~200 ml', '~200 mL'),
      note: q('Giả sử còn chừng 200 ml: cát không phản ứng với giấm nên chỉ nửa lượng mai mực tạo khí.', 'Down to ~200 mL (supposed): sand does not react with vinegar, leaving half as much reactive solid.'),
      scene: function () {
        return cup(48, 28, 96, 102, VINEGAR) + crumbs(78, 118, 2) + crumbs(100, 118, 2, '#d97706') + bubbles([[84, 86], [98, 76]]);
      }
    },
    {
      name: q('Bỏ 4 g vụn mai', 'Add 4 g crumbs'),
      ans: 2,
      res: q('~800 ml', '~800 mL'),
      note: q('Giả sử lên chừng 800 ml: gấp đôi lượng mai mực trong giấm dư tạo ra gấp đôi lượng khí.', 'Up to ~800 mL (supposed): doubling cuttlebone in excess vinegar doubles the gas formed.'),
      scene: function () {
        return cup(48, 28, 96, 102, VINEGAR) + crumbs(78, 118, 8) + bubbles([[72, 82], [90, 68], [108, 74], [120, 88], [96, 94]]);
      }
    },
    {
      name: q('Bỏ 3 g vụn mai', 'Add 3 g crumbs'),
      ans: 2,
      res: q('~600 ml', '~600 mL'),
      note: q('Giả sử lên chừng 600 ml: nhiều mai mực hơn trong giấm dư nên thu được nhiều khí hơn.', 'Up to ~600 mL (supposed): more cuttlebone in excess vinegar produces more gas.'),
      scene: function () {
        return cup(48, 28, 96, 102, VINEGAR) + crumbs(78, 118, 6) + bubbles([[74, 84], [92, 70], [110, 78], [100, 92]]);
      }
    },
    {
      name: q('Giã vụn mịn hơn', 'Crush crumbs finer'),
      ans: 1,
      res: q('~400 ml', '~400 mL'),
      note: q('Giả sử vẫn chừng 400 ml: giã mịn làm sủi nhanh hơn, còn tổng khí khi xong vẫn theo 2 g mai.', 'Still ~400 mL (supposed): finer crumbs react faster, yet total gas still depends on the 2 g mass.'),
      scene: function () {
        return cup(48, 28, 96, 102, VINEGAR) + crumbs(78, 118, 4) + bubbles([[74, 82], [94, 72], [112, 84]]);
      }
    }
  ];

  /* Game 2: exact answer sequence [0, 2, 2, 1, 1, 0] */
  var SUB_CASES = [
    {
      name: q('Tạo phần lớn miếng mai', 'Forms most of piece'),
      ans: 0,
      note: q('Calcium carbonate là muối tạo nên phần lớn độ cứng của miếng mai mực.', 'Calcium carbonate is the salt that forms most of the hard cuttlebone.'),
      scene: function () {
        return rect(24, 24, 152, 110, '#f8fafc', SLATE, 2, 10) + cuttlebone(100, 79, 26, 44);
      }
    },
    {
      name: q('Mới sinh ra, thể khí', 'Newly formed gas'),
      ans: 2,
      note: q('Carbon dioxide là sản phẩm mới ở thể khí sinh ra khi muối carbonate gặp acid.', 'Carbon dioxide is the newly formed gas product when carbonate meets acid.'),
      scene: function () {
        return cup(48, 28, 96, 102, VINEGAR) + bubbles([[82, 56, 5], [102, 42, 6], [116, 60, 4.5]]);
      }
    },
    {
      name: q('Tạo các bọt sủi lên', 'Forms rising bubbles'),
      ans: 2,
      note: q('Các bọt khí sủi lên trong ly giấm hay dạ dày chính là khí carbon dioxide.', 'The rising bubbles seen fizzing up are carbon dioxide gas.'),
      scene: function () {
        return cup(48, 28, 96, 102, VINEGAR) + crumbs(82, 118, 4) + bubbles([[76, 94], [92, 80], [108, 90], [98, 66]]);
      }
    },
    {
      name: q('Có sẵn trong dạ dày', 'In bird’s stomach'),
      ans: 1,
      note: q('Dạ dày chim có sẵn hydrochloric acid phản ứng với vụn mai mực.', 'A bird’s stomach contains hydrochloric acid that reacts with cuttlebone crumbs.'),
      scene: function () {
        return rect(24, 24, 152, 110, '#fff7ed', AMBER, 2, 10) + bird(98, 82);
      }
    },
    {
      name: q('Làm quỳ tím hoá đỏ', 'Turns litmus red'),
      ans: 1,
      note: q('Dung dịch acid có tính chất đặc trưng là làm giấy quỳ tím chuyển sang màu đỏ.', 'Acids characteristically turn purple litmus paper red.'),
      scene: function () {
        return cup(48, 28, 96, 102, VINEGAR) + rect(88, 36, 16, 54, '#ef4444', RED, 1.5, 3);
      }
    },
    {
      name: q('Không tan trong nước', 'Insoluble in water'),
      ans: 0,
      note: q('Calcium carbonate hầu như không tan trong nước lã; để trong nước nó nằm nguyên.', 'Calcium carbonate barely dissolves in plain water and stays solid until acid arrives.'),
      scene: function () {
        return cup(48, 28, 96, 102, '#dbeafe') + crumbs(80, 118, 4);
      }
    }
  ];

  function drawState(mode, idx, revealed) {
    var list = mode === 'gas' ? GAS_CASES : SUB_CASES;
    var c = list[idx];
    var inner = c.scene();
    if (!revealed) {
      inner += rect(206, 22, 174, 62, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
        same(293, 62, '?', RED, 34) +
        lab(293, 114, 'đoán trước đã', 'guess first', BLUE, 22);
    } else if (mode === 'gas') {
      var col = c.ans === 0 ? RED : c.ans === 2 ? GREEN : BLUE;
      var bg = c.ans === 0 ? '#fef2f2' : c.ans === 2 ? '#f0fdf4' : '#eff6ff';
      var gShort = [q('Ít hơn', 'Less'), q('Vẫn thế', 'Same'), q('Nhiều hơn', 'More')][c.ans];
      inner += rect(206, 22, 174, 62, bg, col, 2.5, 10) +
        lab(293, 44, c.res.vi, c.res.en, col, 22) +
        lab(293, 114, gShort.vi, gShort.en, col, 22);
    } else {
      var pCol = c.ans === 0 ? INK : c.ans === 1 ? RED : BLUE;
      var pBg = c.ans === 0 ? '#f8fafc' : c.ans === 1 ? '#fef2f2' : '#eff6ff';
      var pShort = [q('A: Muối', 'A: CaCO₃'), q('B: Acid', 'B: HCl'), q('C: Khí CO₂', 'C: CO₂ gas')][c.ans];
      inner += rect(206, 22, 174, 62, pBg, pCol, 2.5, 10) +
        lab(293, 44, pShort.vi, pShort.en, pCol, 22) +
        lab(293, 114, 'xong câu này', 'case solved', GREEN, 22);
    }
    return S.card(inner, 162);
  }

  var MODEL = {
    need: NEED,
    gasCases: GAS_CASES,
    subCases: SUB_CASES,
    gasPicks: GAS_PICKS,
    subPicks: SUB_PICKS,
    drawState: drawState,
    draw: {
      path: path, rect: rect, dot: dot, cuttlebone: cuttlebone, bird: bird,
      cageBars: cageBars, cup: cup, bubbles: bubbles, crumbs: crumbs, calciumDots: calciumDots
    }
  };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 'gas', idx = 0;
    var lock = { gas: {}, sub: {} };
    var hit = { gas: {}, sub: {} };
    var done = { gas: false, sub: false };

    function score(m) { return Object.keys(hit[m]).length; }

    function stuck() {
      return !done[mode] && Object.keys(lock[mode]).length >= 6;
    }

    /* Every case used but too few hits: open the missed ones again. */
    function reopen() {
      if (!stuck()) return;
      Object.keys(lock[mode]).forEach(function (i) { if (!hit[mode][i]) delete lock[mode][i]; });
    }

    function pick(choice) {
      var list = mode === 'gas' ? GAS_CASES : SUB_CASES;
      var k = String(idx);
      if (!lock[mode][k]) {
        lock[mode][k] = true;
        if (choice === list[idx].ans) hit[mode][k] = true;
      }
      if (!done[mode] && score(mode) >= NEED) {
        done[mode] = true;
        if (ctx && ctx.done) ctx.done(mode === 'gas' ? 'c8mm-t1' : 'c8mm-t2');
      }
      render();
    }

    function render() {
      clear(container);
      var list = mode === 'gas' ? GAS_CASES : SUB_CASES;
      var picks = mode === 'gas' ? GAS_PICKS : SUB_PICKS;
      var k = String(idx);
      var revealed = !!lock[mode][k];
      var c = list[idx];

      var modeRow = h('div', { class: 'wk-seg', 'data-role': 'mode' }, [
        h('button', {
          type: 'button', 'data-mode': 'gas', 'data-value': '0',
          'aria-pressed': String(mode === 'gas'),
          onclick: function () { mode = 'gas'; idx = 0; render(); }
        }, [bi(q('1. Thu được bao nhiêu khí? (' + score('gas') + '/' + NEED + ')', '1. How much gas? (' + score('gas') + '/' + NEED + ')'))]),
        h('button', {
          type: 'button', 'data-mode': 'sub', 'data-value': '1',
          'aria-pressed': String(mode === 'sub'),
          onclick: function () { mode = 'sub'; idx = 0; render(); }
        }, [bi(q('2. Chất nào đây? (' + score('sub') + '/' + NEED + ')', '2. Which substance? (' + score('sub') + '/' + NEED + ')'))])
      ]);

      var caseRow = h('div', { class: 'wk-seg', 'data-role': 'case' }, list.map(function (it, i) {
        var mark = hit[mode][String(i)] ? ' ✓' : (lock[mode][String(i)] ? ' •' : '');
        return h('button', {
          type: 'button', 'data-case': String(i), 'data-value': String(i),
          'aria-pressed': String(i === idx),
          onclick: function () { idx = i; reopen(); render(); }
        }, [bi(q((i + 1) + '. ' + it.name.vi + mark, (i + 1) + '. ' + it.name.en + mark))]);
      }));

      var pic = h('div', { 'data-role': 'picture' });
      pic.innerHTML = drawState(mode, idx, revealed);

      var pickRow = h('div', { class: 'wk-seg', 'data-role': 'pick' }, picks.map(function (p, i) {
        return h('button', {
          type: 'button', 'data-pick': String(i), 'data-value': String(i),
          'aria-pressed': String(revealed && c.ans === i),
          onclick: function () { pick(i); }
        }, [bi(p)]);
      }));

      var msgText = !revealed
        ? (mode === 'gas'
          ? q('Mẫu giả sử 2 g vụn mai mực trong 200 ml giấm dư tạo 400 ml khí. Con đoán trước rồi chọn.', 'Sample 2 g crumbs in 200 mL excess vinegar yields 400 mL gas (supposed). Predict first.')
          : q('Đọc mô tả câu ' + (idx + 1) + ', đoán xem chất nào rồi bấm chọn.', 'Read case ' + (idx + 1) + ', predict which substance it is, then choose.'))
        : (hit[mode][k]
          ? q('Trúng ngay lần đầu! ' + c.note.vi, 'Right on the first try! ' + c.note.en)
          : q('Chưa khớp lần đầu: ' + c.note.vi, 'Missed first try: ' + c.note.en));
      if (stuck()) msgText = q(msgText.vi + ' Bấm một câu để đoán lại các câu chưa trúng.', msgText.en + ' Tap a case to retry the ones you missed.');

      var msg = h('div', { class: 'wk-msg', 'data-role': 'msg' }, [bi(msgText)]);
      container.appendChild(modeRow);
      container.appendChild(caseRow);
      container.appendChild(pic);
      container.appendChild(pickRow);
      container.appendChild(msg);
    }

    render();
  }

  mount.model = MODEL;
  KL.registerWidget('c8-cuttlebone/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

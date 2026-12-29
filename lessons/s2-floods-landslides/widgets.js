/* [Gemini] s2-floods-landslides widgets (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Ý tưởng thí nghiệm so sánh đồi có cây / đồi trọc chịu mưa lấy cảm hứng từ thiết kế LOP1-LOP2.md §3.6
 * và CK-12 2nd Grade for Utah SEEd (2.1.2, 2.1.3, CC BY-NC 3.0 — chỉ lấy ý, toàn bộ mã và hình tự viết mới).
 * Lưu ý mô hình: các mức đất trôi (amount 0..5) là mức MINH HOẠ, không phải số đo lượng mưa hay sạt lở thực tế.
 * Cây giúp giảm đất trôi nhưng khi mưa lớn vẫn có thể trôi một ít (không nói quá "không bao giờ sạt").
 * Pure model: KL.widgets['s2-floods-landslides/hill'].model -> slide(rain, trees).
 * Shared art helpers: KL.widgets['s2-floods-landslides/hill'].art.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------- pure model (illustrative, not real measurements) ---------------- */
  var RAINS = ['light', 'medium', 'heavy'];
  var TABLE = {
    light:  { wooded: { slides: false, amount: 0 }, bare: { slides: false, amount: 1 } },
    medium: { wooded: { slides: false, amount: 1 }, bare: { slides: true,  amount: 3 } },
    heavy:  { wooded: { slides: true,  amount: 2 }, bare: { slides: true,  amount: 5 } }
  };

  /** slide(rain, trees) -> { slides: boolean, amount: 0..5 }.
   *  Increases with rain ('light' < 'medium' < 'heavy'), decreases with trees (true < false). */
  function slide(rain, trees) {
    var r = TABLE[rain] ? rain : 'light';
    var key = trees ? 'wooded' : 'bare';
    var res = TABLE[r][key];
    return { slides: res.slides, amount: res.amount };
  }

  var model = {
    RAINS: RAINS,
    slide: slide
  };

  /* ---------------- shared SVG drawing helpers ---------------- */
  function cloud(cx, cy, s, fill) {
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<path d="M-36,12 Q-48,12 -46,-2 Q-44,-14 -28,-12 Q-24,-28 -4,-26 Q12,-36 26,-20 Q44,-22 44,-4 Q52,4 44,12 Z" fill="' + (fill || '#94a3b8') + '" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/></g>';
  }

  function rainDrops(x0, x1, y0, y1, level) {
    if (!level || level === 'none') return '';
    var count = level === 'heavy' ? 14 : (level === 'medium' ? 8 : 4);
    var step = (x1 - x0) / Math.max(1, count - 1);
    var o = '';
    for (var i = 0; i < count; i++) {
      var x = x0 + i * step;
      var y = y0 + (i % 3) * 14;
      o += '<line x1="' + x.toFixed(1) + '" y1="' + y + '" x2="' + (x - 6).toFixed(1) + '" y2="' + (y + 15) + '" stroke="#2563eb" stroke-width="' + (level === 'heavy' ? 3.5 : 2.5) + '" stroke-linecap="round"/>';
    }
    if (level === 'heavy') {
      for (var j = 0; j < 7; j++) {
        var x2 = x0 + 12 + j * ((x1 - x0 - 24) / 6);
        var y2 = y1 - 22 + (j % 2) * 10;
        o += '<line x1="' + x2.toFixed(1) + '" y1="' + y2 + '" x2="' + (x2 - 6).toFixed(1) + '" y2="' + (y2 + 15) + '" stroke="#1d4ed8" stroke-width="3.5" stroke-linecap="round"/>';
      }
    }
    return o;
  }

  function treeWithRoots(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      // Underground roots
      '<path d="M0,0 Q-10,14 -22,20 M0,0 Q-4,18 -6,26 M0,0 Q8,16 18,22 M-6,10 Q-16,12 -20,14" fill="none" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>' +
      // Trunk
      '<rect x="-5" y="-36" width="10" height="36" fill="#92400e"/>' +
      // Canopy
      '<circle cx="0" cy="-48" r="22" fill="#16a34a" stroke="#166534" stroke-width="2.5"/>' +
      '<circle cx="-12" cy="-40" r="14" fill="#22c55e" stroke="#166534" stroke-width="2"/>' +
      '<circle cx="12" cy="-40" r="14" fill="#22c55e" stroke="#166534" stroke-width="2"/>' +
      '</g>';
  }

  function soilClumps(baseX, baseY, amount, s) {
    s = s || 1;
    if (!amount || amount <= 0) return '';
    var pts = [
      [0, 0, 10, 6], [22, 6, 11, 6], [46, 10, 12, 7], [70, 12, 13, 7], [96, 12, 14, 8]
    ];
    var o = '';
    for (var i = 0; i < Math.min(amount, pts.length); i++) {
      var p = pts[i];
      o += '<g class="obj-soil"><ellipse cx="' + (baseX + p[0] * s).toFixed(1) + '" cy="' + (baseY + p[1] * s).toFixed(1) + '" rx="' + (p[2] * s).toFixed(1) + '" ry="' + (p[3] * s).toFixed(1) + '" fill="#fcd9a4" stroke="#451a03" stroke-width="2"/></g>';
    }
    return o;
  }

  /** Draw a single hillside scene (400 x 220).
   *  rained: boolean — when true, shows rain drops and soil wash according to slide(rain, trees). */
  function hillScene(rain, trees, rained) {
    var sky = rain === 'heavy' ? '#cbd5e1' : (rain === 'medium' ? '#dbeafe' : '#e0f2fe');
    var o = '<rect width="400" height="220" rx="16" fill="' + sky + '"/>';
    // Clouds
    o += cloud(110, 38, 0.9, rain === 'heavy' ? '#64748b' : '#94a3b8');
    o += cloud(260, 34, 1.0, rain === 'heavy' ? '#64748b' : '#94a3b8');
    if (rained) {
      o += rainDrops(48, 340, 60, 140, rain);
    }
    // Hill slope (left high, right low)
    o += '<path d="M0,104 Q110,98 200,152 Q270,192 400,192 V220 H0 Z" fill="#b45309" stroke="#78350f" stroke-width="3"/>';
    o += '<path d="M0,104 Q110,98 200,152 Q270,192 400,192" fill="none" stroke="' + (trees ? '#15803d' : '#92400e') + '" stroke-width="8" stroke-linecap="round"/>';
    // Trees if wooded
    if (trees) {
      o += treeWithRoots(58, 104, 0.95);
      o += treeWithRoots(122, 114, 0.95);
      o += treeWithRoots(184, 144, 0.9);
    }
    // Soil wash if rained
    if (rained) {
      var res = slide(rain, trees);
      o += soilClumps(235, 194, res.amount);
    }
    return o;
  }

  /** Draw two side-by-side hills for predict mode (400 x 220).
   *  When revealed is false, NO rain and NO soil clumps are drawn. */
  function compareScene(revealed) {
    var T = KL.svg.t;
    var o = '<rect width="400" height="220" rx="16" fill="#e2e8f0"/>';
    // Left half: wooded hill
    o += '<rect x="10" y="10" width="184" height="200" rx="12" fill="#dbeafe" stroke="#94a3b8" stroke-width="2"/>';
    o += cloud(154, 36, 0.5, '#64748b');
    if (revealed) o += rainDrops(30, 174, 72, 130, 'heavy');
    o += '<path d="M12,118 Q76,116 124,158 Q154,182 192,182 V208 H12 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>';
    o += treeWithRoots(48, 118, 0.68) + treeWithRoots(92, 132, 0.65);
    if (revealed) o += soilClumps(132, 184, slide('heavy', true).amount, 0.6);
    o += T(70, 42, 'Có cây', 'Wooded', { size: 22, weight: 800, fill: '#1e293b' });

    // Right half: bare hill
    o += '<rect x="206" y="10" width="184" height="200" rx="12" fill="#dbeafe" stroke="#94a3b8" stroke-width="2"/>';
    o += cloud(350, 36, 0.5, '#64748b');
    if (revealed) o += rainDrops(226, 370, 72, 130, 'heavy');
    o += '<path d="M208,118 Q272,116 320,158 Q350,182 388,182 V208 H208 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>';
    if (revealed) o += soilClumps(306, 184, slide('heavy', false).amount, 0.6);
    o += T(268, 42, 'Đồi trọc', 'Bare hill', { size: 22, weight: 800, fill: '#1e293b' });
    return o;
  }

  /* ---------------- the widget ---------------- */
  function hill(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-floods',
      '.fl{display:flex;flex-direction:column;gap:.75rem}' +
      '.fl-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}' +
      '.fl-controls{display:flex;flex-direction:column;gap:.5rem}' +
      '.fl-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center}' +
      '.fl .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800;padding:.45rem .75rem;flex:1;min-width:110px}' +
      '.fl .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.fl .wk-btn[aria-pressed="true"] span{color:#fff}' +
      '.fl-svg{width:100%;max-width:400px;height:auto;display:block;margin:0 auto}' +
      '.fl-status{text-align:center;font-size:1.1rem;font-weight:700;color:var(--ink,#1e293b);min-height:1.6rem}');

    var st = {
      tab: 'lab',
      rain: 'light',
      trees: true,
      rained: false,
      seenHeavyTrees: false,
      seenHeavyBare: false,
      seenLightBare: false,
      guess: null,
      revealed: false
    };

    var wrap = h('div.fl');
    var tabsBox = h('div.fl-tabs', { 'data-role': 'fl-tabs' });
    var svg = S.create(400, 220, { alt: { vi: 'Mô phỏng sườn đồi khi trời mưa', en: 'Hillside rainfall simulation' } });
    svg.setAttribute('data-role', 'fl-svg');
    svg.setAttribute('class', (svg.getAttribute('class') || '') + ' fl-svg');
    var status = h('div.fl-status', { 'data-role': 'fl-status' });
    var controls = h('div.fl-controls', { 'data-role': 'fl-controls' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'fl-msg' });

    function say(b) {
      KL.ui.clear(msg).appendChild(bi(b));
      if (KL.speak) KL.speak.say(b);
    }

    var TABS = [
      { id: 'lab', label: { vi: '1. Thử sườn đồi', en: '1. Test the hill' } },
      { id: 'predict', label: { vi: '2. Đoán trước', en: '2. Predict first' } }
    ];

    var tabBtns = TABS.map(function (t) {
      var b = h('button.wk-btn', {
        type: 'button',
        'data-role': 'tab',
        'data-tab': t.id,
        onclick: function () {
          st.tab = t.id;
          render();
          if (t.id === 'lab') {
            say({ vi: 'Con chọn mức mưa, chọn đồi có cây hay đồi trọc rồi bấm Cho mưa nhé.', en: 'Pick rain level and wooded or bare hill, then tap Make it rain.' });
          } else {
            say({ vi: 'Khi mưa lớn, đồi nào trôi đất nhiều hơn? Con đoán rồi bấm Cho mưa để xem.', en: 'In heavy rain, which hill loses more soil? Guess, then tap Rain and check.' });
          }
        }
      }, bi(t.label));
      tabsBox.appendChild(b);
      return b;
    });

    function renderLab() {
      svg.innerHTML = hillScene(st.rain, st.trees, st.rained);
      svg.setAttribute('data-mode', 'lab');
      svg.setAttribute('data-rain', st.rain);
      svg.setAttribute('data-trees', st.trees ? 'yes' : 'no');
      svg.setAttribute('data-rained', st.rained ? 'yes' : 'no');

      if (!st.rained) {
        KL.ui.clear(status).appendChild(bi({ vi: 'Bấm Cho mưa để quan sát sườn đồi.', en: 'Tap Make it rain to watch the hillside.' }));
      } else {
        var res = slide(st.rain, st.trees);
        var desc = res.amount === 0
          ? { vi: 'Đất được giữ yên trên sườn đồi.', en: 'The soil stays steady on the hill.' }
          : (res.amount <= 2
            ? { vi: 'Chỉ có ít đất trôi xuống chân đồi.', en: 'Only a little soil washes down.' }
            : { vi: 'Nhiều đất bị nước mưa cuốn trôi xuống chân đồi.', en: 'Lots of soil washes down the hill.' });
        KL.ui.clear(status).appendChild(bi(desc));
      }

      var rowRain = h('div.fl-row');
      [
        { id: 'light', vi: 'Mưa nhỏ', en: 'Light rain' },
        { id: 'medium', vi: 'Mưa vừa', en: 'Medium rain' },
        { id: 'heavy', vi: 'Mưa lớn', en: 'Heavy rain' }
      ].forEach(function (r) {
        rowRain.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-role': 'rain',
          'data-rain': r.id,
          'aria-pressed': st.rain === r.id ? 'true' : 'false',
          onclick: function () {
            st.rain = r.id;
            st.rained = false;
            render();
            say({ vi: 'Đã chọn ' + r.vi.toLowerCase() + '. Bấm Cho mưa để thử nhé.', en: r.en + ' picked. Tap Make it rain to test.' });
          }
        }, bi({ vi: r.vi, en: r.en })));
      });

      var rowTree = h('div.fl-row');
      [
        { val: true, id: 'yes', vi: 'Đồi có cây', en: 'Wooded hill' },
        { val: false, id: 'no', vi: 'Đồi trọc', en: 'Bare hill' }
      ].forEach(function (tr) {
        rowTree.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-role': 'trees',
          'data-trees': tr.id,
          'aria-pressed': st.trees === tr.val ? 'true' : 'false',
          onclick: function () {
            st.trees = tr.val;
            st.rained = false;
            render();
            say({ vi: 'Đã chọn ' + tr.vi.toLowerCase() + '. Bấm Cho mưa để xem đất trôi thế nào.', en: tr.en + ' picked. Tap Make it rain to see.' });
          }
        }, bi({ vi: tr.vi, en: tr.en })));
      });

      var rowGo = h('div.fl-row');
      rowGo.appendChild(h('button.wk-btn', {
        type: 'button',
        'data-role': 'go-rain',
        onclick: function () {
          st.rained = true;
          if (st.rain === 'heavy' && st.trees) st.seenHeavyTrees = true;
          if (st.rain === 'heavy' && !st.trees) st.seenHeavyBare = true;
          if (st.rain === 'light' && !st.trees) st.seenLightBare = true;
          if (st.seenHeavyTrees && st.seenHeavyBare) ctx.done('compare-trees');
          if (st.seenLightBare && st.seenHeavyBare) ctx.done('compare-rain');
          render();
          var res = slide(st.rain, st.trees);
          if (res.amount >= 3) {
            say({ vi: 'Đất trên đồi trọc trôi xuống nhiều vì không có rễ cây giữ.', en: 'Lots of soil washes off the bare hill with no roots to hold it.' });
          } else if (st.trees && st.rain === 'heavy') {
            say({ vi: 'Rễ cây giúp giữ phần lớn đất, nhưng mưa lớn vẫn làm trôi một ít.', en: 'Tree roots hold most soil, yet heavy rain still washes a little down.' });
          } else {
            say(res.amount === 0
              ? { vi: 'Mưa nhỏ, đồi có cây: đất vẫn nằm yên.', en: 'Light rain on the wooded hill: the soil stays put.' }
              : { vi: 'Lần này chỉ có rất ít đất bị trôi.', en: 'This time very little soil washes down.' });
          }
        }
      }, bi({ vi: 'Cho mưa', en: 'Make it rain' })));

      controls.appendChild(rowRain);
      controls.appendChild(rowTree);
      controls.appendChild(rowGo);
    }

    function renderPredict() {
      svg.innerHTML = compareScene(st.revealed);
      svg.setAttribute('data-mode', 'predict');
      svg.setAttribute('data-revealed', st.revealed ? 'yes' : 'no');
      KL.ui.clear(status).appendChild(bi({
        vi: st.revealed ? 'Đồi trọc trôi đất nhiều hơn đồi có cây.' : 'Khi mưa lớn, đồi nào trôi đất nhiều hơn?',
        en: st.revealed ? 'The bare hill loses more soil than the wooded hill.' : 'In heavy rain, which hill loses more soil?'
      }));

      var rowG = h('div.fl-row');
      [
        { id: 'wooded', vi: 'Đồi có cây', en: 'Wooded hill' },
        { id: 'bare', vi: 'Đồi trọc', en: 'Bare hill' },
        { id: 'same', vi: 'Hai đồi như nhau', en: 'Both the same' }
      ].forEach(function (g) {
        rowG.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-role': 'predict-opt',
          'data-guess': g.id,
          'aria-pressed': st.guess === g.id ? 'true' : 'false',
          onclick: function () {
            st.guess = g.id;
            st.revealed = false;
            render();
            say({ vi: 'Con đã đoán. Bấm Cho mưa để xem kết quả nhé.', en: 'Guess picked. Tap Rain and check to see.' });
          }
        }, bi({ vi: g.vi, en: g.en })));
      });

      var rowAct = h('div.fl-row');
      rowAct.appendChild(h('button.wk-btn', {
        type: 'button',
        'data-role': 'predict-go',
        onclick: function () {
          if (!st.guess) {
            say({ vi: 'Con chọn một ý đoán trước khi cho mưa nhé.', en: 'Pick a guess before making it rain.' });
            return;
          }
          st.revealed = true;
          render();
          if (st.guess === 'bare') {
            ctx.done('predict-hill');
            say({ vi: 'Đúng rồi! Đồi trọc thiếu rễ cây giữ đất nên trôi đất nhiều hơn.', en: 'Right! Without tree roots to hold it, the bare hill loses more soil.' });
          } else {
            say({ vi: 'Con nhìn hai chân đồi kìa: bên đồi trọc có nhiều đất trôi hơn. Con thử chọn lại nhé.', en: 'Look at the foot of both hills: the bare hill lost more soil. Try picking again.' });
          }
        }
      }, bi({ vi: 'Cho mưa để xem', en: 'Rain and check' })));

      controls.appendChild(rowG);
      controls.appendChild(rowAct);
    }

    function render() {
      tabBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-tab') === st.tab ? 'true' : 'false');
      });
      KL.ui.clear(controls);
      if (st.tab === 'lab') renderLab();
      else renderPredict();
    }

    wrap.appendChild(tabsBox);
    wrap.appendChild(svg);
    wrap.appendChild(status);
    wrap.appendChild(controls);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render();
    return { destroy: function () {} };
  }

  hill.model = model;
  hill.art = { cloud: cloud, rainDrops: rainDrops, treeWithRoots: treeWithRoots, soilClumps: soilClumps, hillScene: hillScene, compareScene: compareScene };
  KL.registerWidget('s2-floods-landslides/hill', hill);
})(typeof window !== 'undefined' ? window : globalThis);

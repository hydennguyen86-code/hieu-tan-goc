/* b8-environment widgets: "b8-environment/balance-lab"
 * (Science 8, Chapter VIII, Lessons 46-47, SGK KHTN 8 KNTT pp. 188-194).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   control - biological control (snowshoe hare & lynx, SGK Fig. 46.2): predict what happens to hares if lynx vanish,
 *             then toggle balanced vs no-predator to see natural oscillation vs runaway outbreak & crash.
 *   impact  - human impact simulator: pick 3 real disruptions (deforestation, untreated wastewater, plastic/exhaust)
 *             and observe the chain of ecological consequences.
 *   action  - choose the right environmental protection action for 3 scenarios (waste sorting, clean energy, wildlife protection).
 * Pure model & drawing helpers exported at KL.widgets['b8-environment/balance-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', GREEN_SOFT = '#dcfce7',
    RED = '#dc2626', RED_SOFT = '#fee2e2', BLUE = '#0369a1', BLUE_SOFT = '#e0f2fe',
    AMBER = '#b45309', AMBER_SOFT = '#fef3c7', TEAL = '#0f766e';

  var IMPACTS = [
    { id: 'forest', name: { vi: 'Chặt phá rừng đầu nguồn', en: 'Clearing watershed forest' },
      step1: { vi: 'Mất tán cây giữ đất và nơi ở sinh vật', en: 'Tree cover and habitats lost' },
      step2: { vi: 'Xói mòn đất, lũ quét và mất đa dạng loài', en: 'Soil erosion, flash floods, species loss' },
      fix: { vi: 'Trồng rừng, bảo vệ rừng và khai thác hợp lí', en: 'Reforest, protect forests and harvest sustainably' } },
    { id: 'water', name: { vi: 'Xả nước thải chưa xử lí ra sông', en: 'Dumping untreated wastewater' },
      step1: { vi: 'Nước nhiễm hoá chất, vi sinh vật gây bệnh', en: 'Water polluted with chemicals and pathogens' },
      step2: { vi: 'Cá tôm chết hàng loạt, nguồn nước sinh hoạt bẩn', en: 'Fish die off and drinking water becomes unsafe' },
      fix: { vi: 'Xây hệ thống xử lí nước thải trước khi xả ra môi trường', en: 'Treat industrial and household wastewater before discharge' } },
    { id: 'air', name: { vi: 'Đốt nhiều than, xăng dầu và rác nhựa', en: 'Burning heavy coal, fuel and plastic' },
      step1: { vi: 'Tăng khí nhà kính (CO₂) và bụi mịn', en: 'Greenhouse gases (CO₂) and fine dust rise' },
      step2: { vi: 'Ô nhiễm không khí và biến đổi khí hậu nóng lên', en: 'Air pollution and global warming intensify' },
      fix: { vi: 'Dùng năng lượng tái tạo (gió, mặt trời) và trồng cây xanh', en: 'Use renewable energy (wind, solar) and plant trees' } }
  ];

  var ACTIONS = [
    { id: 'river', problem: { vi: 'Khu dân cư xả nước thải và rác thẳng xuống kênh gần trường.', en: 'Wastewater and trash are dumped straight into a canal near school.' },
      best: 'treat',
      choices: [
        { id: 'treat', vi: 'Thu gom phân loại rác và xử lí nước thải trước khi xả', en: 'Sort trash and treat wastewater before release' },
        { id: 'burn', vi: 'Đốt toàn bộ rác nhựa ngay bên bờ kênh cho gọn', en: 'Burn all plastic trash right along the canal bank' }
      ] },
    { id: 'energy', problem: { vi: 'Nhà máy nhiệt điện đốt than cũ thải nhiều khói bụi và khí CO₂.', en: 'An old coal power plant emits heavy smoke and CO₂.' },
      best: 'solar',
      choices: [
        { id: 'solar', vi: 'Chuyển dần sang năng lượng gió, mặt trời và lọc khí thải', en: 'Shift toward wind/solar power and filter exhaust gases' },
        { id: 'more_coal', vi: 'Đốt thêm nhiều than hơn vào ban đêm để ít người nhìn thấy khói', en: 'Burn more coal at night so fewer people see the smoke' }
      ] },
    { id: 'wildlife', problem: { vi: 'Một loài chim quý trong vườn quốc gia có nguy cơ tuyệt chủng vì săn bắt.', en: 'A rare bird in a national park faces extinction due to poaching.' },
      best: 'protect',
      choices: [
        { id: 'protect', vi: 'Cấm săn bắt, bảo vệ rừng sinh sống và tuyên truyền cộng đồng', en: 'Ban poaching, protect nesting forest and educate locals' },
        { id: 'cage', vi: 'Bắt hết các cá thể còn lại bán làm chim cảnh cho nhiều gia đình', en: 'Catch the remaining birds to sell as pets to families' }
      ] }
  ];

  var model = {
    IMPACTS: IMPACTS,
    ACTIONS: ACTIONS,
    controlState: function (mode) {
      if (mode === 'balanced') return { mode: 'balanced', harePeak: 'moderate', stable: true };
      if (mode === 'no_predator') return { mode: 'no_predator', harePeak: 'outbreak_then_crash', stable: false };
      return null;
    },
    impactOf: function (id) { return IMPACTS.filter(function (x) { return x.id === id; })[0] || null; },
    bestAction: function (id) {
      var a = ACTIONS.filter(function (x) { return x.id === id; })[0];
      return a ? a.best : null;
    }
  };

  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 18, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }

  /* Biological control graph: balanced oscillation vs predator removed (400 x 235) */
  function controlSvg(mode) {
    var bal = mode !== 'no_predator';
    var s = '';
    s += '<path d="M46,34 L46,184 L374,184" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<line x1="46" y1="116" x2="366" y2="116" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="6 5"/>';
    if (bal) {
      /* hare (blue) & lynx (red) oscillating together around balance */
      s += '<path class="curve-hare" d="M52,136 Q96,74 140,126 T228,120 T316,124 T364,104" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>';
      s += '<path class="curve-lynx" d="M52,156 Q112,118 156,154 T244,148 T332,150 T364,138" fill="none" stroke="' + RED + '" stroke-width="3.5" stroke-dasharray="6 4" stroke-linecap="round"/>';
      s += T(200, 24, 'Khống chế sinh học: thỏ và linh miêu cân bằng', 'Biological control: hare & lynx stay balanced', 18, GREEN);
      s += T(200, 214, 'Số lượng dao động ổn định quanh mức cân bằng', 'Numbers oscillate steadily around balance', 18, INK);
    } else {
      /* lynx gone -> hares spike then crash from starvation */
      s += '<path class="curve-hare" d="M52,136 Q120,128 190,46 Q256,36 300,156 Q334,174 364,170" fill="none" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>';
      s += T(200, 24, 'Mất thiên địch: con mồi bùng phát rồi sụt giảm', 'No predator: prey spikes then crashes', 18, RED);
      s += T(200, 214, 'Ăn cạn cây cỏ → thiếu thức ăn → mất cân bằng', 'Plants stripped → starvation → imbalance', 18, RED);
    }
    return s;
  }

  /* Impact cause-effect chain diagram (400 x 235) */
  function impactSvg(id) {
    var imp = model.impactOf(id) || IMPACTS[0];
    var s = '';
    s += '<rect x="20" y="20" width="360" height="50" rx="12" fill="' + RED_SOFT + '" stroke="' + RED + '" stroke-width="2.5"/>';
    s += T(200, 52, imp.name.vi, imp.name.en, 18, RED);
    s += arrow(200, 72, 200, 94, RED, 4);
    s += '<rect x="20" y="96" width="360" height="50" rx="12" fill="' + AMBER_SOFT + '" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += T(200, 128, imp.step1.vi, imp.step1.en, 18, AMBER);
    s += arrow(200, 148, 200, 170, AMBER, 4);
    s += '<rect x="20" y="172" width="360" height="50" rx="12" fill="#f1f5f9" stroke="' + INK + '" stroke-width="2.5"/>';
    s += T(200, 204, imp.step2.vi, imp.step2.en, 18, INK);
    return s;
  }

  /* Protection summary banner (400 x 210) */
  function protectSvg(ok) {
    var s = '';
    s += '<rect x="24" y="26" width="352" height="148" rx="16" fill="' + (ok ? GREEN_SOFT : BLUE_SOFT) + '" stroke="' + (ok ? GREEN : BLUE) + '" stroke-width="3"/>';
    s += T(200, 76, ok ? 'Chọn đúng giải pháp bảo vệ môi trường' : 'Chọn giải pháp phù hợp cho từng tình huống', ok ? 'Right environmental action chosen' : 'Pick the right fix for each situation', 18, ok ? GREEN : BLUE);
    s += T(200, 124, 'Xử lí rác & nước thải · Năng lượng sạch · Trồng rừng', 'Treat waste · Clean energy · Protect forests', 18, INK);
    return s;
  }

  model.draw = { controlSvg: controlSvg, impactSvg: impactSvg, protectSvg: protectSvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function balanceLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'control', predicted: null, mode: 'balanced', seenMode: { balanced: true }, impact: 'forest', seenImp: { forest: true }, actIdx: 0, actSolved: {} };
    KL.ui.addStyle('b8-environment', '.en8-lab .wk-seg button{min-height:46px}.en8-pane[hidden]{display:none}.en8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.en8-row .wk-btn{min-height:48px;font-size:1rem}.en8-row .wk-btn[aria-pressed="true"]{outline:3px solid #15803d;outline-offset:1px}' +
      '.en8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.en8-pred{background:#ecfdf5;border:2px solid #6ee7b7;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.en8-lab');
    host.appendChild(wrap);

    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }
    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': o.value,
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn phần', en: 'Choose a part' }, 'view', [
      { value: 'control', label: { vi: '1. Cân bằng tự nhiên', en: '1. Natural balance' } },
      { value: 'impact', label: { vi: '2. Chuỗi hậu quả', en: '2. Impact chains' } },
      { value: 'action', label: { vi: '3. Chọn cách bảo vệ', en: '3. Pick the fix' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- Pane 1: Predict + Biological Control ---------- */
    var cPane = h('div.en8-pane');
    var predBox = h('div.en8-pred', { 'data-role': 'predict-box' });
    var predMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'predict-msg' });
    var bPredSpike = btn('pred-spike', { vi: 'Thỏ tăng vọt, ăn cạn cỏ rồi chết đói', en: 'Hares spike, strip plants, then crash' }, function () { choosePred('spike'); });
    var bPredSame = btn('pred-same', { vi: 'Số thỏ đứng yên mãi mãi không đổi', en: 'Hare numbers stay unchanged forever' }, function () { choosePred('same'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước: nếu săn bắt hết linh miêu (kẻ ăn thịt thỏ tuyết), số lượng thỏ sẽ ra sao?', en: 'Predict first: if all lynx (hare predators) are hunted out, what happens to the hares?' }, 'p', 'wk-label'));
    predBox.appendChild(h('div.en8-row', null, [bPredSpike, bPredSame]));
    predBox.appendChild(predMsg);

    var cSvg = S.create(400, 235, { alt: { vi: 'Đồ thị khống chế sinh học giữa thỏ tuyết và linh miêu', en: 'Biological control graph of snowshoe hares and lynx' } });
    var bBal = btn('mode-balanced', { vi: 'Có thiên địch (cân bằng)', en: 'With predator (balanced)' }, function () { st.mode = 'balanced'; st.seenMode.balanced = true; drawControl(); });
    var bNoPred = btn('mode-no-pred', { vi: 'Săn hết linh miêu', en: 'Remove all lynx' }, function () { st.mode = 'no_predator'; st.seenMode.no_predator = true; drawControl(); });
    var cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ctrl-msg' });
    cPane.appendChild(predBox); cPane.appendChild(cSvg); cPane.appendChild(h('div.en8-row', null, [bBal, bNoPred])); cPane.appendChild(cMsg);

    function choosePred(val) {
      st.predicted = val;
      bPredSpike.setAttribute('aria-pressed', val === 'spike' ? 'true' : 'false');
      bPredSame.setAttribute('aria-pressed', val === 'same' ? 'true' : 'false');
      KL.ui.clear(predMsg).appendChild(bi(val === 'spike'
        ? { vi: 'Ghi nhận dự đoán của con. Bấm "Săn hết linh miêu" để kiểm chứng.', en: 'Prediction noted. Press "Remove all lynx" to check.' }
        : { vi: 'Ghi nhận dự đoán của con. Bấm "Săn hết linh miêu" xem điều gì thật sự xảy ra nhé.', en: 'Prediction noted. Press "Remove all lynx" to see what actually happens.' }));
      ctx.done('predict');
    }

    function drawControl() {
      S.clear(cSvg); cSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 235, rx: 16, fill: '#f8fafc' }));
      cSvg.appendChild(g(controlSvg(st.mode)));
      bBal.setAttribute('aria-pressed', st.mode === 'balanced' ? 'true' : 'false');
      bNoPred.setAttribute('aria-pressed', st.mode === 'no_predator' ? 'true' : 'false');
      KL.ui.clear(cMsg).appendChild(bi(st.mode === 'balanced'
        ? { vi: 'Khống chế sinh học: khi thỏ tăng thì linh miêu có nhiều mồi tăng theo, kéo số thỏ về mức cân bằng.', en: 'Biological control: when hares rise, lynx have more prey and rise too, bringing hares back to balance.' }
        : { vi: 'Mất thiên địch: thỏ bùng phát quá mức làm cạn cây cỏ rồi chết đói hàng loạt, phá vỡ cân bằng tự nhiên.', en: 'Without predators: hares explode, overgraze plants and then crash from starvation, breaking natural balance.' }));
      if (st.seenMode.balanced && st.seenMode.no_predator) ctx.done('control');
    }

    /* ---------- Pane 2: Human Impact Chains ---------- */
    var iPane = h('div.en8-pane');
    var iSvg = S.create(400, 235, { alt: { vi: 'Chuỗi hậu quả của tác động con người lên môi trường', en: 'Chain of consequences of human impact on the environment' } });
    var iBtns = IMPACTS.map(function (imp) {
      return btn('imp-' + imp.id, imp.name, function () { st.impact = imp.id; st.seenImp[imp.id] = true; drawImpact(); });
    });
    var iMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'imp-msg' });
    iPane.appendChild(iSvg); iPane.appendChild(h('div.en8-row', null, iBtns)); iPane.appendChild(iMsg);

    function drawImpact() {
      var cur = model.impactOf(st.impact);
      S.clear(iSvg); iSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 235, rx: 16, fill: '#f8fafc' }));
      iSvg.appendChild(g(impactSvg(cur.id)));
      iBtns.forEach(function (b, idx) { b.setAttribute('aria-pressed', IMPACTS[idx].id === cur.id ? 'true' : 'false'); });
      KL.ui.clear(iMsg).appendChild(bi({ vi: 'Cách khắc phục: ' + cur.fix.vi + '.', en: 'How to fix: ' + cur.fix.en + '.' }));
      if (Object.keys(st.seenImp).length >= 3) ctx.done('impact');
    }

    /* ---------- Pane 3: Pick the Protection Action ---------- */
    var aPane = h('div.en8-pane');
    var aSvg = S.create(400, 210, { alt: { vi: 'Chọn biện pháp bảo vệ môi trường phù hợp từng tình huống', en: 'Choosing the right environmental protection action' } });
    var aProb = h('div.wk-msg', { 'data-role': 'act-prob' });
    var aBtnsBox = h('div.en8-row');
    var aMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'act-msg' });
    var bNextAct = btn('act-next', { vi: 'Tình huống tiếp', en: 'Next situation' }, function () { st.actIdx = (st.actIdx + 1) % ACTIONS.length; drawAction(false); });
    aPane.appendChild(aSvg); aPane.appendChild(aProb); aPane.appendChild(aBtnsBox); aPane.appendChild(h('div.en8-row', null, [bNextAct])); aPane.appendChild(aMsg);

    function drawAction(ok) {
      var cur = ACTIONS[st.actIdx];
      S.clear(aSvg); aSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 210, rx: 16, fill: '#f8fafc' }));
      aSvg.appendChild(g(protectSvg(!!ok)));
      KL.ui.clear(aProb).appendChild(bi({ vi: 'Tình huống ' + (st.actIdx + 1) + '/3: ' + cur.problem.vi, en: 'Situation ' + (st.actIdx + 1) + '/3: ' + cur.problem.en }));
      KL.ui.clear(aBtnsBox);
      cur.choices.forEach(function (ch) {
        aBtnsBox.appendChild(btn('act-' + ch.id, { vi: ch.vi, en: ch.en }, function () {
          var right = ch.id === cur.best;
          if (right) st.actSolved[cur.id] = true;
          drawAction(right);
          KL.ui.clear(aMsg).appendChild(bi(right
            ? { vi: 'Chính xác! Đây là cách bảo vệ môi trường bền vững (' + Object.keys(st.actSolved).length + '/3).', en: 'Correct! That is a sustainable protection measure (' + Object.keys(st.actSolved).length + '/3).' }
            : { vi: 'Chưa ổn, cách đó còn gây ô nhiễm hoặc hại sinh vật nhiều hơn. Con thử chọn lại nhé.', en: 'Not safe—that causes more pollution or harm. Try the other option.' }));
          if (Object.keys(st.actSolved).length >= 2) ctx.done('action');
        }));
      });
    }

    wrap.appendChild(cPane); wrap.appendChild(iPane); wrap.appendChild(aPane);
    function show() {
      cPane.hidden = st.view !== 'control';
      iPane.hidden = st.view !== 'impact';
      aPane.hidden = st.view !== 'action';
      if (st.view === 'control') drawControl();
      else if (st.view === 'impact') drawImpact();
      else drawAction(false);
    }
    show();
    return { destroy: function () {} };
  }

  balanceLab.model = model;
  KL.registerWidget('b8-environment/balance-lab', balanceLab);
})(typeof window !== 'undefined' ? window : globalThis);

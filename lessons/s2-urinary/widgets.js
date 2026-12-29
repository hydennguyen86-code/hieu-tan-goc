/* [Gemini] s2-urinary widgets (grade 2, Tự nhiên và Xã hội 2 · Cơ thể thải nước tiểu như thế nào?).
 * "s2-urinary/path": two tabs (mỗi màn một việc):
 *   1. Dẫn giọt (Guide drop): simple gender-neutral body silhouette (no genitals drawn) with
 *      2 bean-shaped kidneys, 2 ureters, bladder, and short urethra tube below.
 *      Child taps organs in order (thận -> ống dẫn nước tiểu -> bóng đái -> ống đái)
 *      to guide a urine drop out of the body -> ctx.done('guide-drop').
 *      Wrong tap asks where the drop currently is and which tube connects next.
 *   2. Đoán trước (Predict): hot sunny day with heavy sweating and little drinking water.
 *      Child predicts whether urine is less or more, then taps "Xem thử" (Check)
 *      -> shows result and completes ctx.done('predict-hot').
 *      Changing guess hides the previous reveal.
 * Pure model exposed at KL.widgets['s2-urinary/path'].model:
 *   next(place), isPath(list), urine({ drink, sweat }).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var ORDER = ['kidney', 'ureter', 'bladder', 'urethra'];

  function normLevel(v) {
    if (typeof v === 'number' && !isNaN(v)) {
      if (v <= 0) return 0;
      if (v >= 2) return 2;
      return 1;
    }
    var s = String(v || '').toLowerCase();
    if (s === 'ít' || s === 'it' || s === 'low' || s === 'little') return 0;
    if (s === 'nhiều' || s === 'nhieu' || s === 'high' || s === 'much' || s === 'lots') return 2;
    return 1;
  }

  var model = {
    W: 400,
    H: 320,
    ORDER: ORDER.slice(),
    next: function (place) {
      if (place === null || place === undefined || place === '' || place === 'start') {
        return ORDER[0];
      }
      var idx = ORDER.indexOf(place);
      if (idx >= 0 && idx < ORDER.length - 1) return ORDER[idx + 1];
      return null;
    },
    isPath: function (list) {
      if (!Array.isArray(list) || list.length !== ORDER.length) return false;
      for (var i = 0; i < ORDER.length; i++) {
        if (list[i] !== ORDER[i]) return false;
      }
      return true;
    },
    urine: function (opts) {
      var o = opts || {};
      var d = normLevel(o.drink);
      var s = normLevel(o.sweat);
      var diff = d - s;
      if (diff <= -1) return 'ít';
      if (diff >= 1) return 'nhiều';
      return 'vừa';
    }
  };

  /* Simple, neutral urinary system art (gender-neutral torso, NO genitals drawn). */
  function urinarySystem(x, y, s, opts) {
    var sc = s || 1;
    var o = opts || {};
    var hi = o.highlight || '';
    var done = o.done || {};
    var showSpine = o.spine !== false;

    function fillOf(key, base, active, doneCol) {
      if (hi === key) return active;
      if (done[key]) return doneCol;
      return base;
    }
    var kFill = fillOf('kidney', '#c2410c', '#ea580c', '#b45309');
    var kStroke = hi === 'kidney' ? '#facc15' : '#7c2d12';
    var uStroke = fillOf('ureter', '#f59e0b', '#eab308', '#ca8a04');
    var bFill = fillOf('bladder', '#fde68a', '#facc15', '#fbbf24');
    var bStroke = hi === 'bladder' ? '#ea580c' : '#b45309';
    var tStroke = fillOf('urethra', '#f59e0b', '#ea580c', '#ca8a04');

    var out = '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">';
    // Gender-neutral torso silhouette (shoulders to lower hips, no genitals)
    if (o.silhouette !== false) {
      out += '<path d="M-58,-72 Q-58,-86 -36,-88 L-16,-92 L-16,-102 L16,-102 L16,-92 L36,-88 Q58,-86 58,-72 L52,58 Q46,84 22,88 L-22,88 Q-46,84 -52,58 Z" ' +
        'fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2.6"/>';
    }
    // Soft spine hint in the middle back
    if (showSpine) {
      out += '<line x1="0" y1="-78" x2="0" y2="10" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round" stroke-dasharray="6 5"/>';
    }
    // Two ureters (tubes from inner notch of each kidney down into bladder)
    out += '<g class="obj-ureter">' +
      '<path d="M-24,-22 C-20,6 -16,18 -10,32" fill="none" stroke="' + uStroke + '" stroke-width="' + (hi === 'ureter' ? '7' : '5') + '" stroke-linecap="round"/>' +
      '<path d="M24,-22 C20,6 16,18 10,32" fill="none" stroke="' + uStroke + '" stroke-width="' + (hi === 'ureter' ? '7' : '5') + '" stroke-linecap="round"/>' +
      '</g>';
    // Two bean-shaped kidneys on either side of the spine
    out += '<g class="obj-kidney">' +
      '<path d="M-32,-48 C-48,-48 -50,-2 -30,-2 C-18,-2 -18,-14 -23,-20 C-27,-25 -27,-31 -22,-35 C-18,-40 -20,-48 -32,-48 Z" ' +
      'fill="' + kFill + '" stroke="' + kStroke + '" stroke-width="2.6"/>' +
      '</g>';
    out += '<g class="obj-kidney">' +
      '<path d="M32,-48 C48,-48 50,-2 30,-2 C18,-2 18,-14 23,-20 C27,-25 27,-31 22,-35 C18,-40 20,-48 32,-48 Z" ' +
      'fill="' + kFill + '" stroke="' + kStroke + '" stroke-width="2.6"/>' +
      '</g>';
    // Bladder (rounded pouch)
    out += '<g class="obj-bladder">' +
      '<path d="M-24,36 C-24,20 24,20 24,36 C24,54 12,64 0,66 C-12,64 -24,54 -24,36 Z" ' +
      'fill="' + bFill + '" stroke="' + bStroke + '" stroke-width="2.8"/>' +
      '</g>';
    // Urethra (short clean tube below bladder)
    out += '<g class="obj-urethra">' +
      '<line x1="0" y1="66" x2="0" y2="86" stroke="' + tStroke + '" stroke-width="' + (hi === 'urethra' ? '8' : '5.5') + '" stroke-linecap="round"/>' +
      '</g>';
    // Optional urine drop position
    if (o.drop) {
      var pos = {
        kidney: { dx: -34, dy: -24 },
        ureter: { dx: -18, dy: 8 },
        bladder: { dx: 0, dy: 44 },
        urethra: { dx: 0, dy: 78 },
        out: { dx: 0, dy: 96 }
      }[o.drop];
      if (pos) {
        out += '<g class="obj-drop" transform="translate(' + pos.dx + ' ' + pos.dy + ')">' +
          '<path d="M0,-10 C6,-2 8,4 0,9 C-8,4 -6,-2 0,-10 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
          '</g>';
      }
    }
    out += '</g>';
    return out;
  }

  function waterGlass(x, y, s, level) {
    var sc = s || 1;
    var h = level === 'low' ? 14 : (level === 'high' ? 38 : 26);
    var topY = 22 - h;
    return '<g class="obj-glass" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<polygon points="-18,-24 18,-24 14,24 -14,24" fill="#ffffff" stroke="#0284c7" stroke-width="2.6"/>' +
      '<polygon points="' + (-14 - h * 0.08) + ',' + topY + ' ' + (14 + h * 0.08) + ',' + topY + ' 13,22 -13,22" fill="#38bdf8"/>' +
      '</g>';
  }

  function sunIcon(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="0" r="18" fill="#facc15" stroke="#ea580c" stroke-width="2.5"/>' +
      '<line x1="0" y1="-28" x2="0" y2="-22" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="0" y1="22" x2="0" y2="28" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="-28" y1="0" x2="-22" y2="0" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="22" y1="0" x2="28" y2="0" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="-20" y1="-20" x2="-15" y2="-15" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="15" y1="15" x2="20" y2="20" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="-20" y1="20" x2="-15" y2="15" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="15" y1="-15" x2="20" y2="-20" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';
  }

  function renderPathSvg(st) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="320" rx="14" fill="#f8fafc"/>';
    if (st.tab === 'path') {
      var doneMap = {};
      for (var i = 0; i < st.picked.length; i++) doneMap[st.picked[i]] = true;
      var dropPos = st.picked.length === 0 ? null : (st.picked.length === 4 ? 'out' : st.picked[st.picked.length - 1]);
      var hi = st.picked.length > 0 ? st.picked[st.picked.length - 1] : '';

      out += urinarySystem(120, 126, 1.12, { done: doneMap, highlight: hi, drop: dropPos });

      // Step progress panel on the right
      var labels = [
        { k: 'kidney', vi: '1. Thận', en: '1. Kidneys' },
        { k: 'ureter', vi: '2. Ống dẫn', en: '2. Ureters' },
        { k: 'bladder', vi: '3. Bóng đái', en: '3. Bladder' },
        { k: 'urethra', vi: '4. Ống đái', en: '4. Urethra' }
      ];
      for (var j = 0; j < labels.length; j++) {
        var isDone = !!doneMap[labels[j].k];
        var ry = 22 + j * 58;
        out += '<rect x="218" y="' + ry + '" width="166" height="52" rx="10" fill="' +
          (isDone ? '#dcfce7' : '#ffffff') + '" stroke="' + (isDone ? '#16a34a' : '#cbd5e1') + '" stroke-width="2.2"/>';
        out += T(301, ry + 22, isDone ? labels[j].vi : (j + 1) + '. ...', isDone ? labels[j].en : (j + 1) + '. ...', {
          size: 24, weight: 800, fill: isDone ? '#15803d' : '#64748b'
        });
      }

      if (st.picked.length === 4) {
        out += T(200, 282, 'Đủ 4 bước: đã ra ngoài!', 'All 4 steps: urine out!', { size: 24, weight: 800, fill: '#15803d' });
      } else {
        out += T(200, 282, 'Bước ' + (st.picked.length + 1) + '/4: chọn bộ phận tiếp', 'Step ' + (st.picked.length + 1) + '/4: pick next organ', { size: 24, weight: 800, fill: '#1e293b' });
      }
    } else {
      // Predict tab: Hot day, heavy sweat, little drinking water
      out += '<rect x="16" y="16" width="368" height="226" rx="12" fill="#fffbeb" stroke="#fde68a" stroke-width="2.2"/>';
      out += sunIcon(70, 68, 0.92);
      // Sweat drops
      out += '<g class="obj-sweat">' +
        '<path d="M52,130 C58,138 60,144 52,149 C44,144 46,138 52,130 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>' +
        '<path d="M74,142 C80,150 82,156 74,161 C66,156 68,150 74,142 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>' +
        '<path d="M96,130 C102,138 104,144 96,149 C88,144 90,138 96,130 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>' +
        '</g>';
      out += T(92, 198, 'Mồ hôi nhiều', 'Heavy sweat', { size: 22, weight: 800, fill: '#0369a1' });

      // Little drinking water
      out += waterGlass(218, 112, 1.05, 'low');
      out += T(218, 198, 'Uống ít', 'Little water', { size: 22, weight: 800, fill: '#1e293b' });

      // Result box on right
      out += '<rect x="272" y="42" width="98" height="176" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.2"/>';
      if (!st.predictShown) {
        out += T(321, 134, '?', '?', { size: 42, weight: 800, fill: '#2563eb' });
        out += T(200, 282, 'Nước tiểu ít hay nhiều?', 'Less or more urine?', { size: 24, weight: 800, fill: '#1e293b' });
      } else {
        // Show small urine drop
        out += '<g class="obj-drop" transform="translate(321 106)">' +
          '<path d="M0,-14 C9,-3 11,6 0,13 C-11,6 -9,-3 0,-14 Z" fill="#facc15" stroke="#a16207" stroke-width="2.2"/>' +
          '</g>';
        out += T(321, 178, 'Ít hơn', 'Less', { size: 24, weight: 800, fill: '#15803d' });
        out += T(200, 282, 'Ra mồ hôi nhiều nên ít hơn', 'More sweat means less urine', { size: 24, weight: 800, fill: '#15803d' });
      }
    }
    return out;
  }

  function pathWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-urinary',
      '.ur{display:flex;flex-direction:column;gap:.7rem}.ur svg{width:100%;height:auto;display:block}' +
      '.ur-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}' +
      '.ur .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.45rem .85rem}' +
      '.ur .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = {
      tab: 'path',
      picked: [],
      predictGuess: null,
      predictShown: false
    };

    var wrap = h('div', { 'class': 'ur' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'ur-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Sơ đồ cơ quan bài tiết nước tiểu gồm hai quả thận, hai ống dẫn nước tiểu, bóng đái và ống đái', en: 'Urinary system diagram with two kidneys, two ureters, bladder and urethra' }
    });
    svg.setAttribute('data-role', 'ur-board');

    function makeBtn(label, attrs, onClick) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, [bi(label)]);
    }

    var tabPath = makeBtn({ vi: 'Dẫn giọt', en: 'Guide drop' }, { 'data-role': 'tab-path' }, function () {
      st.tab = 'path';
      draw();
      if (st.picked.length < 4) {
        showMsg({ vi: 'Chạm đúng thứ tự từng bộ phận để dẫn giọt nước tiểu từ thận ra ngoài nhé.', en: 'Tap each organ in order to guide the urine drop from the kidneys out.' }, true);
      } else {
        showMsg({ vi: 'Con đã dẫn giọt nước tiểu qua đủ 4 bộ phận rồi. Bấm Làm lại nếu muốn thử nữa.', en: 'You guided the drop through all 4 organs. Tap Reset to try again.' }, true);
      }
    });

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: 'Trời nắng, ra mồ hôi nhiều mà uống ít nước. Con đoán nước tiểu ít hơn hay nhiều hơn?', en: 'Hot day, heavy sweat and little water. Guess if urine is less or more, then tap Check.' }, true);
    });

    function wrongOrganHint(expected) {
      if (expected === 'kidney') {
        return {
          vi: 'Giọt nước tiểu bắt đầu được tạo ra ở bộ phận nào có hai quả hình hạt đậu?',
          en: 'Which pair of bean-shaped organs starts making urine?'
        };
      }
      if (expected === 'ureter') {
        return {
          vi: 'Giọt đang ở hai quả thận. Ống nào nối ngay từ thận xuống phía dưới?',
          en: 'The drop is at the kidneys. Which tube connects directly below them?'
        };
      }
      if (expected === 'bladder') {
        return {
          vi: 'Giọt đang chảy qua hai ống dẫn nước tiểu. Túi nào ở dưới đón nước tiểu lại?',
          en: 'The drop is in the ureters. Which pouch below stores the urine?'
        };
      }
      return {
        vi: 'Giọt đang ở trong bóng đái. Ống ngắn nào nối từ bóng đái ra ngoài?',
        en: 'The drop is in the bladder. Which short tube leads from the bladder outside?'
      };
    }

    function pickOrgan(organ) {
      if (st.picked.length >= 4) {
        showMsg({ vi: 'Con đã dẫn xong đường đi của nước tiểu rồi. Bấm Làm lại để thực hành lại nhé.', en: 'You finished the urine path. Tap Reset to try again.' }, true);
        return;
      }
      var curPlace = st.picked.length === 0 ? null : st.picked[st.picked.length - 1];
      var expected = model.next(curPlace);
      if (organ === expected) {
        st.picked.push(organ);
        draw();
        if (model.isPath(st.picked)) {
          showMsg({
            vi: 'Đúng rồi! Nước tiểu đi từ thận qua ống dẫn nước tiểu xuống bóng đái rồi ra ngoài qua ống đái.',
            en: 'Right! Urine travels from kidneys through ureters to the bladder and out via the urethra.'
          }, true);
          ctx.done('guide-drop');
        } else if (organ === 'kidney') {
          showMsg({ vi: 'Đúng rồi, bắt đầu từ hai quả thận! Tiếp theo giọt theo ống nào đi xuống?', en: 'Right, starting at the kidneys! Which tube does it follow next?' }, true);
        } else if (organ === 'ureter') {
          showMsg({ vi: 'Tốt lắm, giọt đã qua hai ống dẫn! Tiếp theo giọt đổ vào đâu?', en: 'Great, through the ureters! Where does the drop collect next?' }, true);
        } else {
          showMsg({ vi: 'Đúng rồi, giọt vào bóng đái! Cuối cùng giọt ra ngoài qua ống nào?', en: 'Right, into the bladder! Which tube leads outside at the end?' }, true);
        }
      } else {
        showMsg(wrongOrganHint(expected), true);
      }
    }

    var btnKidney = makeBtn({ vi: 'Thận', en: 'Kidneys' }, { 'data-role': 'pick-kidney' }, function () { pickOrgan('kidney'); });
    var btnUreter = makeBtn({ vi: 'Ống dẫn', en: 'Ureters' }, { 'data-role': 'pick-ureter' }, function () { pickOrgan('ureter'); });
    var btnBladder = makeBtn({ vi: 'Bóng đái', en: 'Bladder' }, { 'data-role': 'pick-bladder' }, function () { pickOrgan('bladder'); });
    var btnUrethra = makeBtn({ vi: 'Ống đái', en: 'Urethra' }, { 'data-role': 'pick-urethra' }, function () { pickOrgan('urethra'); });
    var btnReset = makeBtn({ vi: 'Làm lại', en: 'Reset' }, { 'data-role': 'reset-path' }, function () {
      st.picked = [];
      draw();
      showMsg({ vi: 'Bắt đầu lại nhé. Bộ phận nào lọc máu tạo ra nước tiểu đầu tiên?', en: 'Starting again. Which organ filters blood to make urine first?' }, true);
    });

    var guessLessBtn = makeBtn({ vi: 'Ít hơn', en: 'Less' }, { 'data-role': 'guess-less' }, function () {
      st.predictGuess = 'ít';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán nước tiểu ít hơn. Bấm Xem thử để kiểm tra nhé.', en: 'You guessed less urine. Tap Check to see.' }, true);
    });

    var guessMoreBtn = makeBtn({ vi: 'Nhiều hơn', en: 'More' }, { 'data-role': 'guess-more' }, function () {
      st.predictGuess = 'nhiều';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán nước tiểu nhiều hơn. Bấm Xem thử để kiểm tra nhé.', en: 'You guessed more urine. Tap Check to see.' }, true);
    });

    var checkBtn = makeBtn({ vi: 'Xem thử', en: 'Check' }, { 'data-role': 'check-predict' }, function () {
      if (!st.predictGuess) {
        showMsg({ vi: 'Con chọn một ô dự đoán trước rồi bấm Xem thử nhé.', en: 'Pick a prediction first, then tap Check.' }, true);
        return;
      }
      st.predictShown = true;
      draw();
      var res = model.urine({ drink: 'ít', sweat: 'nhiều' });
      if (st.predictGuess === res) {
        showMsg({
          vi: 'Đúng rồi! Trời nóng ra nhiều mồ hôi và uống ít nước thì cơ thể giữ nước lại, nên nước tiểu ít hơn.',
          en: 'Right! Heavy sweat and little water mean the body saves water, so urine is less.'
        }, true);
      } else {
        showMsg({
          vi: 'Xem nhé: cơ thể đã mất nhiều nước qua mồ hôi mà lại uống ít, nên nước tiểu ít hơn.',
          en: 'Look: the body lost water in sweat and drank little, so urine is less.'
        }, true);
      }
      ctx.done('predict-hot');
    });

    var tabRow = h('div', { 'class': 'ur-row' }, [tabPath, tabPredict]);
    var pathRow = h('div', { 'class': 'ur-row' }, [btnKidney, btnUreter, btnBladder, btnUrethra, btnReset]);
    var predictRow = h('div', { 'class': 'ur-row' }, [guessLessBtn, guessMoreBtn, checkBtn]);

    function draw() {
      svg.innerHTML = renderPathSvg(st);
      svg.setAttribute('data-step', String(st.picked.length));
      svg.setAttribute('data-predict-shown', st.predictShown ? '1' : '0');
      tabPath.setAttribute('aria-pressed', st.tab === 'path' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      guessLessBtn.setAttribute('aria-pressed', st.predictGuess === 'ít' ? 'true' : 'false');
      guessMoreBtn.setAttribute('aria-pressed', st.predictGuess === 'nhiều' ? 'true' : 'false');
      pathRow.hidden = st.tab !== 'path';
      predictRow.hidden = st.tab !== 'predict';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(pathRow);
    wrap.appendChild(predictRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    showMsg({ vi: 'Chạm lần lượt 4 bộ phận để dẫn giọt nước tiểu từ thận ra ngoài nhé.', en: 'Tap the 4 organs in order to guide the urine drop from the kidneys out.' }, false);

    return { destroy: function () {} };
  }

  pathWidget.model = model;
  pathWidget.art = { urinarySystem: urinarySystem, waterGlass: waterGlass, sunIcon: sunIcon };
  KL.registerWidget('s2-urinary/path', pathWidget);
})(typeof window !== 'undefined' ? window : globalThis);

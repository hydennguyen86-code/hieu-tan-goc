/* [Gemini] s2-family-work widgets (grade 2, Tự nhiên và Xã hội 2 · Gia đình nhiều thế hệ và công việc của người lớn).
 * "s2-family-work/tree": two tabs (mỗi màn một việc):
 *   1. Xếp sơ đồ (Build tree): pictured family of 5 people across 3 generations
 *      (Ông already placed on Row 1; child places Bà -> Row 1, Bố -> Row 2, Anh -> Row 3, Em -> Row 3).
 *      Wrong row asks whose child that person is so the child reasons by generation.
 *      Completing all 4 placements -> ctx.done('place-family').
 *   2. Đoán trước (Predict): 3-generation family (Ông, Bố, Mẹ, Anh) + newborn baby (Em bé).
 *      Child predicts whether the number of generations stays 3 or becomes 4, then taps "Xem thử" (Check)
 *      -> places Em bé on Row 3 and completes ctx.done('predict-baby').
 *      Changing guess hides the previous reveal.
 * Pure model exposed at KL.widgets['s2-family-work/tree'].model:
 *   gen(person), generations(people), add(people, person).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var GEN_MAP = {
    great: 0,
    grand: 1,
    parent: 2,
    child: 3
  };

  var model = {
    W: 400,
    H: 302,
    gen: function (person) {
      if (!person || typeof person !== 'object') return -1;
      if (Object.prototype.hasOwnProperty.call(GEN_MAP, person.role)) {
        return GEN_MAP[person.role];
      }
      return -1;
    },
    generations: function (people) {
      if (!Array.isArray(people)) return 0;
      var seen = {};
      var count = 0;
      for (var i = 0; i < people.length; i++) {
        var g = model.gen(people[i]);
        if (g >= 0 && !seen[g]) {
          seen[g] = true;
          count += 1;
        }
      }
      return count;
    },
    add: function (people, person) {
      var list = Array.isArray(people) ? people.slice() : [];
      if (person && typeof person === 'object') list.push(person);
      return list;
    }
  };

  /* Shared person art: always has hair, eyes, smile, torso, arms, legs (never a plain circle head). */
  function person(x, y, s, opts) {
    var sc = s || 1;
    var o = opts || {};
    var shirt = o.shirt || '#2563eb';
    var hair = o.hair || '#1e293b';
    var skin = o.skin || '#fde68a';
    var pants = o.pants || '#334155';
    var extra = '';
    if (o.bun) {
      extra += '<circle cx="0" cy="-34" r="7" fill="' + hair + '"/>';
    } else if (o.pigtails) {
      extra += '<circle cx="-17" cy="-22" r="6" fill="' + hair + '"/><circle cx="17" cy="-22" r="6" fill="' + hair + '"/>';
    } else if (o.longHair) {
      extra += '<path d="M-15,-22 Q-18,-6 -13,2 L13,2 Q18,-6 15,-22 Z" fill="' + hair + '"/>';
    }
    var glasses = o.glasses
      ? '<circle cx="-5.5" cy="-19" r="4.2" fill="none" stroke="#334155" stroke-width="1.6"/>' +
        '<circle cx="5.5" cy="-19" r="4.2" fill="none" stroke="#334155" stroke-width="1.6"/>' +
        '<line x1="-1.3" y1="-19" x2="1.3" y2="-19" stroke="#334155" stroke-width="1.6"/>'
      : '';
    var badge = o.badge === 'cross'
      ? '<rect x="-4" y="4" width="8" height="2.6" fill="#16a34a"/><rect x="-1.3" y="1.3" width="2.6" height="8" fill="#16a34a"/>'
      : '';
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    return '<g' + cls + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      extra +
      // Legs
      '<rect x="-9" y="20" width="7" height="16" rx="3" fill="' + pants + '"/>' +
      '<rect x="2" y="20" width="7" height="16" rx="3" fill="' + pants + '"/>' +
      // Arms
      '<path d="M-13,-2 L-22,12" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M13,-2 L22,12" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<circle cx="-22" cy="13" r="3.5" fill="' + skin + '"/>' +
      '<circle cx="22" cy="13" r="3.5" fill="' + skin + '"/>' +
      // Shirt / torso
      '<rect x="-14" y="-5" width="28" height="28" rx="8" fill="' + shirt + '" stroke="#1e293b" stroke-width="1.8"/>' +
      badge +
      // Head
      '<circle cx="0" cy="-19" r="14" fill="' + skin + '" stroke="#1e293b" stroke-width="1.8"/>' +
      // Hair cap
      '<path d="M-14,-21 A14,14 0 0,1 14,-21 Q7,-29 0,-27 Q-7,-29 -14,-21 Z" fill="' + hair + '"/>' +
      // Eyes & smile
      '<circle cx="-5" cy="-19" r="1.9" fill="#1e293b"/>' +
      '<circle cx="5" cy="-19" r="1.9" fill="#1e293b"/>' +
      '<path d="M-4.5,-13 Q0,-9.5 4.5,-13" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>' +
      glasses +
      '</g>';
  }

  function baby(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="0" cy="8" rx="14" ry="18" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>' +
      '<circle cx="0" cy="-12" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="1.8"/>' +
      '<path d="M-3,-23 Q0,-28 4,-22" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="-4" cy="-12" r="1.7" fill="#1e293b"/>' +
      '<circle cx="4" cy="-12" r="1.7" fill="#1e293b"/>' +
      '<path d="M-3,-7 Q0,-4.5 3,-7" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="-11" cy="3" r="3" fill="#fde68a"/><circle cx="11" cy="3" r="3" fill="#fde68a"/>' +
      '</g>';
  }

  var FAMILY_BUILD = [
    { id: 'grandma', role: 'grand', row: 1, vi: 'Bà', en: 'Grandma', style: { shirt: '#9333ea', hair: '#94a3b8', bun: true, glasses: true } },
    { id: 'dad', role: 'parent', row: 2, vi: 'Bố', en: 'Dad', style: { shirt: '#2563eb', hair: '#1e293b' } },
    { id: 'brother', role: 'child', row: 3, vi: 'Anh', en: 'Brother', style: { shirt: '#f59e0b', hair: '#1e293b' }, child: true },
    { id: 'sister', role: 'child', row: 3, vi: 'Em', en: 'Sister', style: { shirt: '#16a34a', hair: '#1e293b', pigtails: true }, child: true }
  ];

  var ANCHOR_GRANDPA = { id: 'grandpa', role: 'grand', row: 1, vi: 'Ông', en: 'Granddad', style: { shirt: '#0d9488', hair: '#cbd5e1', glasses: true } };

  var PREDICT_BASE = [
    ANCHOR_GRANDPA,
    { id: 'dad', role: 'parent', row: 2, vi: 'Bố', en: 'Dad', style: { shirt: '#2563eb', hair: '#1e293b' } },
    { id: 'mum', role: 'parent', row: 2, vi: 'Mẹ', en: 'Mum', style: { shirt: '#ea580c', hair: '#1e293b', longHair: true } },
    { id: 'brother', role: 'child', row: 3, vi: 'Anh', en: 'Brother', style: { shirt: '#f59e0b', hair: '#1e293b' }, child: true }
  ];

  var PREDICT_BABY = { id: 'baby', role: 'child', row: 3, vi: 'Em bé', en: 'Baby', isBaby: true };

  function drawMember(m, x, y) {
    if (m.isBaby) return baby(x, y + 4, 0.88, 'obj-person');
    return person(x, y, m.child ? 0.66 : 0.78, Object.assign({ cls: 'obj-person' }, m.style));
  }

  function renderTreeSvg(placed, activeMember, isPredict, predictShown) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="302" rx="14" fill="#f8fafc"/>';
    var rowYs = [12, 92, 172];
    var rowFills = ['#f0fdfa', '#eff6ff', '#fefce8'];
    var rowStrokes = ['#5eead4', '#93c5fd', '#fde047'];

    for (var r = 0; r < 3; r++) {
      out += '<rect x="12" y="' + rowYs[r] + '" width="376" height="72" rx="12" fill="' + rowFills[r] + '" stroke="' + rowStrokes[r] + '" stroke-width="2.2"/>';
      out += T(62, rowYs[r] + 34, 'Hàng ' + (r + 1), 'Row ' + (r + 1), { size: 24, weight: 800, fill: '#334155' });
    }

    // Group placed members by row (1..3)
    var byRow = { 1: [], 2: [], 3: [] };
    for (var i = 0; i < placed.length; i++) {
      byRow[placed[i].row].push(placed[i]);
    }
    var slotsX = [166, 246, 326];
    for (var rn = 1; rn <= 3; rn++) {
      var list = byRow[rn];
      var cy = rowYs[rn - 1] + 40;
      for (var j = 0; j < list.length && j < slotsX.length; j++) {
        out += drawMember(list[j], slotsX[j], cy);
      }
    }

    if (isPredict && !predictShown) {
      out += baby(312, 214, 0.95);
      out += T(352, 222, '?', '?', { size: 34, weight: 800, fill: '#2563eb' });
    }

    // Bottom status bar
    var genCount = model.generations(placed);
    if (isPredict && !predictShown) {
      out += T(200, 270, 'Thêm em bé: mấy thế hệ?', 'Add baby: how many?', { size: 24, weight: 800, fill: '#1e293b' });
    } else if (activeMember) {
      out += T(200, 270, 'Xếp ' + activeMember.vi + ' vào hàng nào?', 'Which row for ' + activeMember.en + '?', { size: 24, weight: 800, fill: '#1e293b' });
    } else {
      out += T(200, 270, placed.length + ' người · ' + genCount + ' thế hệ', placed.length + ' people · ' + genCount + ' gens', { size: 24, weight: 800, fill: '#15803d' });
    }
    return out;
  }

  function treeWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-family-work',
      '.fw{display:flex;flex-direction:column;gap:.7rem}.fw svg{width:100%;height:auto;display:block}' +
      '.fw-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}' +
      '.fw .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.45rem .85rem}' +
      '.fw .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = {
      tab: 'build',
      placed: [ANCHOR_GRANDPA],
      nextIdx: 0,
      predictGuess: null,
      predictShown: false
    };

    var wrap = h('div', { 'class': 'fw' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'fw-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Sơ đồ gia đình ba hàng để xếp từng người theo thế hệ', en: 'Three-row family tree for placing each person by generation' }
    });
    svg.setAttribute('data-role', 'fw-board');

    function makeBtn(label, attrs, onClick) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, [bi(label)]);
    }

    var tabBuild = makeBtn({ vi: 'Xếp sơ đồ', en: 'Build tree' }, { 'data-role': 'tab-build' }, function () {
      st.tab = 'build';
      draw();
      var cur = FAMILY_BUILD[st.nextIdx];
      if (cur) {
        showMsg({ vi: 'Chọn hàng đúng cho ' + cur.vi + ' trên sơ đồ nhé.', en: 'Pick the right row for ' + cur.en + ' on the tree.' }, true);
      } else {
        showMsg({ vi: 'Cả 5 người đã ở đúng hàng: nhà có 3 thế hệ. Con bấm Làm lại nếu muốn xếp nữa.', en: 'All 5 people are in place: 3 generations. Tap Reset to try again.' }, true);
      }
    });

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: 'Bố mẹ có thêm em bé mới sinh. Số thế hệ có đổi không? Đoán rồi bấm Xem thử.', en: 'Mum and Dad have a new baby. Does the number of generations change? Guess then tap Check.' }, true);
    });

    function wrongRowHint(member) {
      if (member.role === 'grand') {
        return {
          vi: member.vi + ' thuộc cùng thế hệ với ai ở hàng trên cùng? Con thử chọn lại nhé.',
          en: 'Who is ' + member.en + ' in the same generation with on the top row? Try again.'
        };
      }
      if (member.role === 'parent') {
        return {
          vi: member.vi + ' là con của ai trên sơ đồ? Con nhìn hàng của ông bà rồi xếp lại nhé.',
          en: 'Whose child is ' + member.en + ' on the tree? Check the grandparents row and try again.'
        };
      }
      return {
        vi: member.vi + ' là con của bố. Hàng của con ở trên hay ở dưới hàng của bố?',
        en: member.en + ' is Dad\'s child. Does a child\'s row go above or below Dad\'s?'
      };
    }

    function pickRow(rowNum) {
      var cur = FAMILY_BUILD[st.nextIdx];
      if (!cur) {
        showMsg({ vi: 'Con đã xếp xong cả 5 người vào 3 thế hệ rồi. Bấm Làm lại nếu muốn xếp lại nhé.', en: 'You placed all 5 people into 3 generations. Tap Reset to play again.' }, true);
        return;
      }
      if (rowNum === cur.row) {
        st.placed = model.add(st.placed, cur);
        st.nextIdx += 1;
        draw();
        var next = FAMILY_BUILD[st.nextIdx];
        if (!next) {
          showMsg({
            vi: 'Đúng rồi! Cả 5 người xếp gọn trong 3 hàng: hai anh em cùng thế hệ nên nhà có 3 thế hệ.',
            en: 'Right! All 5 people fit in 3 rows: both children share a row, making 3 generations.'
          }, true);
          ctx.done('place-family');
        } else {
          showMsg({
            vi: 'Đúng rồi, ' + cur.vi + ' ở hàng ' + cur.row + '! Tiếp theo, ' + next.vi + ' ở hàng nào?',
            en: 'Right, ' + cur.en + ' goes on row ' + cur.row + '! Next, which row for ' + next.en + '?'
          }, true);
        }
      } else {
        showMsg(wrongRowHint(cur), true);
      }
    }

    var row1Btn = makeBtn({ vi: 'Hàng 1', en: 'Row 1' }, { 'data-role': 'row-1' }, function () { pickRow(1); });
    var row2Btn = makeBtn({ vi: 'Hàng 2', en: 'Row 2' }, { 'data-role': 'row-2' }, function () { pickRow(2); });
    var row3Btn = makeBtn({ vi: 'Hàng 3', en: 'Row 3' }, { 'data-role': 'row-3' }, function () { pickRow(3); });
    var resetBtn = makeBtn({ vi: 'Làm lại', en: 'Reset' }, { 'data-role': 'reset-build' }, function () {
      st.placed = [ANCHOR_GRANDPA];
      st.nextIdx = 0;
      draw();
      showMsg({ vi: 'Bắt đầu lại: ông ở hàng 1. Con xếp Bà vào hàng nào?', en: 'Starting again: Granddad is on Row 1. Which row for Grandma?' }, true);
    });

    var guessStayBtn = makeBtn({ vi: 'Vẫn là 3', en: 'Still 3' }, { 'data-role': 'guess-3' }, function () {
      st.predictGuess = '3';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán số thế hệ vẫn là 3. Bấm Xem thử để kiểm tra nhé.', en: 'You guessed still 3 generations. Tap Check to see.' }, true);
    });

    var guessFourBtn = makeBtn({ vi: 'Tăng lên 4', en: 'Becomes 4' }, { 'data-role': 'guess-4' }, function () {
      st.predictGuess = '4';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán tăng lên 4 thế hệ. Bấm Xem thử để kiểm tra nhé.', en: 'You guessed 4 generations. Tap Check to see.' }, true);
    });

    var checkPredictBtn = makeBtn({ vi: 'Xem thử', en: 'Check' }, { 'data-role': 'check-predict' }, function () {
      if (!st.predictGuess) {
        showMsg({ vi: 'Con chọn một ô dự đoán trước rồi bấm Xem thử nhé.', en: 'Pick a prediction first, then tap Check.' }, true);
        return;
      }
      st.predictShown = true;
      draw();
      if (st.predictGuess === '3') {
        showMsg({
          vi: 'Đúng rồi! Em bé là con của bố mẹ nên xếp cùng hàng với anh. Nhà vẫn có 3 thế hệ.',
          en: 'Right! The baby is Mum and Dad\'s child, sharing the brother\'s row. Still 3 generations.'
        }, true);
      } else {
        showMsg({
          vi: 'Nhìn sơ đồ nhé: em bé là con của bố mẹ nên ở cùng hàng với anh. Số thế hệ vẫn là 3.',
          en: 'Look at the tree: the baby shares the brother\'s row as Mum and Dad\'s child. Still 3 generations.'
        }, true);
      }
      ctx.done('predict-baby');
    });

    var tabRow = h('div', { 'class': 'fw-row' }, [tabBuild, tabPredict]);
    var buildRow = h('div', { 'class': 'fw-row' }, [row1Btn, row2Btn, row3Btn, resetBtn]);
    var predictRow = h('div', { 'class': 'fw-row' }, [guessStayBtn, guessFourBtn, checkPredictBtn]);

    function draw() {
      if (st.tab === 'build') {
        var cur = FAMILY_BUILD[st.nextIdx] || null;
        svg.innerHTML = renderTreeSvg(st.placed, cur, false, false);
        svg.setAttribute('data-placed', String(st.placed.length));
        svg.setAttribute('data-gens', String(model.generations(st.placed)));
      } else {
        var pList = st.predictShown ? model.add(PREDICT_BASE, PREDICT_BABY) : PREDICT_BASE;
        svg.innerHTML = renderTreeSvg(pList, null, true, st.predictShown);
        svg.setAttribute('data-predict-shown', st.predictShown ? '1' : '0');
        svg.setAttribute('data-gens', String(model.generations(pList)));
      }
      tabBuild.setAttribute('aria-pressed', st.tab === 'build' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      guessStayBtn.setAttribute('aria-pressed', st.predictGuess === '3' ? 'true' : 'false');
      guessFourBtn.setAttribute('aria-pressed', st.predictGuess === '4' ? 'true' : 'false');
      buildRow.hidden = st.tab !== 'build';
      predictRow.hidden = st.tab !== 'predict';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(buildRow);
    wrap.appendChild(predictRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    // Initial visible instruction without speaking aloud
    showMsg({ vi: 'Ông đang ở hàng 1. Con chọn hàng đúng để xếp Bà, Bố, Anh và Em nhé.', en: 'Granddad is on Row 1. Pick the right row for Grandma, Dad, Brother and Sister.' }, false);

    return { destroy: function () {} };
  }

  treeWidget.model = model;
  treeWidget.art = { person: person, baby: baby };
  KL.registerWidget('s2-family-work/tree', treeWidget);
})(typeof window !== 'undefined' ? window : globalThis);

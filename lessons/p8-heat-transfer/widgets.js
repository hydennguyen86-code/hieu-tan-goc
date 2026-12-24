/* [Gemini] p8-heat-transfer/heat-paths — Mô phỏng ba hình thức truyền nhiệt: dẫn nhiệt, đối lưu, bức xạ nhiệt.
 * Ba hình thanh nhôm, nồi nước, Mặt Trời (model.draw) vẽ giống hệt trong lesson.js; test của bài so hai bên. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#334155', RED = '#b91c1c';

  /* right: shown after the right choice. hint: shown only after a wrong choice, never at the start. */
  var CASES = [
    {
      id: 'metal-rod', way: 'conduction',
      name: { vi: 'Thanh nhôm', en: 'Aluminum rod' },
      caption: { vi: 'Hơ nóng một đầu thanh', en: 'Heating one end of the rod' },
      right: {
        vi: 'Phần nóng truyền năng lượng cho phần kề bên, cứ thế dọc theo thanh.',
        en: 'The hot part passes energy to the part next to it, and so on along the rod.'
      },
      hint: {
        vi: 'Sáp chảy lần lượt. Bản thân thanh nhôm có chảy đi đâu không?',
        en: 'The wax melts bit by bit. Does the aluminum itself flow anywhere?'
      }
    },
    {
      id: 'water-pot', way: 'convection',
      name: { vi: 'Nồi nước', en: 'Pot of water' },
      caption: { vi: 'Đun nước từ đáy nồi', en: 'Heating water from below' },
      right: {
        vi: 'Nước ở đáy nóng lên thì đi lên, nước lạnh hơn đi xuống thế chỗ, tạo thành dòng.',
        en: 'Water warmed at the bottom rises and cooler water sinks to take its place, forming a current.'
      },
      hint: { vi: 'Nước ở đáy nóng lên rồi đi đâu?', en: 'Where does the water go once it warms at the bottom?' }
    },
    {
      id: 'sun-earth', way: 'radiation',
      name: { vi: 'Mặt Trời', en: 'The Sun' },
      caption: { vi: 'Mặt Trời và Trái Đất', en: 'The Sun and Earth' },
      right: {
        vi: 'Tia nhiệt từ Mặt Trời đi thẳng qua khoảng chân không tới Trái Đất.',
        en: 'Thermal rays from the Sun travel straight through the vacuum to Earth.'
      },
      hint: { vi: 'Giữa Mặt Trời và Trái Đất gần như không có chất nào.', en: 'There is almost no matter between the Sun and Earth.' }
    }
  ];
  var WAYS = ['conduction', 'convection', 'radiation'];
  var WAY_LABEL = {
    conduction: { vi: 'Dẫn nhiệt', en: 'Conduction' },
    convection: { vi: 'Đối lưu', en: 'Convection' },
    radiation: { vi: 'Bức xạ nhiệt', en: 'Radiation' }
  };

  function caseOf(id) { return CASES.find(function (x) { return x.id === id; }) || null; }
  function mainWay(caseId) { var c = caseOf(caseId); return c ? c.way : null; }
  function canTravelInVacuum(way) { return way === 'radiation'; }
  function check(caseId, way) { return mainWay(caseId) === way; }
  function tasksDone(state) {
    var out = {}, s = state.solved || {};
    if (s['metal-rod']) out['t-conduction'] = true;
    if (s['water-pot']) out['t-convection'] = true;
    if (s['sun-earth']) out['t-radiation'] = true;
    return out;
  }

  /* ---------- drawings ---------- */
  function label(x, y, vi, en, color, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function flame(x, y) {
    return '<path class="flame" d="M' + (x - 13) + ',' + y + ' Q' + (x - 12) + ',' + (y - 16) + ' ' + x + ',' + (y - 32) + ' Q' + (x + 12) + ',' + (y - 16) + ' ' + (x + 13) + ',' + y +
      ' Q' + x + ',' + (y + 9) + ' ' + (x - 13) + ',' + y + ' Z" fill="#f97316" stroke="#dc2626" stroke-width="2"/>';
  }
  /** Rod heated at its left end, four bits of wax on it. melt[i]: 0 solid, 1 softening, 2 melted and dripping. */
  function rod(melt, arrow) {
    var out = '<rect class="rod" x="56" y="84" width="320" height="24" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' + flame(76, 146);
    melt.forEach(function (m, i) {
      var x = 146 + i * 66, r = [16, 19, 24][m], top = [58, 68, 78][m];
      out += '<path class="wax" data-melt="' + m + '" d="M' + (x - r) + ',84 Q' + (x - r) + ',' + top + ' ' + x + ',' + top + ' Q' + (x + r) + ',' + top + ' ' + (x + r) + ',84 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>';
      if (m === 2) out += '<path class="drip" d="M' + (x + 14) + ',109 Q' + (x + 6) + ',124 ' + (x + 14) + ',130 Q' + (x + 22) + ',124 ' + (x + 14) + ',109 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>';
      out += '<text x="' + x + '" y="46" text-anchor="middle" font-size="23" font-weight="800" fill="' + INK + '">' + (i + 1) + '</text>';
    });
    return out + (arrow ? S.arrow(98, 96, 350, 96, '#dc2626', 4) : '');
  }
  /** Vessel of water over a flame, centred on x; the current goes up the middle, down both sides and back along the bottom. */
  function pot(x, current) {
    var out = '<rect x="' + (x - 78) + '" y="70" width="156" height="96" fill="#dbeafe"/>' +
      '<path d="M' + (x - 78) + ',60 V166 H' + (x + 78) + ' V60" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + flame(x, 206);
    if (!current) return out;
    [-1, 1].forEach(function (k) {
      out += '<path class="loop" d="M' + x + ',92 Q' + x + ',82 ' + (x + k * 24) + ',82 Q' + (x + k * 54) + ',82 ' + (x + k * 54) + ',102 M' + (x + k * 54) + ',134 Q' + (x + k * 54) + ',154 ' + (x + k * 28) + ',154 Q' + x + ',154 ' + x + ',144" fill="none" stroke="#64748b" stroke-width="4"/>' +
        S.arrow(x + k * 54, 100, x + k * 54, 136, '#0369a1', 5).replace('<path ', '<path class="down" ');
    });
    return out + S.arrow(x, 146, x, 92, '#dc2626', 5).replace('<path ', '<path class="up" ');
  }
  function sun(x1, x2, y, rays) {
    var out = '<circle class="sun" cx="' + x1 + '" cy="' + y + '" r="26" fill="#fbbf24" stroke="#d97706" stroke-width="3"/><circle class="earth" cx="' + x2 + '" cy="' + y + '" r="18" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>';
    return out + (rays ? [-14, 0, 14].map(function (d) { return S.arrow(x1 + 34, y + d, x2 - 26, y + d, '#ea580c', 4).replace('<path ', '<path class="ray" '); }).join('') : '');
  }
  function picture(caseId, solved) {
    var c = caseOf(caseId), way = WAY_LABEL[c.way], cap = solved ? way : c.caption, inner;
    if (caseId === 'metal-rod') inner = rod(solved ? [2, 2, 1, 0] : [2, 1, 0, 0], solved);
    else if (caseId === 'water-pot') inner = pot(200, solved);
    else inner = sun(70, 334, 110, solved);
    return S.card(inner + label(200, caseId === 'water-pot' ? 28 : 200, cap.vi, cap.en, solved ? RED : INK), 236).replace('<svg ', '<svg class="kl-svg" ');
  }

  function message(caseId, chosen, solved) {
    var c = caseOf(caseId), way = WAY_LABEL[c.way];
    if (solved) return { vi: 'Đúng, ' + way.vi.toLowerCase() + '! ' + c.right.vi, en: 'Right, ' + way.en.toLowerCase() + '! ' + c.right.en };
    if (chosen) return { vi: 'Chưa đúng. ' + c.hint.vi, en: 'Not quite. ' + c.hint.en };
    return { vi: 'Nhìn xem nhiệt đi qua vật nào, rồi chọn.', en: 'See what the heat passes through, then choose.' };
  }
  function altText(caseId, solved) {
    return {
      'metal-rod': { vi: 'Thanh nhôm được hơ nóng ở đầu trái, trên thanh có bốn miếng sáp đánh số 1 đến 4; miếng gần đầu nóng đã chảy.', en: 'An aluminum rod heated at its left end with four numbered bits of wax; the one nearest the hot end has melted.' },
      'water-pot': solved ? { vi: 'Nồi nước đun từ đáy: dòng nước nóng đi lên ở giữa, nước lạnh hơn đi xuống hai bên.', en: 'A pot heated from below: warm water rises in the middle and cooler water sinks at the sides.' } : { vi: 'Nồi nước đang được đun từ đáy.', en: 'A pot of water heated from below.' },
      'sun-earth': solved ? { vi: 'Ba tia đi thẳng từ Mặt Trời tới Trái Đất.', en: 'Three rays go straight from the Sun to Earth.' } : { vi: 'Mặt Trời ở bên trái, Trái Đất ở bên phải.', en: 'The Sun on the left and Earth on the right.' }
    }[caseId];
  }

  function heatPaths(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, reported = {};
    var state = { caseId: 'metal-rod', chosenWay: null, solved: {} };
    var scene = h('div', { role: 'img', 'data-role': 'scene' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    var caseBtns = CASES.map(function (c) {
      return h('button.wk-btn', {
        type: 'button', 'data-case': c.id, 'aria-pressed': 'false',
        onclick: function () {
          if (state.caseId === c.id) return;
          state.caseId = c.id;
          state.chosenWay = state.solved[c.id] ? c.way : null;
          draw();
        }
      }, [bi(c.name)]);
    });
    var wayBtns = WAYS.map(function (w) {
      return h('button.wk-btn', {
        type: 'button', 'data-way': w, 'aria-pressed': 'false',
        onclick: function () {
          if (state.solved[state.caseId]) return;   // a solved picture stays solved
          state.chosenWay = w;
          if (check(state.caseId, w)) state.solved[state.caseId] = true;
          draw();
          var done = tasksDone(state);
          Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
        }
      }, [bi(WAY_LABEL[w])]);
    });

    function draw() {
      var solved = !!state.solved[state.caseId];
      scene.innerHTML = picture(state.caseId, solved);
      scene.setAttribute('aria-label', KL.i18n.plain(altText(state.caseId, solved)));
      caseBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', CASES[i].id === state.caseId ? 'true' : 'false'); });
      wayBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', WAYS[i] === state.chosenWay ? 'true' : 'false');
        b.setAttribute('aria-disabled', solved ? 'true' : 'false');   // stays focusable, so the keyboard does not lose its place
        b.setAttribute('style', solved && WAYS[i] !== state.chosenWay ? 'opacity:.45;cursor:default' : '');
      });
      KL.ui.clear(note);
      note.appendChild(bi(message(state.caseId, state.chosenWay, solved)));
    }

    host.appendChild(scene);
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain({ vi: 'Tình huống', en: 'Situation' }) }, caseBtns)]));
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain({ vi: 'Cách truyền nhiệt chính', en: 'Main way heat travels' }) }, wayBtns)]));
    host.appendChild(note);
    draw();
  }

  heatPaths.model = {
    CASES: CASES, mainWay: mainWay, canTravelInVacuum: canTravelInVacuum, check: check, tasksDone: tasksDone,
    picture: picture, message: message, draw: { rod: rod, pot: pot, sun: sun }
  };

  KL.registerWidget('p8-heat-transfer/heat-paths', heatPaths);
})(typeof window === 'undefined' ? globalThis : window);

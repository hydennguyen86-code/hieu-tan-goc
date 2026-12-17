/* b6-plants/dichotomous-key — Khoá nhận biết 4 ngành thực vật (KHTN 6, Bài 34)
 * Pure model: groupOf(traits) where traits = { vascular, seeds, flowers }
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var GROUPS = {
    moss: {
      id: 'moss',
      name: { vi: 'Ngành Rêu', en: 'Mosses (Bryophyta)' },
      summary: { vi: 'Thực vật không có mạch dẫn, có rễ giả, sinh sản bằng bào tử.', en: 'Non-vascular plants with false roots (rhizoids), reproducing by spores.' },
      examples: { vi: 'Rêu tường (sống nơi ẩm ướt, ít ánh sáng)', en: 'Wall moss (lives in damp, shady places)' },
      color: '#16a34a'
    },
    fern: {
      id: 'fern',
      name: { vi: 'Ngành Dương xỉ', en: 'Ferns (Pteridophyta)' },
      summary: { vi: 'Có rễ, thân, lá thật và mạch dẫn; chưa có hạt, sinh sản bằng bào tử.', en: 'True roots, stems, leaves, and vascular tissue; seedless, reproduces by spores.' },
      examples: { vi: 'Dương xỉ, cỏ bợ, lông culi, bèo ong', en: 'Ferns, clover fern, golden chicken fern, water fern' },
      color: '#0d9488'
    },
    gymnosperm: {
      id: 'gymnosperm',
      name: { vi: 'Ngành Hạt trần', en: 'Gymnosperms' },
      summary: { vi: 'Có mạch dẫn và hạt nằm lộ trên lá noãn hở; chưa có hoa và quả.', en: 'Vascular plants with naked seeds on open scales; no flowers or fruits.' },
      examples: { vi: 'Thông, pơmu, hoàng đàn, vạn tuế, bách tán', en: 'Pine, Fujian cypress, cycad, Araucaria' },
      color: '#d97706'
    },
    angiosperm: {
      id: 'angiosperm',
      name: { vi: 'Ngành Hạt kín', en: 'Angiosperms (Flowering plants)' },
      summary: { vi: 'Có mạch dẫn, hoa và quả chứa hạt bên trong; phong phú nhất.', en: 'Vascular plants with flowers and fruits enclosing seeds; most diverse group.' },
      examples: { vi: 'Lúa, đậu tương, hoa hồng, bưởi, cau, bèo tấm', en: 'Rice, soybean, rose, pomelo, areca palm, duckweed' },
      color: '#2563eb'
    }
  };

  function groupOf(traits) {
    if (!traits || typeof traits !== 'object') return null;
    if (!traits.vascular) return GROUPS.moss;
    if (!traits.seeds) return GROUPS.fern;
    if (!traits.flowers) return GROUPS.gymnosperm;
    return GROUPS.angiosperm;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-pl-key',
      '.b6pl-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.b6pl-q{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:10px;background:#fff}' +
      '.b6pl-q.disabled{opacity:.45}' +
      '.b6pl-btns{display:flex;gap:6px}' +
      '.b6pl-btn{padding:6px 12px;border-radius:8px;border:1.5px solid #94a3b8;background:#f8fafc;cursor:pointer;font-weight:700}' +
      '.b6pl-btn.on{background:#2563eb;color:#fff;border-color:#1d4ed8}' +
      '.b6pl-card{padding:14px;border-radius:12px;background:#f8fafc;border:2px solid #2563eb}'
    );

    var state = { vascular: false, seeds: false, flowers: false };
    var seen = { moss: true };

    var wrap = h('div.b6pl-wrap');
    var qBox = h('div');
    var outBox = h('div');
    wrap.appendChild(qBox);
    wrap.appendChild(outBox);
    host.appendChild(wrap);

    function setTrait(key, val) {
      state[key] = val;
      if (!state.vascular) { state.seeds = false; state.flowers = false; }
      if (!state.seeds) { state.flowers = false; }
      var g = groupOf(state);
      if (g) seen[g.id] = true;
      var count = Object.keys(seen).length;
      if (count >= 2 && ctx && ctx.completeTask) ctx.completeTask('try-two');
      if (count >= 4 && ctx && ctx.completeTask) ctx.completeTask('try-all');
      draw();
    }

    function makeRow(labelObj, key, enabled) {
      var row = h('div.b6pl-q' + (enabled ? '' : ' disabled'));
      row.appendChild(bi(labelObj, 'span'));
      var btns = h('div.b6pl-btns');
      var bYes = h('button.b6pl-btn' + (state[key] ? ' on' : ''), {
        type: 'button',
        onClick: function () { if (enabled) setTrait(key, true); }
      }, bi({ vi: 'Có', en: 'Yes' }, 'span'));
      var bNo = h('button.b6pl-btn' + (!state[key] ? ' on' : ''), {
        type: 'button',
        onClick: function () { if (enabled) setTrait(key, false); }
      }, bi({ vi: 'Không', en: 'No' }, 'span'));
      btns.appendChild(bYes);
      btns.appendChild(bNo);
      row.appendChild(btns);
      return row;
    }

    function draw() {
      ui.clear(qBox);
      qBox.appendChild(makeRow({ vi: '1. Có mạch dẫn và rễ thật?', en: '1. Has vascular tissue & true roots?' }, 'vascular', true));
      qBox.appendChild(makeRow({ vi: '2. Sinh sản bằng hạt?', en: '2. Reproduces by seeds?' }, 'seeds', state.vascular));
      qBox.appendChild(makeRow({ vi: '3. Có hoa và quả chứa hạt?', en: '3. Has flowers and fruits enclosing seeds?' }, 'flowers', state.vascular && state.seeds));

      var g = groupOf(state);
      ui.clear(outBox);
      var card = h('div.b6pl-card', { style: 'border-color:' + g.color });
      card.appendChild(h('div', { style: 'font-weight:800;font-size:1.1rem;color:' + g.color }, bi(g.name, 'span')));
      card.appendChild(h('div', { style: 'margin-top:6px' }, bi(g.summary, 'span')));
      card.appendChild(h('div', { style: 'margin-top:6px;color:#475569' },
        bi({ vi: 'Đại diện: ' + g.examples.vi, en: 'Examples: ' + g.examples.en }, 'span')));
      outBox.appendChild(card);
    }

    draw();
  }

  mount.model = {
    GROUPS: GROUPS,
    groupOf: groupOf
  };

  KL.registerWidget('b6-plants/dichotomous-key', mount);
})(typeof window !== 'undefined' ? window : globalThis);

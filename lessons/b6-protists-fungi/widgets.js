/* b6-protists-fungi/group-sample — Classify representative eukaryotic specimens into Protists or Fungi.
 * Pure model: groupOf(sample) returns specimen details including group ('protist' | 'fungus'), or null.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var CYAN = '#0891b2', AMBER = '#d97706';

  var SAMPLES = {
    euglena: {
      id: 'euglena',
      group: 'protist',
      name: { vi: 'Trùng roi xanh', en: 'Euglena' },
      clue: { vi: 'Đơn bào nhân thực, sống ở nước ngọt, có roi bơi và lục lạp.', en: 'Single-celled eukaryote in fresh water with a flagellum and chloroplasts.' }
    },
    paramecium: {
      id: 'paramecium',
      group: 'protist',
      name: { vi: 'Trùng giày', en: 'Paramecium' },
      clue: { vi: 'Đơn bào nhân thực, có nhiều lông bơi xung quanh cơ thể.', en: 'Single-celled eukaryote covered with tiny swimming cilia.' }
    },
    amoeba: {
      id: 'amoeba',
      group: 'protist',
      name: { vi: 'Trùng biến hình', en: 'Amoeba' },
      clue: { vi: 'Đơn bào nhân thực, di chuyển và bắt mồi nhờ chân giả.', en: 'Single-celled eukaryote that moves and feeds using pseudopodia.' }
    },
    greenAlga: {
      id: 'greenAlga',
      group: 'protist',
      name: { vi: 'Tảo lục đơn bào', en: 'Unicellular green alga' },
      clue: { vi: 'Nguyên sinh vật có diệp lục, quang hợp cung cấp oxygen dưới nước.', en: 'Protist with chlorophyll that photosynthesises and releases oxygen in water.' }
    },
    yeast: {
      id: 'yeast',
      group: 'fungus',
      name: { vi: 'Nấm men', en: 'Yeast' },
      clue: { vi: 'Nấm đơn bào sống dị dưỡng, dùng để làm nở bánh mì và lên men.', en: 'Single-celled heterotrophic fungus used in baking bread and fermentation.' }
    },
    shiitake: {
      id: 'shiitake',
      group: 'fungus',
      name: { vi: 'Nấm hương', en: 'Shiitake mushroom' },
      clue: { vi: 'Nấm đảm đa bào sống dị dưỡng, không có diệp lục, làm thực phẩm.', en: 'Multicellular club fungus without chlorophyll, used as food.' }
    },
    breadMold: {
      id: 'breadMold',
      group: 'fungus',
      name: { vi: 'Nấm mốc bánh mì', en: 'Bread mould' },
      clue: { vi: 'Nấm đa bào dạng sợi sống dị dưỡng trên bánh ẩm, gây ôi thiu.', en: 'Filamentous heterotrophic fungus growing on damp bread and causing spoilage.' }
    }
  };

  var ORDER = ['euglena', 'shiitake', 'paramecium', 'yeast', 'greenAlga', 'breadMold', 'amoeba'];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function groupOf(sample) {
    if (!sample || !SAMPLES[sample]) return null;
    return SAMPLES[sample];
  }

  function renderSvg(sample, revealed) {
    var isProtist = sample.group === 'protist';
    var fill = revealed ? (isProtist ? '#ecfeff' : '#fef3c7') : '#ffffff';
    var stroke = revealed ? (isProtist ? CYAN : AMBER) : '#94a3b8';
    var badgeVi = revealed ? (isProtist ? 'Nguyên sinh vật' : 'Nấm') : 'Hãy chọn nhóm';
    var badgeEn = revealed ? (isProtist ? 'Protist' : 'Fungus') : 'Pick a group';
    var icon = isProtist
      ? '<ellipse cx="78" cy="78" rx="30" ry="15" fill="#a5f3fc" stroke="#0e7490" stroke-width="2.2"/><circle cx="72" cy="78" r="5" fill="#0e7490"/><path d="M108,78 Q122,68 134,78" fill="none" stroke="#0e7490" stroke-width="2.2"/>'
      : '<path d="M48,82 Q78,48 108,82 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.2"/><rect x="70" y="82" width="16" height="22" rx="4" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>';
    return '<svg viewBox="0 0 360 144" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="360" height="144" rx="14" fill="' + PAPER + '"/>' +
      '<rect x="12" y="12" width="336" height="120" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      icon +
      '<g class="bi-svg">' +
      '<text class="vi" x="236" y="46" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">' + esc(sample.name.vi) + '</text>' +
      '<text class="en" x="236" y="64" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(sample.name.en) + '</text>' +
      '</g>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="236" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="' + stroke + '">' + esc(badgeVi) + '</text>' +
      '<text class="en" x="236" y="114" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(badgeEn) + '</text>' +
      '</g>' +
      '</svg>';
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-pf-grp',
      '.b6pf-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.b6pf-svg svg{display:block;width:100%;max-width:380px}'
    );

    var current = 'euglena';
    var guess = null;
    var solved = {};

    var wrap = h('div.b6pf-wrap');
    var pickRow = h('div.wk-seg');
    var svgHost = h('div.b6pf-svg', { 'data-role': 'canvas' });
    var clueBox = h('div.wk-msg', { 'data-role': 'clue' });
    var guessRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function draw() {
      var item = SAMPLES[current];
      svgHost.innerHTML = renderSvg(item, guess !== null);

      ui.clear(pickRow);
      ORDER.forEach(function (id) {
        var s = SAMPLES[id];
        pickRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'pick-' + id,
          'aria-pressed': String(id === current),
          onclick: function () {
            current = id;
            guess = null;
            draw();
          }
        }, bi(s.name)));
      });

      ui.clear(clueBox);
      clueBox.appendChild(bi(item.clue));

      ui.clear(guessRow);
      [
        { id: 'protist', vi: 'Chọn: Nguyên sinh vật', en: 'Pick: Protist' },
        { id: 'fungus', vi: 'Chọn: Nấm', en: 'Pick: Fungus' }
      ].forEach(function (c) {
        guessRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'guess-' + c.id,
          'aria-pressed': String(guess === c.id),
          onclick: function () {
            guess = c.id;
            if (guess === item.group) {
              solved[item.group] = true;
              if (ctx && ctx.done) {
                ctx.done('classify-one');
                if (solved.protist && solved.fungus) ctx.done('classify-both');
              }
            }
            draw();
          }
        }, bi({ vi: c.vi, en: c.en })));
      });

      ui.clear(msg);
      if (!guess) {
        msg.appendChild(bi({
          vi: 'Đọc gợi ý của mẫu vật rồi chọn đúng nhóm (Nguyên sinh vật hoặc Nấm).',
          en: 'Read the specimen clue and choose the right group (Protist or Fungus).'
        }));
      } else {
        var ok = guess === item.group;
        var grpVi = item.group === 'protist' ? 'Nguyên sinh vật' : 'Nấm';
        var grpEn = item.group === 'protist' ? 'Protists' : 'Fungi';
        msg.appendChild(bi({
          vi: ok
            ? 'Chính xác! ' + item.name.vi + ' thuộc nhóm ' + grpVi + '.'
            : 'Chưa đúng. ' + item.name.vi + ' thuộc nhóm ' + grpVi + '.',
          en: ok
            ? 'Correct! ' + item.name.en + ' belongs to ' + grpEn + '.'
            : 'Not quite. ' + item.name.en + ' belongs to ' + grpEn + '.'
        }));
      }
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn mẫu vật và phân loại vào đúng nhóm:',
      en: 'Select a specimen and classify it into the right group:'
    })));
    wrap.appendChild(pickRow);
    wrap.appendChild(svgHost);
    wrap.appendChild(clueBox);
    wrap.appendChild(guessRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { groupOf: groupOf, SAMPLES: SAMPLES, renderSvg: renderSvg };
  KL.registerWidget('b6-protists-fungi/group-sample', mount);
})(typeof window !== 'undefined' ? window : globalThis);

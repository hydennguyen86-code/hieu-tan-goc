/* b6-viruses/compare-bv — Compare viruses and bacteria on cell structure, reproduction, microscope, and antibiotics.
 * Pure model: traitOf(name) returns structured traits for 'virus' or 'bacteria' (null otherwise).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626';

  var TRAITS = {
    virus: {
      id: 'virus',
      name: { vi: 'Virus', en: 'Virus' },
      hasCell: false,
      cellText: { vi: 'Chưa có cấu tạo tế bào (vỏ protein + lõi di truyền)', en: 'No cell structure (protein coat + genetic core)' },
      reproText: { vi: 'Chỉ nhân lên bên trong tế bào vật chủ sống', en: 'Multiplies only inside a living host cell' },
      scopeText: { vi: 'Siêu nhỏ, cần kính hiển vi điện tử', en: 'Ultra-tiny, needs an electron microscope' },
      antibioticWorks: false,
      antibioticText: { vi: 'Kháng sinh KHÔNG tiêu diệt được virus', en: 'Antibiotics do NOT kill viruses' }
    },
    bacteria: {
      id: 'bacteria',
      name: { vi: 'Vi khuẩn', en: 'Bacteria' },
      hasCell: true,
      cellText: { vi: 'Có cấu tạo tế bào nhân sơ (thành, màng, tế bào chất, vùng nhân)', en: 'Prokaryotic cell (wall, membrane, cytoplasm, nucleoid)' },
      reproText: { vi: 'Tự lớn lên và phân chia tạo tế bào mới', en: 'Grows and divides on its own' },
      scopeText: { vi: 'Nhỏ, quan sát được bằng kính hiển vi quang học', en: 'Small, visible under a light microscope' },
      antibioticWorks: true,
      antibioticText: { vi: 'Kháng sinh trị được nhiều bệnh do vi khuẩn (theo đơn bác sĩ)', en: 'Antibiotics treat many bacterial infections (by prescription)' }
    }
  };

  function traitOf(name) {
    if (!name || !TRAITS[name]) return null;
    return TRAITS[name];
  }

  function renderSvg(mode) {
    var vHi = mode === 'virus' || mode === 'both';
    var bHi = mode === 'bacteria' || mode === 'both';
    return '<svg viewBox="0 0 360 184" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="360" height="184" rx="14" fill="' + PAPER + '"/>' +
      '<rect x="12" y="14" width="160" height="156" rx="10" fill="' + (vHi ? '#eff6ff' : '#ffffff') + '" stroke="' + (vHi ? BLUE : '#cbd5e1') + '" stroke-width="' + (vHi ? '2.4' : '1.4') + '"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="92" y="36" text-anchor="middle" font-size="16" font-weight="800" fill="' + BLUE + '">Virus</text>' +
      '<text class="en" x="92" y="53" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Virus</text>' +
      '</g>' +
      '<polygon points="92,64 114,76 114,100 92,112 70,100 70,76" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.2"/>' +
      '<path d="M82,82 Q92,74 102,82 Q92,90 82,98 Q92,106 102,98" fill="none" stroke="' + RED + '" stroke-width="2.2"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="92" y="138" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Chưa có tế bào</text>' +
      '<text class="en" x="92" y="156" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">No cell structure</text>' +
      '</g>' +
      '<rect x="188" y="14" width="160" height="156" rx="10" fill="' + (bHi ? '#ecfdf5' : '#ffffff') + '" stroke="' + (bHi ? GREEN : '#cbd5e1') + '" stroke-width="' + (bHi ? '2.4' : '1.4') + '"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="268" y="36" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d">Vi khuẩn</text>' +
      '<text class="en" x="268" y="53" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Bacteria</text>' +
      '</g>' +
      '<rect x="226" y="72" width="84" height="36" rx="18" fill="#d1fae5" stroke="' + GREEN + '" stroke-width="2.2"/>' +
      '<path d="M248,90 Q258,82 268,90 Q278,98 288,90" fill="none" stroke="' + RED + '" stroke-width="2.2"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="268" y="138" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Tế bào nhân sơ</text>' +
      '<text class="en" x="268" y="156" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Prokaryotic cell</text>' +
      '</g>' +
      '</svg>';
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-vi-cmp',
      '.b6vi-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.b6vi-svg svg{display:block;width:100%;max-width:380px}'
    );

    var mode = 'both';
    var seen = { virus: false, bacteria: false };
    var wrap = h('div.b6vi-wrap');
    var btnRow = h('div.wk-seg');
    var svgHost = h('div.b6vi-svg', { 'data-role': 'canvas' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var modes = [
      { id: 'both', vi: 'So sánh cả hai', en: 'Compare both' },
      { id: 'virus', vi: 'Xem Virus', en: 'Virus only' },
      { id: 'bacteria', vi: 'Xem Vi khuẩn', en: 'Bacteria only' }
    ];

    function draw() {
      svgHost.innerHTML = renderSvg(mode);
      ui.clear(btnRow);
      modes.forEach(function (m) {
        btnRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'mode-' + m.id,
          'aria-pressed': String(mode === m.id),
          onclick: function () {
            mode = m.id;
            if (m.id === 'virus') seen.virus = true;
            if (m.id === 'bacteria') seen.bacteria = true;
            if (ctx && ctx.done) {
              if (seen.virus || seen.bacteria) ctx.done('inspect-one');
              if (seen.virus && seen.bacteria) ctx.done('compare-both');
            }
            draw();
          }
        }, bi({ vi: m.vi, en: m.en })));
      });

      ui.clear(msg);
      if (mode === 'virus') {
        var v = TRAITS.virus;
        msg.appendChild(bi({
          vi: 'Virus: ' + v.cellText.vi + '. ' + v.reproText.vi + '. ' + v.antibioticText.vi + '.',
          en: 'Virus: ' + v.cellText.en + '. ' + v.reproText.en + '. ' + v.antibioticText.en + '.'
        }));
      } else if (mode === 'bacteria') {
        var b = TRAITS.bacteria;
        msg.appendChild(bi({
          vi: 'Vi khuẩn: ' + b.cellText.vi + '. ' + b.reproText.vi + '. ' + b.antibioticText.vi + '.',
          en: 'Bacteria: ' + b.cellText.en + '. ' + b.reproText.en + '. ' + b.antibioticText.en + '.'
        }));
      } else {
        msg.appendChild(bi({
          vi: 'Khác biệt lớn nhất: vi khuẩn có tế bào nhân sơ và tự sinh sản; virus chưa có tế bào và kháng sinh KHÔNG diệt được virus.',
          en: 'Key difference: bacteria are prokaryotic cells that divide on their own; viruses lack cells and antibiotics do NOT kill viruses.'
        }));
      }
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn chế độ để so sánh Virus và Vi khuẩn:',
      en: 'Select a view to compare Viruses and Bacteria:'
    })));
    wrap.appendChild(btnRow);
    wrap.appendChild(svgHost);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { traitOf: traitOf, TRAITS: TRAITS, renderSvg: renderSvg };
  KL.registerWidget('b6-viruses/compare-bv', mount);
})(typeof window !== 'undefined' ? window : globalThis);

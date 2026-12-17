/* b6-animals/sort-animal — Xếp con vật vào nhóm Không xương sống / Có xương sống (KHTN 6, Bài 36)
 * Pure model: groupOf(animal)
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var ANIMALS = {
    jellyfish: {
      id: 'jellyfish',
      name: { vi: 'Sứa', en: 'Jellyfish' },
      vertebrate: false,
      group: { vi: 'Ruột khoang (Không xương sống)', en: 'Cnidaria (Invertebrate)' },
      clue: { vi: 'Cơ thể đối xứng toả tròn, quanh miệng có tua cuốn bắt mồi.', en: 'Radially symmetrical body with tentacles around the mouth.' },
      color: '#0284c7'
    },
    earthworm: {
      id: 'earthworm',
      name: { vi: 'Giun đất', en: 'Earthworm' },
      vertebrate: false,
      group: { vi: 'Giun đốt (Không xương sống)', en: 'Annelida (Invertebrate)' },
      clue: { vi: 'Cơ thể phân đốt, sống trong đất ẩm và giúp làm tơi xốp đất.', en: 'Segmented body living in damp soil and aerating the ground.' },
      color: '#b45309'
    },
    octopus: {
      id: 'octopus',
      name: { vi: 'Bạch tuộc', en: 'Octopus' },
      vertebrate: false,
      group: { vi: 'Thân mềm (Không xương sống)', en: 'Mollusca (Invertebrate)' },
      clue: { vi: 'Cơ thể rất mềm, không có vỏ cứng bên ngoài, sống ở biển.', en: 'Very soft body with no outer shell, living in the sea.' },
      color: '#7c3aed'
    },
    shrimp: {
      id: 'shrimp',
      name: { vi: 'Tôm sông', en: 'River shrimp' },
      vertebrate: false,
      group: { vi: 'Chân khớp (Không xương sống)', en: 'Arthropoda (Invertebrate)' },
      clue: { vi: 'Các phần phụ (chân) phân đốt, nối với nhau bằng khớp động.', en: 'Jointed, segmented appendages connected by movable joints.' },
      color: '#ea580c'
    },
    frog: {
      id: 'frog',
      name: { vi: 'Ếch đồng', en: 'Field frog' },
      vertebrate: true,
      group: { vi: 'Lớp Lưỡng cư (Có xương sống)', en: 'Amphibians (Vertebrate)' },
      clue: { vi: 'Ấu trùng ở nước thở bằng mang; trưởng thành ở cạn thở bằng da và phổi.', en: 'Larvae breathe with gills in water; adults breathe with skin and lungs on land.' },
      color: '#16a34a'
    },
    crocodile: {
      id: 'crocodile',
      name: { vi: 'Cá sấu', en: 'Crocodile' },
      vertebrate: true,
      group: { vi: 'Lớp Bò sát (Có xương sống)', en: 'Reptiles (Vertebrate)' },
      clue: { vi: 'Cơ thể phủ vảy sừng khô, hô hấp bằng phổi.', en: 'Body covered with dry horny scales, breathes with lungs.' },
      color: '#0f766e'
    },
    whale: {
      id: 'whale',
      name: { vi: 'Cá voi', en: 'Whale' },
      vertebrate: true,
      group: { vi: 'Lớp Thú / Có vú (Có xương sống)', en: 'Mammals (Vertebrate)' },
      clue: { vi: 'Sống ở biển nhưng thở bằng phổi, đẻ con và nuôi con bằng sữa mẹ — không phải Cá!', en: 'Lives in the sea but breathes with lungs, gives live birth, and nurses young with milk!' },
      color: '#2563eb'
    },
    bat: {
      id: 'bat',
      name: { vi: 'Con dơi', en: 'Bat' },
      vertebrate: true,
      group: { vi: 'Lớp Thú / Có vú (Có xương sống)', en: 'Mammals (Vertebrate)' },
      clue: { vi: 'Biết bay nhưng có lông mao, đẻ con và nuôi con bằng sữa — không phải Chim!', en: 'Can fly, yet has fur, gives live birth, and nurses young with milk—not a bird!' },
      color: '#4f46e5'
    }
  };

  var ORDER = ['jellyfish', 'earthworm', 'octopus', 'shrimp', 'frog', 'crocodile', 'whale', 'bat'];

  function groupOf(animal) {
    if (typeof animal !== 'string') return null;
    return ANIMALS[animal] || null;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-an-sort',
      '.b6an-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.b6an-grid{display:flex;flex-wrap:wrap;gap:6px}' +
      '.b6an-btn{padding:6px 10px;border-radius:8px;border:1.5px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700}' +
      '.b6an-btn.on{background:#2563eb;color:#fff;border-color:#1d4ed8}' +
      '.b6an-ask{padding:10px 12px;border-radius:10px;background:#f8fafc;border:1.5px solid #cbd5e1;display:flex;flex-direction:column;gap:8px}' +
      '.b6an-card{padding:12px 14px;border-radius:12px;background:#f8fafc;border:2px solid #2563eb}'
    );

    var cur = 'whale';
    var guessed = null;
    var solved = {};

    var wrap = h('div.b6an-wrap');
    var row = h('div.b6an-grid');
    var askBox = h('div');
    var outBox = h('div');
    wrap.appendChild(row);
    wrap.appendChild(askBox);
    wrap.appendChild(outBox);
    host.appendChild(wrap);

    function choose(id) {
      cur = id;
      guessed = null;
      draw();
    }

    function answer(isVert) {
      guessed = isVert;
      var a = ANIMALS[cur];
      if (a && a.vertebrate === isVert) {
        solved[cur] = true;
        var count = Object.keys(solved).length;
        if (count >= 2 && ctx && ctx.completeTask) ctx.completeTask('try-two');
        if (count >= 4 && ctx && ctx.completeTask) ctx.completeTask('try-four');
      }
      draw();
    }

    function draw() {
      ui.clear(row);
      ORDER.forEach(function (id) {
        var a = ANIMALS[id];
        var cls = 'b6an-btn' + (cur === id ? ' on' : '');
        row.appendChild(h('button.' + cls, {
          type: 'button',
          onClick: function () { choose(id); }
        }, bi(a.name, 'span')));
      });

      var a = ANIMALS[cur];
      ui.clear(askBox);
      var ask = h('div.b6an-ask');
      ask.appendChild(bi({
        vi: 'Bước 1: "' + a.name.vi + '" có xương sống không?',
        en: 'Step 1: Does "' + a.name.en + '" have a backbone?'
      }, 'div'));
      var ansRow = h('div.b6an-grid');
      ansRow.appendChild(h('button.b6an-btn' + (guessed === true ? ' on' : ''), {
        type: 'button',
        onClick: function () { answer(true); }
      }, bi({ vi: 'Có xương sống', en: 'Vertebrate (Yes)' }, 'span')));
      ansRow.appendChild(h('button.b6an-btn' + (guessed === false ? ' on' : ''), {
        type: 'button',
        onClick: function () { answer(false); }
      }, bi({ vi: 'Không xương sống', en: 'Invertebrate (No)' }, 'span')));
      ask.appendChild(ansRow);
      askBox.appendChild(ask);

      ui.clear(outBox);
      if (guessed !== null) {
        var ok = guessed === a.vertebrate;
        var card = h('div.b6an-card', { style: 'border-color:' + (ok ? a.color : '#dc2626') });
        card.appendChild(h('div', { style: 'font-weight:800;color:' + (ok ? a.color : '#dc2626') },
          bi(ok
            ? { vi: 'Đúng rồi! ' + a.group.vi, en: 'Correct! ' + a.group.en }
            : { vi: 'Chưa đúng — hãy thử lại! Thực ra: ' + a.group.vi, en: 'Not quite! Actually: ' + a.group.en },
            'span')));
        card.appendChild(h('div', { style: 'margin-top:6px' }, bi(a.clue, 'span')));
        outBox.appendChild(card);
      }
    }

    draw();
  }

  mount.model = {
    ANIMALS: ANIMALS,
    ORDER: ORDER,
    groupOf: groupOf
  };

  KL.registerWidget('b6-animals/sort-animal', mount);
})(typeof window !== 'undefined' ? window : globalThis);

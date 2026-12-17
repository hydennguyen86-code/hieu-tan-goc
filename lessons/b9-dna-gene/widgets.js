(function (root) {
  'use strict';
  var KL = root.KL;

  var DNA_MAP = { A: 'T', T: 'A', G: 'C', C: 'G' };
  var RNA_MAP = { A: 'U', T: 'A', G: 'C', C: 'G' };

  function cleanSeq(seq) {
    return String(seq || '').toUpperCase().replace(/[^ATGC]/g, '').slice(0, 9);
  }

  var model = {
    presets: ['ATGCTA', 'GCTACG', 'TACGGC'],
    clean: cleanSeq,
    complement: function (seq) {
      var s = cleanSeq(seq);
      var out = '';
      for (var i = 0; i < s.length; i++) out += DNA_MAP[s[i]];
      return out;
    },
    transcribe: function (seq) {
      var s = cleanSeq(seq);
      var out = '';
      for (var i = 0; i < s.length; i++) out += RNA_MAP[s[i]];
      return out;
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var seq = 'ATGCTA';
    var edited = 0;

    var wrap = h('div', { class: 'wk-wrap' });
    var controls = h('div', { class: 'wk-controls' });

    var inp = h('input', {
      type: 'text',
      class: 'wk-input',
      value: seq,
      maxlength: '9',
      'aria-label': 'DNA template sequence'
    });

    function updateSeq(nextVal, markTask) {
      var cleaned = cleanSeq(nextVal);
      if (!cleaned) cleaned = 'A';
      seq = cleaned;
      inp.value = seq;
      if (markTask) {
        edited++;
        if (ctx && ctx.done) {
          ctx.done('b9dg-t1');
          if (edited >= 2) ctx.done('b9dg-t2');
        }
      }
      render();
    }

    inp.addEventListener('input', function () {
      updateSeq(inp.value, true);
    });

    controls.appendChild(bi({ vi: 'Mạch khuôn DNA:', en: 'DNA template:' }, 'span'));
    controls.appendChild(inp);

    model.presets.forEach(function (p) {
      var btn = h('button', {
        type: 'button',
        class: 'wk-btn',
        onclick: function () { updateSeq(p, true); }
      }, p);
      controls.appendChild(btn);
    });

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Sơ đồ ghép mạch bổ sung DNA theo A-T, G-C và mạch RNA phiên mã theo A-U, T-A, G-C, C-G.',
        en: 'Diagram pairing complementary DNA (A-T, G-C) and transcribed RNA (A-U, T-A, G-C, C-G).'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    function render() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var S = KL.svg;
      var comp = model.complement(seq);
      var rna = model.transcribe(seq);

      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 400, height: 220, rx: 14, fill: '#f8fafc' }));

      // Row 1: Template DNA
      svg.appendChild(S.el('rect', { x: 14, y: 14, width: 372, height: 56, rx: 10, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2 }));
      svg.appendChild(S.biText(86, 40, { vi: 'Mạch khuôn', en: 'Template' }, { size: 19, weight: 700, fill: '#0369a1' }));
      svg.appendChild(S.el('text', { x: 264, y: 49, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700, fill: '#0f172a', text: seq.split('').join('–') }));

      // Row 2: Complementary DNA
      svg.appendChild(S.el('rect', { x: 14, y: 82, width: 372, height: 56, rx: 10, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2 }));
      svg.appendChild(S.biText(86, 108, { vi: 'DNA bổ sung', en: 'DNA pair' }, { size: 19, weight: 700, fill: '#166534' }));
      svg.appendChild(S.el('text', { x: 264, y: 117, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700, fill: '#14532d', text: comp.split('').join('–') }));

      // Row 3: Transcribed RNA
      svg.appendChild(S.el('rect', { x: 14, y: 150, width: 372, height: 56, rx: 10, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2 }));
      svg.appendChild(S.biText(86, 176, { vi: 'RNA phiên mã', en: 'RNA copy' }, { size: 19, weight: 700, fill: '#92400e' }));
      svg.appendChild(S.el('text', { x: 264, y: 185, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700, fill: '#78350f', text: rna.split('').join('–') }));

      msg.innerHTML = '';
      msg.appendChild(bi({
        vi: 'Tái bản DNA ghép A–T, G–C (' + comp + '); phiên mã RNA thay T bằng U nên ghép A–U, T–A, G–C (' + rna + ').',
        en: 'DNA replication pairs A–T, G–C (' + comp + '); RNA transcription uses U instead of T: A–U, T–A, G–C (' + rna + ').'
      }, 'span'));
    }

    render();
    wrap.appendChild(controls);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);
  }

  mount.model = model;
  KL.registerWidget('b9-dna-gene/strand-builder', mount);
})(typeof window !== 'undefined' ? window : globalThis);

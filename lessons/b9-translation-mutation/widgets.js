(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var DEFAULT_SEQ = 'AUGCCCGAA';
  var VALID = { A: true, U: true, G: true, C: true };
  var SUB_MAP = { A: 'G', U: 'C', C: 'A', G: 'U' };

  function cleanSeq(seq) {
    var s = String(seq || DEFAULT_SEQ).toUpperCase().replace(/[^AUGC]/g, '');
    return s.length >= 3 ? s : DEFAULT_SEQ;
  }

  function splitCodons(seq) {
    var out = [];
    for (var i = 0; i + 3 <= seq.length; i += 3) {
      out.push(seq.slice(i, i + 3));
    }
    return out;
  }

  function mutate(seq, kind, pos, base) {
    var orig = cleanSeq(seq);
    var k = (kind === 'sub' || kind === 'ins' || kind === 'del') ? kind : 'none';
    var idx = Number(pos);
    if (!isFinite(idx) || idx < 0) idx = 0;
    if (idx >= orig.length) idx = orig.length - 1;
    idx = Math.floor(idx);

    var mutated = orig;
    if (k === 'sub') {
      var replacement = (base && VALID[String(base).toUpperCase()] && String(base).toUpperCase() !== orig[idx])
        ? String(base).toUpperCase()
        : (SUB_MAP[orig[idx]] || 'G');
      mutated = orig.slice(0, idx) + replacement + orig.slice(idx + 1);
    } else if (k === 'ins') {
      var insBase = (base && VALID[String(base).toUpperCase()]) ? String(base).toUpperCase() : 'U';
      mutated = orig.slice(0, idx) + insBase + orig.slice(idx);
    } else if (k === 'del') {
      mutated = orig.slice(0, idx) + orig.slice(idx + 1);
    }

    var origCodons = splitCodons(orig);
    var mutCodons = splitCodons(mutated);
    var affected = [];
    var maxLen = Math.max(origCodons.length, mutCodons.length);
    for (var c = 0; c < maxLen; c++) {
      if (origCodons[c] !== mutCodons[c]) affected.push(c);
    }
    var leftover = mutated.length % 3;
    var frameshift = (k === 'ins' || k === 'del');

    return {
      original: orig,
      mutated: mutated,
      kind: k,
      pos: idx,
      origCodons: origCodons,
      mutCodons: mutCodons,
      leftover: leftover,
      affectedCodonIndices: affected,
      affectedCount: affected.length,
      frameshift: frameshift
    };
  }

  var model = {
    mutate: mutate,
    splitCodons: splitCodons
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var state = {
      seq: DEFAULT_SEQ,
      kind: 'sub',
      pos: 3,
      triedSub: false,
      triedShift: false
    };

    var wrap = h('div', { class: 'wk-wrap' });
    var controls = h('div', { class: 'wk-controls' });

    var kindRow = h('div', { class: 'wk-btn-row' });
    var kindDefs = [
      { id: 'sub', vi: 'Thay thế 1 nu', en: 'Substitute 1 nt' },
      { id: 'ins', vi: 'Thêm 1 nu', en: 'Insert 1 nt' },
      { id: 'del', vi: 'Mất 1 nu', en: 'Delete 1 nt' }
    ];
    var kindBtns = {};
    kindDefs.forEach(function (d) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn' + (state.kind === d.id ? ' active' : ''),
        onclick: function () {
          state.kind = d.id;
          if (d.id === 'sub') state.triedSub = true;
          if (d.id === 'ins' || d.id === 'del') state.triedShift = true;
          render();
        }
      }, bi({ vi: d.vi, en: d.en }, 'span'));
      kindBtns[d.id] = b;
      kindRow.appendChild(b);
    });
    controls.appendChild(kindRow);

    var posRow = h('div', { class: 'wk-btn-row' });
    posRow.appendChild(h('span', { class: 'wk-label' }, bi({ vi: 'Vị trí đột biến:', en: 'Mutation site:' }, 'span')));
    var posBtns = {};
    [0, 3, 6].forEach(function (p) {
      var b = h('button', {
        type: 'button',
        class: 'wk-btn' + (state.pos === p ? ' active' : ''),
        onclick: function () {
          state.pos = p;
          if (state.kind === 'sub') state.triedSub = true;
          else state.triedShift = true;
          render();
        }
      }, bi({ vi: 'Bộ ba ' + (p / 3 + 1), en: 'Codon ' + (p / 3 + 1) }, 'span'));
      posBtns[p] = b;
      posRow.appendChild(b);
    });
    controls.appendChild(posRow);

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'So sánh các bộ ba mRNA trước và sau đột biến thay thế, thêm hoặc mất 1 nucleotide.',
        en: 'Comparison of mRNA codons before and after substituting, inserting, or deleting 1 nucleotide.'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    function render() {
      Object.keys(kindBtns).forEach(function (k) {
        kindBtns[k].className = 'wk-btn' + (state.kind === k ? ' active' : '');
      });
      Object.keys(posBtns).forEach(function (p) {
        posBtns[p].className = 'wk-btn' + (state.pos === Number(p) ? ' active' : '');
      });

      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var S = KL.svg;
      var res = mutate(state.seq, state.kind, state.pos);

      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 392, height: 212, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5 }));
      svg.appendChild(S.biText(200, 24, { vi: 'Mạch mRNA gốc (3 bộ ba)', en: 'Original mRNA (3 codons)' }, { size: 19, weight: 700, fill: '#0f172a' }));

      var boxW = 108;
      var gap = 14;
      var startX = 24;
      res.origCodons.forEach(function (cod, i) {
        var x = startX + i * (boxW + gap);
        svg.appendChild(S.el('rect', { x: x, y: 50, width: boxW, height: 42, rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2 }));
        svg.appendChild(S.biText(x + boxW / 2, 71, { vi: cod, en: 'C' + (i + 1) }, { size: 19, weight: 700, fill: '#0c4a6e' }));
      });

      var titleVi = state.kind === 'sub' ? 'Sau thay thế (cùng khung)' : (state.kind === 'ins' ? 'Sau thêm 1 nu (dịch khung)' : 'Sau mất 1 nu (dịch khung)');
      var titleEn = state.kind === 'sub' ? 'After substitution (in-frame)' : (state.kind === 'ins' ? 'After insertion (frameshift)' : 'After deletion (frameshift)');
      svg.appendChild(S.biText(200, 118, { vi: titleVi, en: titleEn }, { size: 19, weight: 700, fill: state.kind === 'sub' ? '#1d4ed8' : '#b91c1c' }));

      res.mutCodons.forEach(function (cod, i) {
        var changed = res.origCodons[i] !== cod;
        var x = startX + i * (boxW + gap);
        svg.appendChild(S.el('rect', {
          x: x,
          y: 146,
          width: boxW,
          height: 44,
          rx: 8,
          fill: changed ? '#fee2e2' : '#dcfce7',
          stroke: changed ? '#dc2626' : '#16a34a',
          'stroke-width': 2
        }));
        svg.appendChild(S.biText(x + boxW / 2, 168, { vi: cod, en: changed ? 'Changed' : 'Same' }, { size: 19, weight: 700, fill: changed ? '#991b1b' : '#166534' }));
      });

      var viMsg, enMsg;
      if (state.kind === 'sub') {
        viMsg = 'Thay thế 1 nucleotide chỉ làm đổi ' + res.affectedCount + ' bộ ba tại vị trí đột biến; các bộ ba còn lại giữ nguyên.';
        enMsg = 'Substituting 1 nucleotide alters only ' + res.affectedCount + ' codon at the mutation site; other codons stay unchanged.';
      } else {
        viMsg = (state.kind === 'ins' ? 'Thêm' : 'Mất') + ' 1 nucleotide làm dịch khung đọc từ bộ ba ' + (Math.floor(state.pos / 3) + 1) + ' trở về sau (' + res.affectedCount + ' bộ ba bị ảnh hưởng).';
        enMsg = (state.kind === 'ins' ? 'Inserting' : 'Deleting') + ' 1 nucleotide shifts the reading frame from codon ' + (Math.floor(state.pos / 3) + 1) + ' onward (' + res.affectedCount + ' codons affected).';
      }
      msg.innerHTML = '';
      msg.appendChild(bi({ vi: viMsg, en: enMsg }, 'span'));

      if (ctx && typeof ctx.done === 'function') {
        if (state.triedSub) ctx.done('b9tm-t1');
        if (state.triedShift) ctx.done('b9tm-t2');
      }
    }

    render();
    wrap.appendChild(controls);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);
  }

  mount.model = model;
  KL.registerWidget('b9-translation-mutation/point-mutation', mount);
})(typeof window !== 'undefined' ? window : globalThis);

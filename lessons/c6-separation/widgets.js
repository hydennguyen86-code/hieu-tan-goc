/* c6-separation/choose-method — Pick the right separation method for a mixture.
 * Pure model: method(mixture) returns 'filter' | 'evaporate' | 'extract'.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626';

  var MIXTURES = {
    'sand-water':   { vi: 'Cát lẫn trong nước',      en: 'Sand in water',         ans: 'filter',    reason: { vi: 'Cát là chất rắn không tan trong nước nên dùng lọc qua giấy lọc.', en: 'Sand is an insoluble solid, so filter paper traps it.' } },
    'sulfur-water': { vi: 'Bột lưu huỳnh và nước',   en: 'Sulfur powder & water', ans: 'filter',    reason: { vi: 'Bột lưu huỳnh không tan trong nước nên tách bằng phương pháp lọc.', en: 'Sulfur powder does not dissolve in water, so use filtration.' } },
    'salt-water':   { vi: 'Nước muối (muối tan)',    en: 'Salt water (dissolved)', ans: 'evaporate', reason: { vi: 'Muối ăn tan trong nước và khó bay hơi nên cô cạn để nước bay hơi hết.', en: 'Salt dissolves and does not evaporate easily, so evaporate the water.' } },
    'oil-water':    { vi: 'Dầu ăn và nước',          en: 'Cooking oil & water',   ans: 'extract',   reason: { vi: 'Dầu ăn và nước không tan vào nhau, tách thành hai lớp nên dùng phễu chiết.', en: 'Oil and water do not mix and form two layers, so use a separating funnel.' } }
  };

  var METHODS = {
    filter:    { vi: 'Lọc (giấy lọc)',    en: 'Filtration' },
    evaporate: { vi: 'Cô cạn (bay hơi)',  en: 'Evaporation' },
    extract:   { vi: 'Chiết (phễu chiết)', en: 'Extraction' }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function method(mixture) {
    var info = MIXTURES[mixture];
    if (!info) return null;
    return {
      mixture: mixture,
      method: info.ans,
      label: METHODS[info.ans],
      reason: info.reason
    };
  }

  function renderSvg(curMix, chosen) {
    var info = MIXTURES[curMix];
    var correct = chosen && chosen === info.ans;
    var col = correct ? GREEN : (chosen ? RED : BLUE);
    var rBg = correct ? '#dcfce7' : (chosen ? '#fee2e2' : '#eff6ff');
    var mVi = chosen ? METHODS[chosen].vi : 'Chọn cách tách?';
    var mEn = chosen ? METHODS[chosen].en : 'Pick a method?';

    var s = '<svg viewBox="0 0 360 156" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="156" rx="14" fill="' + PAPER + '"/>';
    s += '<rect x="14" y="28" width="144" height="100" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="86" y="72" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">' + esc(info.vi) + '</text>' +
      '<text class="en" x="86" y="94" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(info.en) + '</text>' +
      '</g>';
    s += '<line x1="166" y1="78" x2="188" y2="78" stroke="' + col + '" stroke-width="4"/>';
    s += '<polygon points="186,70 200,78 186,86" fill="' + col + '"/>';
    s += '<rect x="206" y="28" width="140" height="100" rx="12" fill="' + rBg + '" stroke="' + col + '" stroke-width="2.5"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="276" y="72" text-anchor="middle" font-size="15" font-weight="800" fill="' + col + '">' + esc(mVi) + '</text>' +
      '<text class="en" x="276" y="94" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(mEn) + '</text>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('c6-sp-method',
      '.c6sp-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.c6sp-svg svg{display:block;width:100%;max-width:380px}'
    );

    var curMix = 'sand-water';
    var chosen = null;
    var solvedMethods = {};

    var wrap = h('div.c6sp-wrap');
    var svgHost = h('div.c6sp-svg', { 'data-role': 'canvas' });
    var mixRow = h('div.wk-seg');
    var methRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function draw() {
      svgHost.innerHTML = renderSvg(curMix, chosen);
      ui.clear(mixRow);
      Object.keys(MIXTURES).forEach(function (k) {
        mixRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'mix-' + k,
          'aria-pressed': String(curMix === k),
          onclick: function () {
            curMix = k;
            chosen = null;
            draw();
          }
        }, bi({ vi: MIXTURES[k].vi, en: MIXTURES[k].en })));
      });
      ui.clear(methRow);
      Object.keys(METHODS).forEach(function (m) {
        methRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'method-' + m,
          'aria-pressed': String(chosen === m),
          onclick: function () {
            chosen = m;
            var res = method(curMix);
            if (res && res.method === m) {
              solvedMethods[m] = true;
              var nMeth = Object.keys(solvedMethods).length;
              if (nMeth >= 2 && ctx && ctx.done) ctx.done('solve-two');
              if (nMeth >= 3 && ctx && ctx.done) ctx.done('solve-all-three');
            }
            draw();
          }
        }, bi({ vi: METHODS[m].vi, en: METHODS[m].en })));
      });

      var info = MIXTURES[curMix];
      var correct = chosen && chosen === info.ans;
      if (!chosen) {
        say({
          vi: 'Hãy chọn phương pháp tách phù hợp cho hỗn hợp "' + info.vi + '".',
          en: 'Pick the right separation method for "' + info.en + '".'
        });
      } else if (correct) {
        say({
          vi: 'Chính xác! ' + info.reason.vi,
          en: 'Correct! ' + info.reason.en
        });
      } else {
        say({
          vi: 'Chưa đúng. Hãy xét xem chất có tan vào nước không và ở thể rắn hay lỏng.',
          en: 'Not quite. Check whether it dissolves in water and if it is solid or liquid.'
        });
      }
    }

    wrap.appendChild(h('div.wk-label', null, bi({ vi: 'Chọn hỗn hợp rồi chọn phương pháp tách phù hợp:', en: 'Pick a mixture and choose its separation method:' })));
    wrap.appendChild(svgHost);
    wrap.appendChild(mixRow);
    wrap.appendChild(methRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { method: method, MIXTURES: MIXTURES, METHODS: METHODS, renderSvg: renderSvg };
  KL.registerWidget('c6-separation/choose-method', mount);
})(typeof window !== 'undefined' ? window : globalThis);

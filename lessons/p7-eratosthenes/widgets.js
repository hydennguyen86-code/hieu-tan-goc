/* p7-eratosthenes/widgets.js — Phòng thí nghiệm đo chu vi Trái Đất kiểu Eratosthenes
 * Mô hình thuần túy tách rời DOM để kiểm thử bằng node --test.
 * Hằng số làm tròn: CIRC_KM = 40000 km (chu vi cực thực ≈ 40 008 km).
 * Quy tắc 21: số thập phân tiếng Việt dùng dấu phẩy (,), số nghìn dùng dấu cách.
 * Quy tắc 52: chỉ hiện cung AB sau khi bé dự đoán đúng; bỏ nút 7,2° để không lộ đáp án p1.
 * Quy tắc 60: đoán sai chỉ gợi ý, không lộ đáp án ngay.
 * Quy tắc 70, 73, 81, 91: tia nắng song song nằm ngang (y1 === y2), chỉ dùng ctx.done(id) báo 1 lần mỗi việc, SVG viewBox 400, VI >= 21, EN >= 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.models = KL.models || {};

  var CIRC_KM = 40000;
  var PRESETS = [12, 15, 18, 24, 30];
  var HALO = ' paint-order="stroke" stroke="#f8fafc" stroke-width="5"';   /* white rim: the label stays readable where it crosses a line */

  function q(vi, en) { return { vi: vi, en: en }; }
  function setBi(el, bi) { el.textContent = ''; el.appendChild(KL.i18n.node(bi)); }
  function r1(x) { return Math.round(x * 10) / 10; }
  function fmtVi(x) { return String(x).replace('.', ','); }
  function fmtIntVi(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function fmtIntEn(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var sz = opts.size || 21, an = opts.anchor || 'middle', fill = opts.fill || '#1e293b', w = opts.weight || 700;
    var enSz = Math.min(18, sz - 2), gap = Math.max(25, Math.round(sz * 1.15));
    var vEl = '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + an + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>';
    if (!en || en === vi) return '<g class="bi-svg">' + vEl.replace(' class="vi"', '') + '</g>';
    return '<g class="bi-svg">' + vEl + '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + an + '" font-size="' + enSz + '" font-weight="600" fill="' + fill + '">' + en + '</text></g>';
  }

  function computeFromAngle(alphaDeg) {
    var a = Math.max(5, Math.min(36, Number(alphaDeg) || 18));
    var wedges = r1(360 / a);
    var distKm = Math.round(CIRC_KM * (a / 360));
    var circKm = Math.round(distKm * (360 / a));
    return {
      alpha: a,
      wedges: wedges,
      distKm: distKm,
      circKm: circKm
    };
  }

  function createModel() {
    return {
      alpha: 18,
      predicted: false,
      lastGuess: null,
      triedAngles: { '18': true }
    };
  }

  function submitGuess(state, guessWedges) {
    var g = Number(guessWedges);
    state.lastGuess = g;
    if (g === 20) {
      state.predicted = true;
      return {
        correct: true,
        msg: q(
          'Chuẩn xác! 360° / 18° = 20 phần bằng nhau quanh Trái Đất. Giờ em hãy đổi vị trí thành phố B sang các góc khác (12°, 15°, 24°, 30°) để xem cặp góc so le trong chữ Z luôn bằng nhau!',
          'Spot on! 360° / 18° = 20 equal wedges around Earth. Now move City B to other angles (12°, 15°, 24°, 30°) to watch the Z-shaped alternate interior angles stay equal!'
        )
      };
    }
    return {
      correct: false,
      msg: q(
        'Chưa đúng! Gợi ý: cả vòng tròn Trái Đất là 360°. Hãy chia 360° cho góc ở tâm 18° xem được bao nhiêu phần đều nhau nhé!',
        'Not yet! Hint: a full circle around Earth is 360°. Divide 360° by the 18° central angle to find how many equal wedges fit!'
      )
    };
  }

  function setAngle(state, deg) {
    var a = Math.max(5, Math.min(36, Number(deg) || 18));
    state.alpha = a;
    state.triedAngles[String(a)] = true;
    return computeFromAngle(a);
  }

  function getTaskStates(state) {
    return {
      'predict-wedges': state.predicted,
      'drag-angle': state.predicted && Object.keys(state.triedAngles).length >= 3
    };
  }

  KL.models['p7-eratosthenes/eratosthenes-lab'] = {
    CIRC_KM: CIRC_KM,
    PRESETS: PRESETS,
    computeFromAngle: computeFromAngle,
    createModel: createModel,
    submitGuess: submitGuess,
    setAngle: setAngle,
    getTaskStates: getTaskStates
  };

  if (!KL.registerWidget) return;

  KL.registerWidget('p7-eratosthenes/eratosthenes-lab', function (host, ctx) {
    var doc = host.ownerDocument;
    var state = createModel();
    var reported = {};

    function reportDone(id) {
      if (reported[id]) return;
      reported[id] = true;
      if (ctx && typeof ctx.done === 'function') ctx.done(id);
    }

    var wrap = doc.createElement('div');
    wrap.className = 'wk-box p7er-lab';

    var guessRow = doc.createElement('div');
    guessRow.className = 'wk-row';
    var guessLabel = doc.createElement('div');
    guessLabel.className = 'wk-label';
    setBi(guessLabel, q(
      'Bước 1 (Dự đoán): Nếu góc bóng tại thành phố B là 18°, vòng tròn 360° Trái Đất chứa mấy phần quạt 18°?',
      'Step 1 (Predict): If City B’s shadow angle is 18°, how many 18° wedges fit around Earth’s 360° circle?'
    ));
    guessRow.appendChild(guessLabel);

    var btnGroup = doc.createElement('div');
    btnGroup.className = 'wk-btn-row';
    var guessBtns = [];
    [
      { v: 10, text: q('10 phần quạt', '10 wedges') },
      { v: 20, text: q('20 phần quạt', '20 wedges') },
      { v: 36, text: q('36 phần quạt', '36 wedges') }
    ].forEach(function (item) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.className = 'wk-btn';
      b.setAttribute('data-guess', String(item.v));
      setBi(b, item.text);
      b.addEventListener('click', function () {
        var res = submitGuess(state, item.v);
        setBi(msgEl, res.msg);
        msgEl.className = 'wk-msg ' + (res.correct ? 'is-ok' : 'is-warn');
        render();
      });
      guessBtns.push(b);
      btnGroup.appendChild(b);
    });
    guessRow.appendChild(btnGroup);
    wrap.appendChild(guessRow);

    var msgEl = doc.createElement('div');
    msgEl.className = 'wk-msg';
    setBi(msgEl, q(
      'Chọn dự đoán cho góc 18° để mở khóa cặp góc so le trong (chữ Z) và các góc đo khác.',
      'Pick a prediction for 18° to unlock the alternate-interior Z angles and other presets.'
    ));
    wrap.appendChild(msgEl);

    var presetRow = doc.createElement('div');
    presetRow.className = 'wk-btn-row';
    var presetBtns = PRESETS.map(function (deg) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.className = 'wk-btn';
      b.disabled = true;
      b.setAttribute('data-angle', String(deg));
      setBi(b, q(fmtVi(deg) + '°', deg + '°'));
      b.addEventListener('click', function () {
        setAngle(state, deg);
        render();
      });
      presetRow.appendChild(b);
      return b;
    });
    wrap.appendChild(presetRow);

    var svgHost = doc.createElement('div');
    svgHost.className = 'wk-svg-wrap';
    wrap.appendChild(svgHost);

    var statsEl = doc.createElement('div');
    statsEl.className = 'wk-msg';
    wrap.appendChild(statsEl);

    host.appendChild(wrap);

    function render() {
      var info = computeFromAngle(state.alpha);
      presetBtns.forEach(function (b) {
        b.disabled = !state.predicted;
        b.classList.toggle('is-active', Number(b.getAttribute('data-angle')) === state.alpha);
      });
      guessBtns.forEach(function (b) {
        b.classList.toggle('is-active', String(state.lastGuess) === b.getAttribute('data-guess'));
      });

      var cx = 292, cy = 184, R = 82, stickL = 32;
      var aRad = state.alpha * Math.PI / 180;
      var rad = Math.PI - aRad;
      var bx = cx + R * Math.cos(rad), by = cy - R * Math.sin(rad);
      var btx = cx + (R + stickL) * Math.cos(rad), bty = cy - (R + stickL) * Math.sin(rad);

      var svg = KL.svg.create(400, 296, {
        alt: q(
          'Mô hình Trái Đất hình tròn dưới chùm tia nắng song song nằm ngang: cọc A không có bóng, cọc B tạo cặp góc so le trong hình chữ Z bằng nhau.',
          'Circular Earth under horizontal parallel sun rays: stick A casts no shadow while stick B forms equal Z-shaped alternate interior angles.'
        )
      });

      var parts = [];
      parts.push('<rect width="400" height="296" rx="14" fill="#f8fafc"/>');

      /* Truly parallel horizontal sun rays (Rule 70: y1 === y2) */
      [92, 138, 184, 230].forEach(function (y) {
        parts.push('<line x1="16" y1="' + y + '" x2="150" y2="' + y + '" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="7 5" data-sun-ray="1"/>');
      });
      parts.push('<line x1="16" y1="' + r1(bty) + '" x2="' + r1(btx + 72) + '" y2="' + r1(bty) + '" stroke="#ea580c" stroke-width="3" data-sun-ray="tip"/>');

      /* Earth circle */
      parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>');
      parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#1e293b"/>');
      parts.push('<text x="' + (cx + 12) + '" y="' + (cy + 8) + '" font-size="21" font-weight="800" fill="#1e293b">O</text>');

      /* Radii OA and OB */
      parts.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx - R - stickL) + '" y2="' + cy + '" stroke="#0f766e" stroke-width="3.5" data-stick="A"/>');
      parts.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + r1(btx) + '" y2="' + r1(bty) + '" stroke="#dc2626" stroke-width="3.5" data-stick="B"/>');

      /* Dots A and B on surface */
      parts.push('<circle cx="' + (cx - R) + '" cy="' + cy + '" r="5" fill="#0f766e"/>');
      parts.push('<circle cx="' + r1(bx) + '" cy="' + r1(by) + '" r="5" fill="#dc2626"/>');
      parts.push('<text x="' + (cx - R - 20) + '" y="' + (cy + 28) + '" text-anchor="middle" font-size="21" font-weight="800" fill="#0f766e">A</text>');
      parts.push('<text x="' + r1(bx - 22) + '" y="' + r1(bty - 8) + '" text-anchor="middle" font-size="21" font-weight="800" fill="#dc2626"' + HALO + '>B</text>');

      if (state.predicted) {
        var rO = 44;
        var ox2 = cx - rO * Math.cos(aRad), oy2 = cy - rO * Math.sin(aRad);
        parts.push('<path d="M' + (cx - rO) + ',' + cy + ' A' + rO + ',' + rO + ' 0 0 1 ' + r1(ox2) + ',' + r1(oy2) + '" fill="none" stroke="#7c3aed" stroke-width="3" data-z-arc="O"/>');
        var rT = 34;
        var tx2 = btx + rT * Math.cos(aRad), ty2 = bty + rT * Math.sin(aRad);
        parts.push('<path d="M' + r1(btx + rT) + ',' + r1(bty) + ' A' + rT + ',' + rT + ' 0 0 1 ' + r1(tx2) + ',' + r1(ty2) + '" fill="none" stroke="#7c3aed" stroke-width="3" data-z-arc="B"/>');

        var angVi = fmtVi(info.alpha) + '°';
        parts.push('<text x="' + (cx - 42) + '" y="' + (cy + 28) + '" text-anchor="middle" font-size="21" font-weight="800" fill="#7c3aed"' + HALO + '>' + angVi + '</text>');
        parts.push('<text x="' + r1(btx + 56) + '" y="' + r1(bty - 14) + '" text-anchor="middle" font-size="21" font-weight="800" fill="#7c3aed"' + HALO + '>' + angVi + '</text>');
        parts.push(T(200, 28, 'Tia song song → so le trong', 'Parallel rays → alt. angles', { size: 21, weight: 800, fill: '#b45309' }));
      } else {
        parts.push(T(200, 28, 'Tia nắng chiếu song song', 'Parallel sun rays', { size: 21, weight: 800, fill: '#b45309' }));
      }

      svg.innerHTML = parts.join('');
      svgHost.innerHTML = '';
      svgHost.appendChild(svg);

      if (state.predicted) {
        setBi(statsEl, q(
          'Góc bóng = góc ở tâm = ' + fmtVi(info.alpha) + '° · Số phần: 360° / ' + fmtVi(info.alpha) + '° = ' + fmtVi(info.wedges) + ' · Cung AB ≈ ' + fmtIntVi(info.distKm) + ' km.',
          'Shadow = central angle = ' + info.alpha + '° · Wedges: 360° / ' + info.alpha + '° = ' + info.wedges + ' · Arc AB ≈ ' + fmtIntEn(info.distKm) + ' km.'
        ));
      } else {
        setBi(statsEl, q(
          'Thành phố B đang ở góc 18° (dự đoán số phần quạt để mở khóa cặp góc so le trong và các góc đo khác).',
          'City B is at 18° (predict the wedge count to unlock alternate interior angles and angle presets).'
        ));
      }

      var ts = getTaskStates(state);
      Object.keys(ts).forEach(function (k) { if (ts[k]) reportDone(k); });
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);

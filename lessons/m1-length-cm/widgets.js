/* [Gemini] m1-length-cm/ruler · Tập đặt vạch số 0 và đo độ dài theo xăng-ti-mét (lớp 1).
 * Tab 1: dịch bút chì sang trái/phải đặt đúng vạch 0 rồi bấm Đọc số đo.
 * Tab 2: đoán trước hai bút chì đặt lệch đầu, bút nào dài hơn rồi bấm Xếp bằng đầu để xem.
 * Lưu ý: thước trên màn hình là thước vẽ minh hoạ (1 cm = 32 đơn vị SVG), chưa bằng 1 cm thật ngoài đời.
 * Thuần JS, không mạng, nút >= 56px, hỗ trợ bàn phím, mỗi lần chạm đều gọi KL.speak.say.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  var MIN = 0, MAX = 10;

  function measure(start, end) {
    if (typeof start !== 'number' || typeof end !== 'number') return null;
    if (start < MIN || end < MIN || start > MAX || end > MAX) return null;
    return Math.abs(end - start);
  }

  function aligned(start) {
    return start === 0;
  }

  function longer(a, b) {
    if (a > b) return 'a';
    if (b > a) return 'b';
    return 'equal';
  }

  function clampStart(start, len) {
    var maxStart = Math.max(MIN, MAX - len);
    if (start < MIN) return MIN;
    if (start > maxStart) return maxStart;
    return start;
  }

  /* ---------- Exact mathematical SVG helpers (1 cm = step SVG units) ---------- */
  function ruler(x0, y, step, max, opts) {
    var o = opts || {};
    var margin = o.margin || 18;
    var leftEdge = x0 - margin;
    var w = max * step + margin * 2;
    var s = '<g class="obj-ruler">';
    s += '<rect x="' + leftEdge + '" y="' + y + '" width="' + w + '" height="48" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>';
    for (var i = 0; i <= max; i++) {
      var tx = x0 + i * step;
      s += '<line x1="' + tx + '" y1="' + y + '" x2="' + tx + '" y2="' + (y + 18) + '" stroke="#1e293b" stroke-width="2.6"/>';
      if (i < max) {
        s += '<line x1="' + (tx + step / 2) + '" y1="' + y + '" x2="' + (tx + step / 2) + '" y2="' + (y + 10) + '" stroke="#64748b" stroke-width="1.8"/>';
      }
      s += T(tx, y + 41, String(i), String(i), { size: 22, weight: 800, fill: i === 0 ? '#dc2626' : '#1e293b' });
    }
    return s + '</g>';
  }

  function pencil(x0, y, lenCm, step, color, cls) {
    var w = lenCm * step;
    var bodyW = Math.max(12, w - 18);
    var c = color || '#2563eb';
    return '<g class="' + (cls || 'obj-pencil') + '" data-x0="' + x0 + '" data-x1="' + (x0 + w) + '" data-cm="' + lenCm + '">' +
      '<rect x="' + x0 + '" y="' + (y - 11) + '" width="12" height="22" rx="3" fill="#fca5a5" stroke="#991b1b" stroke-width="2"/>' +
      '<rect x="' + (x0 + 10) + '" y="' + (y - 11) + '" width="' + (bodyW - 10) + '" height="22" fill="' + c + '" stroke="#1e293b" stroke-width="2.2"/>' +
      '<polygon points="' + (x0 + bodyW) + ',' + (y - 11) + ' ' + (x0 + w) + ',' + y + ' ' + (x0 + bodyW) + ',' + (y + 11) + '" fill="#fde68a" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="' + (x0 + w - 7) + ',' + (y - 4) + ' ' + (x0 + w) + ',' + y + ' ' + (x0 + w - 7) + ',' + (y + 4) + '" fill="#1e293b"/>' +
      '</g>';
  }

  function stick(x0, y, lenCm, step, color, cls) {
    var w = lenCm * step;
    return '<g class="' + (cls || 'obj-stick') + '" data-x0="' + x0 + '" data-x1="' + (x0 + w) + '" data-cm="' + lenCm + '">' +
      '<rect x="' + x0 + '" y="' + (y - 11) + '" width="' + w + '" height="22" rx="5" fill="' + (color || '#d97706') + '" stroke="#78350f" stroke-width="2.4"/>' +
      '</g>';
  }

  function crayon(x0, y, lenCm, step, color, cls) {
    var w = lenCm * step;
    var bodyW = Math.max(16, w - 14);
    var c = color || '#ef4444';
    return '<g class="' + (cls || 'obj-crayon') + '" data-x0="' + x0 + '" data-x1="' + (x0 + w) + '" data-cm="' + lenCm + '">' +
      '<rect x="' + x0 + '" y="' + (y - 10) + '" width="' + bodyW + '" height="20" rx="3" fill="' + c + '" stroke="#1e293b" stroke-width="2.2"/>' +
      '<rect x="' + (x0 + 10) + '" y="' + (y - 10) + '" width="8" height="20" fill="#1e293b" opacity="0.25"/>' +
      '<polygon points="' + (x0 + bodyW) + ',' + (y - 10) + ' ' + (x0 + w) + ',' + y + ' ' + (x0 + bodyW) + ',' + (y + 10) + '" fill="' + c + '" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>' +
      '</g>';
  }

  function handSpan(x, y, s, color) {
    var sc = s || 1;
    var fill = color || '#fcd9b6';
    // bàn tay xoè: ngón cái và ngón út dang hết cỡ thành một gang
    var f = 'M-5,8 L-23,3 M-5,1 L-12,-14 M0,0 L0,-18 M5,1 L12,-14 M5,8 L23,3';
    return '<g class="obj-hand" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')" stroke-linecap="round">' +
      '<path d="' + f + '" stroke="#9a3412" stroke-width="10" fill="none"/>' +
      '<ellipse cx="0" cy="8" rx="11.5" ry="11.5" fill="' + fill + '" stroke="#9a3412" stroke-width="2.4"/>' +
      '<path d="' + f + '" stroke="' + fill + '" stroke-width="6" fill="none"/>' +
      '<ellipse cx="0" cy="8" rx="9.5" ry="9.5" fill="' + fill + '"/>' +
      '</g>';
  }

  var ITEMS = [
    { id: 'pencil', len: 5, start0: 2, color: '#2563eb', vi: 'bút chì', en: 'pencil', draw: pencil },
    { id: 'crayon', len: 3, start0: 3, color: '#ea580c', vi: 'bút sáp', en: 'crayon', draw: crayon }
  ];

  function mount(el, ctx) {
    // KL.ui.h nhận các phần con trong một mảng ở tham số thứ ba
    function h(spec, attrs) { return KL.ui.h(spec, attrs, Array.prototype.slice.call(arguments, 2)); }
    var st = {
      tab: 'measure',
      itemIdx: 0,
      start: ITEMS[0].start0,
      readOk: false,
      guess: null,
      alignedCompare: false,
      msg: {
        vi: 'Con bấm Sang trái để đầu trái của bút chì ở đúng vạch 0, rồi bấm Đọc số đo.',
        en: 'Tap Move left until the left end of the pencil is at 0, then tap Read length.'
      }
    };

    function speak(m) {
      st.msg = m;
      if (KL.speak && KL.speak.say) KL.speak.say(m);
    }

    function curItem() { return ITEMS[st.itemIdx]; }

    function stageSvg() {
      var step = 32, x0 = 40;
      if (st.tab === 'predict') {
        var redX = x0;
        var greenX = st.alignedCompare ? x0 : x0 + 3 * step;
        var s = '<rect width="400" height="184" rx="14" fill="#f8fafc"/>';
        if (st.alignedCompare) {
          s += '<line x1="' + x0 + '" y1="22" x2="' + x0 + '" y2="124" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4"/>';
        }
        s += pencil(redX, 50, 4, step, '#ef4444', 'obj-red-pencil');
        s += pencil(greenX, 96, 3, step, '#16a34a', 'obj-green-pencil');
        if (!st.alignedCompare) {
          s += T(200, 152, 'Hai bút lệch đầu: bút nào dài hơn?', 'Uneven ends: which is longer?', { size: 22, weight: 800, fill: '#1e293b' });
        } else {
          s += T(200, 152, 'Bằng đầu rồi: bút đỏ dài hơn', 'Lined up: red is longer', { size: 22, weight: 800, fill: '#15803d' });
        }
        return '<svg viewBox="0 0 400 184" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      var it = curItem();
      var objX = x0 + st.start * step;
      var s = '<rect width="400" height="184" rx="14" fill="#f8fafc"/>';
      s += '<line x1="' + x0 + '" y1="24" x2="' + x0 + '" y2="112" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>';
      s += it.draw(objX, 76, it.len, step, it.color, 'obj-target');
      s += ruler(x0, 112, step, MAX);
      if (st.readOk && aligned(st.start)) {
        s += T(200, 38, it.len + ' cm', it.len + ' cm', { size: 32, weight: 800, fill: '#15803d' });
      } else {
        s += T(200, 30, 'Đặt đầu ở vạch 0', 'Line up with 0', { size: 24, weight: 800, fill: '#2563eb' });
      }
      return '<svg viewBox="0 0 400 184" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    function render() {
      // giữ chỗ đang chọn khi dùng bàn phím
      var at = root.document && root.document.activeElement, keep = null;
      if (at && el.contains && el.contains(at)) ['data-tab', 'data-cell', 'data-guess', 'data-action'].forEach(function (k) { if (at.getAttribute(k)) keep = '[' + k + '="' + at.getAttribute(k) + '"]'; });
      el.innerHTML = '';
      var rootDiv = h('div', { 'class': 'kl-w-ruler' });

      var tabs = h('div', { 'class': 'kl-tabs', style: 'display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap' },
        h('button', {
          type: 'button', 'data-tab': 'measure',
          style: 'min-height:56px;padding:10px 16px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.tab === 'measure' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.tab === 'measure' ? '#dbeafe' : '#ffffff'),
          onclick: function () {
            st.tab = 'measure';
            speak({ vi: 'Con dịch vật cho đầu trùng vạch 0 rồi bấm Đọc số đo nhé.', en: 'Move the object to 0, then tap Read length.' });
            render();
          }
        }, KL.ui.bi({ vi: 'Đo bằng thước', en: 'Measure' })),
        h('button', {
          type: 'button', 'data-tab': 'predict',
          style: 'min-height:56px;padding:10px 16px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.tab === 'predict' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.tab === 'predict' ? '#dbeafe' : '#ffffff'),
          onclick: function () {
            st.tab = 'predict'; st.guess = null; st.alignedCompare = false;
            speak({ vi: 'Hai bút đang lệch đầu. Con đoán xem bút đỏ hay bút xanh dài hơn trước nhé.', en: 'The ends are not lined up. Guess whether the red or green pencil is longer first.' });
            render();
          }
        }, KL.ui.bi({ vi: 'Đoán trước', en: 'Predict' }))
      );
      rootDiv.appendChild(tabs);

      var stage = h('div', { 'class': 'kl-stage', style: 'margin-bottom:10px' });
      stage.innerHTML = stageSvg();
      rootDiv.appendChild(stage);

      if (st.tab === 'measure') {
        var it = curItem();
        var row = h('div', { 'class': 'kl-controls', style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px' },
          h('button', {
            type: 'button', 'data-action': 'left',
            style: 'min-height:56px;min-width:110px;padding:10px 14px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid #2563eb;background:#eff6ff;color:#1e3a8a',
            onclick: function () {
              st.start = clampStart(st.start - 1, it.len);
              st.readOk = false;
              speak({ vi: 'Đầu vật đang ở vạch số ' + st.start + '.', en: 'The start is now at ' + st.start + '.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Sang trái', en: 'Move left' })),
          h('button', {
            type: 'button', 'data-action': 'right',
            style: 'min-height:56px;min-width:110px;padding:10px 14px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid #2563eb;background:#eff6ff;color:#1e3a8a',
            onclick: function () {
              st.start = clampStart(st.start + 1, it.len);
              st.readOk = false;
              speak({ vi: 'Đầu vật đang ở vạch số ' + st.start + '.', en: 'The start is now at ' + st.start + '.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Sang phải', en: 'Move right' })),
          h('button', {
            type: 'button', 'data-action': 'read',
            style: 'min-height:56px;min-width:120px;padding:10px 16px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid #15803d;background:#dcfce7;color:#14532d',
            onclick: function () {
              if (!aligned(st.start)) {
                st.readOk = false;
                speak({ vi: 'Đầu ' + it.vi + ' đang ở vạch ' + st.start + ', chưa ở vạch 0. Con bấm Sang trái nhé.', en: 'The ' + it.en + ' starts at ' + st.start + ', not at 0. Tap Move left.' });
              } else {
                st.readOk = true;
                ctx.done('align-read');
                speak({ vi: 'Đúng rồi. Đầu trái ở vạch 0, đầu kia ở vạch ' + it.len + ' nên ' + it.vi + ' dài ' + it.len + ' cm.', en: 'Right. From 0 to ' + it.len + ', the ' + it.en + ' is ' + it.len + ' cm long.' });
              }
              render();
            }
          }, KL.ui.bi({ vi: 'Đọc số đo', en: 'Read length' })),
          h('button', {
            type: 'button', 'data-action': 'next',
            style: 'min-height:56px;min-width:100px;padding:10px 14px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid #cbd5e1;background:#ffffff;color:#1e293b',
            onclick: function () {
              st.itemIdx = (st.itemIdx + 1) % ITEMS.length;
              st.start = ITEMS[st.itemIdx].start0;
              st.readOk = false;
              var nx = curItem();
              speak({ vi: 'Đổi sang ' + nx.vi + '. Con đặt đầu về vạch 0 rồi đọc nhé.', en: 'Switched to the ' + nx.en + '. Line it up with 0 and read.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Đổi vật', en: 'Next item' }))
        );
        rootDiv.appendChild(row);
      } else {
        var pRow = h('div', { 'class': 'kl-predict', style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px' },
          h('button', {
            type: 'button', 'data-guess': 'red',
            style: 'min-height:56px;padding:10px 16px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid ' + (st.guess === 'red' ? '#dc2626' : '#cbd5e1') + ';background:' + (st.guess === 'red' ? '#fee2e2' : '#ffffff'),
            onclick: function () {
              st.guess = 'red'; st.alignedCompare = false;
              speak({ vi: 'Con đoán bút đỏ dài hơn. Bây giờ bấm Xếp bằng đầu nhé.', en: 'You guessed the red pencil. Now tap Line up ends.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Bút đỏ dài hơn', en: 'Red is longer' })),
          h('button', {
            type: 'button', 'data-guess': 'green',
            style: 'min-height:56px;padding:10px 16px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid ' + (st.guess === 'green' ? '#16a34a' : '#cbd5e1') + ';background:' + (st.guess === 'green' ? '#dcfce7' : '#ffffff'),
            onclick: function () {
              st.guess = 'green'; st.alignedCompare = false;
              speak({ vi: 'Con đoán bút xanh dài hơn. Bây giờ bấm Xếp bằng đầu nhé.', en: 'You guessed the green pencil. Now tap Line up ends.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Bút xanh dài hơn', en: 'Green is longer' })),
          h('button', {
            type: 'button', 'data-action': 'align',
            style: 'min-height:56px;padding:10px 18px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid #2563eb;background:#dbeafe;color:#1e3a8a',
            onclick: function () {
              if (!st.guess) {
                speak({ vi: 'Con chọn đoán một cây bút trước khi bấm Xếp bằng đầu nhé.', en: 'Pick a guess before tapping Line up ends.' });
              } else {
                st.alignedCompare = true;
                ctx.done('predict-longer');
                if (st.guess === 'red') {
                  speak({ vi: 'Đúng rồi. Khi xếp bằng đầu, bút đỏ dài hơn bút xanh.', en: 'Right. When both ends line up, the red pencil is longer.' });
                } else {
                  speak({ vi: 'Khi xếp bằng đầu mới thấy rõ: bút đỏ dài hơn, bút xanh chỉ nằm lệch sang phải.', en: 'Once lined up, the red pencil is longer; the green one only stuck out to the right.' });
                }
              }
              render();
            }
          }, KL.ui.bi({ vi: 'Xếp bằng đầu', en: 'Line up ends' }))
        );
        rootDiv.appendChild(pRow);
      }

      rootDiv.appendChild(h('p', { 'class': 'msg', 'aria-live': 'polite', style: 'font-size:18px;font-weight:600;min-height:28px;margin:6px 0 0' }, KL.ui.bi(st.msg)));
      el.appendChild(rootDiv);
      var back = keep && el.querySelector && el.querySelector(keep);
      if (back) back.focus();
    }

    render();
  }

  mount.model = { MIN: MIN, MAX: MAX, measure: measure, aligned: aligned, longer: longer, clampStart: clampStart };
  mount.art = { ruler: ruler, pencil: pencil, stick: stick, crayon: crayon, handSpan: handSpan };
  KL.registerWidget('m1-length-cm/ruler', mount);
})(typeof window !== 'undefined' ? window : globalThis);

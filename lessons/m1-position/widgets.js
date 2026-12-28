/* [Gemini] m1-position/shelf · Kệ đồ chơi 3 tầng x 3 ô: trái, phải, trên, dưới, ở giữa (lớp 1).
 * Tab 1: đặt gấu bông vào đúng ô trên kệ theo lời đọc (có mũi tên Trái / Phải ở hai mép kệ).
 * Tab 2: gấu ở tầng dưới bên trái, đi lên 1 ô rồi sang phải 1 ô; đoán chỗ tới rồi bấm Xem thử.
 * Thuần JS, không mạng, nút >= 56px, hỗ trợ bàn phím, mỗi lần chạm đều gọi KL.speak.say.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  var ROWS = 3, COLS = 3;
  var ROW_VI = ['tầng trên', 'tầng giữa', 'tầng dưới'];
  var COL_VI = ['bên trái', 'ở giữa', 'bên phải'];
  var ROW_EN = ['top shelf', 'middle shelf', 'bottom shelf'];
  var COL_EN = ['on the left', 'in the middle', 'on the right'];

  function cell(row, col) {
    if (typeof row !== 'number' || typeof col !== 'number') return null;
    if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return null;
    return { row: row, col: col };
  }

  function move(pos, dir) {
    if (!pos || !cell(pos.row, pos.col)) return null;
    var r = pos.row, c = pos.col;
    if (dir === 'up') r = Math.max(0, r - 1);
    else if (dir === 'down') r = Math.min(ROWS - 1, r + 1);
    else if (dir === 'left') c = Math.max(0, c - 1);
    else if (dir === 'right') c = Math.min(COLS - 1, c + 1);
    return { row: r, col: c };
  }

  function nameVi(pos) {
    if (!pos || !cell(pos.row, pos.col)) return '';
    return ROW_VI[pos.row] + ', ' + COL_VI[pos.col];
  }

  function nameEn(pos) {
    if (!pos || !cell(pos.row, pos.col)) return '';
    return ROW_EN[pos.row] + ', ' + COL_EN[pos.col];
  }

  function between(a, b) {
    if (!a || !b || !cell(a.row, a.col) || !cell(b.row, b.col)) return null;
    if (a.row === b.row && Math.abs(a.col - b.col) === 2) {
      return { row: a.row, col: (a.col + b.col) / 2 };
    }
    if (a.col === b.col && Math.abs(a.row - b.row) === 2) {
      return { row: (a.row + b.row) / 2, col: a.col };
    }
    return null;
  }

  /* ---------- Recognizable SVG art (shared with lesson.js) ---------- */
  function teddy(x, y, s, cls) {
    var sc = s || 1;
    return '<g class="' + (cls || 'obj-teddy') + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="-13" cy="-24" r="7" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="13" cy="-24" r="7" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="0" cy="-13" r="14" fill="#d97706" stroke="#78350f" stroke-width="2.2"/>' +
      '<ellipse cx="0" cy="-9" rx="6" ry="4.5" fill="#fde68a"/>' +
      '<circle cx="-5" cy="-16" r="2" fill="#0f172a"/><circle cx="5" cy="-16" r="2" fill="#0f172a"/>' +
      '<circle cx="0" cy="-11" r="2" fill="#78350f"/>' +
      '<ellipse cx="0" cy="10" rx="14" ry="15" fill="#d97706" stroke="#78350f" stroke-width="2.2"/>' +
      '<ellipse cx="0" cy="11" rx="8" ry="9" fill="#fde68a"/>' +
      '<circle cx="-15" cy="6" r="5" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="15" cy="6" r="5" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="-9" cy="23" r="5.5" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="9" cy="23" r="5.5" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
      '</g>';
  }

  function ball(x, y, s, color, cls) {
    var sc = s || 1;
    var c = color || '#ef4444';
    return '<g class="' + (cls || 'obj-ball') + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="0" r="18" fill="' + c + '" stroke="#1e293b" stroke-width="2.4"/>' +
      '<path d="M-14,-8 Q0,-2 14,-8 M-14,8 Q0,2 14,8" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>' +
      '</g>';
  }

  function book(x, y, s, cls) {
    var sc = s || 1;
    return '<g class="' + (cls || 'obj-book') + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-20" y="-22" width="40" height="44" rx="5" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<line x1="-12" y1="-22" x2="-12" y2="22" stroke="#93c5fd" stroke-width="3"/>' +
      '<rect x="-5" y="-12" width="18" height="10" rx="2" fill="#ffffff"/>' +
      '</g>';
  }

  function cup(x, y, s, cls) {
    var sc = s || 1;
    return '<g class="' + (cls || 'obj-cup') + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-16,-16 H16 L12,18 H-12 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M14,-10 Q26,-8 23,4 Q20,11 12,11" fill="none" stroke="#b45309" stroke-width="3"/>' +
      '</g>';
  }

  function duck(x, y, s, cls) {
    var sc = s || 1;
    return '<g class="' + (cls || 'obj-duck') + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="-2" cy="8" rx="18" ry="12" fill="#facc15" stroke="#a16207" stroke-width="2.4"/>' +
      '<circle cx="10" cy="-8" r="11" fill="#facc15" stroke="#a16207" stroke-width="2.4"/>' +
      '<polygon points="19,-10 30,-6 19,-2" fill="#f97316" stroke="#9a3412" stroke-width="2"/>' +
      '<circle cx="13" cy="-11" r="2" fill="#0f172a"/>' +
      '</g>';
  }

  function cat(x, y, s, cls) {
    var sc = s || 1;
    return '<g class="' + (cls || 'obj-cat') + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="0" cy="10" rx="16" ry="12" fill="#fb923c" stroke="#9a3412" stroke-width="2.4"/>' +
      '<polygon points="-13,-16 -9,-28 -2,-18" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
      '<polygon points="13,-16 9,-28 2,-18" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
      '<circle cx="0" cy="-9" r="13" fill="#fb923c" stroke="#9a3412" stroke-width="2.4"/>' +
      '<circle cx="-5" cy="-11" r="2" fill="#0f172a"/><circle cx="5" cy="-11" r="2" fill="#0f172a"/>' +
      '<path d="M-3,-4 Q0,-1 3,-4" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M16,12 Q28,4 24,-8" fill="none" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round"/>' +
      '</g>';
  }

  // Child clearly facing RIGHT so front/back in a queue is unambiguous
  function childRight(x, y, s, opts) {
    var o = opts || {};
    var sc = s || 1;
    var shirt = o.shirt || '#3b82f6';
    var skin = '#fcd9b6', line = '#9a3412';
    return '<g class="' + (o.cls || 'obj-child') + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="-22" r="14" fill="' + skin + '" stroke="' + line + '" stroke-width="2.2"/>' +
      '<path d="M-14,-22 Q-14,-38 4,-36 Q12,-34 12,-28 Q-4,-28 -10,-16 Z" fill="#1e293b"/>' +
      '<circle cx="6" cy="-23" r="2.2" fill="#0f172a"/>' +
      '<path d="M7,-16 Q11,-14 13,-17" fill="none" stroke="' + line + '" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="-12" y="-7" width="24" height="28" rx="8" fill="' + shirt + '" stroke="#1e293b" stroke-width="2"/>' +
      '<line x1="6" y1="2" x2="20" y2="12" stroke="' + skin + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<line x1="-6" y1="21" x2="-10" y2="38" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="6" y1="21" x2="12" y2="38" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
      '</g>';
  }

  function trainEngine(x, y, s, cls) {
    var sc = s || 1;
    return '<g class="' + (cls || 'obj-engine') + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-42" y="-14" width="74" height="34" rx="6" fill="#ef4444" stroke="#991b1b" stroke-width="2.6"/>' +
      '<rect x="-42" y="-32" width="32" height="22" rx="4" fill="#dc2626" stroke="#991b1b" stroke-width="2.4"/>' +
      '<rect x="-35" y="-27" width="18" height="12" rx="2" fill="#dbeafe"/>' +
      '<rect x="10" y="-30" width="12" height="18" rx="2" fill="#334155"/>' +
      '<polygon points="32,4 46,20 32,20" fill="#475569"/>' +
      '<circle cx="-22" cy="24" r="9" fill="#1e293b"/><circle cx="14" cy="24" r="9" fill="#1e293b"/>' +
      '</g>';
  }

  function trainCar(x, y, s, color, cls) {
    var sc = s || 1;
    var c = color || '#22c55e';
    return '<g class="' + (cls || 'obj-car') + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-38" y="-16" width="76" height="36" rx="6" fill="' + c + '" stroke="#14532d" stroke-width="2.6"/>' +
      '<rect x="-26" y="-8" width="20" height="14" rx="3" fill="#ffffff"/>' +
      '<rect x="6" y="-8" width="20" height="14" rx="3" fill="#ffffff"/>' +
      '<circle cx="-20" cy="24" r="9" fill="#1e293b"/><circle cx="20" cy="24" r="9" fill="#1e293b"/>' +
      '</g>';
  }

  var TARGETS = [
    { row: 0, col: 2 },
    { row: 2, col: 0 },
    { row: 1, col: 1 },
    { row: 0, col: 0 }
  ];

  function mount(el, ctx) {
    // KL.ui.h nhận các phần con trong một mảng ở tham số thứ ba
    function h(spec, attrs) { return KL.ui.h(spec, attrs, Array.prototype.slice.call(arguments, 2)); }
    var st = {
      tab: 'place',
      targetIdx: 0,
      placed: null,
      solved: 0,
      guess: null,
      shown: false,
      msg: {
        vi: 'Con đặt gấu bông vào ô: ' + nameVi(TARGETS[0]) + '.',
        en: 'Place Teddy here: ' + nameEn(TARGETS[0]) + '.'
      }
    };

    function speak(m) {
      st.msg = m;
      if (KL.speak && KL.speak.say) KL.speak.say(m);
    }

    function curTarget() { return TARGETS[st.targetIdx]; }

    function stageSvg() {
      var s = '<rect width="400" height="224" rx="14" fill="#f8fafc"/>';
      var sx = 76, sy = 16, cw = 82, ch = 64;
      s += '<rect x="' + sx + '" y="' + sy + '" width="' + (cw * 3) + '" height="' + (ch * 3) + '" rx="8" fill="#fef3c7" stroke="#92400e" stroke-width="4"/>';
      for (var r = 1; r < 3; r++) {
        s += '<line x1="' + sx + '" y1="' + (sy + r * ch) + '" x2="' + (sx + cw * 3) + '" y2="' + (sy + r * ch) + '" stroke="#92400e" stroke-width="4"/>';
      }
      for (var c = 1; c < 3; c++) {
        s += '<line x1="' + (sx + c * cw) + '" y1="' + sy + '" x2="' + (sx + c * cw) + '" y2="' + (sy + ch * 3) + '" stroke="#b45309" stroke-width="2.5"/>';
      }
      // Left / Right labels ONLY in Tab 1 (first practice)
      if (st.tab === 'place') {
        s += T(38, 108, 'Trái', 'Left', { size: 22, weight: 800, fill: '#2563eb' });
        s += T(362, 108, 'Phải', 'Right', { size: 22, weight: 800, fill: '#2563eb' });
        if (st.placed) {
          var cx = sx + st.placed.col * cw + cw / 2;
          var cy = sy + st.placed.row * ch + ch / 2 + 2;
          s += teddy(cx, cy, 0.78);
        }
      } else {
        var pos = st.shown ? move(move({ row: 2, col: 0 }, 'up'), 'right') : { row: 2, col: 0 };
        var tx = sx + pos.col * cw + cw / 2;
        var ty = sy + pos.row * ch + ch / 2 + 2;
        s += teddy(tx, ty, 0.78);
        if (st.shown) {
var ax = sx + cw / 2, ay = sy + 1.5 * ch;
          s += '<path d="M' + ax + ',' + (ay + ch) + ' V' + ay + ' H' + (ax + 46) + '" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<polygon points="' + (ax + 44) + ',' + (ay - 7) + ' ' + (ax + 56) + ',' + ay + ' ' + (ax + 44) + ',' + (ay + 7) + '" fill="#15803d"/>';
        }
      }
      return '<svg viewBox="0 0 400 224" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    function render() {
      // giữ chỗ đang chọn khi dùng bàn phím
      var at = root.document && root.document.activeElement, keep = null;
      if (at && el.contains && el.contains(at)) ['data-tab', 'data-cell', 'data-guess', 'data-action'].forEach(function (k) { if (at.getAttribute(k)) keep = '[' + k + '="' + at.getAttribute(k) + '"]'; });
      el.innerHTML = '';
      var rootDiv = h('div', { 'class': 'kl-w-shelf' });

      var tabs = h('div', { 'class': 'kl-tabs', style: 'display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap' },
        h('button', {
          type: 'button', 'data-tab': 'place',
          style: 'min-height:56px;padding:10px 16px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.tab === 'place' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.tab === 'place' ? '#dbeafe' : '#ffffff'),
          onclick: function () {
            st.tab = 'place';
            var tg = curTarget();
            speak({ vi: 'Con đặt gấu bông vào ô: ' + nameVi(tg) + '.', en: 'Place Teddy here: ' + nameEn(tg) + '.' });
            render();
          }
        }, KL.ui.bi({ vi: 'Đặt gấu bông', en: 'Place Teddy' })),
        h('button', {
          type: 'button', 'data-tab': 'predict',
          style: 'min-height:56px;padding:10px 16px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.tab === 'predict' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.tab === 'predict' ? '#dbeafe' : '#ffffff'),
          onclick: function () {
            st.tab = 'predict'; st.guess = null; st.shown = false;
            speak({ vi: 'Gấu ở tầng dưới, bên trái. Gấu đi lên 1 ô rồi sang phải 1 ô thì tới đâu? Con đoán trước nhé.', en: 'Teddy is on the bottom shelf, on the left. Go up 1 space, then right 1 space. Where is Teddy now? Guess first.' });
            render();
          }
        }, KL.ui.bi({ vi: 'Đoán trước', en: 'Predict' }))
      );
      rootDiv.appendChild(tabs);

      var stage = h('div', { 'class': 'kl-stage', style: 'margin-bottom:10px' });
      stage.innerHTML = stageSvg();
      rootDiv.appendChild(stage);
      rootDiv.appendChild(h('p', { 'class': 'msg', 'aria-live': 'polite', style: 'font-size:18px;font-weight:600;min-height:28px;margin:0 0 10px' }, KL.ui.bi(st.msg)));

      if (st.tab === 'place') {
        var grid = h('div', { 'class': 'kl-grid', style: 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px' });
        for (var r = 0; r < ROWS; r++) {
          for (var c = 0; c < COLS; c++) {
            (function (rr, cc) {
              var isHere = st.placed && st.placed.row === rr && st.placed.col === cc;
              grid.appendChild(h('button', {
                type: 'button', 'data-cell': rr + '-' + cc, 'aria-label': nameVi({ row: rr, col: cc }) + ' · ' + nameEn({ row: rr, col: cc }),
                style: 'min-height:56px;padding:8px 10px;font-size:15px;font-weight:700;border-radius:12px;border:2px solid ' + (isHere ? '#15803d' : '#cbd5e1') + ';background:' + (isHere ? '#dcfce7' : '#ffffff'),
                onclick: function () {
                  var tg = curTarget();
                  st.placed = { row: rr, col: cc };
                  if (rr === tg.row && cc === tg.col) {
                    st.solved++;
                    if (st.solved >= 2) ctx.done('place-two');
                    st.targetIdx = (st.targetIdx + 1) % TARGETS.length;
                    var nx = curTarget();
                    speak({ vi: 'Đúng rồi. Bây giờ đặt gấu vào ô: ' + nameVi(nx) + '.', en: 'Right. Now place Teddy here: ' + nameEn(nx) + '.' });
                  } else {
                    speak({ vi: 'Ô đó là ' + nameVi({ row: rr, col: cc }) + '. Con tìm lại ô: ' + nameVi(tg) + ' nhé.', en: 'That is ' + nameEn({ row: rr, col: cc }) + '. Try again: ' + nameEn(tg) + '.' });
                  }
                  render();
                }
              }, isHere ? '●' : ''));
            })(r, c);
          }
        }
        rootDiv.appendChild(grid);
      } else {
        var pRow = h('div', { 'class': 'kl-predict', style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px' },
          h('button', {
            type: 'button', 'data-guess': 'top',
            style: 'min-height:56px;padding:10px 16px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid ' + (st.guess === 'top' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.guess === 'top' ? '#dbeafe' : '#ffffff'),
            onclick: function () {
              st.guess = 'top'; st.shown = false;
              speak({ vi: 'Con đoán gấu tới tầng trên. Bây giờ bấm Xem thử nhé.', en: 'You guessed the top shelf. Now tap Show.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Tầng trên', en: 'Top shelf' })),
          h('button', {
            type: 'button', 'data-guess': 'mid',
            style: 'min-height:56px;padding:10px 16px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid ' + (st.guess === 'mid' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.guess === 'mid' ? '#dbeafe' : '#ffffff'),
            onclick: function () {
              st.guess = 'mid'; st.shown = false;
              speak({ vi: 'Con đoán gấu tới ngay giữa kệ. Bây giờ bấm Xem thử nhé.', en: 'You guessed the very middle. Now tap Show.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Ngay giữa kệ', en: 'The very middle' })),
          h('button', {
            type: 'button', 'data-action': 'show',
            style: 'min-height:56px;padding:10px 18px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid #15803d;background:#dcfce7;color:#14532d',
            onclick: function () {
              if (!st.guess) {
                speak({ vi: 'Con chọn một chỗ để đoán trước khi bấm Xem thử nhé.', en: 'Pick a guess before tapping Show.' });
              } else {
                st.shown = true;
                ctx.done('predict-move');
                speak({ vi: 'Lên 1 ô là tới tầng giữa, sang phải 1 ô nữa thì gấu ở ngay giữa kệ.', en: 'Up 1 space is the middle shelf. Right 1 more space puts Teddy in the very middle.' });
              }
              render();
            }
          }, KL.ui.bi({ vi: 'Xem thử', en: 'Show' }))
        );
        rootDiv.appendChild(pRow);
      }

      el.appendChild(rootDiv);
      var back = keep && el.querySelector && el.querySelector(keep);
      if (back) back.focus();
    }

    render();
  }

  mount.model = { ROWS: ROWS, COLS: COLS, cell: cell, move: move, nameVi: nameVi, nameEn: nameEn, between: between };
  mount.art = { teddy: teddy, ball: ball, book: book, cup: cup, duck: duck, cat: cat, childRight: childRight, trainEngine: trainEngine, trainCar: trainCar };
  KL.registerWidget('m1-position/shelf', mount);
})(typeof window !== 'undefined' ? window : globalThis);

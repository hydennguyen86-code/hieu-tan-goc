/* [Gemini] s1-school/map · Bản đồ trường học của em (lớp 1).
 * Bốn nơi trên bản đồ đơn giản: lớp học, thư viện, sân trường, phòng y tế.
 * Máy đọc một việc cần làm, con chạm đúng nơi; chọn sai thì máy nói nơi đó dùng để làm gì.
 * Có mục "Đoán trước": chạy ở cầu thang hay ở sân trường dễ ngã hơn.
 * Thuần JS, không mạng, nút >= 56px, hỗ trợ bàn phím, mỗi lần chạm đều gọi KL.speak.say.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  var PLACES = ['class', 'library', 'yard', 'nurse'];
  var NEEDS = ['borrow-book', 'hurt-knee', 'play-rope', 'learn-write', 'read-quiet', 'play-ball'];

  var WHERE_MAP = {
    'borrow-book': 'library',
    'hurt-knee': 'nurse',
    'play-rope': 'yard',
    'learn-write': 'class',
    'read-quiet': 'library',
    'play-ball': 'yard'
  };

  function where(need) {
    return WHERE_MAP[need] || null;
  }

  /* ---------- Reusable SVG art ---------- */
  function person(x, y, s, opts) {
    var o = opts || {};
    var sc = s || 1;
    var shirt = o.shirt || '#3b82f6';
    var hair = o.hair || '#1e293b';
    var skin = '#fcd9b6', line = '#9a3412';
    var cap = o.cap
      ? '<path d="M-16,-28 Q0,-44 16,-28 Z" fill="' + o.cap + '"/><rect x="-18" y="-29" width="36" height="4" rx="2" fill="' + o.cap + '"/>'
      : '<path d="M-16,-24 Q0,-44 16,-24 Q8,-31 -16,-24 Z" fill="' + hair + '"/>';
    var crossBadge = o.cross
      ? '<rect x="-5" y="4" width="10" height="3" fill="#dc2626"/><rect x="-1.5" y="0.5" width="3" height="10" fill="#dc2626"/>'
      : '';
    return '<g class="obj-person" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="-22" r="15" fill="' + skin + '" stroke="' + line + '" stroke-width="2.2"/>' +
      cap +
      '<circle cx="-5" cy="-22" r="2" fill="#0f172a"/><circle cx="5" cy="-22" r="2" fill="#0f172a"/>' +
      '<path d="M-4,-15 Q0,-11 4,-15" fill="none" stroke="' + line + '" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="-14" y="-5" width="28" height="30" rx="9" fill="' + shirt + '" stroke="#1e293b" stroke-width="2"/>' +
      crossBadge +
      '<line x1="-14" y1="2" x2="-24" y2="16" stroke="' + skin + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<line x1="14" y1="2" x2="24" y2="16" stroke="' + skin + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<line x1="-6" y1="25" x2="-6" y2="42" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="6" y1="25" x2="6" y2="42" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
      '</g>';
  }

  function bookArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-book" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-28,-14 L0,-8 L28,-14 L28,18 L0,24 L-28,18 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<line x1="0" y1="-8" x2="0" y2="24" stroke="#b45309" stroke-width="2.4"/>' +
      '<line x1="-20" y1="-2" x2="-6" y2="1" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>' +
      '<line x1="-20" y1="8" x2="-6" y2="11" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>' +
      '<line x1="6" y1="1" x2="20" y2="-2" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>' +
      '<line x1="6" y1="11" x2="20" y2="8" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>' +
      '</g>';
  }

  function boardArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-board" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-30" y="-20" width="60" height="40" rx="5" fill="#14532d" stroke="#92400e" stroke-width="4"/>' +
      '<line x1="-18" y1="-4" x2="18" y2="-4" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="-18" y1="8" x2="8" y2="8" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';
  }

  function nurseArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-nurse" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-26" y="-22" width="52" height="44" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="3"/>' +
      '<rect x="-14" y="-5" width="28" height="10" rx="2" fill="#dc2626"/>' +
      '<rect x="-5" y="-14" width="10" height="28" rx="2" fill="#dc2626"/>' +
      '</g>';
  }

  function yardArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-yard" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-30" y="6" width="60" height="18" rx="6" fill="#86efac" stroke="#15803d" stroke-width="2.4"/>' +
      '<circle cx="-12" cy="-6" r="11" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>' +
      '<path d="M-23,-6 Q-12,-14 -1,-6" fill="none" stroke="#ffffff" stroke-width="2.5"/>' +
      '<circle cx="16" cy="-10" r="10" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
      '<rect x="13" y="0" width="6" height="10" fill="#92400e"/>' +
      '</g>';
  }

  function stairsArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-stairs" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-34,26 L-34,12 L-16,12 L-16,-2 L2,-2 L2,-16 L20,-16 L20,-28 L34,-28 L34,26 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<line x1="-32" y1="-2" x2="24" y2="-40" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>' +
      '</g>';
  }

  function binArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-bin" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-18,-14 L18,-14 L14,24 L-14,24 Z" fill="#22c55e" stroke="#15803d" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<rect x="-22" y="-22" width="44" height="8" rx="3" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
      '<line x1="-6" y1="-6" x2="-6" y2="16" stroke="#dcfce7" stroke-width="2.5" stroke-linecap="round"/>' +
      '<line x1="6" y1="-6" x2="6" y2="16" stroke="#dcfce7" stroke-width="2.5" stroke-linecap="round"/>' +
      '</g>';
  }

  var PLACE_META = {
    class: { vi: 'Lớp học', en: 'Classroom', col: '#15803d', roleVi: 'Lớp học là nơi thầy cô giảng bài và các bạn cùng học.', roleEn: 'The classroom is where teachers teach and pupils learn.', draw: boardArt },
    library: { vi: 'Thư viện', en: 'Library', col: '#d97706', roleVi: 'Thư viện là nơi đọc sách yên lặng và mượn truyện.', roleEn: 'The library is for quiet reading and borrowing books.', draw: bookArt },
    yard: { vi: 'Sân trường', en: 'Playground', col: '#2563eb', roleVi: 'Sân trường rộng rãi để các bạn vui chơi giờ ra chơi.', roleEn: 'The playground is the wide open space for playtime.', draw: yardArt },
    nurse: { vi: 'Phòng y tế', en: 'Medical room', col: '#dc2626', roleVi: 'Phòng y tế là nơi nghỉ và chăm sóc khi bị đau hay mệt.', roleEn: 'The medical room is for care when hurt or unwell.', draw: nurseArt }
  };

  var NEED_META = {
    'borrow-book': { vi: 'Con muốn mượn sách truyện.', en: 'You want to borrow a storybook.' },
    'hurt-knee': { vi: 'Con bị trầy đầu gối, cần băng.', en: 'You scraped your knee and need a plaster.' },
    'play-rope': { vi: 'Giờ ra chơi, con muốn nhảy dây.', en: 'At playtime, you want to skip rope.' },
    'learn-write': { vi: 'Đến giờ tập viết cùng thầy cô.', en: 'Time to practise writing with your teacher.' },
    'read-quiet': { vi: 'Con muốn ngồi đọc sách yên lặng.', en: 'You want to sit and read quietly.' },
    'play-ball': { vi: 'Con muốn đá bóng cùng các bạn.', en: 'You want to play football with friends.' }
  };

  function mount(el, ctx) {
    // KL.ui.h nhận các phần con trong một mảng ở tham số thứ ba
    function h(spec, attrs) { return KL.ui.h(spec, attrs, Array.prototype.slice.call(arguments, 2)); }
    var st = {
      tab: 'map',
      needIdx: 0,
      solved: {},
      guess: null,
      shown: false,
      msg: {
        vi: 'Con đọc việc cần làm rồi chạm đúng nơi trên bản đồ trường nhé.',
        en: 'Read what you need to do, then tap the right place on the school map.'
      }
    };

    function speak(m) {
      st.msg = m;
      if (KL.speak && KL.speak.say) KL.speak.say(m);
    }

    function countSolved() {
      var n = 0;
      NEEDS.forEach(function (k) { if (st.solved[k]) n++; });
      return n;
    }

    function stageSvg() {
      if (st.tab === 'predict') {
        var inner = '';
        if (!st.shown) {
          inner += '<rect x="16" y="18" width="176" height="136" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>';
          inner += stairsArt(104, 72, 1.0);
          inner += T(104, 126, 'Cầu thang', 'Stairs', { size: 22, weight: 800, fill: '#1e293b' });
          inner += '<rect x="208" y="18" width="176" height="136" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>';
          inner += yardArt(296, 72, 1.0);
          inner += T(296, 126, 'Sân trường', 'Playground', { size: 22, weight: 800, fill: '#1e293b' });
        } else {
          inner += '<rect x="16" y="18" width="176" height="136" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>';
          inner += stairsArt(104, 68, 0.95);
          inner += T(104, 124, 'Dễ ngã', 'Easy to fall', { size: 22, weight: 800, fill: '#b91c1c' });
          inner += '<rect x="208" y="18" width="176" height="136" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>';
          inner += yardArt(296, 68, 0.95);
          inner += T(296, 124, 'Rộng, phẳng', 'Open and flat', { size: 22, weight: 800, fill: '#15803d' });
        }
        return '<svg viewBox="0 0 400 172" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="172" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
      }
      var s = '<rect x="14" y="12" width="180" height="72" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2.2"/>' +
        boardArt(40, 48, 0.6) + T(126, 44, 'Lớp học', 'Classroom', { size: 22, weight: 800, fill: '#15803d' });
      s += '<rect x="206" y="12" width="180" height="72" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2.2"/>' +
        bookArt(232, 48, 0.6) + T(318, 44, 'Thư viện', 'Library', { size: 22, weight: 800, fill: '#b45309' });
      s += '<rect x="14" y="94" width="180" height="72" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>' +
        yardArt(40, 130, 0.6) + T(126, 126, 'Sân trường', 'Playground', { size: 22, weight: 800, fill: '#1d4ed8' });
      s += '<rect x="206" y="94" width="180" height="72" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2.2"/>' +
        nurseArt(230, 130, 0.6) + T(316, 126, 'Phòng y tế', 'Medical room', { size: 22, weight: 800, fill: '#b91c1c' });
      return '<svg viewBox="0 0 400 178" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="178" rx="14" fill="#f8fafc"/>' + s + '</svg>';
    }

    function render() {
      // giữ chỗ đang chọn khi dùng bàn phím
      var at = root.document && root.document.activeElement, keep = null;
      if (at && el.contains && el.contains(at)) ['data-tab', 'data-item', 'data-place', 'data-guess', 'data-action'].forEach(function (k) { if (at.getAttribute(k)) keep = '[' + k + '="' + at.getAttribute(k) + '"]'; });
      el.innerHTML = '';
      var rootDiv = h('div', { 'class': 'kl-w-school' });

      var tabs = h('div', { 'class': 'kl-tabs', style: 'display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap' },
        h('button', {
          type: 'button', 'data-tab': 'map',
          style: 'min-height:56px;padding:10px 16px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.tab === 'map' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.tab === 'map' ? '#dbeafe' : '#ffffff'),
          onclick: function () {
            st.tab = 'map';
            var cur = NEED_META[NEEDS[st.needIdx]];
            speak({ vi: cur.vi + ' Con chọn nơi nào?', en: cur.en + ' Which place?' });
            render();
          }
        }, KL.ui.bi({ vi: 'Bản đồ trường', en: 'School map' })),
        h('button', {
          type: 'button', 'data-tab': 'predict',
          style: 'min-height:56px;padding:10px 16px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.tab === 'predict' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.tab === 'predict' ? '#dbeafe' : '#ffffff'),
          onclick: function () {
            st.tab = 'predict';
            speak({ vi: 'Chạy ở cầu thang hay ở sân trường dễ ngã hơn? Con đoán trước nhé.', en: 'Where is it easier to fall when you run: on the stairs or in the playground? Guess first.' });
            render();
          }
        }, KL.ui.bi({ vi: 'Đoán trước', en: 'Predict' }))
      );
      rootDiv.appendChild(tabs);

      var figWrap = h('div', { 'class': 'kl-stage', style: 'margin-bottom:10px' });
      figWrap.innerHTML = stageSvg();
      rootDiv.appendChild(figWrap);

      if (st.tab === 'map') {
        var curNeedId = NEEDS[st.needIdx];
        var curNeed = NEED_META[curNeedId];
        var needBar = h('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:12px;background:#eff6ff;border:2px solid #93c5fd;margin-bottom:10px;flex-wrap:wrap' },
          h('strong', { style: 'font-size:18px;color:#1e3a8a' }, KL.ui.bi(curNeed)),
          h('button', {
            type: 'button', 'data-action': 'next-need',
            style: 'min-height:56px;padding:8px 14px;font-size:16px;font-weight:700;border-radius:10px;border:2px solid #2563eb;background:#ffffff;color:#1e3a8a',
            onclick: function () {
              st.needIdx = (st.needIdx + 1) % NEEDS.length;
              var nxt = NEED_META[NEEDS[st.needIdx]];
              speak({ vi: nxt.vi + ' Con chọn nơi nào?', en: nxt.en + ' Which place?' });
              render();
            }
          }, KL.ui.bi({ vi: 'Việc khác', en: 'Next need' }))
        );
        rootDiv.appendChild(needBar);

        var placeRow = h('div', { 'class': 'kl-places', style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px' });
        PLACES.forEach(function (pid) {
          var pm = PLACE_META[pid];
          placeRow.appendChild(h('button', {
            type: 'button', 'data-place': pid,
            style: 'min-height:56px;min-width:120px;padding:10px 14px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid ' + pm.col + ';background:#ffffff;color:#0f172a',
            onclick: function () {
              var nid = NEEDS[st.needIdx];
              if (where(nid) === pid) {
                st.solved[nid] = true;
                if (countSolved() >= 2) ctx.done('find-two');
                if (nid === 'hurt-knee') ctx.done('visit-nurse');
                st.needIdx = (st.needIdx + 1) % NEEDS.length;
                var nxt = NEED_META[NEEDS[st.needIdx]];
                speak({
                  vi: 'Đúng rồi, đến ' + pm.vi.toLowerCase() + '. Việc tiếp: ' + nxt.vi,
                  en: 'Right, go to the ' + pm.en.toLowerCase() + '. Next: ' + nxt.en
                });
              } else {
                speak({ vi: 'Chưa đúng chỗ. ' + pm.roleVi, en: 'Not there. ' + pm.roleEn });
              }
              render();
            }
          }, KL.ui.bi({ vi: pm.vi, en: pm.en })));
        });
        rootDiv.appendChild(placeRow);
      } else {
        var guessRow = h('div', { 'class': 'kl-guess', style: 'display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px' },
          h('button', {
            type: 'button', 'data-guess': 'stairs',
            style: 'min-height:56px;padding:10px 18px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.guess === 'stairs' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.guess === 'stairs' ? '#dbeafe' : '#ffffff'),
            onclick: function () {
              st.guess = 'stairs'; st.shown = false;
              speak({ vi: 'Con đoán chạy ở cầu thang dễ ngã hơn. Bấm Xem thử nhé.', en: 'You guessed the stairs. Now tap Show.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Ở cầu thang', en: 'On the stairs' })),
          h('button', {
            type: 'button', 'data-guess': 'yard',
            style: 'min-height:56px;padding:10px 18px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.guess === 'yard' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.guess === 'yard' ? '#dbeafe' : '#ffffff'),
            onclick: function () {
              st.guess = 'yard'; st.shown = false;
              speak({ vi: 'Con đoán chạy ở sân trường dễ ngã hơn. Bấm Xem thử nhé.', en: 'You guessed the playground. Now tap Show.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Ở sân trường', en: 'In the playground' })),
          h('button', {
            type: 'button', 'data-action': 'show',
            style: 'min-height:56px;padding:10px 20px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid #15803d;background:#dcfce7;color:#14532d',
            onclick: function () {
              if (!st.guess) {
                speak({ vi: 'Con chọn một ô đoán trước khi bấm Xem thử nhé.', en: 'Pick a guess before tapping Show.' });
              } else {
                st.shown = true;
                ctx.done('predict-stairs');
                speak({ vi: 'Cầu thang có nhiều bậc dốc nên chạy rất dễ trượt ngã. Chơi chạy nhảy ở sân trường rộng nhé.', en: 'Stairs have steep steps so running there causes falls. Run and play in the open playground.' });
              }
              render();
            }
          }, KL.ui.bi({ vi: 'Xem thử', en: 'Show' }))
        );
        rootDiv.appendChild(guessRow);
      }

      rootDiv.appendChild(h('p', { 'class': 'msg', 'aria-live': 'polite', style: 'font-size:18px;font-weight:600;min-height:28px;margin:6px 0 0' }, KL.ui.bi(st.msg)));
      el.appendChild(rootDiv);
      var back = keep && el.querySelector && el.querySelector(keep);
      if (back) back.focus();
    }

    render();
  }

  mount.model = { PLACES: PLACES, NEEDS: NEEDS, where: where };
  mount.art = {
    person: person,
    book: bookArt,
    board: boardArt,
    nurse: nurseArt,
    yard: yardArt,
    stairs: stairsArt,
    bin: binArt
  };
  KL.registerWidget('s1-school/map', mount);
})(typeof window !== 'undefined' ? window : globalThis);

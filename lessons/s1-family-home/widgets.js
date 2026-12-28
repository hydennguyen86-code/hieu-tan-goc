/* [Gemini] s1-family-home/tidy · Cất đồ đúng chỗ và an toàn trong nhà (lớp 1).
 * Học sinh chọn một đồ vật trên khay rồi chọn phòng/chỗ cất phù hợp (bếp, phòng ngủ, chỗ rửa mặt, góc học tập)
 * hoặc chọn "Gọi người lớn" với đồ sắc/nóng. Có mục "Đoán trước" về việc cất kéo gọn hay lung tung.
 * Thuần JS, không mạng, nút >= 56px, hỗ trợ bàn phím, mỗi lần chạm đều gọi KL.speak.say.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  var ITEMS = ['bowl', 'pillow', 'toothbrush', 'notebook', 'crayon', 'towel', 'knife'];
  var PLACES = ['kitchen', 'bedroom', 'wash', 'study', 'adult'];

  var PLACE_MAP = {
    bowl: 'kitchen',
    pillow: 'bedroom',
    toothbrush: 'wash',
    notebook: 'study',
    crayon: 'study',
    towel: 'wash',
    knife: 'adult'
  };

  function place(item) {
    return PLACE_MAP[item] || null;
  }

  function safe(item) {
    if (!PLACE_MAP[item]) return false;
    return item !== 'knife';
  }

  /* ---------- Reusable SVG art (human figures with hair/eyes/limbs + clear household items) ---------- */
  function person(x, y, s, opts) {
    var o = opts || {};
    var sc = s || 1;
    var shirt = o.shirt || '#3b82f6';
    var hair = o.hair || '#1e293b';
    var skin = '#fcd9b6', line = '#9a3412';
    var hairSvg = o.bun
      ? '<circle cx="0" cy="-42" r="9" fill="' + hair + '"/><path d="M-16,-24 Q0,-44 16,-24 Q8,-32 -16,-24 Z" fill="' + hair + '"/>'
      : '<path d="M-16,-24 Q0,-44 16,-24 Q8,-31 -16,-24 Z" fill="' + hair + '"/>';
    return '<g class="obj-person" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="-22" r="15" fill="' + skin + '" stroke="' + line + '" stroke-width="2.2"/>' +
      hairSvg +
      '<circle cx="-5" cy="-22" r="2" fill="#0f172a"/><circle cx="5" cy="-22" r="2" fill="#0f172a"/>' +
      '<path d="M-4,-15 Q0,-11 4,-15" fill="none" stroke="' + line + '" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="-14" y="-5" width="28" height="30" rx="9" fill="' + shirt + '" stroke="#1e293b" stroke-width="2"/>' +
      '<line x1="-14" y1="2" x2="-24" y2="16" stroke="' + skin + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<line x1="14" y1="2" x2="24" y2="16" stroke="' + skin + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<line x1="-6" y1="25" x2="-6" y2="42" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="6" y1="25" x2="6" y2="42" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
      '</g>';
  }

  function bowlArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-bowl" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-26,-6 Q0,34 26,-6 Z" fill="#ffffff" stroke="#2563eb" stroke-width="3"/>' +
      '<ellipse cx="0" cy="-6" rx="26" ry="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
      '<line x1="-12" y1="18" x2="12" y2="18" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';
  }

  function pillowArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-pillow" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-28" y="-16" width="56" height="32" rx="12" fill="#fde68a" stroke="#b45309" stroke-width="3"/>' +
      '<path d="M-16,-6 Q0,-12 16,-6 M-16,6 Q0,12 16,6" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/>' +
      '</g>';
  }

  function brushArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-brush" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-28" y="-4" width="46" height="9" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2"/>' +
      '<rect x="10" y="-14" width="16" height="10" rx="2" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>' +
      '<line x1="14" y1="-14" x2="14" y2="-4" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<line x1="18" y1="-14" x2="18" y2="-4" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<line x1="22" y1="-14" x2="22" y2="-4" stroke="#94a3b8" stroke-width="1.5"/>' +
      '</g>';
  }

  function notebookArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-notebook" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-20" y="-24" width="40" height="48" rx="5" fill="#86efac" stroke="#15803d" stroke-width="2.8"/>' +
      '<line x1="-12" y1="-24" x2="-12" y2="24" stroke="#15803d" stroke-width="2.5"/>' +
      '<rect x="-6" y="-12" width="20" height="12" rx="2" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>' +
      '</g>';
  }

  function crayonArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-crayon" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-18" y="-16" width="12" height="36" rx="2" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
      '<polygon points="-18,-16 -12,-28 -6,-16" fill="#fca5a5" stroke="#991b1b" stroke-width="1.8"/>' +
      '<rect x="-2" y="-16" width="12" height="36" rx="2" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>' +
      '<polygon points="-2,-16 4,-28 10,-16" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.8"/>' +
      '<rect x="14" y="-16" width="12" height="36" rx="2" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
      '<polygon points="14,-16 20,-28 26,-16" fill="#fef08a" stroke="#a16207" stroke-width="1.8"/>' +
      '</g>';
  }

  function towelArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-towel" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-24" y="-16" width="48" height="34" rx="7" fill="#fbcfe8" stroke="#be185d" stroke-width="2.8"/>' +
      '<line x1="-24" y1="6" x2="24" y2="6" stroke="#be185d" stroke-width="2.5"/>' +
      '<line x1="-18" y1="-4" x2="18" y2="-4" stroke="#f472b6" stroke-width="2.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function knifeArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-knife" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-28,2 L8,-10 L28,-10 Q24,8 8,8 L-28,8 Z" fill="#cbd5e1" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="-32" y="-2" width="18" height="12" rx="4" fill="#92400e" stroke="#451a03" stroke-width="2"/>' +
      '</g>';
  }

  function hotPotArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-pot" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-26" y="-4" width="52" height="30" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="2.8"/>' +
      '<path d="M-30,-4 H30" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="-8" y="-12" width="16" height="8" rx="3" fill="#475569"/>' +
      '<path d="M-12,-18 q-5,-8 0,-16 M0,-20 q-5,-8 0,-16 M12,-18 q-5,-8 0,-16" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';
  }

  function socketArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-socket" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-24" y="-24" width="48" height="48" rx="8" fill="#ffffff" stroke="#334155" stroke-width="3"/>' +
      '<circle cx="-9" cy="-4" r="4.5" fill="#0f172a"/>' +
      '<circle cx="9" cy="-4" r="4.5" fill="#0f172a"/>' +
      '<rect x="-3" y="8" width="6" height="9" rx="2" fill="#475569"/>' +
      '</g>';
  }

  function slippersArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-slippers" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="-14" cy="0" rx="11" ry="22" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<path d="M-24,-6 Q-14,-14 -4,-6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="14" cy="0" rx="11" ry="22" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<path d="M4,-6 Q14,-14 24,-6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>' +
      '</g>';
  }

  function scissorsArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-scissors" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<line x1="-6" y1="4" x2="26" y2="-16" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="-6" y1="-4" x2="26" y2="16" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="-18" cy="-12" r="10" fill="none" stroke="#2563eb" stroke-width="4"/>' +
      '<circle cx="-18" cy="12" r="10" fill="none" stroke="#2563eb" stroke-width="4"/>' +
      '</g>';
  }

  var ITEM_META = {
    bowl: { vi: 'Bát cơm', en: 'Rice bowl', hintVi: 'Bát dùng khi ăn và rửa ở bếp.', hintEn: 'Bowls are used and kept in the kitchen.', draw: bowlArt },
    pillow: { vi: 'Cái gối', en: 'Pillow', hintVi: 'Gối dùng để kê đầu khi đi ngủ.', hintEn: 'A pillow is for sleeping in the bedroom.', draw: pillowArt },
    toothbrush: { vi: 'Bàn chải', en: 'Toothbrush', hintVi: 'Bàn chải dùng đánh răng ở chỗ rửa mặt.', hintEn: 'A toothbrush stays in the wash area.', draw: brushArt },
    notebook: { vi: 'Quyển vở', en: 'Notebook', hintVi: 'Quyển vở dùng để học ở góc học tập.', hintEn: 'Notebooks belong at the study corner.', draw: notebookArt },
    crayon: { vi: 'Bút màu', en: 'Crayons', hintVi: 'Bút màu dùng vẽ và học ở góc học tập.', hintEn: 'Crayons belong at the study corner.', draw: crayonArt },
    towel: { vi: 'Khăn mặt', en: 'Face towel', hintVi: 'Khăn mặt dùng lau mặt ở chỗ rửa mặt.', hintEn: 'A face towel belongs in the wash area.', draw: towelArt },
    knife: { vi: 'Con dao', en: 'Knife', hintVi: 'Con dao rất sắc. Bé không tự cầm mà gọi người lớn.', hintEn: 'A knife is sharp. Do not hold it; call a grown-up.', draw: knifeArt }
  };

  var PLACE_META = {
    kitchen: { vi: 'Bếp', en: 'Kitchen', col: '#f59e0b' },
    bedroom: { vi: 'Phòng ngủ', en: 'Bedroom', col: '#8b5cf6' },
    wash: { vi: 'Chỗ rửa mặt', en: 'Wash area', col: '#0284c7' },
    study: { vi: 'Góc học tập', en: 'Study desk', col: '#16a34a' },
    adult: { vi: 'Gọi người lớn', en: 'Call grown-up', col: '#dc2626' }
  };

  function mount(el, ctx) {
    // KL.ui.h nhận các phần con trong một mảng ở tham số thứ ba
    function h(spec, attrs) { return KL.ui.h(spec, attrs, Array.prototype.slice.call(arguments, 2)); }
    var st = {
      tab: 'tidy',
      selected: 'bowl',
      placed: {},
      guess: null,
      shown: false,
      msg: {
        vi: 'Con chạm một đồ vật ở trên, rồi chạm chỗ cất phù hợp nhé.',
        en: 'Tap an item above, then tap the right place for it.'
      }
    };

    function speak(m) {
      st.msg = m;
      if (KL.speak && KL.speak.say) KL.speak.say(m);
    }

    function countSafePlaced() {
      var n = 0;
      ITEMS.forEach(function (id) { if (safe(id) && st.placed[id]) n++; });
      return n;
    }

    function nextUnplaced() {
      for (var i = 0; i < ITEMS.length; i++) {
        if (!st.placed[ITEMS[i]]) return ITEMS[i];
      }
      return ITEMS[0];
    }

    function stageSvg() {
      if (st.tab === 'predict') {
        var inner = '';
        if (!st.shown) {
          inner += '<rect x="20" y="24" width="360" height="122" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>';
          inner += scissorsArt(104, 86, 1.35);
          inner += T(258, 68, 'Cất lung tung', 'Left anywhere', { size: 24, weight: 800, fill: '#1e293b' });
          inner += T(258, 116, 'Tìm nhanh hay lâu?', 'Quick or slow?', { size: 22, weight: 700, fill: '#2563eb' });
        } else {
          inner += '<rect x="14" y="18" width="180" height="134" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>';
          inner += scissorsArt(66, 62, 0.85) + crayonArt(136, 66, 0.7);
          inner += T(104, 120, 'Lung tung: lâu', 'Messy: slow', { size: 22, weight: 800, fill: '#b91c1c' });
          inner += '<rect x="206" y="18" width="180" height="134" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>';
          inner += '<rect x="250" y="34" width="92" height="54" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2.5"/>';
          inner += scissorsArt(296, 60, 0.85);
          inner += T(296, 120, 'Gọn: nhanh', 'Tidy: quick', { size: 22, weight: 800, fill: '#15803d' });
        }
        return '<svg viewBox="0 0 400 172" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="172" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
      }
      var cur = ITEM_META[st.selected];
      var s = '<rect x="16" y="16" width="368" height="138" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
      s += cur.draw(112, 86, 1.55);
      s += T(266, 66, cur.vi, cur.en, { size: 28, weight: 800, fill: '#1e293b' });
      s += T(266, 120, st.placed[st.selected] ? 'Đã cất gọn' : 'Cất vào đâu?', st.placed[st.selected] ? 'Put away' : 'Where does it go?', { size: 22, weight: 700, fill: st.placed[st.selected] ? '#15803d' : '#2563eb' });
      return '<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="170" rx="14" fill="#f8fafc"/>' + s + '</svg>';
    }

    function render() {
      // giữ chỗ đang chọn khi dùng bàn phím
      var at = root.document && root.document.activeElement, keep = null;
      if (at && el.contains && el.contains(at)) ['data-tab', 'data-item', 'data-place', 'data-guess', 'data-action'].forEach(function (k) { if (at.getAttribute(k)) keep = '[' + k + '="' + at.getAttribute(k) + '"]'; });
      el.innerHTML = '';
      var rootDiv = h('div', { 'class': 'kl-w-home' });

      var tabs = h('div', { 'class': 'kl-tabs', style: 'display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap' },
        h('button', {
          type: 'button', 'data-tab': 'tidy',
          style: 'min-height:56px;padding:10px 16px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.tab === 'tidy' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.tab === 'tidy' ? '#dbeafe' : '#ffffff'),
          onclick: function () {
            st.tab = 'tidy';
            speak({ vi: 'Chạm một đồ vật rồi chạm chỗ cất phù hợp nhé.', en: 'Tap an item, then tap where it belongs.' });
            render();
          }
        }, KL.ui.bi({ vi: 'Cất đồ gọn', en: 'Tidy up' })),
        h('button', {
          type: 'button', 'data-tab': 'predict',
          style: 'min-height:56px;padding:10px 16px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.tab === 'predict' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.tab === 'predict' ? '#dbeafe' : '#ffffff'),
          onclick: function () {
            st.tab = 'predict';
            speak({ vi: 'Cất kéo lung tung thì lần sau tìm nhanh hay lâu? Con đoán trước nhé.', en: 'If scissors are left anywhere, is finding them quick or slow? Guess first.' });
            render();
          }
        }, KL.ui.bi({ vi: 'Đoán trước', en: 'Predict' }))
      );
      rootDiv.appendChild(tabs);

      var figWrap = h('div', { 'class': 'kl-stage', style: 'margin-bottom:10px' });
      figWrap.innerHTML = stageSvg();
      rootDiv.appendChild(figWrap);

      if (st.tab === 'tidy') {
        var tray = h('div', { 'class': 'kl-tray', style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px' });
        ITEMS.forEach(function (id) {
          var meta = ITEM_META[id];
          var isSel = st.selected === id;
          var isDone = !!st.placed[id];
          tray.appendChild(h('button', {
            type: 'button', 'data-item': id,
            style: 'min-height:56px;min-width:86px;padding:8px 12px;font-size:16px;font-weight:700;border-radius:12px;border:2px solid ' + (isSel ? '#2563eb' : isDone ? '#16a34a' : '#cbd5e1') + ';background:' + (isSel ? '#eff6ff' : isDone ? '#f0fdf4' : '#ffffff'),
            onclick: function () {
              st.selected = id;
              speak({ vi: 'Con chọn ' + meta.vi.toLowerCase() + '. Cất vào đâu nhé?', en: 'You picked ' + meta.en.toLowerCase() + '. Where does it go?' });
              render();
            }
          }, KL.ui.bi({ vi: meta.vi, en: meta.en })));
        });
        rootDiv.appendChild(tray);

        var placesRow = h('div', { 'class': 'kl-places', style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px' });
        PLACES.forEach(function (pid) {
          var pmeta = PLACE_META[pid];
          placesRow.appendChild(h('button', {
            type: 'button', 'data-place': pid,
            style: 'min-height:56px;min-width:110px;padding:10px 14px;font-size:17px;font-weight:700;border-radius:12px;border:2px solid ' + pmeta.col + ';background:#ffffff;color:#0f172a',
            onclick: function () {
              var curId = st.selected;
              var meta = ITEM_META[curId];
              if (place(curId) === pid) {
                st.placed[curId] = true;
                if (!safe(curId)) {
                  ctx.done('call-adult');
                  speak({ vi: 'Đúng rồi. Con dao sắc nên con gọi người lớn cất giúp.', en: 'Right. The knife is sharp, so call a grown-up to put it away.' });
                } else {
                  if (countSafePlaced() >= 2) ctx.done('tidy-two');
                  speak({ vi: 'Đúng rồi. Con đã cất ' + meta.vi.toLowerCase() + ' vào ' + pmeta.vi.toLowerCase() + '.', en: 'Right. You put the ' + meta.en.toLowerCase() + ' in the ' + pmeta.en.toLowerCase() + '.' });
                }
                st.selected = nextUnplaced();
              } else {
                speak({ vi: 'Chưa hợp chỗ. ' + meta.hintVi, en: 'Not the best spot. ' + meta.hintEn });
              }
              render();
            }
          }, KL.ui.bi({ vi: pmeta.vi, en: pmeta.en })));
        });
        rootDiv.appendChild(placesRow);
      } else {
        var guessRow = h('div', { 'class': 'kl-guess', style: 'display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px' },
          h('button', {
            type: 'button', 'data-guess': 'fast',
            style: 'min-height:56px;padding:10px 18px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.guess === 'fast' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.guess === 'fast' ? '#dbeafe' : '#ffffff'),
            onclick: function () {
              st.guess = 'fast'; st.shown = false;
              speak({ vi: 'Con đoán tìm nhanh. Bây giờ bấm Xem thử nhé.', en: 'You guessed quick. Now tap Show.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Tìm nhanh', en: 'Quick to find' })),
          h('button', {
            type: 'button', 'data-guess': 'slow',
            style: 'min-height:56px;padding:10px 18px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid ' + (st.guess === 'slow' ? '#2563eb' : '#cbd5e1') + ';background:' + (st.guess === 'slow' ? '#dbeafe' : '#ffffff'),
            onclick: function () {
              st.guess = 'slow'; st.shown = false;
              speak({ vi: 'Con đoán tìm lâu. Bây giờ bấm Xem thử nhé.', en: 'You guessed slow. Now tap Show.' });
              render();
            }
          }, KL.ui.bi({ vi: 'Tìm lâu', en: 'Slow to find' })),
          h('button', {
            type: 'button', 'data-action': 'show',
            style: 'min-height:56px;padding:10px 20px;font-size:18px;font-weight:700;border-radius:12px;border:2px solid #15803d;background:#dcfce7;color:#14532d',
            onclick: function () {
              if (!st.guess) {
                speak({ vi: 'Con chọn một ô đoán trước khi bấm Xem thử nhé.', en: 'Pick a guess before tapping Show.' });
              } else {
                st.shown = true;
                ctx.done('predict-find');
                speak({ vi: 'Để lung tung thì tìm lâu. Cất về đúng chỗ thì lần sau tìm thấy ngay.', en: 'Left anywhere, it takes a long time to find. Put back in its place, you find it quickly.' });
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

  mount.model = { ITEMS: ITEMS, PLACES: PLACES, place: place, safe: safe };
  mount.art = {
    person: person,
    bowl: bowlArt,
    pillow: pillowArt,
    brush: brushArt,
    notebook: notebookArt,
    crayon: crayonArt,
    towel: towelArt,
    knife: knifeArt,
    hotPot: hotPotArt,
    socket: socketArt,
    slippers: slippersArt,
    scissors: scissorsArt
  };
  KL.registerWidget('s1-family-home/tidy', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Interactive lab for p8-kettle-click:
 *   Game 1 — Does the kettle click off sooner or later? (6 cases, [0, 2, 2, 1, 1, 0])
 *   Game 2 — What does this clue say? (6 cases, [1, 0, 0, 2, 2, 1])
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    SLATE = '#64748b', LINE = '#334155', ORANGE = '#f97316', STEAM = '#38bdf8',
    WATER = '#bae6fd', AMBER = '#f59e0b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function rect(x, y, w, h0, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* Cross-section kettle: body on LEFT with water, spout top-left, handle on RIGHT,
   * steam vent top-right above water, steam tube down inside handle, two-layer disc at bottom OUTSIDE water. */
  function kettle(x, y, opts) {
    opts = opts || {};
    var s = rect(x, y, 168, 124, '#f8fafc', LINE, 1.5, 8);
    var bx = x + 22, by = y + 20, bw = 82, bh = 88;
    /* spout on top-left */
    s += path('M' + bx + ',' + (by + 8) + ' L' + (bx - 12) + ',' + (by + 4) + ' L' + bx + ',' + (by + 20), LINE, 2);
    /* kettle body */
    s += rect(bx, by, bw, bh, '#ffffff', LINE, 2, 6);
    /* lid */
    s += rect(bx - 2, by - 5, bw + 4, 8, '#cbd5e1', LINE, 1.6, 3);
    /* water inside body */
    var wh = opts.half ? 30 : 52;
    s += rect(bx + 2, by + bh - wh - 10, bw - 4, wh, WATER, null);
    /* heating element at bottom */
    s += path('M' + (bx + 10) + ',' + (by + bh - 6) + ' H' + (bx + bw - 10), RED, 3);
    /* handle + steam tube on RIGHT */
    var hx = bx + bw, tubeH = opts.longTube ? 84 : (opts.nearVent ? 32 : 62);
    s += path('M' + hx + ',' + (by + 12) + ' H' + (hx + 34) + ' V' + (by + 12 + tubeH) + ' H' + hx, LINE, 2);
    /* steam vent hole above water */
    s += rect(hx - 2, by + 14, 6, 8, STEAM, BLUE, 1);
    /* steam tube inside handle */
    s += path('M' + (hx + 16) + ',' + (by + 18) + ' V' + (by + 10 + tubeH - 10), STEAM, 3, ' stroke-dasharray="4 3"');
    /* two-layer disc at bottom of tube, OUTSIDE water */
    var dy = by + 10 + tubeH - 6;
    var discW = opts.thin ? 2.2 : 3.4;
    if (opts.snapped) {
      s += path('M' + (hx + 6) + ',' + (dy + 3) + ' Q' + (hx + 16) + ',' + (dy - 5) + ' ' + (hx + 26) + ',' + (dy + 3), ORANGE, discW);
      s += path('M' + (hx + 6) + ',' + (dy + 6) + ' Q' + (hx + 16) + ',' + (dy - 2) + ' ' + (hx + 26) + ',' + (dy + 6), SLATE, discW);
    } else {
      s += path('M' + (hx + 6) + ',' + (dy - 2) + ' Q' + (hx + 16) + ',' + (dy + 6) + ' ' + (hx + 26) + ',' + (dy - 2), ORANGE, discW);
      s += path('M' + (hx + 6) + ',' + (dy + 1) + ' Q' + (hx + 16) + ',' + (dy + 9) + ' ' + (hx + 26) + ',' + (dy + 1), SLATE, discW);
    }
    /* flower sticker */
    if (opts.flower) {
      s += '<circle cx="' + (bx + 42) + '" cy="' + (by + 42) + '" r="7" fill="#f472b6" stroke="' + INK + '" stroke-width="1"/>';
      s += '<circle cx="' + (bx + 42) + '" cy="' + (by + 42) + '" r="2.5" fill="#fde047"/>';
    }
    /* cord colour */
    if (opts.whiteCord) {
      s += path('M' + (hx + 24) + ',' + (by + bh) + ' Q' + (hx + 40) + ',' + (by + bh + 6) + ' ' + (hx + 42) + ',' + (by + bh - 10), '#e2e8f0', 4);
      s += path('M' + (hx + 24) + ',' + (by + bh) + ' Q' + (hx + 40) + ',' + (by + bh + 6) + ' ' + (hx + 42) + ',' + (by + bh - 10), LINE, 1);
    }
    /* higher threshold mark */
    if (opts.highTemp) {
      s += '<circle cx="' + (hx + 36) + '" cy="' + dy + '" r="5" fill="' + RED + '"/>';
    }
    /* light on/off indicator */
    if (opts.lightOff) {
      s += '<circle cx="' + (hx + 28) + '" cy="' + (by + bh - 12) + '" r="5" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="1.3"/>';
    }
    return s;
  }

  var G1_OPTS = [
    q('Tắt sớm hơn', 'Clicks off sooner'),
    q('Gần như vẫn thế', 'About the same'),
    q('Tắt trễ hơn', 'Clicks off later')
  ];
  var G1_BADGE = [
    q('sớm hơn', 'sooner'),
    q('vẫn thế', 'same'),
    q('trễ hơn', 'later')
  ];
  var G1_COL = [GREEN, BLUE, RED];

  function g1Draw(opts, after, ans) {
    var s = kettle(16, 16, {}) + kettle(216, 16, opts);
    s += lab(100, 164, 'ấm mẫu', 'sample', SLATE, 22);
    if (!after) {
      s += lab(300, 164, 'đổi 1 thứ: ?', '1 change: ?', RED, 22);
    } else {
      s += '<g class="found">' +
        '<g class="badge" data-ans="' + ans + '">' +
        lab(300, 164, G1_BADGE[ans].vi, G1_BADGE[ans].en, G1_COL[ans], 22) +
        '</g></g>';
    }
    return s;
  }

  function g2Draw(opts, labelVi, labelEn, after, ans) {
    var s = kettle(116, 14, opts);
    if (!after) {
      s += lab(200, 168, labelVi, labelEn, INK, 22);
    } else {
      s += '<g class="found">' +
        same(200, 168, 'ABC'[ans], GREEN, 24) +
        '</g>';
    }
    return s;
  }

  var GAMES = [
    {
      name: q('Ấm tắt sớm hơn hay trễ hơn?', 'Does the kettle click off sooner or later?'),
      task: 'p8at-t1',
      cases: [
        {
          id: 'near-vent',
          label: q('Đĩa gần khe hơn', 'Disc nearer vent'),
          prompt: q('Giả sử đĩa hai lớp được đặt gần khe hơi hơn. Tính từ lúc sôi, ấm tắt thế nào?', 'Suppose the two-layer disc sits closer to the steam vent. After boiling, when does it click off?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Hơi nước đi quãng ngắn hơn tới đĩa nên đĩa nóng nhanh và bật sớm hơn.', 'Steam travels a shorter path to the disc, heating it faster so it clicks sooner.'),
          draw: function (after) { return g1Draw({ nearVent: true, snapped: after }, after, 0); }
        },
        {
          id: 'long-tube',
          label: q('Ống hơi dài gấp 3', 'Tube 3x longer'),
          prompt: q('Giả sử ống dẫn hơi trong tay cầm dài gấp ba. Tính từ lúc sôi, ấm tắt thế nào?', 'Suppose the steam tube in the handle is three times longer. After boiling, when does it click off?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Hơi đi xa hơn và nguội bớt dọc đường nên đĩa nóng chậm, ấm tắt trễ hơn.', 'Steam travels farther and cools on the way, so the disc heats slower and clicks later.'),
          draw: function (after) { return g1Draw({ longTube: true, snapped: after }, after, 2); }
        },
        {
          id: 'higher-temp',
          label: q('Đĩa cần nóng hơn', 'Hotter disc'),
          prompt: q('Giả sử lắp loại đĩa cần nhiệt độ cao hơn mới chịu bật. Tính từ lúc sôi, ấm tắt thế nào?', 'Suppose the disc needs a higher temperature to snap. After boiling, when does it click off?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Đĩa phải nhận thêm hơi nóng lâu hơn mới đạt mức bật nên ấm tắt trễ hơn.', 'The disc needs more steam heating to reach its snap point, so it clicks off later.'),
          draw: function (after) { return g1Draw({ highTemp: true, snapped: after }, after, 2); }
        },
        {
          id: 'flower-sticker',
          label: q('Dán bông hoa', 'Flower sticker'),
          prompt: q('Giả sử dán thêm một hình bông hoa nhỏ ngoài thân ấm. Tính từ lúc sôi, ấm tắt thế nào?', 'Suppose a small flower sticker is placed on the outside. After boiling, when does it click off?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Hình dán bên ngoài không đổi đường hơi hay đĩa hai lớp nên thời gian tắt gần như vẫn thế.', 'An outside sticker changes neither the steam path nor the disc, so click timing stays the same.'),
          draw: function (after) { return g1Draw({ flower: true, snapped: after }, after, 1); }
        },
        {
          id: 'white-cord',
          label: q('Đổi màu dây cắm', 'White power cord'),
          prompt: q('Giả sử đổi dây cắm màu đen sang dây màu trắng cùng loại. Tính từ lúc sôi, ấm tắt thế nào?', 'Suppose the black cord is swapped for an identical white cord. After boiling, when does it click off?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Màu vỏ dây điện không ảnh hưởng hơi nước hay đĩa hai lớp nên ấm tắt gần như vẫn thế.', 'Cord colour does not affect steam or the metal disc, so shutoff timing stays about the same.'),
          draw: function (after) { return g1Draw({ whiteCord: true, snapped: after }, after, 1); }
        },
        {
          id: 'thin-disc',
          label: q('Đĩa mỏng hơn', 'Thinner disc'),
          prompt: q('Giả sử đĩa hai lớp mỏng hơn nên nóng lên nhanh hơn. Tính từ lúc sôi, ấm tắt thế nào?', 'Suppose the two-layer disc is thinner and heats up faster. After boiling, when does it click off?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Đĩa mỏng nhận nhiệt và nóng lên nhanh hơn nên bật sớm hơn sau khi nước sôi.', 'A thinner disc warms up faster in the steam, snapping sooner after boiling starts.'),
          draw: function (after) { return g1Draw({ thin: true, snapped: after }, after, 0); }
        }
      ]
    },
    {
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      task: 'p8at-t2',
      cases: [
        {
          id: 'warm-60',
          label: q('Nước 60 °C', 'Water at 60 °C'),
          prompt: q('Nước mới ấm 60 °C, có vài làn hơi mỏng bốc lên mà ấm chưa tắt. Dấu này nói gì?', 'Water is only 60 °C with thin wisps of steam and the kettle stays on. What does this clue show?'),
          opts: [
            q('A. Cần gạt bị kẹt cứng trong tay cầm', 'A. The switch lever is jammed tight'),
            q('B. Hơi còn ít, chưa đủ làm đĩa nóng tới mức bật', 'B. Too little steam to heat the disc enough'),
            q('C. Dây nung ở đáy ấm đã bị đứt mạch', 'C. The bottom heating wire has broken')
          ],
          answer: 1,
          why: q('Vài làn hơi mỏng khi nước 60 °C chưa đủ làm nóng đĩa hai lớp tới mức bật.', 'Thin wisps at 60 °C cannot warm the two-layer disc enough to make it snap.'),
          draw: function (after) { return g2Draw({}, '60 °C: chưa tắt', '60 °C: still on', after, 1); }
        },
        {
          id: 'sharp-click',
          label: q('Tiếng "tạch" gọn', 'Sharp click'),
          prompt: q('Ấm kêu "tạch" một tiếng gọn chứ không kêu rè rè từ từ. Dấu này nói gì?', 'The kettle makes one sharp click rather than a slow rattle. What does this clue show?'),
          opts: [
            q('A. Đĩa khum sẵn nên bật nhanh sang phía ngược lại', 'A. The curved disc snaps fast the other way'),
            q('B. Bọt nước sôi vỡ làm nứt đáy ấm kim loại', 'B. Boiling bubbles crack the metal base'),
            q('C. Có đồng hồ nhỏ bên trong gõ chuông báo giờ', 'C. A tiny clock inside chimes on time')
          ],
          answer: 0,
          why: q('Đĩa được làm hơi khum sẵn nên khi đủ nóng nó bật nhanh cái "tạch" sang phía kia.', 'Pre-curved like a jar lid, the disc snaps swiftly to the opposite side when hot.'),
          draw: function (after) { return g2Draw({ snapped: true }, 'kêu tạch một cái', 'one sharp click', after, 0); }
        },
        {
          id: 'lamp-off',
          label: q('Đèn tắt theo cần', 'Lamp goes out'),
          prompt: q('Đèn báo trên ấm tắt đúng lúc cần gạt nảy lên. Dấu này nói gì?', 'The indicator lamp goes out right when the lever pops up. What does this clue show?'),
          opts: [
            q('A. Hai tiếp điểm vừa tách nhau, mạch điện hở', 'A. The contacts parted, opening the circuit'),
            q('B. Bóng đèn báo bị cháy đúng lúc nước vừa sôi', 'B. The indicator bulb burned out at boiling'),
            q('C. Ổ điện trên tường nhà tự ngắt nguồn chung', 'C. The wall socket cut off house power')
          ],
          answer: 0,
          why: q('Cần gạt nảy lên kéo hai tiếp điểm rời nhau làm mạch điện hở, dòng điện ngừng ngay.', 'The popping lever separates the contacts, opening the circuit so current stops.'),
          draw: function (after) { return g2Draw({ snapped: true, lightOff: true }, 'cần nảy, đèn tắt', 'lever pops, lamp off', after, 0); }
        },
        {
          id: 'disc-curve',
          label: q('Đĩa cong ngược', 'Disc flips curve'),
          prompt: q('Đĩa tháo rời khi nguội khum một phía, hơ hơi nóng lại khum sang phía kia. Dấu này nói gì?', 'A loose disc curves one way when cool and flips the other way in hot steam. What does this show?'),
          opts: [
            q('A. Hơi nước nặng đè bẹp đĩa xuống phía dưới', 'A. Heavy steam pushes the disc flat down'),
            q('B. Nam châm ẩn trong ống hơi hút đĩa lật lại', 'B. A hidden magnet pulls the disc over'),
            q('C. Hai lớp kim loại nở vì nhiệt khác nhau nên đĩa cong', 'C. Two metal layers expand differently when heated')
          ],
          answer: 2,
          why: q('Hai lớp kim loại dán chặt nở vì nhiệt khác nhau khiến đĩa cong bật sang phía ngược lại.', 'Bonded metal layers expand by different amounts when heated, flipping the disc.'),
          draw: function (after) { return g2Draw({ snapped: true }, 'nguội / nóng: đảo cong', 'cool / hot: flips', after, 2); }
        },
        {
          id: 'half-or-full',
          label: q('Nửa bình hay đầy', 'Half or full'),
          prompt: q('Đun nửa bình hay đầy bình, ấm đều tự tắt ngay khi nước sôi. Dấu này nói gì?', 'Whether half full or full, the kettle clicks off right when water boils. What does this show?'),
          opts: [
            q('A. Ấm đếm sẵn đúng ba phút rồi mới tắt điện', 'A. The kettle runs a fixed three-minute timer'),
            q('B. Đĩa kim loại nhúng trong nước đo mực nước đầy', 'B. The metal disc sits in water to measure depth'),
            q('C. Ấm không hẹn giờ mà chờ hơi nước sôi tràn tới đĩa', 'C. No timer: it waits for boiling steam at the disc')
          ],
          answer: 2,
          why: q('Ấm không hẹn giờ sẵn; dù ít hay nhiều nước, hễ sôi sinh nhiều hơi là đĩa nóng và bật.', 'With no timer, it waits until boiling makes enough steam to heat and snap the disc.'),
          draw: function (after) { return g2Draw({ half: true, snapped: true }, 'nửa hay đầy đều tắt', 'half or full: clicks', after, 2); }
        },
        {
          id: 'cool-tick',
          label: q('Tiếng tách lúc nguội', 'Faint cool tick'),
          prompt: q('Một lúc sau khi ấm nguội bớt, nghe một tiếng tách rất nhỏ trong tay cầm. Dấu này nói gì?', 'A little while after the kettle cools, a faint tick sounds in the handle. What does this show?'),
          opts: [
            q('A. Nước trong ấm lại bắt đầu sôi thêm lần nữa', 'A. The water has started boiling all over again'),
            q('B. Đĩa hai lớp nguội đi nên bật trở về dáng cong cũ', 'B. The cooling disc snapped back to its old curve'),
            q('C. Dây cắm điện bên ngoài đang tự co ngắn lại', 'C. The outer power cord is shrinking back')
          ],
          answer: 1,
          why: q('Khi nguội, hai lớp kim loại co lại nên đĩa bật nhẹ trở về dáng khum ban đầu.', 'As it cools, both metal layers shrink back and the disc ticks into its resting curve.'),
          draw: function (after) { return g2Draw({}, 'nguội: tiếng tách nhỏ', 'cool: faint tick', after, 1); }
        }
      ]
    }
  ];

  var NEED = 4;

  function marks(state) {
    var out = {};
    GAMES.forEach(function (g) {
      g.cases.forEach(function (c) {
        out[c.id] = state.ok[c.id] ? 'ok' : (state.lock[c.id] ? 'lock' : '');
      });
    });
    return out;
  }

  function mount(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var mode = 0, ci = 0;
    var ok = {}, lock = {}, shown = {}, doneSent = {};

    var modeRow = h('div', { className: 'kl-row', 'data-role': 'mode' });
    var caseRow = h('div', { className: 'kl-row', 'data-role': 'case' });
    var picBox = h('div', { className: 'kl-pic', 'data-role': 'picture' });
    var promptEl = h('p', { className: 'kl-prompt' });
    var pickRow = h('div', { className: 'kl-row', 'data-role': 'pick' });
    var msgEl = h('div', { className: 'kl-msg', 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', className: 'kl-btn', 'data-value': String(i) }, bi(g.name));
      b.addEventListener('click', function () { mode = i; ci = 0; render(); });
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', className: 'kl-btn', 'data-value': String(i) });
      b.addEventListener('click', function () { ci = i; render(); });
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', className: 'kl-btn', 'data-value': String(i) });
      b.addEventListener('click', function () { onPick(i); });
      pickRow.appendChild(b);
      return b;
    });

    ui.clear(container);
    container.appendChild(modeRow);
    container.appendChild(caseRow);
    container.appendChild(picBox);
    container.appendChild(promptEl);
    container.appendChild(pickRow);
    container.appendChild(msgEl);

    var lastNote = null;

    function countOk(g) {
      return g.cases.filter(function (c) { return ok[c.id]; }).length;
    }

    function unlockOthers(g, keepId) {
      var unlocked = [];
      g.cases.forEach(function (c) {
        if (c.id !== keepId && lock[c.id]) {
          delete lock[c.id];
          delete shown[c.id];
          unlocked.push(c.label.vi);
        }
      });
      return unlocked;
    }

    function onPick(p) {
      var g = GAMES[mode], c = g.cases[ci], id = c.id;
      if (shown[id]) {
        lastNote = q(
          'Ca này đã hiện kết quả rồi; con sang ca khác trước nhé.',
          'This case already showed its result; try another case first.'
        );
        render();
        return;
      }
      shown[id] = true;
      var right = (p === c.answer);
      if (right) {
        ok[id] = true;
        delete lock[id];
        var reopened = unlockOthers(g, id);
        var n = countOk(g);
        if (n >= NEED && !doneSent[g.task]) {
          doneSent[g.task] = true;
          ctx.done(g.task);
        }
        var extraVi = reopened.length ? ' (Ca cũ đã mở lại.)' : '';
        var extraEn = reopened.length ? ' (Earlier locked cases reopened.)' : '';
        lastNote = q(
          c.why.vi + ' (' + n + '/' + NEED + ' ca đúng ngay lần đầu.)' + extraVi,
          c.why.en + ' (' + n + '/' + NEED + ' right on the first guess.)' + extraEn
        );
      } else {
        lock[id] = true;
        var allLocked = g.cases.every(function (x) { return ok[x.id] || lock[x.id]; });
        if (allLocked) {
          g.cases.forEach(function (x) {
            if (lock[x.id]) { delete lock[x.id]; delete shown[x.id]; }
          });
          lastNote = q(
            'Chưa khớp. ' + c.why.vi + ' Các ca chưa đạt đã mở lại, con bấm thử lại nhé.',
            'Not quite. ' + c.why.en + ' Locked cases have reopened; try again.'
          );
        } else {
          lastNote = q(
            'Chưa khớp. ' + c.why.vi + ' Ca này tạm khoá; sang ca khác rồi quay lại.',
            'Not quite. ' + c.why.en + ' This case is paused; try another case then come back.'
          );
        }
      }
      render();
    }

    function render() {
      var g = GAMES[mode], c = g.cases[ci];
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        var cc = g.cases[i];
        ui.clear(b);
        b.appendChild(bi(cc.label));
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        b.setAttribute('data-mark', ok[cc.id] ? 'ok' : (lock[cc.id] ? 'lock' : ''));
      });
      pickBtns.forEach(function (b, i) {
        ui.clear(b);
        b.appendChild(bi(c.opts[i]));
      });
      ui.clear(promptEl);
      promptEl.appendChild(bi(c.prompt));
      ui.clear(picBox);
      var svgStr = S.card(c.draw(!!shown[c.id]), 214);
      picBox.innerHTML = svgStr;
      ui.clear(msgEl);
      if (lastNote && shown[c.id]) {
        msgEl.appendChild(bi(lastNote));
      } else if (lastNote && /đã mở lại, con bấm/i.test(lastNote.vi)) {
        msgEl.appendChild(bi(lastNote));
      } else {
        msgEl.appendChild(bi(q(
          'Đoán trước rồi chọn một nút bên dưới để xem kết quả (' + countOk(g) + '/' + NEED + ').',
          'Make your guess below to see the result (' + countOk(g) + '/' + NEED + ').'
        )));
      }
    }

    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('p8-kettle-click/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

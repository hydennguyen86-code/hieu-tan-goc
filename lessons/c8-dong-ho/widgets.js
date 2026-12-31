/* Interactive lab for c8-dong-ho:
 *   Game 1 — Does the yellow patch fade faster or slower? (6 cases, [1, 2, 2, 0, 0, 1])
 *   Game 2 — What does this clue say? (6 cases, [0, 1, 1, 2, 2, 0])
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    SLATE = '#64748b', LINE = '#334155', CRIMSON = '#b91c1c', YELLOW = '#eab308',
    PALE_Y = '#fef08a', IVORY = '#fefce8', AMBER = '#f59e0b';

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

  /* Simple Dong Ho folk print: vertical ivory sheet, sparkles, flat red/yellow/black rooster shape */
  function folkPrint(x, y, opts) {
    opts = opts || {};
    var s = rect(x, y, 168, 126, '#f8fafc', LINE, 1.5, 8);
    var px = x + 44, py = y + 18, pw = 80, ph = 94;
    if (opts.boxed) {
      s += rect(px - 8, py - 4, pw + 16, ph + 10, '#d6b28d', '#78350f', 2, 4);
      s += path('M' + (px - 8) + ',' + (py + 22) + ' H' + (px + pw + 8), '#78350f', 1.6);
      return s;
    }
    /* hanging cord */
    var cordCol = opts.newCord ? RED : SLATE;
    s += path('M' + (px + 18) + ',' + py + ' L' + (px + pw / 2) + ',' + (py - 12) + ' L' + (px + pw - 18) + ',' + py, cordCol, 2);
    /* sheet */
    s += rect(px, py, pw, ph, opts.back ? '#f1f5f9' : IVORY, LINE, 1.8, 3);
    if (opts.back) {
      s += path('M' + (px + 16) + ',' + (py + 44) + ' H' + (px + pw - 16) + ' M' + (px + 16) + ',' + (py + 56) + ' H' + (px + pw - 24), SLATE, 2.2);
      return s;
    }
    /* scallop-shell sparkles */
    s += '<circle cx="' + (px + 12) + '" cy="' + (py + 14) + '" r="1.8" fill="' + AMBER + '"/>';
    s += '<circle cx="' + (px + pw - 12) + '" cy="' + (py + 18) + '" r="1.8" fill="' + AMBER + '"/>';
    s += '<circle cx="' + (px + 16) + '" cy="' + (py + ph - 14) + '" r="1.8" fill="' + AMBER + '"/>';
    /* rooster body (yellow) + comb/tail (crimson) + black outline */
    var yCol = opts.faded ? PALE_Y : YELLOW;
    s += '<ellipse cx="' + (px + 40) + '" cy="' + (py + 56) + '" rx="22" ry="16" fill="' + yCol + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + (px + 54) + '" cy="' + (py + 38) + '" r="9" fill="' + yCol + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + (px + 54) + '" cy="' + (py + 28) + '" r="4" fill="' + CRIMSON + '"/>';
    s += path('M' + (px + 18) + ',' + (py + 52) + ' Q' + (px + 8) + ',' + (py + 36) + ' ' + (px + 16) + ',' + (py + 28), CRIMSON, 4);
    s += path('M' + (px + 34) + ',' + (py + 72) + ' V' + (py + 84) + ' M' + (px + 46) + ',' + (py + 72) + ' V' + (py + 84), INK, 2);
    /* light rays */
    if (opts.sun || opts.bright) {
      var lc = opts.sun ? AMBER : '#facc15';
      s += '<circle cx="' + (x + 20) + '" cy="' + (y + 22) + '" r="9" fill="' + lc + '"/>';
      s += S.arrow(x + 28, y + 30, px + 14, py + 28, lc, 2.4);
      s += S.arrow(x + 24, y + 38, px + 14, py + 48, lc, 2.4);
    } else if (opts.dim) {
      s += '<circle cx="' + (x + 20) + '" cy="' + (y + 22) + '" r="6" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="1.4"/>';
    }
    if (opts.frameEdge) {
      s += rect(px, py, 14, ph, '#fde047', null);
      s += rect(px + 14, py, pw - 14, ph, '#fef9c3', null);
      s += rect(px, py, pw, ph, 'none', LINE, 1.8, 3);
    }
    return s;
  }

  function clueScene(kind) {
    var s = rect(108, 14, 184, 126, '#f8fafc', LINE, 1.5, 8);
    if (kind === 'sparkle') {
      s += rect(148, 28, 104, 96, IVORY, LINE, 1.8, 4);
      [[168, 48], [212, 42], [186, 74], [228, 86], [166, 102], [204, 106]].forEach(function (pt) {
        s += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="3.2" fill="' + AMBER + '"/>';
      });
    } else if (kind === 'settle') {
      s += rect(166, 30, 68, 96, '#e0f2fe', BLUE, 2, 4);
      s += rect(168, 108, 64, 16, CRIMSON, null);
    } else if (kind === 'dissolve') {
      s += rect(166, 30, 68, 96, '#fef08a', AMBER, 2, 4);
    } else if (kind === 'burn') {
      s += path('M140,86 Q156,56 172,86', '#16a34a', 4);
      s += S.arrow(182, 78, 212, 78, LINE, 2.8);
      s += '<circle cx="236" cy="82" r="10" fill="' + INK + '"/><circle cx="252" cy="88" r="7" fill="' + INK + '"/>';
    } else if (kind === 'grind') {
      s += path('M136,92 Q154,50 172,92 Z', IVORY, 2);
      s += '<path d="M136,92 Q154,50 172,92 Z" fill="' + IVORY + '" stroke="' + LINE + '" stroke-width="1.8"/>';
      s += S.arrow(182, 78, 212, 78, LINE, 2.8);
      [[230, 86], [242, 82], [254, 88], [238, 94], [248, 94]].forEach(function (pt) {
        s += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="3" fill="' + IVORY + '" stroke="' + LINE + '" stroke-width="1"/>';
      });
    } else if (kind === 'frame') {
      return folkPrint(116, 14, { frameEdge: true });
    }
    return s;
  }

  var G1_OPTS = [
    q('Phai nhanh hơn', 'Fades faster'),
    q('Gần như vẫn thế', 'About the same'),
    q('Phai chậm hơn', 'Fades slower')
  ];
  var G1_BADGE = [
    q('nhanh hơn', 'faster'),
    q('vẫn thế', 'same'),
    q('chậm hơn', 'slower')
  ];
  var G1_COL = [RED, BLUE, GREEN];

  function g1Draw(opts, after, ans) {
    var s = folkPrint(16, 16, {}) + folkPrint(216, 16, opts);
    s += lab(100, 168, 'tranh mẫu', 'sample', SLATE, 22);
    if (!after) {
      s += lab(300, 168, 'đổi 1 thứ: ?', '1 change: ?', RED, 22);
    } else {
      s += '<g class="found">' +
        '<g class="badge" data-ans="' + ans + '">' +
        lab(300, 168, G1_BADGE[ans].vi, G1_BADGE[ans].en, G1_COL[ans], 22) +
        '</g></g>';
    }
    return s;
  }

  function g2Draw(kind, labelVi, labelEn, after, ans) {
    var s = clueScene(kind);
    if (!after) {
      s += lab(200, 172, labelVi, labelEn, INK, 22);
    } else {
      s += '<g class="found">' +
        same(200, 172, 'ABC'[ans], GREEN, 24) +
        '</g>';
    }
    return s;
  }

  var GAMES = [
    {
      name: q('Mảng vàng phai nhanh hơn hay chậm hơn?', 'Does the yellow patch fade faster or slower?'),
      task: 'c8dh-t1',
      cases: [
        {
          id: 'swap-cord',
          label: q('Đổi dây treo', 'Swap cord'),
          prompt: q('Giả sử đổi sợi dây treo tranh sang sợi dây màu khác. Mảng vàng hoa hoè phai thế nào?', 'Suppose you swap the hanging cord for a different colour. How does the yellow patch fade?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Dây treo không đổi ánh sáng hay không khí chạm mặt tranh nên tốc độ phai gần như vẫn thế.', 'The hanging cord changes neither light nor air on the print, so fading stays about the same.'),
          draw: function (after) { return g1Draw({ newCord: true }, after, 1); }
        },
        {
          id: 'in-box',
          label: q('Cất hộp kín', 'In closed box'),
          prompt: q('Giả sử cất bức tranh vào trong một hộp giấy kín. Mảng vàng hoa hoè phai thế nào?', 'Suppose the print is stored inside a closed paper box. How does the yellow patch fade?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Trong hộp kín không có ánh sáng chiếu vào nên chất màu vàng đổi màu chậm hơn hẳn.', 'With no light reaching the print inside a closed box, the yellow colour fades much slower.'),
          draw: function (after) { return g1Draw({ boxed: true }, after, 2); }
        },
        {
          id: 'short-light',
          label: q('Bật đèn 2 giờ', 'Lamp 2 h/day'),
          prompt: q('Giả sử mỗi ngày chỉ bật đèn 2 giờ thay vì 10 giờ. Mảng vàng hoa hoè phai thế nào?', 'Suppose the room lamp is on 2 hours a day instead of 10. How does the yellow patch fade?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Tổng lượng năng lượng ánh sáng chiếu lên mặt tranh mỗi ngày ít đi nên màu phai chậm hơn.', 'Less total light energy hits the print each day, so the yellow colour fades slower.'),
          draw: function (after) { return g1Draw({ dim: true }, after, 2); }
        },
        {
          id: 'direct-sun',
          label: q('Ra nắng thẳng', 'Direct sun'),
          prompt: q('Giả sử dời bức tranh ra chỗ nắng chiếu thẳng vào mặt tranh. Mảng vàng phai thế nào?', 'Suppose the print is moved into direct sunlight. How does the yellow patch fade?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Ánh nắng trực tiếp mang rất nhiều năng lượng nên làm mảng vàng phai nhanh hơn hẳn.', 'Direct sunlight carries much more light energy, making the yellow patch fade faster.'),
          draw: function (after) { return g1Draw({ sun: true, faded: after }, after, 0); }
        },
        {
          id: 'bright-4x',
          label: q('Đèn sáng gấp 4', '4x brighter lamp'),
          prompt: q('Giả sử tăng độ sáng của đèn chiếu lên tranh gấp 4 lần. Mảng vàng phai thế nào?', 'Suppose the lamp shining on the print is made 4 times brighter. How does the yellow fade?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Ánh sáng mạnh gấp bốn lần truyền nhiều năng lượng hơn nên màu vàng biến đổi nhanh hơn.', 'Four times stronger light delivers more energy, so the yellow colour changes faster.'),
          draw: function (after) { return g1Draw({ bright: true, faded: after }, after, 0); }
        },
        {
          id: 'pencil-back',
          label: q('Ghi tên mặt sau', 'Write on back'),
          prompt: q('Giả sử viết thêm tên bức tranh ở mặt sau bằng bút chì. Mảng vàng phai thế nào?', 'Suppose you write the print title on the back in pencil. How does the yellow patch fade?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Nét bút chì ở mặt sau không làm đổi ánh sáng chiếu mặt trước nên tốc độ phai vẫn thế.', 'Pencil marks on the back do not change light on the front, so fading stays the same.'),
          draw: function (after) { return g1Draw({ back: true }, after, 1); }
        }
      ]
    },
    {
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      task: 'c8dh-t2',
      cases: [
        {
          id: 'sparkle',
          label: q('Đốm sáng nhỏ', 'Tiny sparkles'),
          prompt: q('Nghiêng tờ giấy dưới đèn thấy nhiều đốm sáng nhỏ li ti lấp lánh. Dấu này nói gì?', 'Tilting the sheet under a lamp shows tiny bright glints. What does this clue say?'),
          opts: [
            q('A. Mảnh vỏ điệp dẹt, bóng đang hắt ánh sáng', 'A. Flat shiny scallop-shell flakes reflect light'),
            q('B. Tờ giấy bị ướt nước mưa nên mặt giấy loang', 'B. The sheet is wet from rain and glistening'),
            q('C. Người thợ rắc vụn nhựa kim tuyến lên giấy', 'C. Plastic glitter dust was sprinkled on top')
          ],
          answer: 0,
          why: q('Các mảnh vỏ điệp nghiền mịn vẫn dẹt và bóng nên hắt ánh sáng tạo độ óng ánh.', 'Ground scallop-shell flakes stay flat and glossy, reflecting light as tiny sparkles.'),
          draw: function (after) { return g2Draw('sparkle', 'nghiêng giấy: óng ánh', 'tilt sheet: sparkles', after, 0); }
        },
        {
          id: 'settle',
          label: q('Bột son chìm', 'Red powder sinks'),
          prompt: q('Khuấy bột sỏi son vào nước rồi để yên, một lúc bột chìm hết xuống đáy. Dấu này nói gì?', 'Stir red stone powder into water and let it sit; it settles at the bottom. What does this show?'),
          opts: [
            q('A. Bột sỏi son vừa tạo ra chất mới trong nước', 'A. The stone powder formed a new substance'),
            q('B. Bột sỏi son là chất không tan trong nước', 'B. The red stone powder is insoluble in water'),
            q('C. Nước đã bay hơi hết làm bột lộ ra ở đáy', 'C. The water all evaporated leaving the dust')
          ],
          answer: 1,
          why: q('Bột không hoà lẫn thành dung dịch trong mà lắng xuống đáy, chứng tỏ chất này không tan.', 'Instead of forming a clear solution it settles out, showing the powder is insoluble.'),
          draw: function (after) { return g2Draw('settle', 'khuấy nước: chìm đáy', 'in water: settles', after, 1); }
        },
        {
          id: 'dissolve',
          label: q('Nước hoa hoè', 'Flower infusion'),
          prompt: q('Đun nụ hoa hoè trong nước nóng, được nước vàng trong, để yên không lắng. Dấu này nói gì?', 'Steeping pagoda buds in hot water yields clear yellow liquid that does not settle. What does this show?'),
          opts: [
            q('A. Hạt bột hoa hoè quá nhẹ nên nổi mãi trên mặt', 'A. Powder grains are too light to sink down'),
            q('B. Chất màu từ nụ hoa hoè đã tan vào trong nước', 'B. The colour from the buds dissolved in water'),
            q('C. Nước nóng biến thành một chất rắn màu vàng', 'C. Hot water turned into a solid yellow lump')
          ],
          answer: 1,
          why: q('Nước vàng trong và để yên không lắng cho thấy chất màu từ hoa hoè đã tan trong nước nóng.', 'Clear yellow liquid that does not settle shows the flower colour dissolved in hot water.'),
          draw: function (after) { return g2Draw('dissolve', 'vàng trong, không lắng', 'clear yellow, no grit', after, 1); }
        },
        {
          id: 'burn-leaf',
          label: q('Đốt lá thành than', 'Burnt leaf'),
          prompt: q('Lá tre vàng đem đốt thành vụn đen xốp, không trở lại thành lá được nữa. Dấu này nói gì?', 'Dry bamboo leaves burn into black crumbly bits that cannot turn back into leaves. What does this show?'),
          opts: [
            q('A. Lá tre chỉ bị vỡ nhỏ hơn, chất vẫn như cũ', 'A. The leaf only broke smaller, same substance'),
            q('B. Lá tre vừa bị nhuộm lớp mực đen từ bên ngoài', 'B. The leaf was coated with outside black ink'),
            q('C. Đã xảy ra biến đổi hoá học tạo ra chất mới', 'C. A chemical change created a new substance')
          ],
          answer: 2,
          why: q('Đốt lá tre tạo thành than (carbon), là chất mới nên thuộc biến đổi hoá học.', 'Burning bamboo leaves forms charcoal (carbon), a new substance from a chemical change.'),
          draw: function (after) { return g2Draw('burn', 'đốt thành vụn đen', 'burnt to black ash', after, 2); }
        },
        {
          id: 'grind-shell',
          label: q('Nghiền vỏ điệp', 'Ground shell'),
          prompt: q('Vỏ điệp đem nghiền thành bột mịn vẫn màu trắng và vẫn óng ánh như vỏ cũ. Dấu này nói gì?', 'Scallop shells ground into fine powder stay white and lustrous like the whole shell. What does this show?'),
          opts: [
            q('A. Vỏ điệp đã biến thành một chất hoá học mới', 'A. The shell turned into a new chemical'),
            q('B. Bột vỏ điệp đã tan hết vào không khí xung quanh', 'B. The shell powder dissolved into the air'),
            q('C. Vỏ chỉ nhỏ đi, chất cấu tạo vẫn là chất cũ', 'C. It only got smaller; the substance is unchanged')
          ],
          answer: 2,
          why: q('Nghiền nhỏ vỏ điệp chỉ đổi kích thước hạt, vẫn là calcium carbonate: biến đổi vật lí.', 'Grinding only shrinks particle size; it remains calcium carbonate, a physical change.'),
          draw: function (after) { return g2Draw('grind', 'nghiền mịn: vẫn trắng', 'ground: still white', after, 2); }
        },
        {
          id: 'frame-edge',
          label: q('Dưới mép khung', 'Under frame edge'),
          prompt: q('Gỡ khung ra, dải giấy bị mép khung che vẫn đậm màu hơn hẳn phần để hở. Dấu này nói gì?', 'Removing the frame shows paper hidden under the rim is deeper in colour than the open part. What does this show?'),
          opts: [
            q('A. Ánh sáng chiếu lâu ngày đã làm phần hở đổi màu', 'A. Light over time changed the exposed area'),
            q('B. Mép khung gỗ đã tiết thêm màu thấm vào tờ giấy', 'B. The wooden rim leaked fresh dye into paper'),
            q('C. Phần hở bị gió thổi bay mất lớp bột ở mặt trên', 'C. Indoor breeze blew away the top coat')
          ],
          answer: 0,
          why: q('Phần bị mép khung che ít nhận ánh sáng hơn nên giữ màu cũ, còn phần hở bị ánh sáng làm đổi màu.', 'Paper shielded under the rim got little light and kept its colour, while light changed the open part.'),
          draw: function (after) { return g2Draw('frame', 'mép khung đậm hơn', 'under rim is darker', after, 0); }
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
  KL.registerWidget('c8-dong-ho/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

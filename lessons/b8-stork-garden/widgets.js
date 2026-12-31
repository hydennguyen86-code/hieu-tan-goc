/* Widget: b8-stork-garden/lab — Hai trò đoán trước về vườn cò và bụi tre. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, NEED = 4;
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d',
    LINE = '#334155', BAMBOO = '#22c55e', BAMBOO_DARK = '#166534',
    YELLOW = '#ca8a04', SOIL = '#92400e', WATER = '#38bdf8', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|kg|g|mg|%|con|tổ|ô|hạt|câu|năm|tháng)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|kg|g|mg|%|birds?|nests?|cells?|beans?|sentences?|years?|months?)(?![a-z²])/g, '$1\u00a0$2');
  }
  function bi(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }

  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* Simple white egret perched */
  function egret(x, y) {
    return path('M' + x + ',' + (y + 5) + ' V' + (y + 12) + ' M' + (x + 4) + ',' + (y + 5) + ' V' + (y + 12), INK, 1.2) +
      '<ellipse cx="' + (x + 2) + '" cy="' + (y + 2) + '" rx="7" ry="4" fill="#ffffff" stroke="' + INK + '" stroke-width="1.2"/>' +
      path('M' + (x + 7) + ',' + y + ' Q' + (x + 11) + ',' + (y - 6) + ' ' + (x + 8) + ',' + (y - 10), '#ffffff', 3) +
      path('M' + (x + 7) + ',' + y + ' Q' + (x + 11) + ',' + (y - 6) + ' ' + (x + 8) + ',' + (y - 10), INK, 1.1) +
      path('M' + (x + 9) + ',' + (y - 10) + ' L' + (x + 15) + ',' + (y - 9), AMBER, 1.8);
  }

  /* Bamboo clump with soil, roots, optional nests, birds, white specks, rain, sign, tower */
  function bambooScene(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, '#f8fafc', LINE, 1.5, 8);
    var gy = y + h - 24;
    /* soil & canal */
    s += rect(x + 1, gy, w - 2, 23, '#d6b28d', null);
    if (opts.canal) s += rect(x + w - 34, gy, 33, 18, WATER, BLUE, 1, 2);
    var cx = x + Math.round(w * 0.48);
    /* roots under soil */
    s += path('M' + cx + ',' + gy + ' L' + (cx - 14) + ',' + (gy + 16) + ' M' + cx + ',' + gy + ' L' + (cx + 14) + ',' + (gy + 16), SOIL, 1.6);
    /* bamboo stalks with nodes */
    var leafCol = opts.weak ? YELLOW : BAMBOO;
    var stalkCol = opts.weak ? '#a3a332' : BAMBOO_DARK;
    [-16, 0, 16].forEach(function (dx) {
      var sx = cx + dx, topY = y + 34;
      s += path('M' + sx + ',' + gy + ' V' + topY, stalkCol, 3.6);
      s += path('M' + (sx - 2) + ',' + (gy - 22) + ' H' + (sx + 2) + ' M' + (sx - 2) + ',' + (gy - 46) + ' H' + (sx + 2), '#ffffff', 1.2);
      /* pointed leaves */
      if (!opts.bareTop) {
        s += path('M' + sx + ',' + (topY + 12) + ' L' + (sx - 14) + ',' + (topY + 6) + ' L' + (sx - 4) + ',' + (topY + 16), leafCol, 2.6);
        s += path('M' + sx + ',' + (topY + 20) + ' L' + (sx + 14) + ',' + (topY + 14) + ' L' + (sx + 4) + ',' + (topY + 24), leafCol, 2.6);
      }
    });
    /* nests */
    var nNest = opts.nests !== undefined ? opts.nests : 2;
    if (nNest >= 1) s += path('M' + (cx - 22) + ',' + (y + 48) + ' Q' + (cx - 14) + ',' + (y + 54) + ' ' + (cx - 6) + ',' + (y + 48), SOIL, 3);
    if (nNest >= 2) s += path('M' + (cx + 6) + ',' + (y + 44) + ' Q' + (cx + 14) + ',' + (y + 50) + ' ' + (cx + 22) + ',' + (y + 44), SOIL, 3);
    if (nNest >= 3) s += path('M' + (cx - 8) + ',' + (y + 38) + ' Q' + cx + ',' + (y + 44) + ' ' + (cx + 8) + ',' + (y + 38), SOIL, 3);
    /* birds */
    var nBird = opts.birds !== undefined ? opts.birds : 2;
    if (nBird >= 1) s += egret(cx - 22, y + 32);
    if (nBird >= 2) s += egret(cx + 8, y + 28);
    if (nBird >= 3) s += egret(cx - 6, y + 22);
    /* white guano specks on leaves & ground */
    if (opts.specks) {
      var sp = opts.heavySpecks ? 7 : 4;
      for (var i = 0; i < sp; i++) {
        s += dot(cx - 18 + i * 6, gy - 2, 2.1, '#ffffff', LINE, 0.7);
        s += dot(cx - 14 + (i % 4) * 9, y + 52 + Math.floor(i / 4) * 12, 2.2, '#ffffff', LINE, 0.7);
      }
    }
    if (opts.rain) {
      for (var r = 0; r < 5; r++) s += path('M' + (x + 24 + r * 28) + ',' + (y + 12) + ' L' + (x + 18 + r * 28) + ',' + (y + 26), WATER, 2);
    }
    if (opts.sign) s += rect(x + 12, gy - 26, 22, 16, opts.signCol || '#fde68a', INK, 1.3, 2) + path('M' + (x + 23) + ',' + (gy - 10) + ' V' + gy, INK, 2);
    if (opts.tower) s += rect(x + w - 34, gy - 34, 22, 18, opts.towerCol || '#93c5fd', INK, 1.3, 2) + path('M' + (x + w - 30) + ',' + (gy - 16) + ' V' + gy + ' M' + (x + w - 16) + ',' + (gy - 16) + ' V' + gy, INK, 1.8);
    if (opts.sun) s += dot(x + w - 22, y + 22, 9, AMBER, RED, 1.3);
    return s;
  }

  var GAMES = [
    {
      id: 'clump',
      task: 'b8vk-t1',
      name: bi('Bụi tre khoẻ hơn hay yếu hơn?', 'Is the bamboo clump healthier or weaker?'),
      rule: bi('Mọi ca đều giả sử, đổi đúng một thứ so với bụi tre mẫu giữa vườn có khá nhiều tổ và lá đã hơi vàng. Con đoán trước rồi xem kết quả.',
        'All cases are supposed, changing one thing from a mid-garden clump with many nests and slightly yellow leaves. Guess first.'),
      choices: [
        bi('Khoẻ hơn', 'Healthier'),
        bi('Gần như vẫn thế', 'About the same'),
        bi('Yếu hơn', 'Weaker')
      ],
      cases: [
        {
          id: 'g1-triple',
          ask: bi('Giả sử số tổ cò trên bụi tre mẫu tăng gấp ba lần trong mùa sinh sản này.',
            'Suppose the number of egret nests on the baseline clump triples this nesting season.'),
          answer: 2,
          why: bi('Cò đậu dày gấp ba làm phân phủ lá nhiều hơn, muối tan trong đất tăng mạnh và cành bị bẻ nhiều hơn nên bụi tre yếu hơn.',
            'Tripling nests adds heavier droppings on leaves, more soluble salts in soil, and more broken twigs, weakening the clump.'),
          before: function () { return bambooScene(16, 16, 172, 136, { nests: 1, birds: 1, specks: true }) + bambooScene(212, 16, 172, 136, { nests: 3, birds: 3, specks: true, heavySpecks: true }) + lab(102, 178, 'mẫu', 'baseline', INK, 22) + lab(298, 178, 'tổ gấp 3', '3x nests', RED, 22); },
          after: function () { return bambooScene(16, 16, 172, 136, { nests: 1, birds: 1, specks: true }) + bambooScene(212, 16, 172, 136, { nests: 3, birds: 3, specks: true, heavySpecks: true, weak: true }) + '<g class="found">' + lab(200, 184, 'bụi tre yếu hơn rõ', 'clump grows weaker', RED, 22) + '</g>'; }
        },
        {
          id: 'g1-half',
          ask: bi('Giả sử một nửa số cò trên bụi tre mẫu chuyển sang làm tổ ở bụi khác.',
            'Suppose half the egrets on the baseline clump move to nest in another clump.'),
          answer: 0,
          why: bi('Bớt một nửa số cò thì lượng phân rơi và muối tan giảm hẳn, lá bớt bị che nắng nên bụi tre khoẻ hơn.',
            'With half as many birds, droppings and soluble salts drop sharply and leaves get more light, so the clump gets healthier.'),
          before: function () { return bambooScene(16, 16, 172, 136, { nests: 3, birds: 3, specks: true }) + bambooScene(212, 16, 172, 136, { nests: 1, birds: 1 }) + lab(102, 178, 'đông cò', 'crowded', INK, 22) + lab(298, 178, 'bớt nửa', 'half left', BLUE, 22); },
          after: function () { return bambooScene(16, 16, 172, 136, { nests: 3, birds: 3, specks: true, weak: true }) + bambooScene(212, 16, 172, 136, { nests: 1, birds: 1 }) + '<g class="found">' + lab(200, 184, 'bụi tre khoẻ hơn', 'clump healthier', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g1-rain',
          ask: bi('Giả sử có mấy trận mưa to rửa sạch lớp trắng trên lá và nước chảy thoát hết ra mương.',
            'Suppose heavy rains wash the white coat off the leaves and drain out into the canal.'),
          answer: 0,
          why: bi('Mưa to rửa sạch phân bám giúp lá quang hợp lại tốt hơn và cuốn bớt muối tan ra mương nên tre khoẻ hơn.',
            'Heavy rain cleans leaves for better photosynthesis and flushes excess soluble salts into the canal, helping the bamboo.'),
          before: function () { return bambooScene(16, 16, 172, 136, { specks: true, heavySpecks: true }) + bambooScene(212, 16, 172, 136, { rain: true, canal: true }) + lab(102, 178, 'chưa mưa', 'dry leaves', INK, 22) + lab(298, 178, 'mưa thoát', 'rain wash', BLUE, 22); },
          after: function () { return bambooScene(16, 16, 172, 136, { specks: true, weak: true }) + bambooScene(212, 16, 172, 136, { rain: true, canal: true }) + '<g class="found">' + lab(200, 184, 'lá sạch → khoẻ hơn', 'cleaner → healthier', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g1-sign',
          ask: bi('Giả sử chủ vườn thay tấm bảng tên vườn mới ở ngoài cổng, mọi thứ quanh bụi tre giữ nguyên.',
            'Suppose the keeper replaces the garden signboard at the outer gate while everything around the clump stays the same.'),
          answer: 1,
          why: bi('Tấm bảng ngoài cổng không làm đổi số cò, lượng phân hay đất dưới bụi tre nên tre gần như vẫn thế.',
            'A new gate signboard changes neither bird numbers, droppings, nor soil under the clump, so it stays about the same.'),
          before: function () { return bambooScene(16, 16, 172, 136, { sign: true, signCol: '#fde68a' }) + bambooScene(212, 16, 172, 136, { sign: true, signCol: '#bfdbfe' }) + lab(102, 178, 'bảng cũ', 'old sign', INK, 22) + lab(298, 178, 'bảng mới', 'new sign', INK, 22); },
          after: function () { return bambooScene(16, 16, 172, 136, { sign: true, signCol: '#fde68a' }) + bambooScene(212, 16, 172, 136, { sign: true, signCol: '#bfdbfe' }) + '<g class="found">' + lab(200, 184, 'gần như vẫn thế', 'about the same', INK, 22) + '</g>'; }
        },
        {
          id: 'g1-tower',
          ask: bi('Giả sử sơn đổi màu cái chòi ngắm cò nằm ở tít góc xa ngoài vườn.',
            'Suppose the distant bird-watching hut far from the bamboo is painted a different colour.'),
          answer: 1,
          why: bi('Màu sơn cái chòi ở xa không tác động tới ánh sáng, đất hay lượng phân trên bụi tre nên tre gần như vẫn thế.',
            'Paint colour on a distant hut does not change sunlight, soil, or droppings on the clump, so it stays about the same.'),
          before: function () { return bambooScene(16, 16, 172, 136, { tower: true, towerCol: '#93c5fd' }) + bambooScene(212, 16, 172, 136, { tower: true, towerCol: '#fca5a5' }) + lab(102, 178, 'chòi xanh', 'blue hut', INK, 22) + lab(298, 178, 'chòi đỏ', 'red hut', INK, 22); },
          after: function () { return bambooScene(16, 16, 172, 136, { tower: true, towerCol: '#93c5fd' }) + bambooScene(212, 16, 172, 136, { tower: true, towerCol: '#fca5a5' }) + '<g class="found">' + lab(200, 184, 'gần như vẫn thế', 'about the same', INK, 22) + '</g>'; }
        },
        {
          id: 'g1-dry',
          ask: bi('Giả sử cả tháng trời nắng không mưa, lớp phân trắng phủ kín mặt lá bụi tre.',
            'Suppose a whole sunny month passes without rain and white droppings coat the bamboo leaves thickly.'),
          answer: 2,
          why: bi('Không có mưa rửa, lớp trắng che ánh sáng làm lá quang hợp kém và muối tích tụ quanh gốc nên bụi tre yếu hơn.',
            'Without rain to wash it away, the white coat blocks light for photosynthesis and salts build up, weakening the clump.'),
          before: function () { return bambooScene(16, 16, 172, 136, { specks: true }) + bambooScene(212, 16, 172, 136, { sun: true, specks: true, heavySpecks: true }) + lab(102, 178, 'lấm tấm', 'light coat', INK, 22) + lab(298, 178, 'phủ kín', 'thick coat', RED, 22); },
          after: function () { return bambooScene(16, 16, 172, 136, { specks: true }) + bambooScene(212, 16, 172, 136, { sun: true, specks: true, heavySpecks: true, weak: true }) + '<g class="found">' + lab(200, 184, 'che nắng → yếu hơn', 'shaded → weaker', RED, 22) + '</g>'; }
        }
      ]
    },
    {
      id: 'clues',
      task: 'b8vk-t2',
      name: bi('Dấu này nói gì?', 'What does this clue say?'),
      rule: bi('Đọc từng dấu hiệu quan sát trong vườn cò rồi chọn một trong ba ý A, B, C.',
        'Read each observation from the egret garden, then pick Option A, B, or C.'),
      choices: [bi('Ý A', 'Option A'), bi('Ý B', 'Option B'), bi('Ý C', 'Option C')],
      cases: [
        {
          id: 'g2-specks',
          ask: bi('Sáng sớm lá và đất dưới bụi tre lấm tấm trắng. A: Đêm qua cò ngủ đông ở đây · B: Tre ra hoa trắng · C: Sương đóng thành muối.',
            'At dawn, leaves and soil under the clump are speckled white. A: Egrets roosted densely overnight · B: White bamboo blooms · C: Dew turned to salt.'),
          answer: 0,
          why: bi('Đốm trắng trên lá và đất là phân cò rơi xuống suốt đêm khi đàn cò đậu ngủ dày trên ngọn tre.',
            'White specks on leaves and soil are droppings left overnight by a dense roosting flock above.'),
          before: function () { return bambooScene(18, 16, 364, 134, { specks: true, heavySpecks: true, birds: 0 }) + lab(200, 180, 'sáng sớm lấm tấm trắng?', 'white specks at dawn?', BLUE, 22); },
          after: function () { return bambooScene(18, 16, 364, 134, { specks: true, heavySpecks: true, birds: 2 }) + '<g class="found">' + lab(200, 184, 'A: đêm qua cò ngủ đông', 'A: dense roost overnight', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-nitro',
          ask: bi('Đất dưới tổ đo được nhiều nitrogen hơn hẳn đất ngoài vườn. A: Đất tự sinh nitrogen · B: Tre nhả ra đất · C: Cò mang chất dinh dưỡng từ đồng về.',
            'Soil under nests has far more nitrogen than open ground. A: Soil creates nitrogen · B: Bamboo leaks it · C: Egrets bring nutrients from fields.'),
          answer: 2,
          why: bi('Cò ăn cá, tép ngoài đồng rồi về ngủ ở vườn nên chất dinh dưỡng từ cánh đồng dồn về đất dưới tổ.',
            'Egrets feed in wide fields and roost in the garden, concentrating nutrients into the soil below nests.'),
          before: function () { return bambooScene(18, 16, 364, 134, { nests: 2, birds: 2, specks: true }) + lab(200, 180, 'đất tổ giàu nitrogen?', 'nest soil rich in N?', BLUE, 22); },
          after: function () { return bambooScene(18, 16, 364, 134, { nests: 2, birds: 2, specks: true }) + '<g class="found">' + lab(200, 184, 'C: cò mang từ đồng về', 'C: brought from fields', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-wilt',
          ask: bi('Đất dưới gốc vẫn còn ướt mà lá tre lại héo rũ. A: Tre không cần nước · B: Tre sợ trời mát · C: Rễ khó hút nước vì đất nhiều muối tan.',
            'Soil around the roots is still wet yet bamboo leaves wilt. A: Bamboo needs no water · B: Too cool · C: Excess soluble salts hinder water uptake.'),
          answer: 2,
          why: bi('Khi đất tích quá nhiều muối tan từ phân, rễ tre rất khó hút nước dù chạm vào đất vẫn thấy ướt.',
            'When droppings pack too many soluble salts into soil, roots struggle to absorb water even in wet ground.'),
          before: function () { return bambooScene(18, 16, 364, 134, { weak: true, specks: true, canal: true }) + lab(200, 180, 'đất ướt mà lá héo?', 'wet soil yet wilted?', BLUE, 22); },
          after: function () { return bambooScene(18, 16, 364, 134, { weak: true, specks: true, canal: true }) + '<g class="found">' + lab(200, 184, 'C: nhiều muối tan cản rễ', 'C: salts block uptake', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-twigs',
          ask: bi('Ngọn tre trụi que nhỏ, ngay trên chạc cành có đống que khô. A: Gió thổi rụng sạch · B: Cò bẻ que làm tổ · C: Tre tự bỏ cành.',
            'Bamboo tips are stripped of twigs while dry twigs pile in branch forks. A: Wind blew them · B: Egrets snapped twigs for nests · C: Bamboo shed them.'),
          answer: 1,
          why: bi('Cò thường bẻ que nhỏ và đạp ngọn tre để xếp tổ ngay trên chạc cành.',
            'Egrets break small twigs and trample tips to weave nests right in the branch forks.'),
          before: function () { return bambooScene(18, 16, 364, 134, { bareTop: true, nests: 3, birds: 1 }) + lab(200, 180, 'ngọn trụi, chạc có que?', 'bare tips, twig pile?', BLUE, 22); },
          after: function () { return bambooScene(18, 16, 364, 134, { bareTop: true, nests: 3, birds: 2 }) + '<g class="found">' + lab(200, 184, 'B: cò bẻ que làm tổ', 'B: twigs for nests', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-fly',
          ask: bi('Chiều nào đàn cò cũng bay thành hàng từ cánh đồng về vườn. A: Vườn nhiều cá hơn đồng · B: Cò kiếm ăn ngoài đồng, về vườn ngủ · C: Cò bay lạc đường.',
            'Every evening flocks fly in from the rice fields to the garden. A: Garden has more fish · B: Feed in fields, roost in garden · C: Flocks got lost.'),
          answer: 1,
          why: bi('Cò kiếm cá, tép, côn trùng ngoài đồng rộng ban ngày rồi tối bay về vườn tre kín gió để ngủ.',
            'Egrets forage for fish and insects in fields by day and return to sheltered bamboo to roost at night.'),
          before: function () { return bambooScene(18, 16, 364, 134, { birds: 3 }) + S.arrow(52, 42, 118, 42, BLUE, 3.2) + lab(200, 180, 'chiều bay từ đồng về?', 'fly in from fields?', BLUE, 22); },
          after: function () { return bambooScene(18, 16, 364, 134, { birds: 3 }) + S.arrow(52, 42, 118, 42, GREEN, 3.2) + '<g class="found">' + lab(200, 184, 'B: ăn đồng, về vườn ngủ', 'B: feed out, roost in', GREEN, 22) + '</g>'; }
        },
        {
          id: 'g2-shade',
          ask: bi('Mặt lá nằm dưới lớp trắng nhạt màu hơn hẳn lá sạch cạnh bên. A: Lá bị che bớt ánh sáng · B: Phân hút hết màu xanh · C: Lá sạch già hơn.',
            'Leaves under the white coat look paler than clean leaves beside them. A: Coated leaves lose sunlight · B: Droppings suck green out · C: Clean leaves are older.'),
          answer: 0,
          why: bi('Lớp phân trắng bám dày che bớt ánh sáng mặt trời chiếu xuống lá khiến lá quang hợp kém và nhạt màu.',
            'A thick white coat blocks sunlight reaching the leaf surface, reducing photosynthesis and paling the leaf.'),
          before: function () { return bambooScene(18, 16, 364, 134, { specks: true, heavySpecks: true, weak: true }) + lab(200, 180, 'lá dưới lớp trắng nhạt?', 'coated leaf paler?', BLUE, 22); },
          after: function () { return bambooScene(18, 16, 364, 134, { specks: true, heavySpecks: true, weak: true }) + '<g class="found">' + lab(200, 184, 'A: lá bị che ánh sáng', 'A: sunlight blocked', GREEN, 22) + '</g>'; }
        }
      ]
    }
  ];

  var AGAIN = bi(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = bi(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = bi(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? bi(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, biEl = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-stork-garden-w', '.b8vk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8vk .wk-seg{flex-wrap:wrap}.b8vk .wk-seg button{min-height:46px;min-width:48px}.b8vk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8vk'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(biEl(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [biEl(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 214, {
      alt: bi('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', bi('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', bi('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: bi(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', bi('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: GAMES[st.game].choices[i] };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
        var right = i === c.answer;
        st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
        if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return bi('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return bi('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(bi('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? bi('Đúng. ', 'Right. ') : bi('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      var c = now();
      clear(rule).appendChild(biEl(GAMES[st.game].rule));
      clear(say).appendChild(biEl(c.ask));
      pic.innerHTML = '<rect width="400" height="214" rx="16" fill="#f1f5f9"/>' + (st.shown[st.game] ? c.after() : c.before());
      clear(msg).appendChild(biEl(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-stork-garden/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

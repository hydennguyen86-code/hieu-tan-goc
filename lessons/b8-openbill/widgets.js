/* Widget: b8-openbill/lab — Phòng thử cò ốc ở ruộng lúa (hai trò đoán trước) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    WATER = '#bae6fd', WATER_ST = '#0284c7', MUD = '#92400e', MUD_BG = '#d6b48c',
    RICE = '#16a34a', PINK = '#ec4899', SNAIL = '#b45309', BEAK = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|con|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|storks?|snails?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }

  function field(waterH, dry) {
    var s = rect(24, 112, 352, 16, MUD_BG, MUD, 1.4, 4);
    if (!dry) {
      s += rect(24, 112 - waterH, 352, waterH, WATER, WATER_ST, 1.2, 2);
    } else {
      s += path('M60,118 L72,124 L84,116 M180,120 L194,126 L208,118 M290,118 L306,125 L318,117', MUD, 1.6);
    }
    return s;
  }

  function riceTuft(x, y, cut) {
    if (cut) {
      return path('M' + x + ',' + y + ' V' + (y - 10) + ' M' + (x + 7) + ',' + y + ' V' + (y - 9), RICE, 2.6);
    }
    return path('M' + x + ',' + y + ' Q' + (x - 4) + ',' + (y - 18) + ' ' + (x - 8) + ',' + (y - 28) +
      ' M' + x + ',' + y + ' V' + (y - 30) +
      ' M' + x + ',' + y + ' Q' + (x + 5) + ',' + (y - 18) + ' ' + (x + 9) + ',' + (y - 26), RICE, 2.2);
  }

  function snail(cx, cy, r, empty) {
    return circ(cx, cy, r, empty ? '#fef3c7' : SNAIL, MUD, 1.4) +
      circ(cx + 1, cy, r * 0.45, 'none', MUD, 1.2);
  }

  function stork(x, y, opts) {
    var o = opts || {};
    var s = path('M' + (x - 3) + ',' + y + ' V' + (y + 24) + ' M' + (x + 4) + ',' + y + ' V' + (y + 24), PINK, 2.2);
    s += '<ellipse cx="' + x + '" cy="' + (y - 8) + '" rx="13" ry="8" fill="#ffffff" stroke="' + INK + '" stroke-width="1.6"/>';
    s += path('M' + (x - 13) + ',' + (y - 6) + ' L' + (x - 20) + ',' + (y - 2) + ' L' + (x - 10) + ',' + (y - 2) + ' Z', INK, 1.4, INK);
    if (o.probe) {
      s += path('M' + (x + 9) + ',' + (y - 10) + ' Q' + (x + 17) + ',' + (y - 4) + ' ' + (x + 19) + ',' + (y + 8), '#ffffff', 4.5);
      s += path('M' + (x + 9) + ',' + (y - 10) + ' Q' + (x + 17) + ',' + (y - 4) + ' ' + (x + 19) + ',' + (y + 8), INK, 1.5);
      s += circ(x + 19, y + 9, 4.5, '#ffffff', INK, 1.4);
      s += path('M' + (x + 21) + ',' + (y + 12) + ' L' + (x + 26) + ',' + (y + 24), BEAK, 2.4);
    } else {
      s += path('M' + (x + 8) + ',' + (y - 12) + ' Q' + (x + 13) + ',' + (y - 20) + ' ' + (x + 14) + ',' + (y - 26), INK, 1.6);
      s += circ(x + 14, y - 27, 4.5, '#ffffff', INK, 1.4);
      if (o.closedBeak) {
        s += path('M' + (x + 18) + ',' + (y - 27) + ' L' + (x + 34) + ',' + (y - 26), BEAK, 2.6);
      } else {
        s += path('M' + (x + 18) + ',' + (y - 29) + ' Q' + (x + 26) + ',' + (y - 31) + ' ' + (x + 34) + ',' + (y - 27) +
          ' M' + (x + 18) + ',' + (y - 25) + ' Q' + (x + 26) + ',' + (y - 23) + ' ' + (x + 34) + ',' + (y - 27), BEAK, 1.8);
      }
    }
    return s;
  }

  function drawG1(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 372, 122, '#f8fafc', '#cbd5e1', 1.4, 10);
    if (ci === 0) {
      s += field(0, true) + riceTuft(84, 112) + riceTuft(304, 112);
    } else if (ci === 1) {
      s += field(16, false) + riceTuft(74, 108) + riceTuft(324, 108);
      [130, 175, 220, 265].forEach(function (x) { s += snail(x, 106, 5.5, false); });
    } else if (ci === 2) {
      s += field(14, false) + riceTuft(70, 108) + riceTuft(330, 108) + snail(180, 106, 5, false) + snail(240, 106, 5, false);
    } else if (ci === 3) {
      s += field(14, false) + riceTuft(290, 108) +
        path('M66,112 V62', MUD, 3) + rect(44, 42, 44, 24, '#fef08a', AMBER, 1.6, 4);
    } else if (ci === 4) {
      s += field(14, false) + riceTuft(120, 108) + riceTuft(280, 108) +
        circ(72, 54, 8, '#cbd5e1', INK, 1.4) + path('M72,62 V84 M62,72 H82', INK, 2) +
        circ(328, 54, 8, '#fde68a', INK, 1.4) + path('M328,62 V84 M318,72 H338', INK, 2);
    } else {
      s += field(52, false) + riceTuft(84, 108) + riceTuft(314, 108);
    }

    if (revealed) {
      var a = GAMES[0].cases[ci].answer;
      if (a === 0) {
        s += stork(132, 86) + stork(198, 86) + stork(264, 86);
      } else if (a === 1) {
        s += stork(170, 86) + stork(232, 86);
      } else {
        s += stork(200, ci === 5 ? 42 : 86);
      }
      var col = a === 0 ? GREEN : (a === 1 ? BLUE : RED);
      var viLbl = a === 0 ? 'cò tới đông hơn' : (a === 1 ? 'gần như vẫn thế' : 'cò tới thưa hơn');
      var enLbl = a === 0 ? 'more storks arrive' : (a === 1 ? 'nearly the same' : 'fewer storks arrive');
      s += '<g class="found">' + lab(200, 174, viLbl, enLbl, col, 22) + '</g>';
    } else {
      s += lab(200, 172, 'đông hơn, như cũ, hay thưa?', 'more, same, or fewer?', INK, 22);
    }
    return s;
  }

  function drawG2(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 372, 122, '#f8fafc', '#cbd5e1', 1.4, 10);
    if (ci === 0) {
      s += rect(24, 96, 352, 32, MUD_BG, MUD, 1.4, 4);
      [[150, 90], [174, 88], [198, 92], [220, 88], [186, 76], [208, 78]].forEach(function (p) {
        s += snail(p[0], p[1], 7, true);
      });
    } else if (ci === 1) {
      s += field(16, false) + path('M196,112 V34 M206,112 V38', RICE, 3);
      [[192, 62], [200, 60], [208, 63], [195, 70], [203, 70], [199, 78]].forEach(function (p) {
        s += circ(p[0], p[1], 4.2, PINK, '#be185d', 1);
      });
    } else if (ci === 2) {
      s += field(16, false) + riceTuft(96, 98, true) + riceTuft(154, 98, true) +
        riceTuft(218, 98, true) + riceTuft(282, 98, true);
    } else if (ci === 3) {
      s += field(16, false) + stork(186, 84, { probe: true }) + snail(244, 106, 5.5, false);
    } else if (ci === 4) {
      s += field(14, false) + stork(146, 86, {}) + stork(246, 86, { closedBeak: true });
    } else {
      s += rect(24, 106, 352, 22, '#dcfce7', GREEN, 1.4, 4) +
        path('M76,106 V68 M76,68 Q62,56 76,46 Q90,56 76,68 M116,106 V62 M116,62 Q100,48 116,38 Q132,48 116,62', GREEN, 2, '#bbf7d0') +
        circ(334, 44, 12, '#fdba74', AMBER, 1.5) +
        path('M186,54 Q198,46 210,54 M228,46 Q240,38 252,46 M266,60 Q278,52 290,60', INK, 2.2);
    }
    if (revealed) {
      var tags = [
        q('cò vừa ăn ốc ở đây', 'storks just ate snails here'),
        q('ốc bươu vàng đẻ trứng', 'apple snail laid eggs'),
        q('ốc cắn lúa đêm qua', 'snails chewed young rice'),
        q('đang dò tìm ốc bằng mỏ', 'probing for snails with bill'),
        q('đó là cò còn non', 'that stork is still young'),
        q('rừng tràm là chỗ ngủ', 'forest is roost and nests')
      ];
      s += '<g class="found">' + lab(200, 174, tags[ci].vi, tags[ci].en, GREEN, 22) + '</g>';
    } else {
      s += lab(200, 172, 'dấu này nói lên điều gì?', 'what does this clue mean?', INK, 22);
    }
    return s;
  }

  var G1_OPTS = [
    q('Đông hơn', 'More storks'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Thưa hơn', 'Fewer storks')
  ];

  var GAMES = [
    {
      id: 'flock',
      name: q('Cò tới đông hơn hay thưa hơn?', 'Do more or fewer storks arrive?'),
      rule: q('Mỗi ca giả sử đổi đúng một thứ so với thửa mẫu (nước sâu 6 cm, 2 con ốc mỗi m², có 40 con cò). Đoán đàn cò đổi ra sao.',
        'Each supposed case changes one thing from baseline (6 cm water, 2 snails per m², 40 storks). Guess how flock size changes.'),
      task: 'b8oc-t1',
      cases: [
        {
          id: 'g1c1',
          ask: q('Ca 1 (giả sử): chủ ruộng tháo hết nước cho mặt ruộng khô nứt. Số cò tới thửa này đổi ra sao?', 'Case 1 (supposed): the farmer drains all water until the soil cracks dry. How does stork count change?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Giả sử giảm còn khoảng 5 con: ruộng khô thì ốc vùi sâu xuống bùn nên cò khó tìm mồi.', 'Supposed count drops to ~5 storks: when fields dry, snails burrow into mud and storks find little food.')
        },
        {
          id: 'g1c2',
          ask: q('Ca 2 (giả sử): nước kênh tràn vào đem thêm ốc, thành 4 con mỗi m², nước vẫn sâu 6 cm. Số cò đổi ra sao?', 'Case 2 (supposed): canal water brings more snails to 4 per m², water still 6 cm deep. How does stork count change?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Giả sử tăng lên khoảng 75 con: nước nông vừa tầm lội mà ốc dày gấp đôi nên hút thêm nhiều cò.', 'Supposed count rises to ~75 storks: shallow water with twice as many snails draws a bigger flock.')
        },
        {
          id: 'g1c3',
          ask: q('Ca 3 (giả sử): thửa mẫu này mỗi sáng có người ra đuổi chim, nay không ai đuổi nữa. Số cò đổi ra sao?', 'Case 3 (supposed): this baseline field had someone chasing birds every morning, and now nobody chases them. What happens?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Giả sử tăng lên khoảng 70 con: không còn bị xua đuổi nên cò yên tâm đáp xuống kiếm ăn đông hơn.', 'Supposed count rises to ~70 storks: without being chased away, more storks land calmly to feed.')
        },
        {
          id: 'g1c4',
          ask: q('Ca 4 (giả sử): người ta thay tấm bảng tên ở đầu bờ ruộng, nước và ốc giữ nguyên. Số cò đổi ra sao?', 'Case 4 (supposed): someone replaces the small sign at the field bank while water and snails stay unchanged. What happens?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Giả sử vẫn khoảng 40 con: tấm bảng đứng yên trên bờ không làm đổi mực nước hay lượng ốc dưới ruộng.', 'Supposed count stays ~40 storks: a still sign on the bank changes neither water depth nor snail supply.')
        },
        {
          id: 'g1c5',
          ask: q('Ca 5 (giả sử): đổi người đứng trên bờ đếm nhưng đếm cùng giờ và cùng cách. Số cò đổi ra sao?', 'Case 5 (supposed): a different observer counts from the bank at the same hour using the same method. What happens?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Giả sử vẫn khoảng 40 con: thay người quan sát từ xa không làm thay đổi điều kiện kiếm ăn của đàn cò.', 'Supposed count stays ~40 storks: switching the distant counter does not change feeding conditions.')
        },
        {
          id: 'g1c6',
          ask: q('Ca 6 (giả sử): chủ ruộng bơm nước vào ruộng lên sâu 60 cm, lượng ốc giữ nguyên. Số cò đổi ra sao?', 'Case 6 (supposed): the farmer pumps water up to 60 cm deep while snail count stays the same. How does stork count change?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Giả sử giảm gần như bằng không: nước sâu 60 cm quá tầm chân lội nên cò không đứng dò ốc dưới đáy được.', 'Supposed count drops near zero: 60 cm water is far too deep for storks to wade and probe the bottom.')
        }
      ],
      draw: drawG1
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế ngoài đồng lúa rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real-world field clue carefully, then pick A, B, or C.'),
      task: 'b8oc-t2',
      cases: [
        {
          id: 'g2c1',
          ask: q('Ca 1: trên bờ ruộng có một đống vỏ ốc rỗng nhưng vẫn còn nguyên hình xoắn, không bể nát. Dấu này nói gì?', 'Case 1: on the bank lies a pile of empty snail shells that are still whole and uncrushed. What does this mean?'),
          opts: [
            q('A. Ốc tự bỏ vỏ đi tìm vỏ mới', 'A. Snails left to find new shells'),
            q('B. Cò vừa ăn ốc ở đây, bỏ vỏ lại', 'B. Storks just ate snails, leaving shells'),
            q('C. Máy cày vừa chạy nghiền qua ruộng', 'C. A tractor just crushed the shells')
          ],
          answer: 1,
          why: q('Cò ốc luồn đầu mỏ cắt lấy thịt ốc rồi thả vỏ nguyên vẹn lại, nên để lại nhiều vỏ rỗng không bể.', 'Openbills slip their bill in to pull out the meat and drop intact empty shells behind.')
        },
        {
          id: 'g2c2',
          ask: q('Ca 2: bám trên các thân lúa gần mặt nước có nhiều chùm hạt nhỏ màu hồng tươi. Dấu này nói gì?', 'Case 2: clinging to rice stems just above the water are bright pink clusters of tiny beads. What does this mean?'),
          opts: [
            q('A. Bông lúa mới trổ màu hồng', 'A. Rice flowers just bloomed pink'),
            q('B. Cò ốc làm tổ ngay trên thân lúa', 'B. Openbills built nests on stems'),
            q('C. Ốc bươu vàng đã đẻ trứng ở đó', 'C. Apple snails laid eggs there')
          ],
          answer: 2,
          why: q('Ốc bươu vàng bò lên thân lúa phía trên mặt nước để đẻ thành từng chùm trứng màu hồng dễ nhận ra.', 'Golden apple snails climb rice stems above water to lay distinctive bright pink egg clusters.')
        },
        {
          id: 'g2c3',
          ask: q('Ca 3: sáng ra thăm ruộng thấy nhiều cây lúa non bị cắt cụt ngang sát mặt nước. Dấu này nói gì?', 'Case 3: checking the field at dawn, many young rice shoots are sheared off right at water level. What does this mean?'),
          opts: [
            q('A. Đàn cò ốc vừa xuống mổ lúa', 'A. Openbill storks just ate rice'),
            q('B. Gió nhẹ làm rụng sạch lá non', 'B. A mild breeze snapped shoots'),
            q('C. Ốc đã cắn lúa non trong đêm', 'C. Snails chewed young rice overnight')
          ],
          answer: 2,
          why: q('Ốc bươu vàng hoạt động mạnh ở mặt nước và cắn ngang thân lúa non mới sạ, gây hại cho ruộng.', 'Apple snails feed actively at water level, shearing off tender newly sown rice shoots.')
        },
        {
          id: 'g2c4',
          ask: q('Ca 4: một con cò đi rất chậm, cứ cắm mỏ xuống lớp nước nông hết chỗ này tới chỗ kia. Dấu này nói gì?', 'Case 4: a stork walks slowly, dipping its bill into shallow water spot after spot. What does this mean?'),
          opts: [
            q('A. Nó đang dò tìm ốc bằng mỏ', 'A. It is probing for snails by touch'),
            q('B. Nó đang uống nước vì trời khát', 'B. It is drinking water from thirst'),
            q('C. Nó đang nhổ cỏ dại dưới bùn', 'C. It is pulling weeds from the mud')
          ],
          answer: 0,
          why: q('Cò ốc lội nước nông và dùng mỏ rà chạm dưới mặt nước để phát hiện con ốc ẩn dưới bùn mềm.', 'Openbills wade in shallow water and sweep their bill by touch to locate hidden snails.')
        },
        {
          id: 'g2c5',
          ask: q('Ca 5: nhìn kĩ trong đàn thấy một con mỏ khép kín hoàn toàn, chưa có khe hở ở giữa. Dấu này nói gì?', 'Case 5: looking closely at the flock, one bird has a fully closed bill with no gap in the middle. What does this mean?'),
          opts: [
            q('A. Đó là con cò ốc còn non', 'A. That openbill is still young'),
            q('B. Mỏ nó bị gãy nên dính liền', 'B. Its bill broke and fused shut'),
            q('C. Nó vừa ăn no nên mỏ khép lại', 'C. A full stomach closes the gap')
          ],
          answer: 0,
          why: q('Cò ốc con mới nở và còn non có hai mảnh mỏ khép thẳng; khe hở ở giữa chỉ xuất hiện khi chim lớn lên.', 'Young openbills have straight closed bills; the characteristic middle gap develops only as they mature.')
        },
        {
          id: 'g2c6',
          ask: q('Ca 6: gần chiều tối, cả đàn cò rời ruộng lúa bay cùng một hướng về phía rừng tràm. Dấu này nói gì?', 'Case 6: near dusk, the entire flock lifts off the rice field and flies together toward the melaleuca forest. What does this mean?'),
          opts: [
            q('A. Rừng tràm có nhiều lúa non hơn', 'A. The forest has more young rice'),
            q('B. Chỗ ngủ và làm tổ của đàn ở đó', 'B. Its roost and nesting trees are there'),
            q('C. Ban đêm cò chỉ sống trên mặt đất', 'C. Storks sleep flat on open mud')
          ],
          answer: 1,
          why: q('Cò ốc kiếm ăn ngoài ruộng ngập ban ngày rồi quay về ngủ đêm và làm tổ trên các ngọn cây tràm.', 'Openbills forage in flooded fields by day and return to roost and nest in melaleuca treetops.')
        }
      ],
      draw: drawG2
    }
  ];

  var NEED = 4;
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-openbill-w', '.b8oc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8oc .wk-seg{flex-wrap:wrap}.b8oc .wk-seg button{min-height:46px;min-width:48px}.b8oc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8oc'), redraw = [];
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
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 206, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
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
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = GAMES[st.game].draw(st.at[st.game], !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-openbill/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

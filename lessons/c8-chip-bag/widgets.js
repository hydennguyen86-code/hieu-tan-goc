/* Interactive lab widget for c8-chip-bag:
 * Game 1: Dầu trong khoai ôi nhanh hơn hay chậm hơn? / Does the oil turn rancid faster or slower?
 *         6 assumed sample-bag cases, rhythm-proof sequence [0, 2, 2, 1, 1, 0]
 * Game 2: Dấu này nói gì? / What does this clue say?
 *         6 real-world clues, rhythm-proof sequence [2, 0, 0, 1, 1, 2]
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, NEED = 4;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', GOLD = '#facc15', SLATE = '#64748b',
    SKY = '#e0f2fe', LINE = '#334155', SILVER = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|lít|câu|lần|giờ|tuần|tháng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|L|cases?|hours?|weeks?|months?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function pair(x, y, color) {
    return dot(x - 3.2, y, 3.6, color) + dot(x + 3.2, y, 3.6, color);
  }
  function chip(x, y, bend) {
    if (bend) {
      return '<path d="M' + r1(x - 12) + ',' + r1(y + 4) + ' Q' + r1(x) + ',' + r1(y - 8) + ' ' + r1(x + 12) + ',' + r1(y + 4) + '" fill="none" stroke="#ca8a04" stroke-width="5" stroke-linecap="round"/>';
    }
    return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="12" ry="5" fill="' + GOLD + '" stroke="#a16207" stroke-width="1.4"/>';
  }

  /* Pillow-shaped chip bag with crimped top/bottom seals, chips at bottom, gas molecules above */
  function chipBag(x, y, w, h, opts) {
    var o = opts || {};
    var fill = o.foil ? SILVER : (o.clear ? '#f8fafc' : '#e2e8f0');
    var out = '';
    if (o.flat) {
      out += rect(x + 8, y + 10, w - 16, h - 20, fill, LINE, 2, 4);
      out += path('M' + r1(x + 14) + ',' + r1(y + 24) + ' L' + r1(x + w - 14) + ',' + r1(y + h - 24), SLATE, 1.8);
    } else {
      /* top and bottom crimped seals */
      out += rect(x + 4, y, w - 8, 8, '#94a3b8', LINE, 1.4, 2);
      out += rect(x + 4, y + h - 8, w - 8, 8, '#94a3b8', LINE, 1.4, 2);
      /* pillow body */
      out += rect(x, y + 8, w, h - 16, fill, LINE, 2, 12);
    }
    /* yellow chips resting at bottom */
    out += chip(x + w * 0.34, y + h - 22, o.bend) +
      chip(x + w * 0.62, y + h - 20, o.bend) +
      chip(x + w * 0.48, y + h - 30, o.bend);
    /* gas molecules in upper half */
    if (o.nitrogenOnly) {
      out += pair(x + w * 0.28, y + 28, BLUE) + pair(x + w * 0.56, y + 24, BLUE) +
        pair(x + w * 0.72, y + 40, BLUE) + pair(x + w * 0.38, y + 44, BLUE);
    } else if (!o.noGas) {
      /* ordinary air: ~8 blue N2 to 2 red O2 */
      out += pair(x + w * 0.26, y + 26, BLUE) + pair(x + w * 0.52, y + 24, BLUE) +
        pair(x + w * 0.74, y + 32, RED) + pair(x + w * 0.36, y + 44, BLUE) +
        pair(x + w * 0.64, y + 46, BLUE);
    }
    if (o.labelColor) {
      out += rect(x + 14, y + h * 0.38, w - 28, 22, o.labelColor, LINE, 1.4, 4);
    }
    return out;
  }

  function paceBadge(ans, revealed) {
    if (!revealed) {
      return rect(90, 174, 220, 62, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 4"') +
        lab(200, 198, 'ôi ra sao?', 'how fast?', SLATE, 22);
    }
    var fills = ['#dcfce7', '#f1f5f9', '#fee2e2'];
    var strokes = [GREEN, SLATE, RED];
    var vi = ['ôi chậm hơn', 'gần như cũ', 'ôi nhanh hơn'][ans];
    var en = ['rancid slower', 'about the same', 'rancid faster'][ans];
    return rect(70, 174, 260, 62, fills[ans], strokes[ans], 2.4, 8, ' class="found"') +
      lab(200, 198, vi, en, strokes[ans], 22);
  }

  function drawG1(c, revealed) {
    var body = '';
    if (c.id === 'g1-n2') {
      body = rect(60, 24, 280, 134, SKY, SLATE, 2, 10) +
        chipBag(150, 36, 100, 110, { clear: true, nitrogenOnly: true });
    } else if (c.id === 'g1-sun') {
      body = rect(60, 24, 280, 134, '#fefce8', AMBER, 2, 10) +
        dot(100, 56, 16, GOLD, AMBER) +
        S.arrow(120, 66, 152, 82, AMBER, 4) +
        chipBag(162, 36, 100, 110, { clear: true });
    } else if (c.id === 'g1-stove') {
      body = rect(60, 24, 280, 134, '#fef2f2', RED, 2, 10) +
        rect(82, 112, 62, 26, '#334155', INK, 1.8, 4) +
        path('M98,104 Q104,90 98,78 M124,104 Q130,90 124,78', RED, 3) +
        chipBag(184, 36, 100, 110, { clear: true });
    } else if (c.id === 'g1-print') {
      body = rect(60, 24, 280, 134, '#f8fafc', SLATE, 2, 10) +
        chipBag(150, 36, 100, 110, { clear: true, labelColor: '#93c5fd' });
    } else if (c.id === 'g1-stand') {
      body = rect(60, 24, 280, 134, '#f8fafc', SLATE, 2, 10) +
        chipBag(96, 36, 86, 110, { clear: true }) +
        chipBag(202, 68, 110, 74, { clear: true });
    } else {
      body = rect(60, 24, 280, 134, '#f1f5f9', LINE, 2, 10) +
        chipBag(150, 36, 100, 110, { foil: true });
    }
    return card(body + paceBadge(c.answer, revealed), 248);
  }

  function drawG2(c, revealed) {
    var body = '';
    if (c.id === 'g2-bend') {
      body = rect(60, 24, 280, 134, SKY, SLATE, 2, 10) +
        chip(200, 96, true) +
        dot(140, 62, 4, '#38bdf8') + dot(260, 62, 4, '#38bdf8') + dot(200, 50, 4, '#38bdf8');
      if (revealed) {
        body += rect(152, 74, 96, 44, 'none', GREEN, 2.6, 8, ' class="found"');
      }
    } else if (c.id === 'g2-splint') {
      body = rect(60, 24, 280, 134, '#f8fafc', SLATE, 2, 10) +
        rect(152, 44, 96, 98, SKY, LINE, 2, 8) +
        path('M200,34 V96', '#92400e', 4) +
        pair(172, 116, BLUE) + pair(226, 116, BLUE);
      if (revealed) {
        body += dot(200, 98, 6, SLATE, INK) +
          rect(144, 38, 112, 110, 'none', GREEN, 2.6, 10, ' class="found"');
      }
    } else if (c.id === 'g2-flat') {
      body = rect(60, 24, 280, 134, '#f8fafc', SLATE, 2, 10) +
        chipBag(150, 36, 100, 110, { foil: true, flat: true, noGas: true });
      if (revealed) {
        body += S.arrow(248, 70, 290, 58, RED, 4) +
          rect(146, 34, 108, 114, 'none', GREEN, 2.6, 8, ' class="found"');
      }
    } else if (c.id === 'g2-mirror') {
      body = rect(60, 24, 280, 134, '#f1f5f9', SLATE, 2, 10) +
        rect(128, 42, 144, 98, SILVER, LINE, 2.2, 6) +
        path('M146,60 L184,122 M176,56 L214,118 M210,60 L248,122', '#ffffff', 3.5);
      if (revealed) {
        body += rect(120, 36, 160, 110, 'none', GREEN, 2.6, 8, ' class="found"');
      }
    } else if (c.id === 'g2-weight') {
      body = rect(60, 24, 280, 134, '#f8fafc', SLATE, 2, 10) +
        chipBag(96, 34, 96, 114, { foil: true, noGas: true }) +
        chipBag(218, 60, 74, 88, { foil: true, noGas: true });
      if (revealed) {
        body += rect(88, 28, 212, 126, 'none', GREEN, 2.6, 8, ' class="found"');
      }
    } else {
      body = rect(60, 24, 280, 134, '#fef2f2', RED, 2, 10) +
        chipBag(150, 36, 100, 110, { foil: true }) +
        path('M264,74 Q274,60 264,46 M280,78 Q290,64 280,50', AMBER, 3);
      if (revealed) {
        body += pair(200, 62, RED) +
          rect(144, 32, 112, 118, 'none', GREEN, 2.6, 8, ' class="found"');
      }
    }
    var tag = revealed
      ? rect(48, 174, 304, 62, '#dcfce7', GREEN, 2.2, 8) +
        lab(200, 198, c.badge.vi, c.badge.en, GREEN, 22)
      : rect(74, 174, 252, 62, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 4"') +
        lab(200, 198, 'dấu này nói gì?', 'what clue?', SLATE, 22);
    return card(body + tag, 248);
  }

  var GAMES = [
    {
      id: 'rancid',
      task: 'c8gk-t1',
      name: q('Dầu trong khoai ôi nhanh hơn hay chậm hơn?', 'Does the oil turn rancid faster or slower?'),
      picks: [
        q('Ôi chậm hơn', 'Rancid slower'),
        q('Gần như vẫn thế', 'About the same'),
        q('Ôi nhanh hơn', 'Rancid faster')
      ],
      draw: drawG1,
      cases: [
        {
          id: 'g1-n2', answer: 0,
          label: q('Thổi nitrogen', 'Flush nitrogen'),
          ask: q('Giả sử thổi khí nitrogen đẩy gần hết không khí ra khỏi túi trước khi hàn kín. Dầu ôi ra sao?',
            'Suppose nitrogen is flushed in to push out almost all air before sealing. How fast does the oil turn rancid?'),
          why: q('Đẩy gần hết oxygen ra ngoài và thay bằng nitrogen khó phản ứng làm dầu chậm ôi đi nhiều.',
            'Pushing out most oxygen and replacing it with unreactive nitrogen slows rancidity sharply.')
        },
        {
          id: 'g1-sun', answer: 2,
          label: q('Đặt cửa nắng', 'Sunny window'),
          ask: q('Giả sử đặt gói mẫu ngay cửa sổ có nắng rọi thẳng vào mỗi trưa. Dầu ôi ra sao?',
            'Suppose we place the sample bag right in a sunny window every noon. How fast does the oil turn rancid?'),
          why: q('Ánh sáng và sức nóng từ nắng rọi làm phản ứng giữa dầu và oxygen diễn ra nhanh hơn.',
            'Sunlight and warmth speed up the reaction between cooking oil and oxygen.')
        },
        {
          id: 'g1-stove', answer: 2,
          label: q('Cạnh bếp nóng', 'Near hot stove'),
          ask: q('Giả sử để gói mẫu ngay cạnh bếp nóng suốt cả ngày. Dầu ôi ra sao?',
            'Suppose we leave the sample bag right beside a hot stove all day. How fast does the oil turn rancid?'),
          why: q('Nhiệt độ cao hơn làm tăng tốc độ phản ứng hoá học nên dầu trong khoai ôi nhanh hơn.',
            'Higher temperature speeds up chemical reactions, so the oil turns rancid faster.')
        },
        {
          id: 'g1-print', answer: 1,
          label: q('Đổi hình nhãn', 'New label art'),
          ask: q('Giả sử in lại hình vẽ trên nhãn ngoài, còn chất liệu túi và khí bên trong giữ nguyên. Dầu ôi ra sao?',
            'Suppose we reprint the picture on the label while keeping bag material and gas unchanged. How fast does oil go rancid?'),
          why: q('Đổi hình in không làm đổi lượng oxygen, ánh sáng hay nhiệt độ bên trong gói nên tốc độ ôi như cũ.',
            'Changing label artwork does not alter oxygen, light or temperature inside, so rancidity stays the same.')
        },
        {
          id: 'g1-stand', answer: 1,
          label: q('Xếp đứng túi', 'Stand upright'),
          ask: q('Giả sử xếp gói đứng trên cùng cái kệ trong nhà thay vì đặt nằm ngang. Dầu ôi ra sao?',
            'Suppose we stand the bag upright on the same indoor shelf instead of laying it flat. How fast does oil go rancid?'),
          why: q('Túi đứng hay nằm trên cùng kệ vẫn có cùng khí, nhiệt độ và ánh sáng nên tốc độ ôi không đổi.',
            'Standing or flat on the same shelf keeps gas, temperature and light identical, so rancidity stays unchanged.')
        },
        {
          id: 'g1-foil', answer: 0,
          label: q('Đổi màng bạc', 'Foil layer'),
          ask: q('Giả sử đổi túi trong suốt sang túi có lớp màng bạc chắn ánh sáng. Dầu ôi ra sao?',
            'Suppose we switch from a clear bag to a foil-lined bag that blocks light. How fast does the oil turn rancid?'),
          why: q('Lớp màng bạc chặn ánh sáng chiếu vào dầu và hạn chế khí ngoài thấm vào nên dầu ôi chậm hơn.',
            'The metallic layer blocks light from reaching the oil and slows outside gas from seeping in.')
        }
      ]
    },
    {
      id: 'clues',
      task: 'c8gk-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      draw: drawG2,
      cases: [
        {
          id: 'g2-bend', answer: 2,
          label: q('Khoai uốn cong', 'Bendy chip'),
          badge: q('đã hút hơi ẩm', 'absorbed moisture'),
          ask: q('Gói mở ra để qua đêm, sáng hôm sau lát khoai uốn cong được mà không gãy rốp. Dấu này nói gì?',
            'Left open overnight, a potato chip bends instead of snapping crisp. What does this clue say?'),
          opts: [
            q('A. Lát khoai vừa tạo ra kim loại dẻo', 'A. The chip formed flexible metal'),
            q('B. Dầu trong khoai đã bay hơi hết', 'B. All oil evaporated out of the chip'),
            q('C. Khoai khô đã hút hơi nước từ không khí', 'C. Dry chips absorbed moisture from the air')
          ],
          why: q('Khoai lát rất khô nên khi tiếp xúc không khí mở sẽ hút hơi ẩm vào và trở nên mềm dai.',
            'Dry chips pull water vapour from open air, turning soft and bendy instead of crisp.')
        },
        {
          id: 'g2-splint', answer: 0,
          label: q('Que đóm tắt', 'Splint goes out'),
          badge: q('gần như không có O₂', 'almost no oxygen'),
          ask: q('Người lớn làm thí nghiệm đưa que đóm đang cháy vào bình khí lấy từ túi khoai thì lửa tắt ngay. Dấu này nói gì?',
            'In a teacher demo, a glowing splint goes out immediately inside gas from a chip bag. What does this clue say?'),
          opts: [
            q('A. Trong khí túi gần như không còn oxygen', 'A. The bag gas holds almost no oxygen'),
            q('B. Trong túi chứa đầy nước lỏng', 'B. The bag is filled with liquid water'),
            q('C. Khí trong túi giàu oxygen hơn không khí', 'C. The bag holds more oxygen than air')
          ],
          why: q('Sự cháy cần oxygen; que đóm tắt ngay chứng tỏ túi đã được thay bằng khí gần như không có oxygen.',
            'Burning needs oxygen; an extinguished splint shows the bag gas contains almost no oxygen.')
        },
        {
          id: 'g2-flat', answer: 0,
          label: q('Gói xẹp lép', 'Flat bag'),
          badge: q('có kẽ hở thoát khí', 'leak let gas out'),
          ask: q('Một gói khoai trên kệ xẹp lép dù chưa ai xé miệng túi. Dấu này nói gì?',
            'An unopened chip bag on the shelf sits completely flat. What does this clue say?'),
          opts: [
            q('A. Túi có chỗ hở nên khí đệm đã thoát ra', 'A. A leak let the cushion gas escape'),
            q('B. Xưởng cố tình hút chân không cho khoai khỏi vỡ', 'B. The plant vacuum-packed it to protect chips'),
            q('C. Khí nitrogen tự biến mất thành nước', 'C. Nitrogen gas turned itself into water')
          ],
          why: q('Gói lành luôn phồng nhờ khí đệm; xẹp lép chứng tỏ đường hàn hoặc vỏ túi đã có chỗ hở.',
            'A sealed bag stays puffed with cushion gas; going flat shows a pinhole or leaky seam.')
        },
        {
          id: 'g2-mirror', answer: 1,
          label: q('Mặt trong sáng', 'Shiny inside'),
          badge: q('chắn sáng và ẩm', 'blocks light & air'),
          ask: q('Xé gói ra thấy mặt trong vỏ túi sáng bóng như gương. Lớp sáng đó dùng để làm gì?',
            'Tearing open a bag reveals a mirror-bright inner layer. What is that shiny layer for?'),
          opts: [
            q('A. Để soi gương khi đi dã ngoại', 'A. To serve as a pocket mirror outdoors'),
            q('B. Chắn ánh sáng, hơi nước và khí thấm qua túi', 'B. To block light, moisture and gas from crossing'),
            q('C. Để dẫn điện làm nóng khoai bên trong', 'C. To conduct electricity and warm the chips')
          ],
          why: q('Lớp màng tráng bạc chặn ánh sáng, hơi nước và oxygen từ ngoài thấm qua vỏ nhựa vào khoai.',
            'The metallised inner layer blocks light, water vapour and oxygen from seeping through plastic.')
        },
        {
          id: 'g2-weight', answer: 1,
          label: q('Hai cỡ cùng gam', 'Same gram weight'),
          badge: q('cỡ túi ≠ lượng khoai', 'size ≠ chip mass'),
          ask: q('Hai gói khoai một to một nhỏ nhưng khối lượng tịnh in trên vỏ lại bằng nhau. Dấu này nói gì?',
            'Two bags of different sizes print the exact same net weight on the front. What does this clue say?'),
          opts: [
            q('A. Gói to luôn có nhiều khoai gấp đôi gói nhỏ', 'A. The bigger bag always holds twice the chips'),
            q('B. Cỡ túi phồng không quyết định lượng khoai bên trong', 'B. Bag puffiness does not tell how many chips are inside'),
            q('C. Con số khối lượng in trên vỏ là của lớp khí đệm', 'C. The printed weight counts only the cushion gas')
          ],
          why: q('Phần chênh lệch cỡ túi là lượng khí đệm; muốn biết nhiều hay ít khoai cần xem khối lượng tịnh in trên gói.',
            'The extra volume is cushion gas; the printed net mass tells how much food is actually inside.')
        },
        {
          id: 'g2-smell', answer: 2,
          label: q('Chưa mở đã hôi', 'Smells on open'),
          badge: q('dầu phản ứng O₂ sót', 'oil met leftover O₂'),
          ask: q('Một gói quá hạn, chưa hề mở, vừa xé ra đã có mùi dầu cũ khó chịu. Dấu này nói gì?',
            'An expired, unopened bag smells of stale oil the instant it is opened. What does this clue say?'),
          opts: [
            q('A. Khoai vừa hút hơi nước nên bị mềm đi', 'A. Chips just absorbed water and turned soft'),
            q('B. Khí nitrogen đã phản ứng tạo mùi dầu cũ', 'B. Nitrogen reacted with oil to make the smell'),
            q('C. Dầu đã phản ứng chậm với oxygen còn sót hoặc thấm vào', 'C. Oil reacted slowly with leftover or seeping oxygen')
          ],
          why: q('Bơm nitrogen không loại sạch 100% oxygen và khí vẫn thấm rất chậm, nên để lâu dầu vẫn bị oxi hoá.',
            'Flushing never removes 100% of oxygen and tiny amounts seep in over months, slowly oxidising the oil.')
        }
      ]
    }
  ];

  function mount(host, ctx) {
    var mode = 0, idx = 0;
    var marks = [{}, {}], lock = [{}, {}], shown = {};
    var last = null, note = null;

    var wrap = document.createElement('div'); wrap.className = 'w-lab';
    var modeBar = document.createElement('div'); modeBar.className = 'w-row kl-btn-row'; modeBar.setAttribute('data-role', 'mode');
    var caseBar = document.createElement('div'); caseBar.className = 'w-row kl-btn-row'; caseBar.setAttribute('data-role', 'case');
    var pic = document.createElement('div'); pic.className = 'w-pic'; pic.setAttribute('data-role', 'picture');
    var askEl = document.createElement('p'); askEl.className = 'w-ask';
    var optsEl = document.createElement('div'); optsEl.className = 'w-opts';
    var pickBar = document.createElement('div'); pickBar.className = 'w-row kl-btn-row'; pickBar.setAttribute('data-role', 'pick');
    var msgEl = document.createElement('p'); msgEl.className = 'w-msg'; msgEl.setAttribute('data-role', 'msg');

    function mkSpan(cls, txt) {
      var s = document.createElement('span');
      s.className = cls; s.textContent = txt;
      return s;
    }
    function setBi(el, o) {
      el.textContent = '';
      if (!o) return;
      el.appendChild(mkSpan('vi', o.vi));
      el.appendChild(mkSpan('en', o.en));
    }
    function appendBi(el, o) {
      if (!o) return;
      el.appendChild(mkSpan('vi', o.vi));
      el.appendChild(mkSpan('en', o.en));
    }

    var modeBtns = GAMES.map(function (g, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'kl-btn'; b.setAttribute('data-value', String(i));
      setBi(b, g.name);
      b.addEventListener('click', function () { mode = i; idx = 0; note = null; render(); });
      modeBar.appendChild(b); return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'kl-btn'; b.setAttribute('data-value', String(i));
      b.addEventListener('click', function () { idx = i; note = null; render(); });
      caseBar.appendChild(b); return b;
    });

    var pickBtns = [0, 1, 2].map(function (i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'kl-btn'; b.setAttribute('data-value', String(i));
      b.addEventListener('click', function () { handlePick(i); });
      pickBar.appendChild(b); return b;
    });

    wrap.appendChild(modeBar); wrap.appendChild(caseBar); wrap.appendChild(pic);
    wrap.appendChild(askEl); wrap.appendChild(optsEl); wrap.appendChild(pickBar); wrap.appendChild(msgEl);
    host.appendChild(wrap);

    function key(g, i) { return g + ':' + i; }

    function handlePick(choice) {
      var g = GAMES[mode], c = g.cases[idx], id = c.id;
      var M = marks[mode], L = lock[mode];
      if (shown[key(mode, idx)]) {
        note = q('Câu này đã hiện kết quả rồi. Con chọn câu khác để đoán nhé.',
          'This case already shows its result. Pick another case to guess.');
        render(); return;
      }
      if (L[id]) {
        note = q('Câu này đang tạm khoá vì đã hiện kết quả trước đó. Đoán câu khác rồi quay lại nhé.',
          'This case is locked for now. Guess another case first, then come back.');
        render(); return;
      }
      shown[key(mode, idx)] = true;
      var ok = choice === c.answer;
      if (ok) {
        M[id] = true;
        var unlockedAny = false;
        Object.keys(L).forEach(function (k) {
          if (k !== id && L[k]) {
            delete L[k];
            g.cases.forEach(function (x, j) { if (x.id === k) delete shown[key(mode, j)]; });
            unlockedAny = true;
          }
        });
        var count = Object.keys(M).length;
        if (count >= NEED && ctx && ctx.done) ctx.done(g.task);
        note = unlockedAny
          ? q('Chính xác! ' + c.why.vi + ' Câu khoá trước đã mở lại rồi nhé.',
            'Spot on! ' + c.why.en + ' The locked case is open again.')
          : q('Chính xác! ' + c.why.vi, 'Spot on! ' + c.why.en);
      } else {
        L[id] = true;
        var allLocked = g.cases.every(function (x) { return M[x.id] || L[x.id]; });
        if (allLocked) {
          g.cases.forEach(function (x, j) { if (L[x.id]) { delete L[x.id]; delete shown[key(mode, j)]; } });
          note = q('Chưa đúng. ' + c.why.vi + ' Các câu sai đã mở lại, con bấm câu khác để thử lại nhé.',
            'Not quite. ' + c.why.en + ' Missed cases are open again — pick another case to retry.');
        } else {
          note = q('Chưa đúng. ' + c.why.vi + ' Câu này đã hiện kết quả nên tạm khoá; đoán câu khác để mở lại nhé.',
            'Not quite. ' + c.why.en + ' This case now shows its result and locks; guess another case to unlock it.');
        }
      }
      last = { mode: mode, idx: idx, ok: ok };
      render();
    }

    function render() {
      var g = GAMES[mode], c = g.cases[idx];
      var M = marks[mode], L = lock[mode], rev = !!shown[key(mode, idx)];
      modeBtns.forEach(function (b, i) { b.className = i === mode ? 'kl-btn is-active' : 'kl-btn'; });
      caseBtns.forEach(function (b, i) {
        var ci = g.cases[i];
        setBi(b, ci.label);
        b.className = i === idx ? 'kl-btn is-active' : 'kl-btn';
        b.setAttribute('data-mark', M[ci.id] ? 'ok' : (L[ci.id] ? 'lock' : ''));
      });
      pic.innerHTML = g.draw(c, rev);
      setBi(askEl, c.ask);
      optsEl.textContent = '';
      if (c.opts) {
        c.opts.forEach(function (o) {
          var d = document.createElement('div');
          setBi(d, o);
          optsEl.appendChild(d);
        });
      }
      pickBtns.forEach(function (b, i) { setBi(b, g.picks[i]); });
      var doneCount = Object.keys(M).length;
      var status = q('Đúng lần đầu: ' + doneCount + '/' + NEED + ' câu.', 'First-try hits: ' + doneCount + '/' + NEED + '.');
      msgEl.textContent = '';
      if (note) appendBi(msgEl, note);
      appendBi(msgEl, status);
    }

    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED };
  KL.registerWidget('c8-chip-bag/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Interactive lab widget for p8-float-valve:
 * Game 1: Van khoá chặt hơn hay lỏng hơn? / Does the valve shut tighter or looser?
 *         6 assumed sample-tank cases, rhythm-proof sequence [1, 2, 2, 0, 0, 1]
 * Game 2: Dấu này nói gì? / What does this clue say?
 *         6 real-world clues, rhythm-proof sequence [0, 2, 2, 1, 1, 0]
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, NEED = 4;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#e0f2fe', LINE = '#334155', SURF = '#0284c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|N|lần|câu|phần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|N|times|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }

  /* Cross-section of a rooftop water tank with inlet valve, pivot, metal arm and float ball */
  function tankScene(opts) {
    var o = opts || {};
    var waterY = o.waterY || 110;
    var ballX = o.ballX || 262;
    var ballY = o.ballY || (waterY - 2);
    var ballColor = o.ballColor || ORANGE;
    var lidColor = o.lidColor || '#cbd5e1';
    var out = rect(56, 36, 288, 124, '#f8fafc', LINE, 2.2, 6);
    /* lid */
    out += rect(52, 28, 296, 10, lidColor, LINE, 1.8, 3);
    /* water */
    out += rect(58, waterY, 284, 158 - waterY, '#bae6fd', SURF, 1.4, 2);
    /* overflow pipe on right */
    out += rect(344, 64, 26, 12, '#e2e8f0', LINE, 1.6, 2);
    /* inlet pipe top left */
    out += rect(32, 54, 42, 14, '#cbd5e1', LINE, 1.8, 2);
    /* valve body and rubber plug */
    out += rect(74, 52, 18, 18, '#94a3b8', LINE, 1.6, 3);
    out += rect(92, 55, 8, 12, '#1e293b', INK, 1.2, 2);
    /* pivot */
    out += dot(108, 66, 5, AMBER, INK, 1.6);
    /* lever arm from plug across pivot to float ball */
    out += path('M96,61 L108,66 L' + r1(ballX) + ',' + r1(ballY), LINE, 4);
    /* float ball */
    out += dot(ballX, ballY, o.ballR || 20, ballColor, INK, 1.8);
    if (o.ballWater) {
      out += '<path d="M' + r1(ballX - 16) + ',' + r1(ballY + 4) + ' A18,18 0 0,0 ' + r1(ballX + 16) + ',' + r1(ballY + 4) + ' Z" fill="#38bdf8"/>';
    }
    if (o.grit) {
      out += dot(94, 64, 3.5, AMBER, INK, 1.2);
    }
    if (o.drip) {
      out += dot(84, 82, 3.5, BLUE) + dot(84, 96, 3.5, BLUE);
    }
    if (o.stain) {
      out += path('M60,78 H342', AMBER, 3.2, ' stroke-dasharray="6 4"');
    }
    if (o.ring) {
      out += dot(96, 61, 3.2, '#ffffff', RED, 1.6);
    }
    return out;
  }

  function sealBadge(ans, revealed) {
    if (!revealed) {
      return rect(90, 174, 220, 62, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 4"') +
        lab(200, 198, 'khoá ra sao?', 'how tight?', SLATE, 22);
    }
    var fills = ['#dcfce7', '#f1f5f9', '#fee2e2'];
    var strokes = [GREEN, SLATE, RED];
    var vi = ['khoá chặt hơn', 'gần như cũ', 'khoá lỏng hơn'][ans];
    var en = ['shuts tighter', 'about the same', 'shuts looser'][ans];
    return rect(70, 174, 260, 62, fills[ans], strokes[ans], 2.4, 8, ' class="found"') +
      lab(200, 198, vi, en, strokes[ans], 22);
  }

  function drawG1(c, revealed) {
    var body = '';
    if (c.id === 'g1-color') {
      body = tankScene({ ballColor: '#2563eb' });
    } else if (c.id === 'g1-leak') {
      body = tankScene({ ballWater: true, ballY: 118, drip: revealed });
    } else if (c.id === 'g1-grit') {
      body = tankScene({ grit: true, drip: revealed });
    } else if (c.id === 'g1-arm') {
      body = tankScene({ ballX: 306 });
    } else if (c.id === 'g1-deep') {
      body = tankScene({ waterY: 96, ballY: 108 });
    } else {
      body = tankScene({ lidColor: '#86efac' });
    }
    return card(body + sealBadge(c.answer, revealed), 248);
  }

  function drawG2(c, revealed) {
    var body = '';
    if (c.id === 'g2-slosh') {
      body = rect(70, 34, 260, 126, SKY, SLATE, 2, 10) +
        dot(200, 96, 36, ORANGE, INK, 2) +
        path('M136,84 Q124,96 136,108 M264,84 Q276,96 264,108', BLUE, 3);
      if (revealed) {
        body += '<path d="M168,104 A34,34 0 0,0 232,104 Z" fill="#38bdf8" class="found"/>';
      }
    } else if (c.id === 'g2-stain') {
      body = tankScene({ waterY: 124, stain: true });
      if (revealed) {
        body += rect(60, 74, 282, 8, '#fde68a', AMBER, 1.8, 2, ' class="found"');
      }
    } else if (c.id === 'g2-slow') {
      body = tankScene({ waterY: 96, drip: true });
      if (revealed) {
        body += S.arrow(220, 134, 220, 104, GREEN, 4) +
          rect(90, 54, 12, 14, '#1e293b', GREEN, 2, 2, ' class="found"');
      }
    } else if (c.id === 'g2-night') {
      body = tankScene({ waterY: 106, drip: true }) +
        dot(316, 52, 10, AMBER, INK, 1.4);
      if (revealed) {
        body += S.arrow(22, 61, 68, 61, RED, 5) +
          rect(90, 54, 12, 14, '#fee2e2', RED, 2, 2, ' class="found"');
      }
    } else if (c.id === 'g2-flush') {
      body = tankScene({ waterY: 132, ballY: 130, drip: true });
      if (revealed) {
        body += S.arrow(220, 106, 220, 132, BLUE, 4) +
          rect(74, 52, 22, 18, '#dbeafe', BLUE, 2, 2, ' class="found"');
      }
    } else {
      body = rect(70, 34, 260, 126, '#f8fafc', SLATE, 2, 10) +
        rect(154, 62, 92, 70, '#334155', INK, 2, 8) +
        dot(200, 97, 16, '#475569', RED, 2.4);
      if (revealed) {
        body += dot(200, 97, 16, '#fecaca', RED, 3) +
          rect(144, 54, 112, 86, 'none', GREEN, 2.6, 10, ' class="found"');
      }
    }
    var tag = revealed
      ? rect(54, 174, 292, 62, '#dcfce7', GREEN, 2.2, 8) +
        lab(200, 198, c.badge.vi, c.badge.en, GREEN, 22)
      : rect(74, 174, 252, 62, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 4"') +
        lab(200, 198, 'dấu này nói gì?', 'what clue?', SLATE, 22);
    return card(body + tag, 248);
  }

  var GAMES = [
    {
      id: 'seal',
      task: 'p8rb-t1',
      name: q('Van khoá chặt hơn hay lỏng hơn?', 'Does the valve shut tighter or looser?'),
      picks: [
        q('Khoá chặt hơn', 'Shuts tighter'),
        q('Gần như vẫn thế', 'About the same'),
        q('Khoá lỏng hơn', 'Shuts looser')
      ],
      draw: drawG1,
      cases: [
        {
          id: 'g1-color', answer: 1,
          label: q('Đổi màu phao', 'Swap colour'),
          ask: q('Giả sử thay quả phao cam bằng quả phao xanh cùng cỡ, cùng khối lượng. Van khoá ra sao?',
            'Suppose we swap the orange ball for a blue one of the same size and mass. How does the valve shut?'),
          why: q('Màu nhựa không đổi lực đẩy nước hay chiều dài cần nên lực ép lên miếng cao su vẫn như cũ.',
            'Plastic colour does not change water push or arm length, so the force on the plug stays the same.')
        },
        {
          id: 'g1-leak', answer: 2,
          label: q('Phao đọng nước', 'Water inside'),
          ask: q('Giả sử quả phao bị thủng nhỏ nên trong ruột đọng một ít nước. Van khoá ra sao?',
            'Suppose a pinhole lets some water collect inside the hollow ball. How does the valve shut?'),
          why: q('Nước lọt vào làm phao nặng thêm, giảm lực nâng lên cần nên miếng cao su bị ép yếu hơn.',
            'Water inside makes the ball heavier, reducing the net upward push so the plug presses weaker.')
        },
        {
          id: 'g1-grit', answer: 2,
          label: q('Cát kẹt van', 'Grit in valve'),
          ask: q('Giả sử một hạt cát nhỏ kẹt ngay dưới miếng cao su bịt miệng ống. Van khoá ra sao?',
            'Suppose a grain of sand gets trapped right under the rubber plug. How does the valve shut?'),
          why: q('Hạt cát kê hở miếng cao su khiến mặt cao su không áp kín miệng ống nên nước dễ rỉ qua.',
            'The sand grain props the rubber plug slightly open so it cannot seal flat against the nozzle.')
        },
        {
          id: 'g1-arm', answer: 0,
          label: q('Cần dài hơn', 'Longer arm'),
          ask: q('Giả sử giữ nguyên quả phao cũ nhưng lắp vào chiếc cần dài hơn. Van khoá ra sao?',
            'Suppose we keep the same float ball but attach it to a longer arm. How does the valve shut?'),
          why: q('Cánh tay đòn từ trục tới phao dài hơn giúp cùng lực đẩy phao tạo lực ép lớn hơn lên miếng cao su.',
            'A longer lever arm from pivot to ball turns the same upward push into a stronger force at the plug.')
        },
        {
          id: 'g1-deep', answer: 0,
          label: q('Phao chìm sâu hơn', 'Ball deeper'),
          ask: q('Giả sử mặt nước dâng thêm một chút làm quả phao bị dìm sâu hơn. Van khoá ra sao?',
            'Suppose the water rises slightly, pushing more of the ball underwater. How does the valve shut?'),
          why: q('Phao chiếm chỗ nhiều nước hơn nên lực đẩy của nước tăng, đẩy cần ép miếng cao su chặt hơn.',
            'More of the ball is submerged, displacing more water and increasing the upward push on the arm.')
        },
        {
          id: 'g1-lid', answer: 1,
          label: q('Đổi nắp bồn', 'New tank lid'),
          ask: q('Giả sử thay nắp đậy bồn cũ bằng nắp mới kín bụi, không chạm vào phao. Van khoá ra sao?',
            'Suppose we replace an old tank lid with a new dust-tight lid that never touches the ball. How does the valve shut?'),
          why: q('Nắp bồn không chạm vào phao hay cần nên lực đẩy nước và đòn bẩy không đổi.',
            'The lid never touches the ball or arm, so buoyancy and leverage stay unchanged.')
        }
      ]
    },
    {
      id: 'clues',
      task: 'p8rb-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      draw: drawG2,
      cases: [
        {
          id: 'g2-slosh', answer: 0,
          label: q('Phao óc ách', 'Sloshing ball'),
          badge: q('có nước bên trong', 'water inside'),
          ask: q('Người lớn tháo phao ra lắc nghe tiếng óc ách. Dấu này nói gì?',
            'An adult removes the float ball and hears sloshing when shaking it. What does this clue say?'),
          opts: [
            q('A. Có nước lọt vào trong ruột quả phao', 'A. Water has leaked inside the ball'),
            q('B. Quả phao đang rỗng hoàn toàn và rất nhẹ', 'B. The ball is completely empty and light'),
            q('C. Ống nước máy ngoài đường đang bị tắt', 'C. The street water main is shut off')
          ],
          why: q('Phao lành chỉ chứa không khí nên lắc im; nghe óc ách chứng tỏ vỏ đã hở để nước thấm vào.',
            'A sealed ball holds only air and stays silent; sloshing shows water has leaked inside.')
        },
        {
          id: 'g2-stain', answer: 2,
          label: q('Vệt ố thành bồn', 'Wall stain'),
          badge: q('mực hay dâng tới', 'usual high mark'),
          ask: q('Mở nắp bồn thấy một vệt ố ngang quanh thành bồn ngay dưới ống tràn. Dấu này nói gì?',
            'Inside the tank sits a horizontal stain ring just below the overflow pipe. What does this clue say?'),
          opts: [
            q('A. Thành bồn chỗ đó được sơn màu nâu sẵn', 'A. The wall was painted brown there'),
            q('B. Nước trong bồn chưa bao giờ dâng quá đáy', 'B. Water never rises above the bottom'),
            q('C. Mực nước trong bồn hay dâng lên tới mức đó', 'C. Tank water regularly rises to that line')
          ],
          why: q('Cặn khoáng trong nước bám dọc theo đường mặt nước dừng lâu nhất, để lại vệt ố ngang quanh thành.',
            'Minerals settle along the height where the water surface rests most often, leaving a ring.')
        },
        {
          id: 'g2-slow', answer: 2,
          label: q('Chảy nhỏ dần', 'Slows to stop'),
          badge: q('bịt dần theo mực', 'closes gradually'),
          ask: q('Khi bồn gần đầy, tiếng nước chảy nhỏ dần rồi mới im hẳn chứ không tắt phụt. Vì sao?',
            'As the tank nears full, water slows down before stopping instead of snapping shut. Why?'),
          opts: [
            q('A. Phao chạy hết pin nên đóng chậm lại', 'A. The float battery is running low'),
            q('B. Ống nước tự co nhỏ lại khi trời tối', 'B. The pipe shrinks on its own at night'),
            q('C. Miếng cao su tiến lại bịt dần miệng ống theo mặt nước', 'C. The rubber plug closes the nozzle gradually as water rises')
          ],
          why: q('Mặt nước nâng phao lên từ từ nên cần quay dần, đưa miếng cao su khép hẹp dòng chảy trước khi bịt kín.',
            'Rising water lifts the ball steadily, so the plug narrows the stream step by step before sealing it.')
        },
        {
          id: 'g2-night', answer: 1,
          label: q('Đêm kêu rỉ', 'Night hiss'),
          badge: q('nước ép mạnh hơn', 'stronger water'),
          ask: q('Đêm khuya ít nhà dùng nên nước máy mạnh, van kêu rỉ; ban ngày thì im. Dấu này nói gì?',
            'Late at night when mains water is stronger, the valve hisses and drips; by day it stays quiet. Why?'),
          opts: [
            q('A. Ban đêm quả phao tự teo nhỏ lại', 'A. The float ball shrinks overnight'),
            q('B. Dòng nước ép mạnh hơn lên miếng cao su lúc đêm', 'B. Water pushes harder on the rubber plug at night'),
            q('C. Đêm khuya bồn nước trên mái không có trọng lực', 'C. Gravity disappears on the rooftop at night')
          ],
          why: q('Nước máy mạnh hơn đẩy mạnh hơn vào miếng cao su, gần vượt lực giữ của bộ phao nên gây rỉ.',
            'Stronger mains pressure pushes harder against the rubber plug, nearly overcoming the float’s hold.')
        },
        {
          id: 'g2-flush', answer: 1,
          label: q('Xả là chảy ngay', 'Refills at once'),
          badge: q('phao hạ, van mở', 'ball drops, opens'),
          ask: q('Vừa xả nước trong nhà xong thì trên bồn nghe ngay tiếng nước máy chảy vào. Dấu này nói gì?',
            'Right after using tap water indoors, you hear mains water pouring into the tank. What does this say?'),
          opts: [
            q('A. Có công tắc điện báo cho máy bơm ngoài phố', 'A. An electric switch signals the street pump'),
            q('B. Mặt nước tụt làm phao hạ theo, mở miếng cao su', 'B. Lower water drops the ball and opens the plug'),
            q('C. Ống tràn vừa hút thêm nước từ bên ngoài vào', 'C. The overflow pipe pulled water in from outside')
          ],
          why: q('Lấy nước dùng làm mực nước tụt xuống, quả phao hạ theo kéo miếng cao su rời miệng ống cho nước chảy vào.',
            'Drawing water lowers the surface, dropping the float and pulling the rubber plug away from the nozzle.')
        },
        {
          id: 'g2-ring', answer: 0,
          label: q('Vết hằn tròn', 'Round dent'),
          badge: q('ép vào miệng ống', 'pressed on nozzle'),
          ask: q('Tháo van cũ ra thấy trên miếng cao su có vết hằn tròn đúng cỡ miệng ống. Dấu này nói gì?',
            'An old rubber plug shows a neat round dent matching the nozzle rim. What does this clue say?'),
          opts: [
            q('A. Miếng cao su bị ép chặt vào miệng ống mỗi lần khoá', 'A. The plug presses hard onto the nozzle each shut-off'),
            q('B. Hạt cát đã mài đứt hoàn toàn chiếc cần kim loại', 'B. Sand grains cut the metal arm in half'),
            q('C. Miếng cao su chưa từng chạm vào miệng ống nước', 'C. The rubber plug never touched the nozzle')
          ],
          why: q('Lực đòn bẩy ép miếng cao su tì chặt vào vành miệng ống nhỏ lặp đi lặp lại nên lâu ngày in vết tròn.',
            'Leverage presses the rubber plug firmly against the small nozzle rim again and again, leaving a ring.')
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
  KL.registerWidget('p8-float-valve/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

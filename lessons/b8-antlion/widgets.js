/*
 * Interactive widget for b8-antlion: two predict-then-reveal games.
 * All case figures and numbers in Game 1 are assumed practice values.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc, card } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).filter((k) => o[k] !== undefined && o[k] !== null).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const ellipse = (cx, cy, rx, ry, o) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const q = (vi, en) => ({ vi, en });
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });

  const NEED = 4;

  function drawPit(cx, topY, halfW, depth) {
    let s = '';
    s += rect(cx - halfW - 24, topY, (halfW + 24) * 2, depth + 30, { rx: 6, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.6 });
    s += path('M ' + (cx - halfW) + ' ' + topY + ' L ' + cx + ' ' + (topY + depth) + ' L ' + (cx + halfW) + ' ' + topY + ' Z', {
      fill: '#ffffff', stroke: '#b45309', 'stroke-width': 2
    });
    return s;
  }

  function drawAnt(cx, cy) {
    return circle(cx - 8, cy, 3.5, { fill: '#451a03' }) +
      circle(cx, cy, 3, { fill: '#451a03' }) +
      circle(cx + 8, cy, 4, { fill: '#451a03' });
  }

  function drawAntlion(cx, cy) {
    let s = '';
    s += ellipse(cx, cy, 13, 9, { fill: '#78716c', stroke: '#44403c', 'stroke-width': 1.5 });
    s += path('M ' + (cx - 6) + ' ' + (cy - 7) + ' Q ' + (cx - 10) + ' ' + (cy - 17) + ' ' + (cx - 2) + ' ' + (cy - 18), { fill: 'none', stroke: '#44403c', 'stroke-width': 2 });
    s += path('M ' + (cx + 6) + ' ' + (cy - 7) + ' Q ' + (cx + 10) + ' ' + (cy - 17) + ' ' + (cx + 2) + ' ' + (cy - 18), { fill: 'none', stroke: '#44403c', 'stroke-width': 2 });
    return s;
  }

  const GAMES = [
    {
      task: 'b8kb-t1',
      name: q('Kiến leo ra lâu hơn hay mau hơn?', 'Slower or faster ant escape?'),
      picks: [
        q('Lâu hơn 30 giây', 'Over 30 seconds'),
        q('Gần như vẫn thế', 'About the same'),
        q('Mau hơn 30 giây', 'Under 30 seconds')
      ],
      cases: [
        {
          short: q('Đổi khay', 'Switch tray'),
          ask: q('Giả sử vẫn là hố cát mịn khô sâu 2\u00A0cm, chỉ đổi từ khay sứ sang khay nhựa cùng cỡ.', 'Suppose we keep the same 2\u00A0cm dry fine-sand pit, switching only from a ceramic to a plastic tray.'),
          answer: 1,
          why: q('Giả sử vẫn khoảng 30 giây: vỏ khay bên ngoài không làm đổi vách cát.', 'Assume still about 30 seconds: the outer tray material does not change the sand slope.'),
          draw(rev) {
            let s = '';
            s += drawPit(124, 34, 52, 56);
            s += drawAnt(146, 62);
            if (rev) {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(307, 64, '~30 giây', '~30 sec', '#1d4ed8');
              s += lab(200, 192, 'Gần như vẫn thế', 'About the same', '#1d4ed8');
            } else {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(307, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('Hố sâu 3 cm', '3 cm deep pit'),
          ask: q('Giả sử hố sâu 3\u00A0cm thay vì 2\u00A0cm, vách dốc và loại cát giữ nguyên như cũ.', 'Suppose the pit is 3\u00A0cm deep instead of 2\u00A0cm, with the same slope and sand.'),
          answer: 0,
          why: q('Giả sử mất khoảng 48 giây: đường leo dài hơn nên kiến tốn nhiều thời gian hơn.', 'Assume about 48 seconds: a longer climb up loose sand takes more time.'),
          draw(rev) {
            let s = '';
            s += drawPit(124, 24, 62, 78);
            s += drawAnt(142, 72);
            s += same(124, 152, '3 cm', '#92400e', 22);
            if (rev) {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(307, 64, '~48 giây', '~48 sec', '#1d4ed8');
              s += lab(200, 192, 'Lâu hơn 30 giây', 'Over 30 seconds', '#1d4ed8');
            } else {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(307, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('Hất cát', 'Sand toss'),
          ask: q('Giả sử hố vẫn sâu 2\u00A0cm nhưng cút đất ở dưới đáy hất cát liên tục lên vách.', 'Suppose the pit stays 2\u00A0cm deep while the antlion at the bottom keeps tossing sand.'),
          answer: 0,
          why: q('Giả sử kéo dài tới 55 giây: hạt cát rơi trúng làm kiến trượt tụt lại.', 'Assume up to 55 seconds: falling sand knocks the ant back down the slope.'),
          draw(rev) {
            let s = '';
            s += drawPit(124, 34, 54, 60);
            s += drawAntlion(124, 102);
            s += drawAnt(150, 62);
            s += circle(136, 56, 3, { fill: '#d97706' });
            s += circle(146, 46, 3, { fill: '#d97706' });
            s += circle(128, 48, 3, { fill: '#d97706' });
            if (rev) {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(307, 64, '~55 giây', '~55 sec', '#1d4ed8');
              s += lab(200, 192, 'Lâu hơn 30 giây', 'Over 30 seconds', '#1d4ed8');
            } else {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(307, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('Cọng rơm', 'Straw bridge'),
          ask: q('Giả sử có một cọng rơm khô rớt vắt thẳng từ đáy hố sâu 2\u00A0cm lên tới miệng hố.', 'Suppose a dry straw lands straight from the bottom of the 2\u00A0cm pit to the rim.'),
          answer: 2,
          why: q('Giả sử chỉ mất khoảng 10 giây: kiến bám vào cọng rơm cứng leo lên thẳng.', 'Assume only about 10 seconds: the ant grips the firm straw and climbs straight out.'),
          draw(rev) {
            let s = '';
            s += drawPit(124, 34, 54, 60);
            s += line(124, 92, 178, 30, { stroke: '#a16207', 'stroke-width': 5 });
            s += drawAnt(152, 60);
            if (rev) {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(307, 64, '~10 giây', '~10 sec', '#1d4ed8');
              s += lab(200, 192, 'Mau hơn 30 giây', 'Under 30 seconds', '#1d4ed8');
            } else {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(307, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('Hố nông 1 cm', '1 cm pit'),
          ask: q('Giả sử hố cát mịn khô đó chỉ sâu 1\u00A0cm thay vì 2\u00A0cm.', 'Suppose that dry fine-sand pit is only 1\u00A0cm deep instead of 2\u00A0cm.'),
          answer: 2,
          why: q('Giả sử chỉ mất khoảng 14 giây: vách ngắn hơn nên kiến mau lên tới miệng hố.', 'Assume about 14 seconds: a shorter slope lets the ant reach the rim faster.'),
          draw(rev) {
            let s = '';
            s += drawPit(124, 54, 38, 34);
            s += drawAnt(136, 70);
            s += same(124, 152, '1 cm', '#92400e', 22);
            if (rev) {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(307, 64, '~14 giây', '~14 sec', '#1d4ed8');
              s += lab(200, 192, 'Mau hơn 30 giây', 'Under 30 seconds', '#1d4ed8');
            } else {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(307, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('Đổi người đo', 'New timer'),
          ask: q('Giả sử giữ nguyên hố sâu 2\u00A0cm, chỉ đổi người bấm đồng hồ với cùng cách đo.', 'Suppose the 2\u00A0cm pit stays the same, changing only who clicks the stopwatch with the same method.'),
          answer: 1,
          why: q('Giả sử vẫn khoảng 30 giây: đổi người bấm giờ không làm đổi tốc độ của kiến.', 'Assume still about 30 seconds: switching timers does not change how fast the ant climbs.'),
          draw(rev) {
            let s = '';
            s += drawPit(104, 34, 48, 56);
            s += circle(192, 68, 22, { fill: '#ffffff', stroke: '#475569', 'stroke-width': 2 });
            s += line(192, 68, 202, 56, { stroke: '#dc2626', 'stroke-width': 2.5 });
            if (rev) {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(307, 64, '~30 giây', '~30 sec', '#1d4ed8');
              s += lab(200, 192, 'Gần như vẫn thế', 'About the same', '#1d4ed8');
            } else {
              s += rect(238, 36, 138, 70, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(307, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        }
      ]
    },
    {
      task: 'b8kb-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          short: q('Đường vẽ cát', 'Sand trail'),
          ask: q('Trên mặt cát khô có những vệt ngoằn ngoèo như ai vẽ bậy nối tới miệng một hố mới.', 'On dry sand, wiggly tracks like doodles lead straight to a fresh pit.'),
          choices: [
            q('A: cút đất vừa đi giật lùi tìm chỗ đào hố', 'A: an antlion just walked backward seeking a pit spot'),
            q('B: gió thổi thành đường cong đều đặn', 'B: wind carved a neat looping trail'),
            q('C: giun đất trồi lên mặt cát khô nằm phơi', 'C: an earthworm crawled on dry sand to sunbathe')
          ],
          answer: 0,
          why: q('A: cút đất bò giật lùi ngay dưới lớp cát mặt để tìm chỗ thích hợp rồi đào hố.', 'A: antlions shuffle backward just under the surface while picking a spot to dig.'),
          draw(rev) {
            let s = '';
            s += rect(46, 26, 308, 92, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 });
            s += path('M 76 86 Q 112 42 154 78 Q 194 106 238 66 Q 274 44 306 72', { fill: 'none', stroke: '#b45309', 'stroke-width': 4 });
            if (rev) {
              s += rect(40, 132, 320, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'A: Vệt tìm chỗ đào', 'A: Pit-seeking trail', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Xác kiến khô', 'Dry shells'),
          ask: q('Quanh miệng hố cát có mấy xác kiến khô nhẹ tênh văng ra ngoài.', 'Around the pit rim lie several feather-light empty ant shells.'),
          choices: [
            q('A: kiến tự lột xác ngay miệng hố', 'A: ants shed their shells at the pit rim'),
            q('B: cút đất ăn xong rồi hất xác ra ngoài', 'B: the antlion finished eating and tossed shells out'),
            q('C: gió gom kiến chết từ sân thả vào quanh hố', 'C: wind gathered dead ants neatly around the rim')
          ],
          answer: 1,
          why: q('B: ăn xong, cút đất hất vỏ xác nhẹ ra ngoài để giữ đáy hố sạch và trống.', 'B: after feeding, the antlion flicks the empty shell outside to keep its pit clear.'),
          draw(rev) {
            let s = '';
            s += drawPit(200, 32, 62, 62);
            s += drawAnt(112, 36) + drawAnt(288, 38);
            if (rev) {
              s += rect(40, 132, 320, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'B: Hất xác ra ngoài', 'B: Tossed out shells', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Hai gai cong', 'Curved jaws'),
          ask: q('Nhìn kĩ xuống đáy hố thấy chỉ ló ra hai cái gai cong nhỏ như gọng kìm.', 'Looking closely at the pit bottom, only two tiny curved pincers poke out.'),
          choices: [
            q('A: hai nhánh rễ cỏ khô đâm lên', 'A: two dry grass roots poking upward'),
            q('B: hai hàm của cút đất đang chờ mồi', 'B: the antlion jaws waiting for prey'),
            q('C: cặp râu của con kiến bị kẹt ở dưới', 'C: antennae of an ant stuck underneath')
          ],
          answer: 1,
          why: q('B: cút đất vùi thân dưới cát, chỉ hé cặp hàm cong ở đáy hố chờ mồi trượt xuống.', 'B: the antlion buries its body, leaving only its curved jaws open at the bottom.'),
          draw(rev) {
            let s = '';
            s += drawPit(200, 28, 66, 68);
            s += drawAntlion(200, 102);
            if (rev) {
              s += rect(40, 132, 320, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'B: Hai hàm chờ mồi', 'B: Jaws waiting', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Thả hạt cát', 'Drop grain'),
          ask: q('Thả nhẹ một hạt cát nhỏ vào vách hố, dưới đáy liền có cát hất ngược lên.', 'Drop one tiny sand grain onto the slope, and sand immediately flicks up from below.'),
          choices: [
            q('A: hạt cát nảy lại như viên bi cao su', 'A: the grain bounced back like a rubber ball'),
            q('B: cút đất nhìn thấy tay con từ đáy hố', 'B: the antlion saw your hand from below'),
            q('C: nó nhận ra rung động truyền qua cát', 'C: it senses vibrations traveling through sand')
          ],
          answer: 2,
          why: q('C: dù vùi mình dưới cát, cút đất cảm nhận được rung động nhỏ khi hạt cát lăn.', 'C: buried under sand, the antlion detects faint vibrations from rolling grains.'),
          draw(rev) {
            let s = '';
            s += drawPit(200, 32, 62, 62);
            s += circle(174, 46, 4, { fill: '#b45309' });
            s += circle(186, 64, 3.5, { fill: '#d97706' });
            s += circle(212, 54, 3.5, { fill: '#d97706' });
            if (rev) {
              s += rect(40, 132, 320, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'C: Cảm nhận rung', 'C: Feels vibration', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Hố rộng hơn', 'Wider pit'),
          ask: q('Cùng một chỗ cát dưới hiên, hố hôm nay rộng hẳn hơn cái hố hồi đầu tháng.', 'In the same dry sand spot, today the pit is noticeably wider than at the start of the month.'),
          choices: [
            q('A: hai con cút đất cùng đào chung một hố', 'A: two antlions teamed up in one pit'),
            q('B: gió thổi đều làm miệng hố rộng ra', 'B: steady wind widened the funnel neatly'),
            q('C: con cút đất đã lớn hơn sau vài lần ăn', 'C: the antlion grew larger after feeding')
          ],
          answer: 2,
          why: q('C: ấu trùng cút đất lớn dần lên thì đào hố rộng hơn để bắt mồi.', 'C: as the antlion larva grows larger, it digs a wider funnel trap.'),
          draw(rev) {
            let s = '';
            s += drawPit(112, 46, 36, 42);
            s += drawPit(282, 30, 64, 66);
            if (rev) {
              s += rect(40, 132, 320, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'C: Con vật lớn hơn', 'C: Larva grew bigger', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Sát chân tường', 'Under eaves'),
          ask: q('Mấy cái hố cút đất đều nằm thành hàng sát chân tường, ngay dưới mái hiên.', 'Several antlion pits sit in a row right along the wall beneath the roof eaves.'),
          choices: [
            q('A: chỗ đó có mái che, ít bị mưa gió', 'A: the roof shelters it from rain and wind'),
            q('B: tường gạch toả mùi thu hút cút đất', 'B: brick walls give off a scent antlions like'),
            q('C: kiến chỉ biết đi sát chân tường thôi', 'C: ants can only walk right next to walls')
          ],
          answer: 0,
          why: q('A: dưới mái hiên ít bị mưa tạt và gió mạnh nên cát giữ khô tơi cho hố bền.', 'A: sheltered eaves block rain and wind so the sand stays dry and loose.'),
          draw(rev) {
            let s = '';
            s += path('M 48 34 L 220 34 L 200 50 L 48 50 Z', { fill: '#94a3b8', stroke: '#475569', 'stroke-width': 2 });
            s += rect(48, 50, 20, 70, { fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
            s += drawPit(154, 68, 46, 40);
            if (rev) {
              s += rect(40, 132, 320, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'A: Ít bị mưa gió', 'A: Sheltered spot', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        }
      ]
    }
  ];

  function mount(el, opts) {
    const { h, bi, clear } = KL.ui;
    clear(el);
    let mode = 0;
    const cur = [0, 0];
    const shown = [{}, {}];
    const right = [{}, {}];
    const lock = [{}, {}];
    let msg = null;

    const modeSeg = h('div.wk-seg', { 'data-role': 'mode' });
    const modeBtns = GAMES.map((g, i) => {
      const b = h('button', { type: 'button', 'data-value': String(i) }, bi(g.name));
      b.addEventListener('click', () => { mode = i; msg = null; draw(); });
      modeSeg.appendChild(b);
      return b;
    });

    const caseSeg = h('div.wk-seg', { 'data-role': 'case' });
    const caseBtns = GAMES[0].cases.map((_, i) => {
      const b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', () => { cur[mode] = i; msg = null; draw(); });
      caseSeg.appendChild(b);
      return b;
    });

    const pic = h('div.wk-pic', { 'data-role': 'picture' });
    const promptEl = h('p.wk-ask');
    const choiceList = h('div.wk-choices');

    const pickSeg = h('div.wk-seg', { 'data-role': 'pick' });
    const pickBtns = [0, 1, 2].map((i) => {
      const b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', () => onPick(i));
      pickSeg.appendChild(b);
      return b;
    });

    const msgEl = h('div.wk-msg', { 'data-role': 'msg' });

    el.appendChild(modeSeg);
    el.appendChild(caseSeg);
    el.appendChild(pic);
    el.appendChild(promptEl);
    el.appendChild(choiceList);
    el.appendChild(pickSeg);
    el.appendChild(msgEl);

    function onPick(p) {
      const g = GAMES[mode];
      const id = cur[mode];
      const c = g.cases[id];
      if (lock[mode][id]) {
        shown[mode][id] = true;
        msg = q(
          'Câu này đã hiện kết quả ở lần trước; thử đoán đúng một câu khác để mở lại câu này nhé.',
          'This case already revealed its result earlier; try another case to unlock this one.'
        );
        draw();
        return;
      }
      let unlocked = false;
      if (!shown[mode][id]) {
        if (p === c.answer) {
          right[mode][id] = true;
          Object.keys(lock[mode]).forEach((k) => {
            if (lock[mode][k]) {
              lock[mode][k] = false;
              shown[mode][k] = false;
              unlocked = true;
            }
          });
        } else {
          lock[mode][id] = true;
        }
      }
      shown[mode][id] = true;

      const allLocked = g.cases.every((_, k) => right[mode][k] || lock[mode][k]);
      const score = Object.keys(right[mode]).filter((k) => right[mode][k]).length;
      if (allLocked && score < NEED) {
        Object.keys(lock[mode]).forEach((k) => {
          if (lock[mode][k]) {
            lock[mode][k] = false;
            shown[mode][k] = false;
          }
        });
        msg = q(
          c.why.vi + ' Các câu sai đã mở lại, con bấm câu khác để thử lại nhé.',
          c.why.en + ' Missed cases are unlocked again; pick another case to retry.'
        );
      } else if (p === c.answer) {
        const extraVi = unlocked ? ' Câu trước đã mở lại rồi đó!' : '';
        const extraEn = unlocked ? ' The earlier locked case is unlocked!' : '';
        msg = q(c.why.vi + extraVi, c.why.en + extraEn);
      } else {
        msg = q(c.why.vi, c.why.en);
      }

      const done = typeof opts === 'function' ? opts : (opts && (opts.done || opts.onTask));
      if (score >= NEED && done) done(g.task);
      draw();
    }

    function draw() {
      const g = GAMES[mode];
      const id = cur[mode];
      const c = g.cases[id];
      const rev = !!shown[mode][id];

      modeBtns.forEach((b, i) => b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'));
      caseBtns.forEach((b, i) => {
        clear(b);
        b.appendChild(bi(g.cases[i].short));
        b.setAttribute('aria-pressed', i === id ? 'true' : 'false');
        if (right[mode][i]) b.setAttribute('data-mark', 'ok');
        else if (lock[mode][i]) b.setAttribute('data-mark', 'lock');
        else b.setAttribute('data-mark', '');
      });

      pic.innerHTML = c.draw(rev);
      clear(promptEl);
      promptEl.appendChild(bi(c.ask));

      clear(choiceList);
      if (c.choices) {
        c.choices.forEach((ch) => choiceList.appendChild(h('p.wk-ch', {}, bi(ch))));
      }

      pickBtns.forEach((b, i) => {
        clear(b);
        b.appendChild(bi(g.picks[i]));
      });

      clear(msgEl);
      if (msg) {
        msgEl.appendChild(bi(msg));
      } else {
        const done = Object.keys(right[mode]).filter((k) => right[mode][k]).length;
        msgEl.appendChild(bi(q(
          'Đoán trước khi xem kết quả (' + done + '/' + NEED + ' câu đúng lần đầu).',
          'Predict before seeing the result (' + done + '/' + NEED + ' right on first try).'
        )));
      }
    }

    draw();
  }

  mount.model = { GAMES, NEED };
  KL.widgets = KL.widgets || {};
  KL.widgets['b8-antlion/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);

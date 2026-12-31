/* Interactive lab widget for b8-jumping-spider (Nhện nhảy: không giăng lưới, bắt ruồi cách nào?) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', SLATE = '#64748b', WALL = '#fefce8', SPIDER = '#78716c',
    SPIDER_DARK = '#57534e', AMBER = '#d97706', BLUE = '#2563eb', GREEN = '#15803d',
    SOFT_BG = '#f8fafc', WHITE = '#ffffff';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|lần|câu|giờ|con)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|mm|times?|sentences?|h|flies)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = {
    rect: function (x, y, w, h, fill, stroke, sw, r) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
        (r ? ' rx="' + r + '"' : '') + ' fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
    },
    dot: function (cx, cy, r, fill, stroke, sw) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
    },
    path: function (d, stroke, sw, extra) {
      return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
    },
    /* Compact gray-brown jumping spider facing right or front, 8 legs + 2 large black front eyes */
    spider: function (cx, cy, opts) {
      opts = opts || {};
      var sc = opts.scale || 1;
      var front = !!opts.front;
      var body = '';
      if (front) {
        /* 8 legs radiating left and right */
        var ly = [-14, -4, 6, 15];
        for (var i = 0; i < 4; i++) {
          var y1 = cy + ly[i] * sc;
          body += D.path('M' + (cx - 14 * sc) + ',' + y1 + ' L' + (cx - 32 * sc) + ',' + (y1 - 4 * sc) + ' L' + (cx - 38 * sc) + ',' + (y1 + 8 * sc), SPIDER_DARK, 2.2 * sc) +
            D.path('M' + (cx + 14 * sc) + ',' + y1 + ' L' + (cx + 32 * sc) + ',' + (y1 - 4 * sc) + ' L' + (cx + 38 * sc) + ',' + (y1 + 8 * sc), SPIDER_DARK, 2.2 * sc);
        }
        /* Short plump body + 2 big black front eyes + 2 smaller side-front eyes */
        body += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (18 * sc) + '" ry="' + (15 * sc) + '" fill="' + SPIDER + '" stroke="' + SPIDER_DARK + '" stroke-width="1.8"/>' +
          D.dot(cx - 6 * sc, cy - 2 * sc, 5.2 * sc, INK, WHITE, 0.8) +
          D.dot(cx + 6 * sc, cy - 2 * sc, 5.2 * sc, INK, WHITE, 0.8) +
          D.dot(cx - 7.5 * sc, cy - 3.5 * sc, 1.5 * sc, WHITE, 'none', 0) +
          D.dot(cx + 4.5 * sc, cy - 3.5 * sc, 1.5 * sc, WHITE, 'none', 0) +
          D.dot(cx - 13 * sc, cy - 4 * sc, 2.6 * sc, INK, 'none', 0) +
          D.dot(cx + 13 * sc, cy - 4 * sc, 2.6 * sc, INK, 'none', 0);
      } else {
        /* Side/top-ish view facing right: abdomen + head + 8 legs + 2 large front eyes */
        var lx = [-14, -6, 2, 10];
        for (var j = 0; j < 4; j++) {
          var x1 = cx + lx[j] * sc;
          body += D.path('M' + x1 + ',' + (cy - 6 * sc) + ' L' + (x1 + 3 * sc) + ',' + (cy - 20 * sc) + ' L' + (x1 + 9 * sc) + ',' + (cy - 24 * sc), SPIDER_DARK, 2 * sc) +
            D.path('M' + x1 + ',' + (cy + 6 * sc) + ' L' + (x1 + 3 * sc) + ',' + (cy + 20 * sc) + ' L' + (x1 + 9 * sc) + ',' + (cy + 24 * sc), SPIDER_DARK, 2 * sc);
        }
        body += '<ellipse cx="' + (cx - 12 * sc) + '" cy="' + cy + '" rx="' + (12 * sc) + '" ry="' + (10 * sc) + '" fill="' + SPIDER + '" stroke="' + SPIDER_DARK + '" stroke-width="1.6"/>' +
          '<ellipse cx="' + (cx + 8 * sc) + '" cy="' + cy + '" rx="' + (11 * sc) + '" ry="' + (9.5 * sc) + '" fill="' + SPIDER + '" stroke="' + SPIDER_DARK + '" stroke-width="1.6"/>' +
          D.dot(cx + 16 * sc, cy - 4 * sc, 4 * sc, INK, WHITE, 0.7) +
          D.dot(cx + 16 * sc, cy + 4 * sc, 4 * sc, INK, WHITE, 0.7);
      }
      return body;
    }
  };

  var OPTS_G1 = [
    q('Xa hơn 20 cm', 'Farther than 20 cm'),
    q('Gần như vẫn thế', 'About the same'),
    q('Gần hơn 20 cm', 'Closer than 20 cm')
  ];

  var GAMES = [
    {
      id: 'dist',
      name: q('Nó thấy chấm từ xa hơn hay gần hơn?', 'Does it spot the dot farther or closer?'),
      rule: q('Mẫu giả sử: ban ngày, chấm đen 4 mm lay nhẹ, nhện quay lại nhìn khi chấm cách 20 cm. Đoán mỗi thay đổi làm khoảng cách ra sao.',
        'Supposed test: by day, a 4 mm black dot sways gently; the spider turns to look at 20 cm. Predict each change.'),
      cases: [
        {
          id: 'smalldot',
          label: q('Chấm nhỏ 2 mm', 'Small 2 mm dot'),
          prompt: q('Đổi sang chấm đen nhỏ chỉ 2 mm thay vì 4 mm, vẫn lay nhẹ như cũ. Nhện quay lại ở khoảng cách nào?',
            'Swap to a tiny 2 mm black dot instead of 4 mm, swaying the same way. At what distance does it turn?'),
          opts: OPTS_G1,
          answer: 2,
          why: q('Giả sử còn khoảng 12 cm: chấm nhỏ hơn nên cần lại gần mắt nhện mới nhận ra.',
            'Supposed ~12 cm: a smaller dot must come closer for the spider to spot it.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(104, 108, { scale: 1 }) +
              D.path('M296,68 L296,136', SLATE, 2) +
              D.dot(296, 108, 4, INK, 'none', 0) +
              KL.svg.t(296, 30, 'Chấm 2 mm', '2 mm dot', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="2">' +
                D.rect(128, 152, 144, 48, '#dbeafe', BLUE, 1.5, 8) +
                KL.svg.t(200, 184, '~12 cm', '~12 cm', { size: 22, weight: 800, fill: BLUE }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'bigdot',
          label: q('Chấm to 8 mm', 'Big 8 mm dot'),
          prompt: q('Đổi sang chấm đen to 8 mm gấp đôi mẫu 4 mm, vẫn lay nhẹ như cũ. Nhện quay lại ở khoảng cách nào?',
            'Swap to a larger 8 mm black dot, twice the 4 mm test, swaying the same way. At what distance does it turn?'),
          opts: OPTS_G1,
          answer: 0,
          why: q('Giả sử tới khoảng 28 cm: chấm to hơn nên mắt nhện dễ nhận ra từ xa hơn.',
            'Supposed ~28 cm: a larger dot is easier for the spider to notice farther away.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(104, 108, { scale: 1 }) +
              D.path('M304,68 L304,136', SLATE, 2) +
              D.dot(304, 108, 12, INK, 'none', 0) +
              KL.svg.t(304, 30, 'Chấm 8 mm', '8 mm dot', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="0">' +
                D.rect(128, 152, 144, 48, '#ffedd5', AMBER, 1.5, 8) +
                KL.svg.t(200, 184, '~28 cm', '~28 cm', { size: 22, weight: 800, fill: '#b45309' }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'bigspider',
          label: q('Nhện mắt to hơn', 'Bigger-eyed spider'),
          prompt: q('Đổi sang loài nhện nhảy lớn hơn có đôi mắt trước to hơn, cùng chấm 4 mm. Khoảng cách thấy chấm ra sao?',
            'Switch to a larger jumping spider with bigger front eyes, same 4 mm dot. How far does it spot the dot?'),
          opts: OPTS_G1,
          answer: 0,
          why: q('Giả sử tới khoảng 26 cm: đôi mắt trước lớn hơn nhận rõ chi tiết từ xa hơn.',
            'Supposed ~26 cm: larger front eyes resolve small shapes from farther away.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(112, 108, { scale: 1.35 }) +
              D.path('M304,68 L304,136', SLATE, 2) +
              D.dot(304, 108, 7, INK, 'none', 0) +
              KL.svg.t(116, 30, 'Mắt to hơn', 'Bigger eyes', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="0">' +
                D.rect(128, 152, 144, 48, '#ffedd5', AMBER, 1.5, 8) +
                KL.svg.t(200, 184, '~26 cm', '~26 cm', { size: 22, weight: 800, fill: '#b45309' }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'person',
          label: q('Đổi người cầm que', 'Swap stick holder'),
          prompt: q('Đổi bạn khác cầm que nhưng vẫn chấm 4 mm và lay đúng như cũ. Khoảng cách thấy chấm ra sao?',
            'Another classmate holds the stick with the same 4 mm dot swaying the same way. How is the distance?'),
          opts: OPTS_G1,
          answer: 1,
          why: q('Giả sử vẫn khoảng 20 cm: cỡ chấm, cách lay và con nhện đều không đổi.',
            'Supposed ~20 cm: the dot size, sway and spider all stay the same.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(104, 108, { scale: 1 }) +
              D.path('M296,68 L296,136', SLATE, 2) +
              D.dot(296, 108, 7, INK, 'none', 0) +
              KL.svg.t(200, 30, 'Cùng cách lay', 'Same sway', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="1">' +
                D.rect(128, 152, 144, 48, '#e2e8f0', SLATE, 1.5, 8) +
                KL.svg.t(200, 184, '~20 cm', '~20 cm', { size: 22, weight: 800, fill: INK }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'label',
          label: q('Dán nhãn lên hộp', 'Add box label'),
          prompt: q('Dán thêm tờ nhãn ghi tên nhóm lên mặt ngoài hộp quan sát, không che tầm nhìn. Khoảng cách ra sao?',
            'Stick a small group name label on the outside of the box without blocking the view. How is the distance?'),
          opts: OPTS_G1,
          answer: 1,
          why: q('Giả sử vẫn khoảng 20 cm: nhãn ở mặt ngoài hộp không ảnh hưởng tầm nhìn tới chấm đen.',
            'Supposed ~20 cm: a label on the outside does not block the spider’s view of the dot.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(104, 108, { scale: 1 }) +
              D.rect(170, 22, 92, 34, WHITE, SLATE, 1.5, 6) +
              KL.svg.t(216, 46, 'Nhãn', 'Tag', { size: 22, weight: 700, fill: SLATE }) +
              D.path('M304,68 L304,136', SLATE, 2) +
              D.dot(304, 108, 7, INK, 'none', 0);
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="1">' +
                D.rect(128, 152, 144, 48, '#e2e8f0', SLATE, 1.5, 8) +
                KL.svg.t(200, 184, '~20 cm', '~20 cm', { size: 22, weight: 800, fill: INK }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'fog',
          label: q('Chắn nilon đục mờ', 'Cloudy plastic sheet'),
          prompt: q('Chắn một tấm nilon đục mờ giữa con nhện và chấm đen 4 mm. Nhện quay lại ở khoảng cách nào?',
            'Place a cloudy plastic sheet between the spider and the 4 mm black dot. At what distance does it turn?'),
          opts: OPTS_G1,
          answer: 2,
          why: q('Giả sử còn khoảng 8 cm: tấm đục làm hình chấm nhoè đi nên cần gần hơn mới thấy.',
            'Supposed ~8 cm: the cloudy sheet blurs the dot so it must come much closer.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(96, 108, { scale: 1 }) +
              D.rect(188, 66, 18, 80, '#e2e8f0', SLATE, 1.6, 3) +
              D.path('M304,68 L304,136', SLATE, 2) +
              D.dot(304, 108, 7, INK, 'none', 0) +
              KL.svg.t(200, 30, 'Nilon đục', 'Cloudy sheet', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="2">' +
                D.rect(128, 152, 144, 48, '#dbeafe', BLUE, 1.5, 8) +
                KL.svg.t(200, 184, '~8 cm', '~8 cm', { size: 22, weight: 800, fill: BLUE }) +
                '</g></g>';
            }
            return b;
          }
        }
      ]
    },
    {
      id: 'clues',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Quan sát từng đặc điểm của nhện nhảy rồi chọn lời giải thích đúng nhất (A, B hay C).',
        'Observe each feature of the jumping spider, then pick the best explanation (A, B or C).'),
      cases: [
        {
          id: 'fronteyes',
          label: q('Hai mắt trước to', 'Two big front eyes'),
          prompt: q('Phía trước đầu nhện nhảy có hai con mắt tròn rất to cùng hướng thẳng về trước. Dấu này nói gì?',
            'Two large round eyes sit side by side facing straight ahead on its face. What does this show?'),
          opts: [
            q('A. Nhìn rõ chi tiết và canh đúng khoảng cách tới mồi', 'A. See fine detail and judge distance to prey'),
            q('B. Chỉ dùng để phát sáng ban đêm như mắt mèo', 'B. Only used to glow in the dark like cat eyes'),
            q('C. Giúp con nhện nghe tiếng ruồi vo ve từ xa', 'C. Help the spider hear flies buzzing from afar')
          ],
          answer: 0,
          why: q('Hai mắt trước to giúp nhện nhảy nhìn rõ hình dạng và canh chuẩn khoảng cách trước khi phóng.',
            'Its two big front eyes see sharp detail and measure distance accurately before leaping.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(184, 114, { front: true, scale: 1.5 }) +
              KL.svg.t(184, 30, 'Hai mắt trước to', 'Two big eyes', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(334, 110, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(334, 118, 'A', 'A', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'sideeyes',
          label: q('Mắt nhỏ hai bên', 'Small side eyes'),
          prompt: q('Ngoài hai mắt trước to, hai bên đầu và gần đỉnh đầu nó còn sáu mắt nhỏ. Dấu này nói gì?',
            'Besides the two big front eyes, six smaller eyes sit along the sides of its head. What do they do?'),
          opts: [
            q('A. Chỉ là các chấm lông đen để hù kẻ thù lớn', 'A. Just dark hair spots meant to scare big predators'),
            q('B. Đóng vai trò dự phòng khi hai mắt trước hỏng', 'B. Serve only as spares if the front eyes break'),
            q('C. Thấy vật nhúc nhích tới từ bên hông và phía sau', 'C. Spot movement coming from the sides and behind')
          ],
          answer: 2,
          why: q('Các mắt nhỏ hai bên phát hiện chuyển động xung quanh để nhện xoay mặt lại nhìn rõ.',
            'The smaller side eyes detect motion around it so the spider can turn and look closely.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(184, 114, { scale: 1.3 }) +
              KL.svg.arrow(136, 72, 166, 92, AMBER, 2.4) +
              KL.svg.t(184, 30, 'Mắt nhỏ hai bên', 'Side eyes', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(334, 110, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(334, 118, 'C', 'C', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'eightlegs',
          label: q('Tám chân, không râu', '8 legs, no feelers'),
          prompt: q('Soi gần thấy nó có tám chân, thân chia hai phần và không hề có đôi râu dài. Dấu này nói gì?',
            'Up close it has 8 legs, a two-part body and no antennae at all. What does this tell you?'),
          opts: [
            q('A. Nó là côn trùng bị gãy mất đôi râu khi đi săn', 'A. It is an insect that broke off both antennae'),
            q('B. Nó là sâu non chưa mọc cánh thành bướm đêm', 'B. It is a larva that has not grown wings yet'),
            q('C. Nó là nhện, khác hẳn nhóm côn trùng sáu chân', 'C. It is a spider, distinct from 6-legged insects')
          ],
          answer: 2,
          why: q('Nhện có tám chân và không có râu, khác với côn trùng có sáu chân và một đôi râu.',
            'Spiders have 8 legs and no antennae, unlike insects which have 6 legs and antennae.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(184, 116, { front: true, scale: 1.35 }) +
              KL.svg.t(184, 30, '8 chân, không râu', '8 legs, no feelers', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(334, 110, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(334, 118, 'C', 'C', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'glass',
          label: q('Bò trên mặt kính', 'Walks on glass'),
          prompt: q('Con nhện nhảy bò ngon lành trên tấm kính cửa sổ dựng đứng mà không hề trượt. Vì sao?',
            'The jumping spider walks smoothly up a vertical glass window without slipping. Why?'),
          opts: [
            q('A. Nó tiết nhựa dính đặc giống keo dán dưới bụng', 'A. Its belly oozes thick sticky glue onto the glass'),
            q('B. Đầu chân có rất nhiều lông nhỏ xíu giúp bám chắc', 'B. Tiny hairs at its foot tips grip smooth surfaces'),
            q('C. Nó dùng móng sắt cào rãnh sâu vào mặt kính', 'C. Metal claws carve tiny grooves into the glass')
          ],
          answer: 1,
          why: q('Đầu mỗi chân nhện có dày đặc lông siêu nhỏ bám sát bề mặt nhẵn như kính cửa sổ.',
            'Dense tufts of microscopic foot hairs let it grip smooth vertical glass easily.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.rect(128, 66, 120, 116, '#e0f2fe', BLUE, 2, 6) +
              D.spider(188, 124, { front: true, scale: 1.1 }) +
              KL.svg.t(188, 30, 'Mặt kính đứng', 'Vertical glass', { size: 22, weight: 700, fill: BLUE });
            if (revealed) {
              b += '<g class="found">' + D.dot(334, 110, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(334, 118, 'B', 'B', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'molt',
          label: q('Vỏ rỗng hình nhện', 'Empty spider shell'),
          prompt: q('Trên bậu cửa có một lớp vỏ khô rỗng y hệt hình con nhện nhảy, bên trong trống không. Dấu này nói gì?',
            'On the windowsill sits a dry, hollow shell shaped just like a jumping spider. What does it mean?'),
          opts: [
            q('A. Con nhện đã chết khô vì quên uống nước nhiều ngày', 'A. The spider dried out from forgetting to drink'),
            q('B. Con nhện vừa lột bỏ lớp vỏ cũ để lớn thêm', 'B. The spider just shed its old outer skin to grow'),
            q('C. Con nhện đúc tượng vỏ rỗng để đánh lừa ruồi', 'C. The spider built a decoy shell to trick flies')
          ],
          answer: 1,
          why: q('Lớp vỏ ngoài của nhện không tự giãn theo cơ thể, nên nó phải lột xác mỗi khi lớn lên.',
            'A spider’s hard outer coat cannot stretch, so it sheds its old shell to grow larger.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              '<ellipse cx="184" cy="116" rx="22" ry="16" fill="none" stroke="' + SLATE + '" stroke-width="2" stroke-dasharray="4 3"/>' +
              D.path('M162,110 L142,102 M162,122 L142,130 M206,110 L226,102 M206,122 L226,130', SLATE, 1.8) +
              KL.svg.t(184, 30, 'Vỏ rỗng khô', 'Empty shell', { size: 22, weight: 700, fill: SLATE });
            if (revealed) {
              b += '<g class="found">' + D.dot(334, 110, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(334, 118, 'B', 'B', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'dance',
          label: q('Con đực múa chân', 'Male waves legs'),
          prompt: q('Con nhện đực giơ hai chân trước múa qua múa lại trước mặt một con nhện cái. Dấu này nói gì?',
            'A male jumping spider raises its front legs and waves them side to side before a female. Why?'),
          opts: [
            q('A. Nó đang làm quen với con cái để kết đôi', 'A. It is performing a courtship dance to mate'),
            q('B. Nó đang quạt gió làm mát vách tường nóng', 'B. It is fanning air to cool down the warm wall'),
            q('C. Hai chân trước của nó bị chuột rút không hạ xuống', 'C. Its front legs cramped and got stuck in the air')
          ],
          answer: 0,
          why: q('Nhện nhảy đực dùng điệu múa chân và màu sắc để ra hiệu làm quen với con cái.',
            'Male jumping spiders wave their legs in a visual display to court females.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, WALL, '#cbd5e1', 1.4, 12) +
              D.spider(140, 122, { front: true, scale: 0.95 }) +
              D.path('M126,104 L112,78 M154,104 L168,78', AMBER, 3) +
              D.spider(236, 124, { front: true, scale: 0.95 }) +
              KL.svg.t(188, 30, 'Giơ chân múa', 'Waving legs', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(334, 110, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(334, 118, 'A', 'A', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        }
      ]
    }
  ];

  var NEED = 4;
  var TASKS = ['b8js-t1', 'b8js-t2'];

  function mount(el, opts) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;
    var done = opts && opts.done ? opts.done : (opts && opts.onTask ? opts.onTask : function () {});
    var mode = 0, idx = 0, picks = {}, solved = {}, lock = {};

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var ruleBox = h('div.wk-msg', { 'data-role': 'rule' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var pic = h('div', { 'data-role': 'picture' });
    var promptEl = h('div.wk-msg', { 'data-role': 'prompt' });
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var msg = h('div.wk-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, gi) {
      var b = h('button', { type: 'button', 'data-value': String(gi) }, bi(g.name));
      b.addEventListener('click', function () { mode = gi; idx = 0; render(); });
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (ci) {
      var b = h('button', { type: 'button', 'data-value': String(ci) });
      b.addEventListener('click', function () { idx = ci; render(); });
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (pi) {
      var b = h('button', { type: 'button', 'data-value': String(pi) });
      b.addEventListener('click', function () { choose(pi); });
      pickRow.appendChild(b);
      return b;
    });

    function key(gi, ci) { return gi + ':' + ci; }

    function countFirst(gi) {
      var n = 0;
      for (var i = 0; i < 6; i++) if (solved[key(gi, i)]) n++;
      return n;
    }

    function unlockOthers(gi, exceptCi) {
      var opened = false;
      for (var i = 0; i < 6; i++) {
        if (i !== exceptCi && lock[key(gi, i)]) {
          delete lock[key(gi, i)];
          delete picks[key(gi, i)];
          opened = true;
        }
      }
      return opened;
    }

    function choose(pi) {
      var g = GAMES[mode], c = g.cases[idx], id = key(mode, idx);
      if (picks[id] != null) {
        setMsg(q('Câu này đã hiện kết quả rồi; con chuyển sang câu khác nhé.',
          'This case already shows its result; switch to another case.'));
        return;
      }
      picks[id] = pi;
      if (pi === c.answer) {
        var opened = unlockOthers(mode, idx);
        solved[id] = true;
        var count = countFirst(mode);
        if (count >= NEED) done(TASKS[mode]);
        setMsg(q(c.why.vi + (opened ? ' Câu khoá trước đó đã mở lại.' : '') + ' (' + count + '/' + NEED + ')',
          c.why.en + (opened ? ' Previously locked cases reopened.' : '') + ' (' + count + '/' + NEED + ')'));
      } else {
        lock[id] = true;
        var allLocked = true;
        for (var i = 0; i < 6; i++) {
          var k = key(mode, i);
          if (!solved[k] && !lock[k]) allLocked = false;
        }
        if (allLocked) {
          for (var j = 0; j < 6; j++) {
            var kj = key(mode, j);
            if (lock[kj]) { delete lock[kj]; delete picks[kj]; }
          }
          setMsg(q('Chưa khớp! ' + c.why.vi + ' Các câu sai đã mở lại, con bấm thử lại nhé.',
            'Not quite! ' + c.why.en + ' Missed cases reopened; try again.'));
        } else {
          setMsg(q('Chưa khớp! ' + c.why.vi + ' Con sang câu khác để mở lại câu này nhé.',
            'Not quite! ' + c.why.en + ' Try another case to reopen this one.'));
        }
      }
      render(true);
    }

    function setMsg(t) {
      msg.innerHTML = '';
      msg.appendChild(bi(t));
    }

    function render(keepMsg) {
      var g = GAMES[mode], c = g.cases[idx], id = key(mode, idx);
      modeBtns.forEach(function (b, gi) { b.setAttribute('aria-pressed', String(gi === mode)); });
      ruleBox.innerHTML = '';
      ruleBox.appendChild(bi(g.rule));

      caseBtns.forEach(function (b, ci) {
        var cid = key(mode, ci);
        b.innerHTML = '';
        b.appendChild(bi(g.cases[ci].label));
        b.setAttribute('aria-pressed', String(ci === idx));
        b.setAttribute('data-mark', solved[cid] ? 'ok' : (lock[cid] ? 'lock' : ''));
      });

      var revealed = picks[id] != null;
      pic.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" class="kl-svg">' +
        c.draw(revealed) + '</svg>';

      promptEl.innerHTML = '';
      promptEl.appendChild(bi(c.prompt));

      pickBtns.forEach(function (b, pi) {
        b.innerHTML = '';
        b.appendChild(bi(c.opts[pi]));
        b.setAttribute('aria-pressed', String(picks[id] === pi));
      });

      if (!keepMsg) {
        if (revealed) {
          setMsg(q('Câu này đã hiện kết quả: ' + c.why.vi, 'Result shown: ' + c.why.en));
        } else {
          setMsg(q('Đoán trước rồi bấm chọn một trong ba nút trên nhé.', 'Predict first, then pick one of the three buttons above.'));
        }
      }
    }

    el.appendChild(modeRow);
    el.appendChild(ruleBox);
    el.appendChild(caseRow);
    el.appendChild(pic);
    el.appendChild(promptEl);
    el.appendChild(pickRow);
    el.appendChild(msg);
    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED, draw: D };
  KL.registerWidget('b8-jumping-spider/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

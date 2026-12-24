/* Lesson: b8-body-overview — Khái quát về cơ thể người (KHTN 8 KNTT · Bài 30). */
/* Nguồn y khoa (đọc 24/12/2026; chỉ lấy ý, lời tự viết):
 *   tiêu chảy làm mất nước, mất nước nặng thì tim đập nhanh: https://medlineplus.gov/ency/article/000982.htm
 *   gắng sức mạnh làm giảm máu tới ruột (tóm tắt trên PubMed, PMID 24791919): https://doi.org/10.1007/s40279-014-0153-2 */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card, arrow = root.KL.svg.arrow;

  /* ---------- drawing: organs of a trunk seen from the front, middle x = 0; left of the picture = the person's RIGHT ---------- */
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', PURPLE = '#7c3aed', ORANGE = '#c2410c', ROSE = '#be185d', DARK = '#0f172a';
  function lab(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 23, weight: 800, fill: color || DARK, anchor: anchor }); }
  function pa(d, f, s, w, ex) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (s || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round" ' + (ex || '') + '/>'; }
  function ln(a, b, c, w, ex) { return pa('M' + a[0] + ',' + a[1] + 'L' + b[0] + ',' + b[1], 'none', c, w, ex); }
  function rc(x, y, w, h, f, s, r, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + f + '" stroke="' + (s || 'none') + '" stroke-width="' + (k || 2.5) + '"/>'; }
  function ci(x, y, r, f, s, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + (s || 'none') + '" stroke-width="' + (w || 0) + '"/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + s + '</g>'; }

  function heart() { return pa('M-2,-18C-16,-30 -30,-12 -16,6L6,28C22,14 30,-2 22,-16C14,-28 2,-26 -2,-18Z', '#dc2626', '#7f1d1d', 2.5, 'class="heart"') + pa('M2,-20C2,-34 14,-34 14,-24M-6,-20V-34', 'none', '#7f1d1d', 4); }
  function lungs() { return pa('M-14,-52C-40,-56 -58,-10 -56,34C-40,36 -22,28 -14,20Z', '#fbcfe8', ROSE, 2.5, 'class="lung"') + pa('M14,-52C40,-56 58,-10 56,34C44,36 36,30 32,18C22,8 14,-4 14,-14Z', '#fbcfe8', ROSE, 2.5, 'class="lung"') + pa('M0,-84V-58L-12,-40M0,-58L12,-40', 'none', '#64748b', 5); }
  function brain() { return pa('M-26,8C-36,-6 -26,-24 -10,-22C-2,-32 18,-30 22,-18C36,-14 34,6 22,8C14,18 -14,18 -26,8Z', '#fbcfe8', '#9d174d', 2.5, 'class="brain"') + pa('M0,-26V12M-22,-6C-14,-12 -10,-2 -4,-8M22,-6C14,-12 10,-2 4,-8M-14,8C-10,2 -6,6 -4,2M14,8C10,2 6,6 4,2', 'none', '#9d174d', 2); }
  function gut() { var d = 'M-34,2H30C42,2 42,18 30,18H-24C-36,18 -36,34 -24,34H28C40,34 40,50 28,50H-4'; return pa(d, 'none', '#9a3412', 13) + pa(d, 'none', '#fdba74', 8, 'class="gut"'); }
  function liver() { return pa('M-56,-2C-40,-20 -4,-20 18,-14C16,0 0,8 -10,14C-22,28 -48,34 -56,22Z', '#92400e', '#451a03', 2.5, 'class="liver"'); }
  function stomach() { return pa('M14,-18C22,-14 26,-12 38,-12C56,-8 52,24 30,28C16,30 4,24 0,16C10,16 20,12 18,2Z', '#fecaca', RED, 2.5, 'class="stomach"'); }
  function muscle() { return pa('M-16,-34C-26,-10 -14,8 -12,34H8C12,10 22,-8 14,-34Z', '#ef4444', '#991b1b', 2.5, 'class="muscle"') + pa('M-8,-26Q-12,0 -6,28M4,-28Q6,0 2,28', 'none', '#fecaca', 2.5); }

  /* Hook: a runner and three things that change; why they change together is only asked */
  function runner() { return ci(16, -78, 15, '#fcd9b6', '#9a3412', 2.5) + pa('M1,-84C0,-100 26,-104 31,-86C22,-90 10,-90 1,-84Z', '#1f2937') + pa('M12,-60L0,-14', 'none', '#2563eb', 24) + pa('M12,-54L34,-36L50,-50M8,-54L-18,-42L-28,-20', 'none', '#fcd9b6', 9) + pa('M2,-8L26,14L16,44M-2,-8L-20,20L-48,18', 'none', '#1e3a8a', 12) + pa('M16,46H30M-50,18L-56,6', 'none', '#dc2626', 8); }
  var picHook = card(ln([20, 172], [180, 172], '#94a3b8', 4) + at(98, 124, 1, runner()) +
    at(252, 48, 0.95, heart()) + lab(288, 52, 'Tim đập', 'Heart', RED, 'start') + at(250, 124, 0.5, lungs()) + lab(288, 120, 'Phổi thở', 'Lungs', ROSE, 'start') +
    pa('M242,176C232,192 232,204 242,204C252,204 252,192 242,176Z', '#7dd3fc', BLUE, 2) + pa('M264,184C256,196 256,206 264,206C272,206 272,196 264,184Z', '#7dd3fc', BLUE, 2) + lab(288, 190, 'Mồ hôi', 'Sweat', BLUE, 'start'), 232);

  /* A slice through an arm: only the outermost and innermost parts are named (b8bo-p4 asks for the order) */
  var picArm = card(ci(120, 124, 96, '#fcd9b6', '#9a3412', 5) + ci(120, 124, 84, '#fde68a', '#eab308', 2) + ci(120, 124, 66, '#ef4444', '#991b1b', 2) +
    pa('M76,92Q98,112 74,140M100,70Q118,86 140,70M166,94Q146,116 168,146M98,178Q120,162 146,178', 'none', '#fecaca', 3) + ci(120, 124, 24, '#f8fafc', '#94a3b8', 4) + ci(120, 124, 9, '#fcd34d') +
    ln([206, 84], [238, 70], INK, 2) + lab(244, 72, 'Da', 'Skin', '#9a3412', 'start') + ln([146, 130], [238, 150], INK, 2) + lab(244, 152, 'Xương', 'Bone', INK, 'start') + lab(200, 250, 'Mặt cắt ngang cánh tay', 'Slice through an arm'), 286);

  /* The two cavities and the domed diaphragm */
  var picTorso = card(at(105, 116, 1, pa('M-22,-104V-90C-60,-86 -78,-76 -80,-50V140H80V-50C78,-76 60,-86 22,-90V-104Z', '#ffedd5', '#9a3412', 2.5) +
      lungs() + at(8, 4, 0.8, heart()) + pa('M-66,52C-40,26 40,26 66,52', 'none', '#dc2626', 7, 'class="diaphragm"') + at(0, 72, 1, stomach() + liver()) + at(0, 96, 0.8, gut())) +
    ln([170, 92], [204, 92], INK, 2) + lab(210, 92, 'Khoang ngực', 'Chest cavity', ROSE, 'start') + ln([172, 166], [204, 160], RED, 2) + lab(210, 160, 'Cơ hoành', 'Diaphragm', RED, 'start') +
    ln([152, 226], [204, 226], INK, 2) + lab(210, 228, 'Khoang bụng', 'Abdomen', ORANGE, 'start'), 274);

  /* One control centre, signals to three different organs */
  var picControl = card(at(200, 60, 1.3, brain()) + arrow(172, 92, 104, 136, PURPLE, 4) + arrow(200, 96, 200, 136, PURPLE, 4) + arrow(228, 92, 296, 136, PURPLE, 4) +
    at(84, 182, 0.62, lungs()) + at(200, 176, 1, heart()) + at(310, 172, 1, muscle()) + lab(84, 232, 'Phổi', 'Lungs', ROSE) + lab(200, 232, 'Tim', 'Heart', RED) + lab(310, 232, 'Cơ', 'Muscle', RED) + lab(318, 50, 'Tín hiệu', 'Signals', PURPLE), 268);

  /* b8bo-p5: more blood to the leg muscle; what that means for the stomach and gut is only asked */
  var picBall = card(at(200, 62, 1.15, heart()) + arrow(234, 72, 302, 106, '#dc2626', 11) + ln([166, 72], [112, 98], '#dc2626', 4, 'stroke-dasharray="3 10"') + T(118, 62, '?', '?', { size: 34, weight: 800, fill: PURPLE }) +
    at(44, 124, 0.95, stomach()) + at(80, 158, 0.8, gut()) + at(332, 146, 1.35, muscle()) +
    lab(200, 128, 'Tim', 'Heart', RED) + lab(82, 226, 'Dạ dày, ruột', 'Stomach, gut', ORANGE) + lab(330, 226, 'Cơ chân', 'Leg muscle', RED) + lab(322, 46, 'Nhiều máu', 'More blood', RED), 262);

  /* Summary: eight tiles, one picture for each system */
  function sys(x, y, vi, en, c, ic) { return rc(x, y, 186, 62, '#fff', c, 12, 2) + ic + lab(x + 60, y + 27, vi, en, c, 'start'); }
  var picMap = card(lab(200, 28, 'Tám hệ, một cơ thể', 'Eight systems, one body') +
    sys(10, 64, 'Vận động', 'Movement', RED, at(38, 96, 0.62, muscle())) + sys(204, 64, 'Tuần hoàn', 'Circulation', RED, at(233, 95, 0.7, heart())) +
    sys(10, 134, 'Hô hấp', 'Breathing', ROSE, at(38, 170, 0.38, lungs())) + sys(204, 134, 'Tiêu hoá', 'Digestion', ORANGE, at(233, 154, 0.5, gut())) +
    sys(10, 204, 'Bài tiết', 'Excretion', RED, pa('M42,216C22,210 20,256 42,252C50,248 42,240 42,234C42,228 50,220 42,216Z', '#fca5a5', RED, 2.5)) + sys(204, 204, 'Thần kinh', 'Nervous', '#9d174d', at(234, 238, 0.68, brain())) +
    sys(10, 274, 'Nội tiết', 'Hormones', PURPLE, pa('M38,288C28,302 28,318 38,318C48,318 48,302 38,288Z', '#ddd6fe', PURPLE, 2.5)) + sys(204, 274, 'Sinh dục', 'Reproduction', '#be123c', ci(233, 304, 13, '#fecdd3', '#be123c', 2.5) + ci(233, 304, 4, '#be123c')), 346);

  root.KL.registerLesson({
    id: 'b8-body-overview',
    version: 2,
    minutes: 30,
    summary: {
      vi: 'Tim, phổi, dạ dày, não bộ ở đâu trong cơ thể và 8 hệ cơ quan phối hợp ra sao để giữ cơ thể sống khoẻ?',
      en: 'Where do the heart, lungs, stomach, and brain sit, and how do 8 organ systems work together to keep you alive?'
    },
    terms: [
      { vi: 'hệ cơ quan', en: 'organ system' },
      { vi: 'khoang ngực và khoang bụng', en: 'thoracic and abdominal cavities' },
      { vi: 'cơ hoành', en: 'diaphragm' },
      { vi: 'điều hoà cơ thể', en: 'body regulation' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cô Định', verified: '2026-12-17', title: { vi: 'Các hệ cơ quan trong cơ thể người', en: 'Organ systems of the human body' }, url: 'https://www.youtube.com/watch?v=0ml6j2jsoW0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Khái quát về cơ thể người', en: 'Overview of the human body' }, url: 'https://www.youtube.com/watch?v=quFS1cVpM_E' },
      { kind: 'video', lang: 'vi', source: 'Vật lý THPT QT', verified: '2026-12-17', title: { vi: 'Bài giảng khái quát cơ thể người', en: 'Lesson on the human body' }, url: 'https://www.youtube.com/watch?v=N3LYbj2_aGk' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Human body systems overview (Amoeba Sisters)', en: 'Human body systems overview (Amoeba Sisters)' },
        url: 'https://www.youtube.com/results?search_query=Amoeba+Sisters+human+body+systems+overview'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Thoracic and abdominal cavities and diaphragm', en: 'Thoracic and abdominal cavities and diaphragm' },
        url: 'https://www.youtube.com/results?search_query=thoracic+cavity+abdominal+cavity+diaphragm+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Khi con chạy nước rút qua sân trường, chân guồng nhanh, tim đập mạnh, phổi thở dốc và da đổ mồ hôi cùng một lúc.',
          en: 'When you sprint across the schoolyard, your legs pump, heart races, lungs heave, and skin sweats all at once.'
        },
        prompt: {
          vi: 'Vì sao nhiều bộ phận khác nhau trên cơ thể lại thay đổi nhịp nhàng cùng lúc khi chạy?',
          en: 'Why do so many different body parts adjust smoothly together during a sprint?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Một bạn đang chạy; bên cạnh là tim, hai lá phổi và giọt mồ hôi.',
            en: 'A child running, with a heart, two lungs and drops of sweat beside them.'
          }
        },
        options: [
          { text: { vi: 'Các hệ cơ quan phối hợp, có bộ phận điều khiển chung', en: 'Organ systems work together under shared control' } },
          { text: { vi: 'Mỗi hệ tự làm việc riêng, tình cờ tăng cùng lúc', en: 'Each system works alone and speeds up by chance' } },
          { text: { vi: 'Chân nóng lên nên truyền hơi nóng làm tim đập nhanh', en: 'Warm legs pass heat on, which makes the heart race' } },
          { text: { vi: 'Phổi thở nhanh trước rồi kéo các bộ phận khác theo', en: 'The lungs speed up first and pull the rest along' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Cơ thể người là một khối thống nhất gồm 8 hệ cơ quan luôn phối hợp nhịp nhàng nhờ có bộ phận điều hoà chung.',
          en: 'The human body works as one unified whole of 8 organ systems coordinated by shared regulatory control.'
        }
      },
      explore: {
        intro: {
          vi: 'Con bấm tên từng cơ quan, xem nó nằm ở đâu rồi ghép vào đúng hệ. Chọn nhầm thì ghép một cơ quan khác trước rồi mới thử lại.',
          en: 'Press the name of an organ, see where it lies, then match it to its system. After a wrong pick, place another organ first, then try again.'
        },
        widget: 'b8-body-overview/organ-match',
        tasks: [
          {
            id: 'thoracic',
            text: { vi: 'Ghép đúng ngay lần chọn đầu ít nhất 1 cơ quan ở khoang ngực.', en: 'Match at least 1 organ of the thoracic cavity on the first pick.' },
            auto: true
          },
          {
            id: 'abdominal',
            text: { vi: 'Ghép đúng ngay lần chọn đầu ít nhất 1 cơ quan ở khoang bụng.', en: 'Match at least 1 organ of the abdominal cavity on the first pick.' },
            auto: true
          },
          {
            id: 'four',
            text: { vi: 'Ghép đúng ngay lần chọn đầu tổng cộng ít nhất 4 cơ quan.', en: 'Match at least 4 organs in all on the first pick.' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Cơ thể gồm đầu, cổ, thân, tay và chân. Lớp mỡ nằm ngay dưới da, còn cơ bám vào xương.',
                  en: 'The body has a head, neck, trunk, arms and legs. Fat lies just under the skin, and muscles attach to bones.'
                },
                svg: picArm,
                alt: { vi: 'Mặt cắt ngang cánh tay, ghi tên lớp ngoài cùng là da và phần trong cùng là xương.', en: 'A slice through an arm, labelling the skin outside and the bone at the centre.' }
              },
              {
                text: {
                  vi: 'Trong thân, cơ hoành là tấm cơ hình vòm ngăn khoang ngực với khoang bụng.',
                  en: 'Inside the trunk, the diaphragm is a domed muscle that divides the chest cavity from the abdominal cavity.'
                },
                svg: picTorso,
                alt: { vi: 'Thân người nhìn từ trước: cơ hoành hình vòm nằm giữa khoang ngực và khoang bụng.', en: 'The trunk from the front: a domed diaphragm lies between the chest and abdominal cavities.' }
              },
              {
                text: {
                  vi: 'Tám hệ cơ quan đảm nhiệm việc riêng nhưng luôn phối hợp thống nhất nhờ có bộ phận điều hoà chung.',
                  en: 'Eight organ systems handle distinct roles yet act as one unified body under shared regulatory control.'
                },
                svg: picControl,
                alt: { vi: 'Não gửi tín hiệu tới phổi, tim và cơ.', en: 'The brain sends signals to the lungs, heart and muscle.' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Cơ thể người có 8 hệ cơ quan: vận động, tuần hoàn, hô hấp, tiêu hoá, bài tiết, thần kinh (cùng giác quan), nội tiết và sinh dục.',
              en: 'Humans have 8 organ systems: musculoskeletal, circulatory, respiratory, digestive, excretory, nervous (with the senses), endocrine and reproductive.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8bo-c1', type: 'mcq', kind: 'explain',
              prompt: { vi: 'Ăn quá no, nhiều người thấy khó hít thật sâu. Điều gì giải thích hợp lí nhất?', en: 'After eating too much, many people find it hard to take a deep breath. What explains it best?' },
              options: [
                { text: { vi: 'Thức ăn từ dạ dày tràn sang chiếm chỗ của phổi', en: 'Food from the stomach spills over into lung space' },
                  feedback: { vi: 'Thức ăn ở trong ống tiêu hoá. Cơ hoành ngăn khoang bụng với khoang ngực nên thức ăn không sang chỗ phổi.', en: 'Food stays in the digestive tract. The diaphragm divides the two cavities, so food does not move into lung space.' } },
                { text: { vi: 'Dạ dày căng đẩy lên nên cơ hoành khó hạ xuống', en: 'A full stomach pushes up, so the diaphragm lowers less' }, correct: true,
                  feedback: { vi: 'Khi hít vào, cơ hoành hạ xuống về phía bụng. Bụng đang căng thì nó khó hạ thêm. Ngồi nghỉ một lúc là dễ chịu hơn.', en: 'When you breathe in, the diaphragm lowers toward the belly. A full belly leaves it less room. Resting a while helps.' } },
                { text: { vi: 'Phổi phải ngừng nhận khí để nhường máu cho bụng', en: 'The lungs must stop taking in air to give the gut blood' },
                  feedback: { vi: 'Lúc nào phổi cũng nhận khí. Người ta chỉ khó thở sâu hơn một chút khi bụng căng.', en: 'The lungs take in air all the time. A tight belly only makes a deep breath a little harder.' } }
              ],
              explain: { vi: 'Khoang ngực và khoang bụng nằm sát nhau, chỉ cách một tấm cơ hoành. Vì vậy chuyện ở bụng có thể ảnh hưởng tới việc thở.', en: 'The chest and abdominal cavities lie next to each other with only the diaphragm between them, so what happens in the belly can affect breathing.' }
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picMap,
          alt: { vi: 'Tám ô có hình, mỗi ô là một hệ cơ quan.', en: 'Eight picture tiles, one for each organ system.' }
        },
        keyPoints: [
          {
            text: { vi: 'Cơ thể gồm đầu, cổ, thân, tay và chân; xương nâng đỡ bên trong.', en: 'The body has a head, neck, trunk, arms and legs; bones support it.' },
            svg: picArm,
            alt: { vi: 'Mặt cắt ngang cánh tay: da ở ngoài cùng, xương ở trong cùng.', en: 'A slice through an arm: skin outside, bone at the centre.' }
          },
          {
            text: { vi: 'Cơ hoành ngăn khoang ngực (tim, phổi) với khoang bụng.', en: 'Diaphragm separates thoracic (heart, lungs) and abdominal cavities.' },
            svg: picTorso,
            alt: { vi: 'Thân người nhìn từ trước, cơ hoành nằm giữa hai khoang.', en: 'The trunk from the front, with the diaphragm between the two cavities.' }
          },
          {
            text: { vi: 'Tám hệ cơ quan luôn phối hợp thành một khối thống nhất.', en: 'Eight organ systems constantly coordinate as one unified whole.' },
            svg: picControl,
            alt: { vi: 'Não gửi tín hiệu tới phổi, tim và cơ.', en: 'The brain sends signals to the lungs, heart and muscle.' }
          }
        ],
        links: [
          {
            lesson: 'b8-movement',
            note: {
              vi: 'Đi sâu vào cấu tạo xương, cơ, khớp và cách giữ tư thế đúng trong hệ vận động.',
              en: 'Explore bones, muscles, joints, and healthy posture in the musculoskeletal system.'
            }
          },
          {
            lesson: 'b8-digestion',
            note: {
              vi: 'Tìm hiểu chi tiết hành trình biến đổi thức ăn và hấp thụ dinh dưỡng của hệ tiêu hoá.',
              en: 'Follow how food is broken down and nutrients are absorbed in the digestive system.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bo-p1', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Trời lạnh, Hà ít ra mồ hôi và đi tiểu nhiều hơn. Cơ quan nào đã lấy phần nước dư ra khỏi máu?', en: 'In cold weather Ha sweats less and passes urine more often. Which organ took the extra water out of the blood?' },
            options: [
              { text: { vi: 'Bóng đái', en: 'Bladder' },
                feedback: { vi: 'Bóng đái chỉ chứa nước tiểu. Nước đã được lấy khỏi máu từ trước đó, ở thận.', en: 'The bladder only stores urine. The water had already left the blood, in the kidneys.' } },
              { text: { vi: 'Thận', en: 'Kidneys' }, correct: true,
                feedback: { vi: 'Thận lọc máu và đưa phần nước dư vào nước tiểu, rồi nước tiểu mới xuống bóng đái.', en: 'Kidneys filter blood and pass extra water into urine, which then runs down to the bladder.' } },
              { text: { vi: 'Dạ dày', en: 'Stomach' },
                feedback: { vi: 'Dạ dày chứa và nghiền thức ăn, không lấy nước ra khỏi máu để thải đi.', en: 'The stomach holds and churns food. It does not take water out of blood for removal.' } },
              { text: { vi: 'Ruột già', en: 'Large bowel' },
                feedback: { vi: 'Ruột già lấy nước từ chất bã vào máu, tức là theo chiều ngược lại.', en: 'The large bowel takes water from waste into the blood, which is the opposite direction.' } }
            ],
            explain: { vi: 'Hệ bài tiết giữ cho lượng nước trong cơ thể ổn định: ra ít mồ hôi thì thận tạo nhiều nước tiểu hơn.', en: 'The excretory system keeps body water steady: when you sweat less, the kidneys make more urine.' }
          },
          {
            id: 'b8bo-p2', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam nói: “Hệ hô hấp đưa oxygen tới tận từng tế bào ở ngón chân.” Nam nhầm ở đâu?', en: 'Nam says: "The respiratory system carries oxygen all the way to the cells in your toes." Where is Nam mistaken?' },
            options: [
              { text: { vi: 'Phổi đưa oxygen vào máu, hệ tuần hoàn mới chở đi', en: 'Lungs pass oxygen to blood, then circulation carries it' }, correct: true,
                feedback: { vi: 'Hệ hô hấp lo trao đổi khí ở phổi. Từ phổi tới ngón chân là việc của tim, máu và mạch máu.', en: 'The respiratory system exchanges gases in the lungs. From lungs to toes is the job of heart, blood and vessels.' } },
              { text: { vi: 'Ngón chân ở xa phổi nên tế bào không dùng oxygen', en: 'Toes are far from the lungs, so their cells use none' },
                feedback: { vi: 'Mọi tế bào sống đều cần oxygen, dù ở gần hay xa phổi.', en: 'Every living cell needs oxygen, near the lungs or far from them.' } },
              { text: { vi: 'Oxygen thấm thẳng qua da chân, không đi qua phổi', en: 'Oxygen soaks straight in through the skin of the foot' },
                feedback: { vi: 'Người lấy oxygen chủ yếu qua phổi. Da không cung cấp đủ cho các tế bào bên trong.', en: 'People take in oxygen mainly through the lungs. Skin cannot supply the cells inside.' } },
              { text: { vi: 'Hệ tiêu hoá mới là hệ chở oxygen đi khắp cơ thể', en: 'The digestive system carries oxygen around the body' },
                feedback: { vi: 'Hệ tiêu hoá biến đổi thức ăn và hấp thụ chất dinh dưỡng, không chở oxygen.', en: 'The digestive system breaks down food and absorbs nutrients. It does not carry oxygen.' } }
            ],
            explain: { vi: 'Hai hệ nối tiếp nhau: hô hấp lấy oxygen vào, tuần hoàn chở tới từng tế bào.', en: 'Two systems work in turn: respiration brings oxygen in and circulation carries it to each cell.' }
          },
          {
            id: 'b8bo-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một người bị tiêu chảy nặng, mất nhiều nước. Vì sao tim của người đó đập nhanh hơn?', en: 'A person with bad diarrhoea loses a lot of water. Why does their heart beat faster?' },
            options: [
              { text: { vi: 'Ruột co bóp mạnh nên kéo theo tim đập cùng nhịp', en: 'The gut squeezes hard and drags the heart along with it' },
                feedback: { vi: 'Tim có nhịp riêng, không bị ruột kéo theo. Điều thay đổi là lượng dịch trong máu.', en: 'The heart has its own rhythm and is not pulled along by the gut. What changes is the amount of fluid in the blood.' } },
              { text: { vi: 'Máu ít nước đi nên tim đập nhanh hơn để bù lại', en: 'Blood has less water, so the heart beats faster to make up' }, correct: true,
                feedback: { vi: 'Nước của máu lấy một phần từ ruột. Mất nhiều nước thì máu ít đi, tim phải đập nhanh hơn để máu vẫn tới đủ nơi.', en: 'Some of the water in blood comes from the gut. When much is lost there is less blood, so the heart beats faster to keep every part supplied.' } },
              { text: { vi: 'Thận gửi hết nước tiểu ngược về tim để bù vào máu', en: 'The kidneys send all the urine back to the heart instead' },
                feedback: { vi: 'Nước tiểu đã tạo ra thì không quay lại tim. Khi thiếu nước, thận tạo ít nước tiểu hơn.', en: 'Urine never flows back to the heart. When water is short, the kidneys simply make less of it.' } },
              { text: { vi: 'Phổi ngừng làm việc nên tim phải lấy oxygen thay phổi', en: 'The lungs stop, so the heart takes in oxygen for them' },
                feedback: { vi: 'Phổi vẫn làm việc, và tim không lấy được oxygen từ không khí.', en: 'The lungs keep working, and the heart cannot take oxygen from air.' } }
            ],
            explain: { vi: 'Hệ tiêu hoá, tuần hoàn và bài tiết dùng chung nước trong cơ thể nên một hệ trục trặc là hệ khác đổi theo. Tiêu chảy nhiều lần thì con báo ngay người lớn để được bù nước và đi khám.', en: 'The digestive, circulatory and excretory systems share the body’s water, so trouble in one changes the others. If you have diarrhoea many times, tell an adult at once to get fluids and see a doctor.' }
          },
          {
            id: 'b8bo-p4', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi tiêm bắp, thuốc phải tới được lớp cơ. Kim của nhân viên y tế lần lượt đi qua những lớp nào?', en: 'In a shot into muscle, the medicine must reach the muscle layer. Which layers does the health worker’s needle pass, in order?' },
            options: [
              { text: { vi: 'Da → cơ → lớp mỡ', en: 'Skin → muscle → fat' },
                feedback: { vi: 'Lớp mỡ nằm ngay dưới da nên kim gặp mỡ trước khi tới cơ.', en: 'Fat lies just under the skin, so the needle meets fat before muscle.' } },
              { text: { vi: 'Lớp mỡ → da → cơ', en: 'Fat → skin → muscle' },
                feedback: { vi: 'Da bọc ngoài cùng nên kim phải qua da trước tiên.', en: 'Skin is the outer cover, so the needle passes skin first.' } },
              { text: { vi: 'Da → lớp mỡ → cơ', en: 'Skin → fat → muscle' }, correct: true,
                feedback: { vi: 'Da ở ngoài cùng, mỡ ngay dưới da, cơ nằm sâu hơn và bám vào xương.', en: 'Skin is outermost, fat lies just under it, and muscle is deeper, attached to bone.' } },
              { text: { vi: 'Da → xương → cơ', en: 'Skin → bone → muscle' },
                feedback: { vi: 'Xương nằm trong cùng. Kim tiêm bắp dừng ở lớp cơ, không tới xương.', en: 'Bone is the deepest. A shot into muscle stops in the muscle and does not reach bone.' } }
            ],
            explain: { vi: 'Biết vị trí các lớp giúp nhân viên y tế chọn kim đủ dài. Chỉ nhân viên y tế mới được tiêm.', en: 'Knowing where the layers lie helps health workers choose a long enough needle. Only health workers give shots.' }
          },
          {
            id: 'b8bo-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picBall, alt: { vi: 'Từ tim, một mũi tên to đi tới cơ chân, một đường đứt nét có dấu hỏi đi tới dạ dày và ruột.', en: 'From the heart, a thick arrow goes to a leg muscle and a dashed line with a question mark goes to the stomach and gut.' } },
            prompt: { vi: 'Vừa ăn cơm xong, một bạn ra đá bóng hết sức. Nhiều máu dồn tới cơ chân. Lúc đó việc tiêu hoá bữa cơm thường thế nào?', en: 'Right after lunch, a student plays football as hard as possible. Much of the blood goes to the leg muscles. What usually happens to digestion then?' },
            options: [
              { text: { vi: 'Nhanh hơn, vì chân chạy giúp nghiền nhỏ thức ăn', en: 'It speeds up, as running legs help to grind the food' },
                feedback: { vi: 'Cơ chân không nghiền thức ăn. Dạ dày có lớp cơ riêng để co bóp.', en: 'Leg muscles do not grind food. The stomach has its own muscle layer for churning.' } },
              { text: { vi: 'Chậm lại, vì máu tới dạ dày và ruột ít đi', en: 'It slows, as less blood reaches the stomach and gut' }, correct: true,
                feedback: { vi: 'Dạ dày và ruột cần máu để tiết dịch và hấp thụ. Máu dồn tới cơ chân thì phần của chúng ít đi một lúc.', en: 'The stomach and gut need blood to make juices and to absorb food. While the legs take more, they get less for a time.' } },
              { text: { vi: 'Vẫn y như cũ, vì mỗi hệ có một dòng máu riêng', en: 'It stays the same, as each system has its own blood' },
                feedback: { vi: 'Cả cơ thể dùng chung một dòng máu, nên chỗ này nhận nhiều thì chỗ khác nhận ít hơn.', en: 'The whole body shares one bloodstream, so when one part gets more, another gets less.' } },
              { text: { vi: 'Dừng hẳn, vì chân lấy hết máu của ruột', en: 'It stops for good, as legs take all the blood' },
                feedback: { vi: 'Máu tới dạ dày và ruột ít đi, nhưng không hết. Khi nghỉ, máu lại tới đó nhiều hơn.', en: 'Less blood reaches the stomach and gut, but never none. At rest more flows there again.' } }
            ],
            explain: { vi: 'Vận động, tuần hoàn và tiêu hoá ảnh hưởng tới nhau qua dòng máu chung. Ăn no xong, con nghỉ một lúc rồi hãy chạy nhảy.', en: 'Movement, circulation and digestion affect one another through the shared blood. After a big meal, rest a while before you run about.' }
          },
          {
            id: 'b8bo-p6', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Người bệnh đái tháo đường được tiêm insulin (một hormone) ở bụng. Vì sao đường huyết của cả cơ thể lại thay đổi?', en: 'A person with diabetes has insulin (a hormone) injected at the belly. Why does blood sugar change for the whole body?' },
            options: [
              { text: { vi: 'Insulin thấm vào máu rồi theo máu đi khắp nơi', en: 'Insulin enters the blood and travels everywhere with it' }, correct: true,
                feedback: { vi: 'Hormone đi theo máu, nên tiêm ở một chỗ mà tác dụng tới gan, cơ và nhiều nơi khác.', en: 'Hormones travel in blood, so a shot in one place reaches the liver, muscles and many other parts.' } },
              { text: { vi: 'Insulin chạy theo dây thần kinh tới từng cơ quan', en: 'Insulin runs along the nerves to every single organ' },
                feedback: { vi: 'Dây thần kinh truyền xung thần kinh. Hormone như insulin đi theo máu.', en: 'Nerves carry nerve signals. Hormones such as insulin travel in blood.' } },
              { text: { vi: 'Insulin rơi vào dạ dày và phá hết đường ở đó', en: 'Insulin drops into the stomach and destroys the sugar' },
                feedback: { vi: 'Insulin được tiêm vào lớp mỡ dưới da, không vào dạ dày. Nó giúp tế bào nhận glucose từ máu.', en: 'Insulin goes into the fat under the skin, not the stomach. It helps cells take in glucose from blood.' } }
            ],
            explain: { vi: 'Hệ nội tiết tạo hormone, hệ tuần hoàn chở hormone. Việc tiêm insulin luôn theo chỉ định của bác sĩ.', en: 'The endocrine system makes hormones and circulation carries them. Insulin is only ever used as a doctor directs.' }
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng hiểu biết về sự phối hợp các hệ cơ quan vào sinh hoạt hằng ngày.',
          en: 'Apply organ system coordination to everyday activities.'
        },
        questions: [
          {
            id: 'b8bo-a1', type: 'open', kind: 'real-world',
            prompt: { vi: 'Con thổi sáo một bài. Kể ít nhất 3 hệ cơ quan đang làm việc và nói mỗi hệ giúp gì.', en: 'You play a tune on a flute. Name at least 3 organ systems at work and say how each one helps.' },
            model: { vi: 'Hệ hô hấp đẩy hơi ra để thổi. Hệ vận động giúp ngón tay bấm lỗ sáo và môi giữ đúng tư thế. Hệ thần kinh cùng giác quan nghe tiếng sáo và điều khiển ngón tay. Hệ tuần hoàn chở oxygen và chất dinh dưỡng tới các cơ.', en: 'The respiratory system pushes out the air. The musculoskeletal system moves the fingers and holds the lips. The nervous system and senses hear the notes and guide the fingers. The circulatory system carries oxygen and nutrients to the muscles.' },
            points: [
              { vi: 'Hệ hô hấp tạo luồng hơi để thổi.', en: 'The respiratory system makes the stream of air.' },
              { vi: 'Hệ vận động cho ngón tay và môi cử động.', en: 'The musculoskeletal system moves fingers and lips.' },
              { vi: 'Hệ thần kinh và giác quan nghe và điều khiển, hoặc hệ tuần hoàn chở oxygen tới cơ.', en: 'The nervous system and senses listen and control, or circulation carries oxygen to muscles.' }
            ],
            explain: { vi: 'Chỉ thổi một bài sáo mà nhiều hệ cùng làm việc. Con kể hệ khác cũng được, miễn nói đúng việc của hệ đó.', en: 'Even one flute tune needs many systems. Other systems are fine too, as long as you give their right job.' }
          },
          {
            id: 'b8bo-a2', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Chạm phải cốc nước nóng, con rụt tay trong chớp mắt. Mấy năm dậy thì, giọng nói trầm dần. Lần lượt hệ nào điều khiển chính hai việc đó?', en: 'You touch a hot cup and pull your hand away in a flash. Over the years of puberty your voice slowly gets deeper. Which system mainly controls each, in order?' },
            options: [
              { text: { vi: 'Hệ nội tiết, rồi hệ thần kinh', en: 'Endocrine, then nervous system' },
                feedback: { vi: 'Ngược thứ tự. Rụt tay cần tín hiệu rất nhanh, còn giọng nói đổi dần trong nhiều năm là nhờ hormone.', en: 'The order is reversed. Pulling away needs a very fast signal, while a voice that changes over years depends on hormones.' } },
              { text: { vi: 'Hệ thần kinh, rồi hệ nội tiết', en: 'Nervous, then endocrine system' }, correct: true,
                feedback: { vi: 'Tín hiệu thần kinh truyền rất nhanh. Hormone tác dụng chậm hơn và kéo dài, như hormone sinh dục ở tuổi dậy thì.', en: 'Nerve signals are very fast. Hormones act more slowly and for longer, as sex hormones do in puberty.' } },
              { text: { vi: 'Hệ vận động, rồi hệ tiêu hoá', en: 'Muscular, then digestive system' },
                feedback: { vi: 'Cơ làm động tác rụt tay và thức ăn giúp con lớn, nhưng điều khiển hai việc đó là hệ thần kinh và hệ nội tiết.', en: 'Muscles pull the hand and food helps you grow, but the nervous and endocrine systems are in control.' } }
            ],
            explain: { vi: 'Hai hệ điều khiển cả cơ thể: thần kinh nhanh và ngắn, nội tiết chậm và lâu dài. Mỗi bạn dậy thì vào lúc khác nhau, đều bình thường.', en: 'Two systems control the body: nerves act fast and briefly, hormones slowly and for long. Everyone reaches puberty at a different time, and that is normal.' }
          },
          {
            id: 'b8bo-a3', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Hình vẽ một người nhìn từ trước. Trên trang giấy, gan nằm lệch bên trái, dưới cơ hoành. Trong cơ thể người đó, gan ở đâu?', en: 'A drawing shows a person from the front. On the page the liver is to the left, below the diaphragm. Where is it in that person’s body?' },
            options: [
              { text: { vi: 'Khoang bụng, bên phải của người đó', en: 'Abdominal cavity, on their right' }, correct: true,
                feedback: { vi: 'Người trong hình quay mặt về phía con, nên bên trái trang giấy là bên phải của họ.', en: 'The person faces you, so the left side of the page is their right side.' } },
              { text: { vi: 'Khoang bụng, bên trái của người đó', en: 'Abdominal cavity, on their left' },
                feedback: { vi: 'Con đang tính theo tay trái của mình. Hãy tưởng tượng người đó đứng đối diện: tay phải của họ ở phía tay trái con.', en: 'You used your own left. Imagine the person facing you: their right hand is on your left-hand side.' } },
              { text: { vi: 'Khoang ngực, bên phải của người đó', en: 'Thoracic cavity, on their right' },
                feedback: { vi: 'Bên phải thì đúng, nhưng dưới cơ hoành là khoang bụng, không phải khoang ngực.', en: 'Their right is correct, but below the diaphragm is the abdominal cavity, not the thoracic one.' } }
            ],
            explain: { vi: 'Khi đọc hình cơ thể người, trái và phải luôn tính theo người trong hình.', en: 'When you read a body diagram, left and right always belong to the person in the picture.' }
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8bo-r1',
            front: { vi: 'Các phần chính bên ngoài cơ thể người?', en: 'Main external parts of the human body?' },
            back: { vi: 'Đầu, cổ, thân, hai tay và hai chân.', en: 'Head, neck, trunk, two arms, and two legs.' }
          },
          {
            id: 'b8bo-r2',
            front: { vi: 'Thứ tự các lớp cấu tạo từ ngoài vào trong?', en: 'Order of body layers from outside to inside?' },
            back: { vi: 'Da → lớp mỡ → lớp cơ → xương.', en: 'Skin → fat layer → muscle → bone.' }
          },
          {
            id: 'b8bo-r3',
            front: { vi: 'Bộ phận nào ngăn cách khoang ngực và khoang bụng?', en: 'What separates the thoracic and abdominal cavities?' },
            back: { vi: 'Cơ hoành (trên: tim lệch trái, phổi; dưới: gan phải, dạ dày trái, ruột, thận).', en: 'The diaphragm (above: heart on left, lungs; below: liver on right, stomach on left, gut, kidneys).' }
          },
          {
            id: 'b8bo-r4',
            front: { vi: 'Kể tên 8 hệ cơ quan chính ở người?', en: 'Name the 8 major human organ systems.' },
            back: { vi: 'Vận động, tuần hoàn, hô hấp, tiêu hoá, bài tiết, thần kinh (và giác quan), nội tiết, sinh dục.', en: 'Musculoskeletal, circulatory, respiratory, digestive, excretory, nervous (with the senses), endocrine, reproductive.' }
          },
          {
            id: 'b8bo-r5',
            front: { vi: 'Hai hệ cơ quan nào điều khiển, điều hoà cả cơ thể?', en: 'Which two systems regulate the whole body?' },
            back: { vi: 'Hệ thần kinh (xung thần kinh) và hệ nội tiết (hormone).', en: 'The nervous system (nerve signals) and endocrine system (hormones).' }
          },
          {
            id: 'b8bo-r6',
            front: { vi: 'Hệ bài tiết giữ nhiệm vụ gì trong 8 hệ cơ quan?', en: 'What role does the excretory system play among the 8 systems?' },
            back: { vi: 'Đưa chất thừa và cặn bã ra ngoài qua thận, phổi, da để giữ cơ thể ổn định.', en: 'Removes excess substances and wastes via kidneys, lungs and skin to keep the body steady.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

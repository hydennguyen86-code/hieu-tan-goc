/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương V Bài 20 (Hiện tượng nhiễm điện do cọ xát). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  function dot(cx, cy, sign, color, cls) {
    return '<circle class="' + cls + '" cx="' + cx + '" cy="' + cy + '" r="10" fill="' + color + '"/>' +
      '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="800">' + sign + '</text>';
  }

  /* 1. Hook figure: plastic comb attracting small paper scraps */
  var picHook = card(
    '<rect x="70" y="34" width="260" height="24" rx="6" fill="#2563eb"/>' +
    '<path d="M90,58 v24 M112,58 v24 M134,58 v24 M156,58 v24 M178,58 v24 M200,58 v24 M222,58 v24 M244,58 v24 M266,58 v24 M288,58 v24 M310,58 v24" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="118" y="108" width="20" height="14" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="2" transform="rotate(-14 128 115)"/>' +
    '<rect x="184" y="102" width="22" height="14" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="2" transform="rotate(10 195 109)"/>' +
    '<rect x="252" y="114" width="20" height="14" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="2" transform="rotate(-8 262 121)"/>' +
    '<line x1="40" y1="158" x2="360" y2="158" stroke="#94a3b8" stroke-width="2.5"/>' +
    T(200, 190, 'Lược nhựa vừa chải tóc hút giấy vụn', 'Rubbed comb lifts paper bits', { size: 18, weight: 700, fill: '#1e293b' }),
    224
  );

  /* 2. Why chain 1: Before vs after rubbing plastic rod (4+, 6-) & wool cloth (4+, 2-); net charge = 0 */
  var picTransfer = (function () {
    var body = '<rect x="16" y="22" width="166" height="134" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<rect x="218" y="22" width="166" height="134" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2.5"/>';
    /* Plastic rod after rubbing: 4+ and 6- */
    var px = [44, 80, 116, 152];
    px.forEach(function (x) { body += dot(x, 52, '+', '#dc2626', 'p-plus'); });
    [44, 80, 116, 152].forEach(function (x) { body += dot(x, 86, '−', '#2563eb', 'p-minus'); });
    [62, 134].forEach(function (x) { body += dot(x, 120, '−', '#2563eb', 'p-minus'); });
    /* Wool cloth after rubbing: 4+ and 2- */
    var wx = [246, 282, 318, 354];
    wx.forEach(function (x) { body += dot(x, 52, '+', '#dc2626', 'w-plus'); });
    [282, 318].forEach(function (x) { body += dot(x, 96, '−', '#2563eb', 'w-minus'); });
    /* Arrow showing 2 electrons moved wool -> plastic */
    body += '<path d="M214,120 H188 M196,113 L187,120 L196,127" fill="none" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round"/>';
    body += T(99, 184, 'Nhựa: 4+, 6− (âm)', 'Plastic: 4+, 6− (−)', { size: 18, weight: 700, fill: '#1e3a8a' });
    body += T(301, 184, 'Len: 4+, 2− (dương)', 'Wool: 4+, 2− (+)', { size: 18, weight: 700, fill: '#9a3412' });
    return card(body, 224);
  })();

  /* 3. Why chain 2: Two suspended spheres — like repel, opposite attract */
  var picInteract = card(
    '<line x1="80" y1="18" x2="54" y2="96" stroke="#64748b" stroke-width="2.5"/>' +
    '<line x1="120" y1="18" x2="146" y2="96" stroke="#64748b" stroke-width="2.5"/>' +
    '<circle cx="54" cy="104" r="20" fill="#2563eb"/><text x="54" y="111" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">−</text>' +
    '<circle cx="146" cy="104" r="20" fill="#2563eb"/><text x="146" y="111" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">−</text>' +
    T(100, 166, 'Cùng dấu: đẩy', 'Like: repel', { size: 18, weight: 700, fill: '#c2410c' }) +
    '<line x1="274" y1="18" x2="282" y2="96" stroke="#64748b" stroke-width="2.5"/>' +
    '<line x1="326" y1="18" x2="318" y2="96" stroke="#64748b" stroke-width="2.5"/>' +
    '<circle cx="282" cy="104" r="20" fill="#2563eb"/><text x="282" y="111" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">−</text>' +
    '<circle cx="318" cy="104" r="20" fill="#dc2626"/><text x="318" y="111" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">+</text>' +
    T(300, 166, 'Khác dấu: hút', 'Opposite: attract', { size: 18, weight: 700, fill: '#15803d' }),
    212
  );

  /* 4. Summary map */
  var picSummary = card(
    '<rect x="64" y="12" width="272" height="56" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 38, 'Nhiễm điện do cọ xát', 'Charging by friction', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    '<path d="M200 68 V88 M104 88 H296 M104 88 V106 M296 88 V106" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    '<rect x="14" y="106" width="180" height="106" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    T(104, 140, 'Dịch chuyển e⁻', 'Electron transfer', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(104, 188, 'Nhận: − | Mất: +', 'Gain: − | Lose: +', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="206" y="106" width="180" height="106" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(296, 140, 'Tương tác', 'Interaction', { size: 18, weight: 700, fill: '#047857' }) +
    T(296, 188, 'Cùng đẩy, khác hút', 'Like repel, diff attract', { size: 18, weight: 700, fill: '#065f46' }),
    228
  );

  /* 5. Connect figure linking Grade 7 atom (c7-atom) to charging by friction */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="114" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 48, 'Hoá 7: Cấu tạo nguyên tử', 'Chem 7: Atomic structure', { size: 19, weight: 700, fill: '#1d4ed8' }) +
    T(200, 102, 'Hạt nhân (+) ở tâm, e⁻ ở vỏ', 'Nucleus (+) inside, e⁻ outside', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 132 V160 M193 151 L200 160 L207 151" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="164" width="368" height="118" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 198, 'Lí 8: Cọ xát làm dịch e⁻', 'Phys 8: Friction moves e⁻', { size: 19, weight: 700, fill: '#047857' }) +
    T(200, 252, 'Chỉ electron dịch chuyển qua lại', 'Only electrons move between objects', { size: 18, weight: 700, fill: '#065f46' }),
    298
  );

  root.KL.registerLesson({
    id: 'p8-charges',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao chải tóc ngày hanh khô lại thấy tóc dựng đứng theo lược nhựa, và điện tích từ đâu mà có?',
      en: 'Why does dry hair stand up toward a plastic comb, and where do those electric charges come from?'
    },
    terms: [
      { vi: 'vật nhiễm điện', en: 'charged object' },
      { vi: 'điện tích dương', en: 'positive charge' },
      { vi: 'điện tích âm', en: 'negative charge' },
      { vi: 'electron', en: 'electron' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật lý THPT QT', verified: '2026-12-17', title: { vi: 'Nhiễm điện do cọ xát: thí nghiệm và giải thích', en: 'Charging by rubbing: experiments and why' }, url: 'https://www.youtube.com/watch?v=AZiY73Bs-pU' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Hiện tượng nhiễm điện do cọ xát', en: 'Charging objects by rubbing' }, url: 'https://www.youtube.com/watch?v=1PGsU1Drh6M' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Vật nhiễm điện hút, đẩy nhau thế nào', en: 'How charged objects attract and repel' }, url: 'https://www.youtube.com/watch?v=YaWFnq9QcCA' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Nhiễm điện do cọ xát và chuyển electron', en: 'Charging by friction and electron transfer' },
        url: 'https://www.youtube.com/results?search_query=charging+by+friction+electron+transfer+middle+school'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tương tác giữa các điện tích cùng dấu và khác dấu', en: 'Static electricity attract and repel charges' },
        url: 'https://www.youtube.com/results?search_query=static+electricity+like+charges+repel+opposite+attract'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Vào buổi sáng trời hanh khô, Minh chải tóc bằng lược nhựa rồi đưa lược lại gần vài mẩu giấy vụn trên bàn.',
          en: 'On a dry morning, Minh combs his hair with a plastic comb and holds it near tiny paper scraps on the desk.'
        },
        prompt: {
          vi: 'Điều gì xảy ra với các mẩu giấy vụn khi lược nhựa vừa chải tóc tiến lại gần?',
          en: 'What happens to the paper scraps as the freshly combed plastic comb comes close?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Chiếc lược nhựa sau khi chải tóc hút các mẩu giấy vụn bay lên khỏi mặt bàn.',
            en: 'A plastic comb lifting tiny paper scraps off a desk after combing hair.'
          }
        },
        options: [
          { text: { vi: 'Các mẩu giấy bị hút dính lên lược nhựa', en: 'The paper scraps are pulled up to the comb' } },
          { text: { vi: 'Các mẩu giấy đứng yên vì nhựa không có từ tính', en: 'The scraps stay still since plastic is not magnetic' } },
          { text: { vi: 'Các mẩu giấy bị thổi văng ra xa chiếc lược', en: 'The scraps are blown away from the comb' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Khi cọ xát với tóc, lược nhựa bị nhiễm điện nên có khả năng hút các vật nhẹ như giấy vụn hay sợi tóc.',
          en: 'Rubbing against hair charges the plastic comb, enabling it to attract light objects like paper scraps or hair.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn cặp vật rồi bấm Cọ xát để đếm số electron chuyển từ vật này sang vật kia, sau đó thử đưa hai quả cầu mang điện lại gần nhau.',
          en: 'Pick a pair of objects, click Rub to count transferring electrons, then test bringing two charged spheres close together.'
        },
        widget: 'p8-charges/friction-lab',
        tasks: [
          { id: 't-plastic', text: { vi: 'Cọ xát đũa nhựa với mảnh len và đếm dấu + và −.', en: 'Rub the plastic rod with wool and count + and − signs.' }, auto: true },
          { id: 't-glass', text: { vi: 'Đổi sang đũa thuỷ tinh + mảnh lụa rồi bấm Cọ xát.', en: 'Switch to glass rod + silk and click Rub.' }, auto: true },
          { id: 't-repel', text: { vi: 'Thử đưa hai quả cầu cùng dấu lại gần nhau.', en: 'Bring two like-charged spheres near each other.' }, auto: true },
          { id: 't-attract', text: { vi: 'Thử đưa hai quả cầu khác dấu lại gần nhau.', en: 'Bring two oppositely charged spheres near each other.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Khi cọ xát đũa nhựa vào len, electron từ len chạy sang nhựa: nhựa nhận thêm e⁻ thành âm, len mất e⁻ thành dương.', en: 'Rubbing plastic with wool moves electrons from wool to plastic: plastic gains e⁻ (−), wool loses e⁻ (+).' },
                alt: { vi: 'Đũa nhựa có 4 dấu cộng và 6 dấu trừ, mảnh len có 4 dấu cộng và 2 dấu trừ sau khi 2 electron chuyển sang.', en: 'Plastic rod with 4 plus and 6 minus signs, wool cloth with 4 plus and 2 minus signs after 2 electrons move.' },
                svg: picTransfer
              },
              {
                text: { vi: 'Có hai loại điện tích: dương (+) và âm (−). Vật nhiễm điện cùng dấu đẩy nhau, khác dấu hút nhau.', en: 'There are two charge types: positive (+) and negative (−). Like charges repel; opposite charges attract.' },
                alt: { vi: 'Hai quả cầu mang điện âm đẩy nhau và hai quả cầu trái dấu âm dương hút nhau.', en: 'Two negative spheres repelling and a negative and positive sphere attracting.' },
                svg: picInteract
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Cọ xát tạo ra điện tích mới từ không khí.** Sai. Cọ xát chỉ làm electron dịch chuyển từ vật này sang vật kia; tổng điện tích hai vật không đổi.',
              en: '**Rubbing creates brand-new charges out of nowhere.** Wrong. Friction only transfers existing electrons; total charge stays conserved.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Quy ước chuẩn: đũa thuỷ tinh cọ vải lụa nhiễm điện dương (+); đũa nhựa cọ vải len nhiễm điện âm (−).',
              en: 'Standard convention: glass rubbed with silk becomes positive (+); plastic rubbed with wool becomes negative (−).'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8ch-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khi cọ xát đũa thuỷ tinh vào mảnh vải lụa, đũa thuỷ tinh nhiễm điện dương. Khi đó electron đã dịch chuyển thế nào?',
                en: 'When a glass rod rubbed with silk becomes positively charged, how did the electrons move?'
              },
              explain: {
                vi: 'Đũa thuỷ tinh mất bớt electron nên nhiễm điện dương, còn mảnh vải lụa nhận thêm electron nên nhiễm điện âm.',
                en: 'Electrons moved from the glass rod to the silk cloth, leaving the glass positive and the silk negative.'
              },
              options: [
                {
                  text: { vi: 'Electron dịch chuyển từ đũa thuỷ tinh sang vải lụa', en: 'Electrons moved from the glass rod to the silk cloth' },
                  feedback: { vi: 'Chính xác: mất bớt electron làm đũa thuỷ tinh thừa điện tích dương.', en: 'Spot on: losing electrons leaves the glass rod with net positive charge.' },
                  correct: true
                },
                {
                  text: { vi: 'Electron dịch chuyển từ vải lụa sang đũa thuỷ tinh', en: 'Electrons moved from the silk cloth to the glass rod' },
                  feedback: { vi: 'Nếu nhận thêm electron thì đũa thuỷ tinh sẽ nhiễm điện âm, không phải dương.', en: 'Gaining electrons would make the glass rod negatively charged instead.' }
                },
                {
                  text: { vi: 'Proton dịch chuyển từ vải lụa sang đũa thuỷ tinh', en: 'Protons moved from the silk cloth to the glass rod' },
                  feedback: { vi: 'Proton nằm chặt trong hạt nhân nguyên tử, không dịch chuyển khi cọ xát.', en: 'Protons stay bound inside atomic nuclei and do not move during rubbing.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ nhiễm điện do cọ xát: electron dịch chuyển (nhận thành âm, mất thành dương) và quy tắc cùng dấu đẩy, khác dấu hút.',
            en: 'Concept map of charging by friction: electron transfer and like repel, opposite attract.'
          }
        },
        keyPoints: [
          { text: { vi: 'Vật nhiễm điện do cọ xát có khả năng hút các vật nhẹ.', en: 'An object charged by friction attracts light objects.' }, svg: picHook, alt: { vi: 'Lược nhựa hút giấy vụn.', en: 'Plastic comb lifting paper scraps.' } },
          { text: { vi: 'Vật nhận thêm electron nhiễm âm (−), mất electron nhiễm dương (+).', en: 'Gaining electrons makes an object negative (−); losing makes it positive (+).' }, svg: picTransfer, alt: { vi: 'Electron chuyển từ mảnh len sang đũa nhựa.', en: 'Electrons moving from wool to plastic rod.' } },
          { text: { vi: 'Hai vật nhiễm điện cùng dấu đẩy nhau, khác dấu hút nhau.', en: 'Like charges repel each other; opposite charges attract.' }, svg: picInteract, alt: { vi: 'Hai quả cầu cùng dấu đẩy, khác dấu hút.', en: 'Like spheres repel and opposite spheres attract.' } }
        ],
        links: [
          {
            lesson: 'c7-atom',
            note: {
              vi: 'Ở Hoá 7 con đã học nguyên tử có hạt nhân mang điện dương và lớp vỏ electron mang điện âm; khi cọ xát chỉ các electron ở lớp vỏ dịch chuyển.',
              en: 'Grade 7 chemistry showed atoms have a positive nucleus and negative outer electrons; rubbing only transfers those outer electrons.'
            }
          },
          {
            lesson: 'p8-circuits',
            note: {
              vi: 'Trong vật cách điện, điện tích đứng yên tại chỗ cọ xát; còn trong dây kim loại kín có nguồn, electron dịch chuyển thành dòng điện.',
              en: 'On insulators, charges stay where rubbed; in a closed metal circuit with a cell, electrons flow as electric current.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8ch-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Cấu tạo nguyên tử (lớp 7): vì sao khi cọ xát hai vật cách điện, điện tích dương không chạy sang vật kia mà chỉ có electron dịch chuyển?',
              en: 'Connecting to Grade 7 atomic structure: why do only electrons move between rubbed objects while positive charges stay put?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối cấu tạo nguyên tử lớp 7 (hạt nhân dương ở tâm, electron âm ở vỏ) sang sự dịch chuyển electron khi cọ xát.',
                en: 'Diagram connecting Grade 7 atomic structure to electron transfer during friction.'
              }
            },
            explain: {
              vi: 'Proton nằm chặt trong hạt nhân ở tâm nguyên tử, còn electron ở lớp vỏ ngoài dễ bứt ra và dịch chuyển sang vật khác.',
              en: 'Protons are locked inside the nucleus, while outer-shell electrons can transfer between objects.'
            },
            options: [
              {
                text: { vi: 'Proton ở hạt nhân, chỉ electron lớp vỏ dễ dịch chuyển', en: 'Protons stay in the nucleus; outer electrons move' },
                feedback: { vi: 'Chuẩn xác: chính các electron ở lớp vỏ nguyên tử dịch chuyển làm hai vật trái dấu nhau.', en: 'Exact: outer-shell electrons transfer and leave the two objects oppositely charged.' },
                correct: true
              },
              {
                text: { vi: 'Nguyên tử chỉ chứa các hạt electron âm chứ không có bất kỳ điện tích dương nào', en: 'Atoms contain only negative electrons and never hold any positive charges at all' },
                feedback: { vi: 'Mọi nguyên tử trung hoà đều có số proton (+) bằng số electron (−).', en: 'Every neutral atom has equal numbers of protons (+) and electrons (−).' }
              },
              {
                text: { vi: 'Điện tích dương nhẹ hơn nên bay hết vào không khí', en: 'Positive charges are lighter and escape into the air' },
                feedback: { vi: 'Ngược lại, proton nặng gấp gần 2 000 lần electron và ở yên trong hạt nhân.', en: 'Protons are nearly 2,000 times heavier than electrons and stay in the nucleus.' }
              }
            ]
          },
          {
            id: 'p8ch-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hùng nói: "Đưa đũa nhựa đã cọ len lại gần một vật X thấy chúng hút nhau, vậy chắc chắn vật X nhiễm điện dương". Hùng vội kết luận chỗ nào?',
              en: 'Hung says: "A wool-rubbed plastic rod attracts object X, so X must be positively charged." Where did Hung jump to a conclusion?'
            },
            explain: {
              vi: 'Vật nhiễm điện vừa hút vật nhiễm điện trái dấu, vừa hút được cả vật nhẹ không nhiễm điện (như giấy vụn).',
              en: 'A charged rod attracts oppositely charged objects AND also light neutral objects like paper scraps.'
            },
            options: [
              {
                text: { vi: 'Vật X còn có thể là vật nhẹ trung hoà điện', en: 'Object X could also be a light neutral object' },
                feedback: { vi: 'Rất tinh mắt: muốn khẳng định X nhiễm điện dương phải kiểm tra xem nó có đẩy đũa thuỷ tinh cọ lụa không.', en: 'Sharp catch: attraction happens with neutral bits too; only repulsion proves like charge.' },
                correct: true
              },
              {
                text: { vi: 'Đũa nhựa cọ len nhiễm điện dương, không phải âm', en: 'Plastic rubbed with wool is positive, not negative' },
                feedback: { vi: 'Theo quy ước, đũa nhựa cọ len nhiễm điện âm; lỗi của Hùng là quên vật trung hoà vẫn bị hút.', en: 'Plastic rubbed with wool is negative; the flaw is forgetting neutral objects are attracted too.' }
              },
              {
                text: { vi: 'Hai vật nhiễm điện không bao giờ hút nhau', en: 'Two charged objects never attract each other' },
                feedback: { vi: 'Hai vật nhiễm điện khác dấu vẫn hút nhau bình thường.', en: 'Oppositely charged objects do attract each other.' }
              }
            ]
          },
          {
            id: 'p8ch-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Hai thanh nhựa giống nhau đều được cọ vào mảnh vải len, một thanh treo trên dây. Nếu đưa đầu thanh kia lại gần đầu thanh treo, chuyện gì xảy ra?',
              en: 'Two identical plastic rods are both rubbed with wool, and one hangs from a thread. Bringing the second rod near the hanging one causes what?'
            },
            explain: {
              vi: 'Cả hai thanh nhựa cùng cọ vào len nên đều nhiễm điện âm (cùng dấu) và đẩy nhau ra xa.',
              en: 'Both rods become negatively charged (like charges), so they push each other apart.'
            },
            options: [
              {
                text: { vi: 'Hai thanh nhựa đẩy nhau ra xa', en: 'The two plastic rods repel each other' },
                feedback: { vi: 'Đúng rồi: cả hai cùng nhiễm điện âm nên đẩy nhau.', en: 'Right: both carry negative charge, so they repel.' },
                correct: true
              },
              {
                text: { vi: 'Hai thanh nhựa hút dính vào nhau', en: 'The two plastic rods attract each other' },
                feedback: { vi: 'Chỉ khi một thanh âm và một thanh dương (như nhựa và thuỷ tinh) mới hút nhau.', en: 'Only opposite charges (like plastic and glass) attract.' }
              },
              {
                text: { vi: 'Hai thanh đứng yên vì cùng chất liệu', en: 'Nothing happens since they share the same material' },
                feedback: { vi: 'Cùng chất và cùng cọ vào len khiến chúng tích điện cùng dấu mạnh nên đẩy nhau rõ rệt.', en: 'Being identical and both rubbed with wool gives them the same charge, causing repulsion.' }
              }
            ]
          },
          {
            id: 'p8ch-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Khi chạm một vật nhiễm điện vào quả cầu kim loại trên đầu điện nghiệm, hai lá kim loại mỏng phía dưới xoè ra vì sao?',
              en: 'When a charged rod touches an electroscope’s metal knob, why do the two thin metal leaves at the bottom spread apart?'
            },
            explain: {
              vi: 'Cả hai lá kim loại cùng nhiễm điện cùng dấu từ vật truyền xuống nên chúng đẩy nhau làm hai lá xoè ra.',
              en: 'Both leaves receive the same type of charge, so they repel each other and spread apart.'
            },
            options: [
              {
                text: { vi: 'Hai lá kim loại nhiễm điện cùng dấu nên đẩy nhau', en: 'Both leaves get the same charge and repel each other' },
                feedback: { vi: 'Chính xác: góc xoè càng lớn chứng tỏ vật nhiễm điện càng mạnh.', en: 'Correct: a wider angle indicates a stronger charge on the object.' },
                correct: true
              },
              {
                text: { vi: 'Hai lá kim loại nhiễm điện trái dấu nên đẩy nhau', en: 'The leaves get opposite charges and push apart' },
                feedback: { vi: 'Trái dấu thì hút nhau, không đẩy nhau.', en: 'Opposite charges attract rather than repel.' }
              },
              {
                text: { vi: 'Không khí trong hộp nóng lên làm hai lá bay lên', en: 'Warm air inside the jar lifts the leaves' },
                feedback: { vi: 'Điện nghiệm hoạt động nhờ lực đẩy tĩnh điện giữa hai lá cùng dấu, không do nhiệt.', en: 'An electroscope works by electrostatic repulsion, not heat.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Giải thích các hiện tượng nhiễm điện do cọ xát quen thuộc trong gia đình và đời sống.',
          en: 'Explain everyday static-electricity phenomena at home and around you.'
        },
        questions: [
          {
            id: 'p8ch-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Sau một thời gian sử dụng, vì sao mép cánh quạt điện thường bám rất nhiều bụi mịn?',
              en: 'After running for weeks, why do electric fan blades collect thick dust along their edges?'
            },
            explain: {
              vi: 'Cánh quạt quay nhanh cọ xát liên tục với không khí nên bị nhiễm điện và hút các hạt bụi nhẹ trong phòng.',
              en: 'Spinning blades rub continuously against air, become charged, and attract light dust particles.'
            },
            options: [
              {
                text: { vi: 'Cánh quạt cọ không khí bị nhiễm điện nên hút bụi', en: 'Air friction charges the blades so they pull dust' },
                feedback: { vi: 'Chuẩn xác: cọ xát liên tục với luồng không khí làm cánh quạt nhiễm điện và hút bụi.', en: 'Right on: friction with airflow charges the blades so they pull in dust.' },
                correct: true
              },
              {
                text: { vi: 'Cánh quạt quay nhanh bị nóng chảy tạo thành một lớp keo dính bụi rất dày', en: 'Spinning blades melt slightly and form a thick sticky glue layer for dust' },
                feedback: { vi: 'Cánh quạt không hề nóng chảy; nguyên nhân là nhiễm điện do cọ xát.', en: 'Fan blades do not melt; static charge from air friction causes the dust buildup.' }
              },
              {
                text: { vi: 'Động cơ quạt biến cánh quạt nhựa thành nam châm', en: 'The motor turns the plastic blades into magnets' },
                feedback: { vi: 'Nhựa không bị từ hoá và bụi thông thường cũng không bị nam châm hút.', en: 'Plastic cannot be magnetized, and ordinary dust is not magnetic.' }
              }
            ]
          },
          {
            id: 'p8ch-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Vào ngày hanh khô, lau màn hình ti vi hoặc mặt gương bằng khăn bông khô xong lại thấy bụi bông bám vào ngay. Giải thích nào đúng?',
              en: 'On a dry day, wiping a TV screen or mirror with a dry cotton cloth leaves lint clinging right back. Why?'
            },
            explain: {
              vi: 'Khăn khô cọ xát với mặt kính làm mặt kính nhiễm điện và hút các sợi bụi bông nhẹ bám trở lại.',
              en: 'Rubbing the dry cloth charges the glass surface, which then attracts light lint fibers.'
            },
            options: [
              {
                text: { vi: 'Mặt kính nhiễm điện do cọ xát nên hút bụi bông', en: 'Rubbing charges the glass, so it attracts lint' },
                feedback: { vi: 'Tốt lắm: lau bằng khăn hơi ẩm giúp thoát bớt điện tích nên ít bám bụi hơn.', en: 'Well done: a slightly damp cloth lets static dissipate so less lint sticks.' },
                correct: true
              },
              {
                text: { vi: 'Khăn bông khô cào xước sâu mặt kính nên giữ chặt mọi sợi vải bám vào', en: 'The dry cotton cloth scratches the glass deeply and traps every lint fiber' },
                feedback: { vi: 'Khăn bông mềm không làm xước kính; lực giữ sợi bông là lực hút tĩnh điện.', en: 'Soft cotton does not scratch glass; electrostatic attraction holds the lint.' }
              },
              {
                text: { vi: 'Gương soi luôn có sẵn lực hút như nam châm', en: 'Mirrors always act like permanent magnets' },
                feedback: { vi: 'Mặt kính chỉ hút mạnh sau khi bị cọ xát khô làm nhiễm điện.', en: 'Glass attracts strongly only after dry rubbing charges it.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8ch-r1',
            front: { vi: 'Vật nhiễm điện có tính chất nổi bật gì?', en: 'What key property does a charged object show?' },
            back: { vi: 'Có khả năng hút các vật nhẹ (như giấy vụn, sợi tóc, bụi).', en: 'It can attract light objects such as paper scraps, hair, or dust.' }
          },
          {
            id: 'p8ch-r2',
            front: { vi: 'Hai vật nhiễm điện tương tác với nhau thế nào?', en: 'How do two charged objects interact?' },
            back: { vi: 'Cùng dấu thì đẩy nhau; khác dấu thì hút nhau.', en: 'Like charges repel; opposite charges attract.' }
          },
          {
            id: 'p8ch-r3',
            front: { vi: 'Quy ước dấu điện tích của đũa thuỷ tinh cọ lụa và đũa nhựa cọ len?', en: 'What is the charge convention for glass+silk and plastic+wool?' },
            back: { vi: 'Đũa thuỷ tinh cọ lụa mang điện dương (+); đũa nhựa cọ len mang điện âm (−).', en: 'Glass rubbed with silk is positive (+); plastic rubbed with wool is negative (−).' }
          },
          {
            id: 'p8ch-r4',
            front: { vi: 'Khi nào một vật trung hoà trở nên nhiễm điện âm hay dương?', en: 'When does a neutral object become negative or positive?' },
            back: { vi: 'Nhận thêm electron thì nhiễm âm (−); mất bớt electron thì nhiễm dương (+).', en: 'Gaining electrons makes it negative (−); losing electrons makes it positive (+).' }
          },
          {
            id: 'p8ch-r5',
            front: { vi: 'Điện nghiệm phát hiện vật nhiễm điện bằng cách nào?', en: 'How does an electroscope detect charge?' },
            back: { vi: 'Chạm vật vào quả cầu kim loại: nếu hai lá kim loại xoè ra thì vật có nhiễm điện.', en: 'Touch the metal knob: if the two metal leaves spread apart, the object is charged.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

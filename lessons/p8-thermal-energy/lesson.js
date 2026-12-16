/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương VI Bài 26–27 (Năng lượng nhiệt và nội năng). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: ink drop spreading slowly in cold water vs quickly in hot water */
  var picHook = card(
    '<rect x="24" y="26" width="154" height="126" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    '<circle cx="101" cy="86" r="18" fill="#1d4ed8" opacity="0.65"/>' +
    T(101, 184, 'Lạnh: loang chậm', 'Cold: slow spread', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<rect x="222" y="26" width="154" height="126" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>' +
    '<circle cx="299" cy="86" r="46" fill="#2563eb" opacity="0.45"/>' +
    '<circle cx="299" cy="86" r="24" fill="#1d4ed8" opacity="0.55"/>' +
    T(299, 184, 'Nóng: loang nhanh', 'Hot: fast spread', { size: 18, weight: 700, fill: '#c2410c' }),
    218
  );

  /* 2. Why chain 1: Cold vs Hot beaker with EQUAL count of 6 molecules, different arrow lengths */
  var picMotion = (function () {
    var body = '<rect x="16" y="20" width="174" height="132" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      '<rect x="210" y="20" width="174" height="132" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>';
    var pts = [[52, 54], [104, 48], [154, 62], [60, 110], [110, 102], [152, 118]];
    /* Cold beaker: 6 molecules, short arrows (10 px) */
    pts.forEach(function (p) {
      body += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + (p[0] + 10) + '" y2="' + (p[1] - 6) + '" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>';
      body += '<circle class="mol-cold" cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#0284c7"/>';
    });
    /* Hot beaker: same 6 molecules, long arrows (26 px) */
    pts.forEach(function (p) {
      var hx = p[0] + 194, hy = p[1];
      body += '<line x1="' + hx + '" y1="' + hy + '" x2="' + (hx + 24) + '" y2="' + (hy - 14) + '" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>';
      body += '<circle class="mol-hot" cx="' + hx + '" cy="' + hy + '" r="6" fill="#ea580c"/>';
    });
    body += T(103, 184, 'Lạnh: chạy chậm', 'Cold: slower motion', { size: 18, weight: 700, fill: '#0369a1' });
    body += T(297, 184, 'Nóng: chạy nhanh hơn', 'Hot: faster motion', { size: 18, weight: 700, fill: '#c2410c' });
    return card(body, 218);
  })();

  /* 3. Why chain 2: Joulemeter lab setup (12 V source -> Joulemeter -> Calorimeter + Thermometer) */
  var picJoulemeter = card(
    '<rect x="16" y="42" width="84" height="82" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
    T(58, 90, '12 V', '12 V', { size: 19, weight: 800, fill: '#92400e' }) +
    '<line x1="100" y1="83" x2="132" y2="83" stroke="#334155" stroke-width="3"/>' +
    '<rect x="132" y="34" width="124" height="98" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/>' +
    T(194, 66, 'Joulemeter', 'Joulemeter', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(194, 100, 'Đơn vị: J', 'Unit: J', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    '<line x1="256" y1="83" x2="288" y2="83" stroke="#334155" stroke-width="3"/>' +
    '<rect x="288" y="34" width="96" height="98" rx="10" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/>' +
    '<path d="M310,98 Q322,74 334,98 Q346,74 358,98" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>' +
    T(336, 166, 'Bình nước', 'Calorimeter', { size: 18, weight: 700, fill: '#9a3412' }) +
    T(140, 166, 'Đo năng lượng nhiệt (J)', 'Measures thermal energy (J)', { size: 18, weight: 700, fill: '#1e293b' }),
    206
  );

  /* 4. Summary map */
  var picSummary = card(
    '<rect x="14" y="12" width="180" height="192" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(104, 44, 'Năng lượng nhiệt', 'Thermal energy', { size: 18, weight: 800, fill: '#9a3412' }) +
    T(104, 88, 'Chuyển động nhiệt', 'Thermal motion', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(104, 132, 'Nóng → chạy nhanh', 'Hotter → faster', { size: 18, weight: 700, fill: '#334155' }) +
    T(104, 176, 'Đo: joulemeter (J)', 'Unit: joule (J)', { size: 18, weight: 700, fill: '#0f172a' }) +
    '<rect x="206" y="12" width="180" height="192" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    T(296, 44, 'Nội năng', 'Internal energy', { size: 18, weight: 800, fill: '#1e3a8a' }) +
    T(296, 88, 'Động + thế năng', 'Kinetic + potential', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(296, 132, 'Của mọi phân tử', 'Of all molecules', { size: 18, weight: 700, fill: '#334155' }) +
    T(296, 176, 'Nóng → tăng lên', 'Warmer → higher', { size: 18, weight: 700, fill: '#0f172a' }),
    218
  );

  /* 5. Connect figure linking Grade 7 molecules (c7-molecules) to Grade 8 thermal motion & internal energy */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="112" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 48, 'Hoá 7: Mọi chất gồm các phân tử', 'Chem 7: Matter is made of molecules', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(200, 100, 'Phân tử có khoảng cách & lực hút', 'Molecules have space & forces', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 130 V158 M193 149 L200 158 L207 149" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="162" width="368" height="116" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(200, 196, 'Lí 8: Phân tử luôn chuyển động nhiệt', 'Phys 8: Molecules move constantly', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(200, 248, 'Nội năng = tổng động + thế năng', 'Internal = total kinetic + potential', { size: 18, weight: 700, fill: '#9a3412' }),
    294
  );

  root.KL.registerLesson({
    id: 'p8-thermal-energy',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao giọt mực loang nhanh trong nước nóng hơn nước lạnh, và bên trong một viên đá lạnh có nội năng không?',
      en: 'Why does ink spread faster in hot water than cold water, and does an ice cube still have internal energy?'
    },
    terms: [
      { vi: 'chuyển động nhiệt', en: 'thermal motion' },
      { vi: 'năng lượng nhiệt', en: 'thermal energy' },
      { vi: 'nội năng', en: 'internal energy' },
      { vi: 'joulemeter', en: 'joulemeter' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật lý Vũ Đình Khang', verified: '2026-12-17', title: { vi: 'Đo năng lượng nhiệt bằng joulemeter', en: 'Measuring thermal energy with a joulemeter' }, url: 'https://www.youtube.com/watch?v=uLE3o0CcpPk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Năng lượng nhiệt và nội năng', en: 'Thermal energy and internal energy' }, url: 'https://www.youtube.com/watch?v=6upqE1iLcJQ' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Nội năng và chuyển động phân tử', en: 'Internal energy and particle motion' }, url: 'https://www.youtube.com/watch?v=HEZt1Dwz7k0' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chuyển động nhiệt và nhiệt độ giải thích bằng phân tử', en: 'Thermal energy and particle motion middle school' },
        url: 'https://www.youtube.com/results?search_query=thermal+energy+and+particle+motion+middle+school+science'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thí nghiệm giọt mực trong nước nóng và nước lạnh', en: 'Food coloring diffusion hot vs cold water molecules' },
        url: 'https://www.youtube.com/results?search_query=food+coloring+hot+vs+cold+water+molecular+motion'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Mai nhỏ đồng thời một giọt mực xanh vào cốc nước lạnh và một giọt mực giống hệt vào cốc nước nóng rồi để yên không khuấy.',
          en: 'Mai drops one drop of blue ink into cold water and an identical drop into hot water at the same time without stirring.'
        },
        prompt: {
          vi: 'Ở cốc nào giọt mực loang đều ra khắp nước nhanh hơn?',
          en: 'In which cup does the ink spread evenly through the water faster?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Giọt mực loang chậm trong cốc nước lạnh và loang rộng rất nhanh trong cốc nước nóng.',
            en: 'Ink spreading slowly in cold water and rapidly in hot water.'
          }
        },
        options: [
          { text: { vi: 'Cốc nước nóng, vì các phân tử nước chuyển động nhanh hơn', en: 'The hot water cup, because its water molecules move faster' } },
          { text: { vi: 'Cốc nước lạnh, vì nước lạnh đặc hơn nên kéo mực xuống nhanh', en: 'The cold water cup, because cold water pulls ink down faster' } },
          { text: { vi: 'Hai cốc loang nhanh bằng nhau vì không dùng thìa khuấy', en: 'Both spread at the same speed since neither cup is stirred' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Các phân tử luôn chuyển động hỗn loạn không ngừng; nhiệt độ càng cao chúng chuyển động càng nhanh nên va chạm và đẩy các hạt mực lan ra nhanh hơn.',
          en: 'Molecules move randomly all the time; at higher temperatures they move faster, colliding with and spreading ink particles much quicker.'
        }
      },
      explore: {
        intro: {
          vi: 'Bấm đun nước 1–3 phút để xem độ dài mũi tên vận tốc của 6 phân tử, số đo jun (J) trên joulemeter, rồi tăng gấp đôi lượng nước lên 200 g để so sánh.',
          en: 'Heat the water for 1–3 minutes to watch the 6 molecules speed up and read joules (J) on the joulemeter, then switch to 200 g of water to compare.'
        },
        widget: 'p8-thermal-energy/heat-lab',
        tasks: [
          { id: 't-heat', text: { vi: 'Đun 100 g nước trong 1 phút và đọc số đo trên joulemeter.', en: 'Heat 100 g of water for 1 minute and read the joulemeter.' }, auto: true },
          { id: 't-hot', text: { vi: 'Đun tới 3 phút để thấy mũi tên chuyển động phân tử dài hơn rõ rệt.', en: 'Heat to 3 minutes to watch the molecular speed arrows lengthen.' }, auto: true },
          { id: 't-mass', text: { vi: 'Đổi sang 200 g nước và đun để so sánh mức tăng nhiệt độ.', en: 'Switch to 200 g of water while heating to compare temperature rise.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Năng lượng nhiệt sinh ra từ chuyển động nhiệt: nhiệt độ càng cao, phân tử chuyển động càng nhanh.', en: 'Thermal energy comes from thermal motion: higher temperature means faster molecules.' },
                alt: { vi: 'Cốc nước lạnh và cốc nước nóng đều có 6 phân tử, nhưng cốc nóng có mũi tên vận tốc dài hơn.', en: 'Cold and hot beakers each with 6 molecules, showing longer velocity arrows in the hot beaker.' },
                svg: picMotion
              },
              {
                text: { vi: 'Nội năng là tổng động năng và thế năng mọi phân tử. Joulemeter đo năng lượng nhiệt bằng jun (J).', en: 'Internal energy is total molecular kinetic plus potential energy. A joulemeter measures joules (J).' },
                alt: { vi: 'Sơ đồ thực hành Bài 27 gồm nguồn 12 V, đồng hồ joulemeter đo đơn vị J và bình nhiệt lượng kế.', en: 'Lesson 27 setup with 12 V supply, joulemeter in joules, and water calorimeter.' },
                svg: picJoulemeter
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn khi đun nóng:** Không chạm tay trần vào dây đốt hay nước nóng để tránh bỏng. Tắt nguồn 12 V trước khi tháo dụng cụ và làm thí nghiệm nước nóng cùng người lớn.',
              en: '**Heat safety:** Never touch the heating coil or hot water bare-handed to avoid burns. Turn off the 12 V supply before handling gear, and work with an adult.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Viên nước đá 0 °C rất lạnh nên không có nội năng.** Sai. Mọi vật ở bất kỳ nhiệt độ nào đều có các phân tử đang chuyển động và tương tác với nhau, nên viên đá vẫn có nội năng.',
              en: '**A 0 °C ice cube is so cold that it has zero internal energy.** Wrong. Molecules in every object vibrate and interact at any temperature, so ice still has internal energy.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8te-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Nội năng của một vật là gì?',
                en: 'What is the internal energy of an object?'
              },
              explain: {
                vi: 'Theo định nghĩa, nội năng của một vật là tổng động năng và thế năng của các nguyên tử, phân tử cấu tạo nên vật đó.',
                en: 'By definition, internal energy is the sum of the kinetic and potential energies of all atoms and molecules making up the object.'
              },
              options: [
                {
                  text: { vi: 'Tổng động năng và thế năng mọi phân tử', en: 'Total molecular kinetic and potential energy' },
                  feedback: { vi: 'Chính xác: động năng do chuyển động nhiệt và thế năng do lực tương tác giữa các phân tử.', en: 'Exact: kinetic energy from thermal motion plus potential energy from intermolecular forces.' },
                  correct: true
                },
                {
                  text: { vi: 'Chỉ là con số nhiệt độ đo trực tiếp bằng nhiệt kế thuỷ ngân thông thường', en: 'Simply the temperature number read directly from a standard glass thermometer' },
                  feedback: { vi: 'Nhiệt độ đo mức độ nhanh chậm của phân tử, còn nội năng còn phụ thuộc lượng phân tử và thế năng tương tác.', en: 'Temperature reflects average speed, while internal energy also depends on particle count and potential energy.' }
                },
                {
                  text: { vi: 'Năng lượng chỉ xuất hiện khi vật đang cháy hoặc nóng trên 100 °C', en: 'Energy that exists only when an object burns or exceeds 100 °C' },
                  feedback: { vi: 'Mọi vật ở mọi nhiệt độ — kể cả nước đá — đều có nội năng.', en: 'Every object at any temperature — even ice — has internal energy.' }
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
            vi: 'Bảng đối chiếu năng lượng nhiệt (do chuyển động nhiệt, đo bằng joulemeter đơn vị J) và nội năng (tổng động năng và thế năng của mọi phân tử).',
            en: 'Summary comparing thermal energy (from thermal motion, measured in joules) and internal energy (total molecular kinetic + potential energy).'
          }
        },
        keyPoints: [
          { text: { vi: 'Nhiệt độ càng cao, các phân tử chuyển động càng nhanh.', en: 'Higher temperature makes molecules move faster.' }, svg: picMotion, alt: { vi: 'So sánh tốc độ 6 phân tử trong nước lạnh và nước nóng.', en: 'Speed comparison of 6 molecules in cold vs hot water.' } },
          { text: { vi: 'Nội năng là tổng động năng và thế năng mọi phân tử.', en: 'Internal energy is total molecular kinetic plus potential energy.' }, svg: picHook, alt: { vi: 'Mực loang chậm trong nước lạnh và nhanh trong nước nóng.', en: 'Ink diffusing slowly in cold water and fast in hot water.' } },
          { text: { vi: 'Joulemeter đo năng lượng nhiệt theo đơn vị jun (J).', en: 'A joulemeter measures thermal energy in joules (J).' }, svg: picJoulemeter, alt: { vi: 'Sơ đồ nguồn 12 V nối joulemeter và bình nước.', en: '12 V supply connected to joulemeter and calorimeter.' } }
        ],
        links: [
          {
            lesson: 'c7-molecules',
            note: {
              vi: 'Ở Hoá 7 con đã biết mọi chất được tạo từ các phân tử, nguyên tử; lên Lí 8 ta thấy chính chuyển động và tương tác của chúng tạo nên nội năng.',
              en: 'Grade 7 chemistry introduced molecules and atoms; Grade 8 physics shows their motion and forces create thermal and internal energy.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8te-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Phân tử (lớp 7): vì sao khi đun một cốc nước từ 25 °C lên 60 °C thì nội năng của nước tăng lên dù số phân tử nước không đổi?',
              en: 'Connecting to Grade 7 Molecules: why does heating water from 25 °C to 60 °C increase its internal energy even though the number of water molecules stays the same?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối kiến thức cấu tạo phân tử lớp 7 với chuyển động nhiệt và nội năng lớp 8.',
                en: 'Diagram connecting Grade 7 molecular structure to Grade 8 thermal motion and internal energy.'
              }
            },
            explain: {
              vi: 'Khi nhiệt độ tăng, các phân tử nước chuyển động nhanh hơn nên tổng động năng của chúng tăng lên, kéo theo nội năng của cốc nước tăng.',
              en: 'As temperature rises, the water molecules move faster, increasing their total kinetic energy and therefore the water’s internal energy.'
            },
            options: [
              {
                text: { vi: 'Phân tử chạy nhanh hơn nên nội năng tăng', en: 'Molecules move faster, raising internal energy' },
                feedback: { vi: 'Chuẩn xác: số phân tử giữ nguyên nhưng mỗi phân tử chuyển động mạnh hơn hẳn.', en: 'Spot on: the molecule count stays fixed while each molecule moves much faster.' },
                correct: true
              },
              {
                text: { vi: 'Đun nóng làm mỗi phân tử nước tự nở to gấp đôi kích thước ban đầu', en: 'Heating makes each individual water molecule expand to double its size' },
                feedback: { vi: 'Kích thước phân tử không đổi; tốc độ chuyển động của chúng mới tăng lên.', en: 'Molecule size does not change; their speed of motion increases.' }
              },
              {
                text: { vi: 'Nhiệt độ tăng làm nước sinh thêm hàng tỉ phân tử mới', en: 'Higher temperature creates billions of brand-new water molecules' },
                feedback: { vi: 'Đun nóng không tạo thêm phân tử mới; thậm chí nếu bay hơi thì số phân tử trong cốc còn giảm.', en: 'Heating does not create new molecules; it speeds up the existing ones.' }
              }
            ]
          },
          {
            id: 'p8te-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Khoa nói: "Một cốc nước nóng 80 °C chắc chắn có nội năng lớn hơn cả một bể bơi nước mát 25 °C vì 80 °C cao hơn 25 °C". Khoa nhầm ở điểm nào?',
              en: 'Khoa says: "One cup of 80 °C hot water must have more internal energy than an entire 25 °C swimming pool since 80 °C > 25 °C." Where is Khoa mistaken?'
            },
            explain: {
              vi: 'Nội năng là tổng năng lượng của tất cả các phân tử trong vật; bể bơi tuy nhiệt độ thấp hơn nhưng chứa số phân tử lớn gấp hàng triệu lần cốc nước nên tổng nội năng lớn hơn nhiều.',
              en: 'Internal energy sums the energy of ALL molecules; the pool has millions of times more molecules than a cup, giving it vastly greater total internal energy.'
            },
            options: [
              {
                text: { vi: 'Quên số phân tử: bể bơi có nhiều phân tử hơn hẳn', en: 'Ignored molecule count: the pool holds far more' },
                feedback: { vi: 'Rất tinh tường: nhiệt độ cao chỉ cho biết mỗi phân tử chạy nhanh hơn, còn nội năng là tổng của cả khối nước.', en: 'Sharp catch: temperature reflects speed per molecule, while internal energy totals every molecule.' },
                correct: true
              },
              {
                text: { vi: 'Nước mát ở 25 °C hoàn toàn không có nội năng nên không so sánh được', en: 'Cool water at 25 °C has zero internal energy so you cannot compare them' },
                feedback: { vi: 'Mọi vật ở mọi nhiệt độ đều có nội năng, kể cả nước mát 25 °C.', en: 'Water at 25 °C definitely has internal energy.' }
              },
              {
                text: { vi: 'Nhiệt độ không hề ảnh hưởng tới nội năng của cốc nước', en: 'Temperature has zero effect on a cup of water’s internal energy' },
                feedback: { vi: 'Nhiệt độ có ảnh hưởng đến nội năng, nhưng khối lượng (số phân tử) cũng quyết định rất lớn.', en: 'Temperature does affect internal energy, alongside the total number of molecules.' }
              }
            ]
          },
          {
            id: 'p8te-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trong bài thực hành đo năng lượng nhiệt bằng joulemeter, nếu ta tăng lượng nước trong bình lên gấp đôi (từ 100 g thành 200 g) và vẫn muốn nước tăng đúng 6 °C thì số chỉ joulemeter sẽ thay đổi thế nào?',
              en: 'In the joulemeter lab, if you double the water mass (from 100 g to 200 g) and still want a 6 °C temperature rise, how does the joulemeter reading change?'
            },
            explain: {
              vi: 'Lượng nước tăng gấp đôi cần cung cấp năng lượng nhiệt lớn gấp đôi (khoảng 2 lần số jun) để đạt cùng độ tăng nhiệt độ 6 °C.',
              en: 'Twice as much water requires about twice as much thermal energy (in joules) to achieve the same 6 °C rise.'
            },
            options: [
              {
                text: { vi: 'Cần năng lượng nhiệt lớn khoảng gấp đôi', en: 'It requires about twice as much thermal energy' },
                feedback: { vi: 'Đúng rồi: có gấp đôi số phân tử nước cần làm nóng nên cần gấp đôi năng lượng nhiệt.', en: 'Right: twice as many water molecules need warming, so it takes twice the energy.' },
                correct: true
              },
              {
                text: { vi: 'Vẫn giữ nguyên như khi đun 100 g nước', en: 'It stays the same as heating 100 g of water' },
                feedback: { vi: 'Nếu chỉ cung cấp cùng lượng năng lượng cho 200 g nước thì nhiệt độ chỉ tăng một nửa (3 °C).', en: 'The same energy would only raise 200 g of water by half as much (3 °C).' }
              },
              {
                text: { vi: 'Giảm đi một nửa vì nước nhiều hơn dễ giữ nhiệt hơn', en: 'It drops by half because more water holds heat better' },
                feedback: { vi: 'Đun lượng nước nhiều hơn luôn tốn nhiều năng lượng nhiệt hơn để tăng cùng số độ.', en: 'Heating more water always requires more thermal energy for the same temperature rise.' }
              }
            ]
          },
          {
            id: 'p8te-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong thí nghiệm Bài 27 với bình nhiệt lượng kế, vì sao cần khuấy nhẹ nước đều tay trước khi đọc nhiệt kế?',
              en: 'In the Lesson 27 calorimeter lab, why should you gently stir the water before reading the thermometer?'
            },
            explain: {
              vi: 'Khuấy nhẹ giúp nước nóng quanh dây đốt trộn đều với toàn bộ nước trong bình để nhiệt kế đo đúng nhiệt độ chung của cả khối nước.',
              en: 'Gentle stirring mixes warmer water near the coil with the rest so the thermometer reads the uniform temperature of all the water.'
            },
            options: [
              {
                text: { vi: 'Giúp nhiệt độ nước đồng đều để đo chính xác', en: 'Makes water temperature uniform for accuracy' },
                feedback: { vi: 'Chính xác: nếu không khuấy, lớp nước sát dây đốt sẽ nóng hơn phần nước ở xa.', en: 'Exact: without stirring, water right next to the coil stays hotter than water farther away.' },
                correct: true
              },
              {
                text: { vi: 'Để tạo thêm điện năng nạp ngược trở lại cho bộ nguồn điện 12 V', en: 'To generate extra electrical energy and feed it back into the 12 V supply' },
                feedback: { vi: 'Que khuấy chỉ dùng để trộn đều nước trong bình nhiệt lượng kế.', en: 'The stirrer simply mixes the water evenly inside the calorimeter.' }
              },
              {
                text: { vi: 'Để ngăn các phân tử nước chuyển động hỗn loạn', en: 'To stop water molecules from moving randomly' },
                feedback: { vi: 'Phân tử nước luôn chuyển động nhiệt không ngừng dù ta có khuấy hay không.', en: 'Water molecules never stop their random thermal motion.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Giải thích hiện tượng pha trà, nấu ăn và đo năng lượng nhiệt bằng kiến thức về chuyển động nhiệt và nội năng.',
          en: 'Explain tea brewing, cooking, and thermal energy measurements using thermal motion and internal energy.'
        },
        questions: [
          {
            id: 'p8te-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi pha trà hoặc hoà tan đường, vì sao dùng nước nóng lại nhanh đậm vị và tan nhanh hơn nhiều so với nước nguội?',
              en: 'When brewing tea or dissolving sugar, why does hot water extract flavor and dissolve sugar much faster than cold water?'
            },
            explain: {
              vi: 'Ở nhiệt độ cao, các phân tử nước chuyển động nhiệt nhanh hơn, va chạm mạnh và liên tục vào hạt đường hoặc lá trà giúp chúng phân tán nhanh hơn.',
              en: 'At higher temperatures, water molecules move faster and collide more vigorously with sugar or tea particles, dispersing them quickly.'
            },
            options: [
              {
                text: { vi: 'Phân tử nước nóng chạy nhanh hơn nên khuếch tán nhanh', en: 'Hot water molecules move faster, dispersing quicker' },
                feedback: { vi: 'Chính xác: hiện tượng giống hệt thí nghiệm giọt mực trong nước nóng!', en: 'Spot on: the exact same molecular physics as ink spreading faster in hot water.' },
                correct: true
              },
              {
                text: { vi: 'Nước nguội hoàn toàn không có bất kỳ khoảng cách nào giữa các phân tử nước', en: 'Cold water has absolutely no tiny spaces between its water molecules at all' },
                feedback: { vi: 'Nước nóng hay nguội đều có khoảng cách giữa các phân tử; điểm khác nhau chính là tốc độ chuyển động nhiệt.', en: 'Both hot and cold water have spaces between molecules; the key difference is thermal speed.' }
              },
              {
                text: { vi: 'Nước nóng tự biến các hạt đường thành bọt khí nhẹ bay lên', en: 'Hot water turns sugar grains into rising gas bubbles' },
                feedback: { vi: 'Đường tan thành các phân tử hoà lẫn vào nước chứ không hoá thành khí.', en: 'Sugar dissolves as molecules into water rather than turning into gas.' }
              }
            ]
          },
          {
            id: 'p8te-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi cọ mạnh hai lòng bàn tay vào nhau vào mùa đông lạnh, ta thấy tay ấm lên rõ rệt. Nội năng của da tay đã thay đổi thế nào?',
              en: 'Rubbing your palms briskly together on a cold winter morning warms your hands noticeably. How did the hands’ internal energy change?'
            },
            explain: {
              vi: 'Thực hiện công bằng cách cọ xát làm các phân tử ở bề mặt da chuyển động nhanh hơn, khiến nhiệt độ và nội năng của bàn tay tăng lên.',
              en: 'Doing mechanical work by rubbing speeds up surface molecules, raising both temperature and internal energy.'
            },
            options: [
              {
                text: { vi: 'Nội năng của bàn tay tăng lên làm tay ấm hơn', en: 'The hands’ internal energy increased, making them warmer' },
                feedback: { vi: 'Đúng rồi: ta có thể làm tăng nội năng của vật bằng cách truyền nhiệt hoặc thực hiện công (như cọ xát).', en: 'Right: internal energy can rise by heating or by doing mechanical work like rubbing.' },
                correct: true
              },
              {
                text: { vi: 'Nội năng của bàn tay giảm xuống vì mất sức khi xoa tay', en: 'Internal energy decreased because rubbing used effort' },
                feedback: { vi: 'Tay ấm lên chứng tỏ phân tử chuyển động nhanh hơn và nội năng tăng, không giảm.', en: 'Warmer hands mean faster molecular motion and higher internal energy.' }
              },
              {
                text: { vi: 'Nội năng không đổi, chỉ có không khí xung quanh nóng lên', en: 'Internal energy stayed unchanged while only the air warmed' },
                feedback: { vi: 'Nhiệt độ chính lòng bàn tay tăng lên rõ rệt nên nội năng của tay tăng.', en: 'Your palms themselves warm up, showing their internal energy increased.' }
              }
            ]
          },
          {
            id: 'p8te-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Cùng đặt trên một bếp lửa giống nhau, vì sao đun sôi một nồi đầy nước lại mất nhiều thời gian và tốn nhiều năng lượng nhiệt hơn đun sôi một ca nước nhỏ?',
              en: 'On the same stove flame, why does boiling a full pot of water take more time and more thermal energy than boiling a small mug of water?'
            },
            explain: {
              vi: 'Nồi đầy nước có khối lượng và số phân tử nước nhiều hơn nhiều lần so với ca nước nhỏ, nên cần cung cấp lượng năng lượng nhiệt lớn hơn nhiều để tất cả phân tử cùng tăng tốc độ đến nhiệt độ sôi.',
              en: 'A full pot contains far more water molecules than a small mug, so it needs much more thermal energy to speed up all those molecules to boiling.'
            },
            model: {
              vi: 'Nồi đầy nước chứa khối lượng (và số phân tử nước) lớn hơn nhiều lần so với ca nước nhỏ. Để toàn bộ lượng nước đó tăng cùng độ nhiệt tới 100 °C, bếp phải cung cấp lượng năng lượng nhiệt lớn hơn tương ứng, nên thời gian đun lâu hơn.',
              en: 'A full pot contains many times more water molecules than a small mug. Raising all of them to 100 °C requires proportionally more thermal energy from the same flame, so it takes longer.'
            },
            points: [
              { vi: 'Nêu được nồi đầy có lượng nước (số phân tử) nhiều hơn ca nhỏ', en: 'Notes the full pot has greater mass / more water molecules' },
              { vi: 'Giải thích nước nhiều hơn cần năng lượng nhiệt lớn hơn nên đun lâu hơn', en: 'Links larger mass to needing more thermal energy and longer time' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8te-r1',
            front: { vi: 'Nhiệt độ của vật liên hệ thế nào với chuyển động của các phân tử?', en: 'How does temperature relate to molecular motion?' },
            back: { vi: 'Nhiệt độ càng cao thì các phân tử, nguyên tử cấu tạo nên vật chuyển động hỗn loạn càng nhanh.', en: 'The higher the temperature, the faster the atoms and molecules move randomly.' }
          },
          {
            id: 'p8te-r2',
            front: { vi: 'Năng lượng nhiệt là gì?', en: 'What is thermal energy?' },
            back: { vi: 'Là năng lượng mà vật có được nhờ chuyển động nhiệt của các phân tử, nguyên tử.', en: 'Energy an object possesses due to the thermal motion of its atoms and molecules.' }
          },
          {
            id: 'p8te-r3',
            front: { vi: 'Nội năng của một vật được định nghĩa thế nào?', en: 'How is internal energy defined?' },
            back: { vi: 'Là tổng động năng và thế năng của các nguyên tử, phân tử cấu tạo nên vật.', en: 'The sum of kinetic and potential energies of all atoms and molecules in the object.' }
          },
          {
            id: 'p8te-r4',
            front: { vi: 'Một viên nước đá ở 0 °C có nội năng không?', en: 'Does an ice cube at 0 °C have internal energy?' },
            back: { vi: 'Có: mọi vật ở bất kì nhiệt độ nào đều có nội năng vì phân tử luôn chuyển động và tương tác.', en: 'Yes: every object at any temperature has internal energy since molecules always move and interact.' }
          },
          {
            id: 'p8te-r5',
            front: { vi: 'Đồng hồ joulemeter trong Bài 27 dùng để đo đại lượng nào và theo đơn vị gì?', en: 'What does a joulemeter measure in Lesson 27, and in what unit?' },
            back: { vi: 'Đo năng lượng nhiệt (từ năng lượng điện chuyển hoá sang) cung cấp cho bình nước, đơn vị là jun (J).', en: 'It measures thermal energy supplied to the water, in joules (J).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

/* p6-energy-saving — Chuyển hoá năng lượng, năng lượng hao phí, tái tạo và tiết kiệm
 * (KHTN 6, Chương IX Bài 48–51, Kết nối tri thức; trang 168–178).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. Hook figure: Bouncing ball loses height (energy NOT lost, converted to heat/sound) */
  function picHook() {
    var s = T(180, 22, 'Bóng nảy thấp dần — năng lượng có mất đi?', 'Ball bounces lower — is energy destroyed?', { size: 15, weight: 800 });
    s += '<rect x="16" y="60" width="150" height="108" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(91, 92, 'Thả từ 1 m', 'Dropped 1 m', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Nảy thấp hơn', 'Lower bounce', { size: 15, fill: INK });
    s += '<rect x="194" y="60" width="150" height="108" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 92, 'Chuyển hóa', 'Converted', { size: 15, fill: RED });
    s += T(269, 134, 'Nhiệt & âm thanh', 'Heat & sound', { size: 15, fill: INK });
    return svgWrap(360, 186, s);
  }

  /* Why step 1: Conservation & conversion */
  function picConserve() {
    var s = T(180, 22, 'Bảo toàn: không tự sinh ra hay mất đi', 'Conservation: never created or destroyed', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Đèn pin', 'Torch'),      d: q('Hóa → Quang', 'Chem → Light'),  c: BLUE },
      { x: 128, t: q('Quả bóng', 'Ball'),      d: q('Thế ↔ Động', 'Pot. ↔ Kin.'),    c: GREEN },
      { x: 242, t: q('Xoa tay', 'Rub hands'),  d: q('Động → Nhiệt', 'Kin. → Heat'),  c: ORANGE }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Why step 2: Lamp efficiency (SGK Fig. 49.3, per 100 J) */
  function picLamps() {
    var s = T(180, 22, 'Ánh sáng có ích từ 100 J điện (SGK)', 'Useful light from 100 J electricity', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Sợi đốt', 'Bulb'),     d: '5 J / 95 J',  c: RED },
      { x: 128, t: q('Compact', 'CFL'),      d: '20 J / 80 J', c: ORANGE },
      { x: 242, t: q('Đèn LED', 'LED'),      d: '80 J / 20 J', c: GREEN }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += '<text x="' + (c.x + 52) + '" y="144" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">' + c.d + '</text>';
    });
    return svgWrap(360, 186, s);
  }

  /* Why step 3: Renewable vs Non-renewable */
  function picRenew() {
    var s = T(180, 22, 'Nguồn tái tạo và nguồn không tái tạo', 'Renewable vs non-renewable sources', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Tái tạo', 'Renewable', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Mặt Trời, gió, nước', 'Sun, wind, water', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Không tái tạo', 'Non-renewable', { size: 15, fill: RED });
    s += T(269, 134, 'Than, dầu, khí', 'Coal, oil, gas', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Connect figure: Fossil fuels (c6-fuels-food) vs Renewables */
  function picConnectFuels() {
    var s = T(180, 22, 'Nhiên liệu hóa thạch (Bài 14) sẽ cạn kiệt', 'Fossil fuels will run out over time', { size: 15, weight: 800 });
    s += '<rect x="14" y="62" width="154" height="108" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(91, 92, 'Than, dầu, khí', 'Fossil fuels', { size: 15, fill: RED });
    s += T(91, 134, 'Không tái tạo', 'Non-renewable', { size: 15, fill: INK });
    s += '<rect x="192" y="62" width="154" height="108" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(269, 92, 'Nắng, gió, sinh khối', 'Renewables', { size: 15, fill: '#15803d' });
    s += T(269, 134, 'Ít ô nhiễm hơn', 'Cleaner energy', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Apply figure: 3 energy-saving habits */
  function picSaving() {
    var s = T(180, 22, 'Ba cách tiết kiệm năng lượng hằng ngày', 'Three daily energy-saving habits', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Điện', 'Power'),      d: q('Tắt khi rời phòng', 'Switch off'),  c: BLUE },
      { x: 128, t: q('Chiếu sáng', 'Light'), d: q('Dùng đèn LED', 'Use LEDs'),         c: GREEN },
      { x: 242, t: q('Tái tạo', 'Solar'),   d: q('Phơi nắng, tái chế', 'Sun & reuse'), c: ORANGE }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Bảo toàn', 'Conserved'), n: q('không tự sinh/mất · chỉ chuyển hóa', 'never created/lost · only converts'), c: BLUE },
      { t: q('Hao phí', 'Waste'),      n: q('luôn có · chủ yếu tỏa nhiệt (dùng LED)', 'always occurs · mostly heat (use LED)'), c: RED },
      { t: q('Tiết kiệm', 'Saving'),   n: q('ưu tiên tái tạo · tắt điện không dùng', 'use renewables · switch off unused'), c: GREEN }
    ];
    var s = T(180, 24, 'Sơ đồ Bảo toàn & Tiết kiệm NL', 'Conservation & Saving Energy map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'p6-energy-saving',
    version: 1,
    minutes: 30,
    summary: q(
      'Thả quả bóng từ độ cao 1 m xuống sàn, sao bóng không nảy lên đúng 1 m? Năng lượng phần thiếu đã biến đi đâu?',
      'Drop a ball from 1 m and it bounces lower—where did the missing energy go, and how can we waste less?'
    ),

    terms: [
      { vi: 'định luật bảo toàn năng lượng', en: 'law of conservation of energy', note: q('năng lượng không tự sinh ra hoặc tự mất đi mà chỉ chuyển hóa từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác', 'energy is neither created nor destroyed; it only changes form or transfers between objects') },
      { vi: 'năng lượng hao phí', en: 'wasted energy', note: q('phần năng lượng không phục vụ mục đích chính, luôn xuất hiện khi chuyển hóa và thường ở dạng nhiệt năng', 'energy not used for the intended purpose, always present during conversion, usually as heat') },
      { vi: 'nguồn năng lượng tái tạo', en: 'renewable energy source', note: q('nguồn có sẵn trong thiên nhiên, liên tục được bổ sung: Mặt Trời, gió, nước, sinh khối, địa nhiệt', 'naturally replenished sources: solar, wind, water, biomass, geothermal') },
      { vi: 'nguồn năng lượng không tái tạo', en: 'non-renewable energy source', note: q('mất hàng triệu năm hình thành, sẽ cạn kiệt: than đá, dầu mỏ, khí tự nhiên, urani', 'takes millions of years to form and will run out: coal, oil, natural gas, uranium') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Sự chuyển hoá năng lượng', en: 'Energy conversion' }, url: 'https://www.youtube.com/watch?v=amRpgxcRKtQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Năng lượng tái tạo', en: 'Renewable energy' }, url: 'https://www.youtube.com/watch?v=2jQIAVsNX90' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tiết kiệm năng lượng', en: 'Saving energy' }, url: 'https://www.youtube.com/watch?v=y6Fy1nkJadg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Conservation of energy and energy waste kids (tiếng Anh)', 'Energy conservation (English)'), url: search('conservation of energy useful and wasted energy for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Renewable vs non-renewable energy for kids (tiếng Anh)', 'Renewable energy (English)'), url: search('renewable vs non-renewable energy sources saving energy kids') }
    ],

    steps: {
      hook: {
        scenario: q('Thả quả bóng tennis từ độ cao 1 m xuống sàn nhà, bóng nảy lên nhưng luôn thấp hơn 1 m. Nhiều bạn tưởng phần năng lượng hụt đi đã "biến mất hoàn toàn"!',
          'Drop a tennis ball from 1 m and it always bounces back lower than 1 m. Many kids think the missing energy has vanished forever!'),
        figure: { svg: picHook(), alt: q('Khi bóng chạm sàn, một phần năng lượng chuyển hóa thành nhiệt năng và năng lượng âm.', 'When the ball hits the floor, part of its energy turns into heat and sound.') },
        text: q('Phần năng lượng khiến bóng nảy thấp hơn đã đi đâu?', 'Where did the energy go that prevented the ball from reaching 1 m again?'),
        prompt: q('Nhận xét nào đúng về phần năng lượng hao phí khi quả bóng nảy?', 'Which statement is true about the wasted energy as the ball bounces?'),
        options: [
          { text: q('Năng lượng đó đã tự mất đi hoàn toàn khỏi vũ trụ', 'That energy vanished completely from the universe') },
          { text: q('Nó không mất đi mà chuyển hóa thành nhiệt năng và năng lượng âm', 'It was not lost; it converted into heat and sound energy') },
          { text: q('Quả bóng nặng thêm nên mất hết động năng', 'The ball became heavier and lost all kinetic energy') }
        ],
        answer: 1,
        reveal: q('Theo Định luật bảo toàn năng lượng, năng lượng không tự sinh ra hay tự mất đi! Khi chạm sàn, một phần cơ năng chuyển hóa thành nhiệt năng và tiếng động (năng lượng âm).',
          'By the Law of Conservation of Energy, energy is never created or destroyed! On impact, part of the energy converts into heat and sound.')
      },

      explore: {
        intro: q('Chọn từng thiết bị gia dụng bên dưới để xem sơ đồ dòng năng lượng: năng lượng vào → năng lượng có ích + năng lượng hao phí.',
          'Pick each household device below to view its energy flow: input → useful output + wasted output.'),
        widget: 'p6-energy-saving/energy-flow',
        tasks: [
          { id: 'try-two', auto: true, text: q('So sánh sơ đồ chuyển hóa của ít nhất 2 thiết bị (ví dụ đèn LED và đèn sợi đốt).', 'Compare energy flows of at least 2 devices (e.g. LED vs incandescent bulb).') },
          { id: 'try-all', auto: true, text: q('Khám phá đủ cả 4 thiết bị để thấy dạng năng lượng hao phí phổ biến nhất là nhiệt năng.', 'Explore all 4 devices to see that wasted energy is most often heat.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bảo toàn, hao phí, năng lượng tái tạo và tiết kiệm', 'Conservation, waste, renewables, and saving'),
            items: [
              {
                svg: picConserve(),
                alt: q('Năng lượng không tự sinh ra hay mất đi mà chỉ chuyển hóa dạng hoặc truyền giữa các vật.', 'Energy is never created or destroyed; it only changes form or transfers.'),
                text: q('Định luật bảo toàn: năng lượng không tự sinh ra hay mất đi mà chỉ chuyển hóa dạng hoặc truyền sang vật khác.', 'Conservation of energy: energy is never created or destroyed, only converted or transferred.')
              },
              {
                svg: picLamps(),
                alt: q('Với 100 J điện: đèn sợi đốt 5 J sáng, compact 20 J sáng, đèn LED 80 J sáng.', 'From 100 J electricity: incandescent 5 J light, compact 20 J, LED 80 J.'),
                text: q('Mọi chuyển hóa đều có hao phí (thường là nhiệt); đèn LED cho 80 J sáng từ 100 J điện.', 'Every conversion has waste (mostly heat); LEDs give 80 J light from 100 J electricity.')
              },
              {
                svg: picRenew(),
                alt: q('Nguồn tái tạo: Mặt Trời, gió, nước, sinh khối, địa nhiệt; không tái tạo: than, dầu, khí, urani.', 'Renewables: sun, wind, water, biomass, geothermal; non-renewables: coal, oil, gas, uranium.'),
                text: q('Nguồn tái tạo (Mặt Trời, gió, nước, sinh khối, địa nhiệt) ít ô nhiễm hơn nguồn không tái tạo (than, dầu, khí).', 'Renewables (solar, wind, water, biomass, geothermal) pollute less than non-renewables (coal, oil, gas).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Lưu ý an toàn: khi tắt thiết bị điện hoặc rút phích cắm để tiết kiệm điện, luôn giữ tay khô ráo, cầm phần nhựa của phích và tránh chạm vào bóng đèn sợi đốt hay bếp điện đang nóng.',
              'Safety: when switching off or unplugging appliances to save power, keep hands dry, hold the insulated plug, and never touch hot bulbs or stoves.')
          },
          {
            type: 'check',
            question: {
              id: 'p6es-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Năng lượng hao phí trong các quá trình chuyển hóa năng lượng thường xuất hiện chủ yếu dưới dạng nào?',
                'In most energy conversions, wasted energy appears mainly in which form?'),
              options: [
                { text: q('Nhiệt năng', 'Thermal energy (heat)'), correct: true, feedback: q('Chính xác! Năng lượng hao phí thường xuất hiện dưới dạng nhiệt năng (đôi khi có thêm âm thanh hoặc ánh sáng).', 'Correct! Wasted energy is most commonly heat (sometimes sound or light as well).') },
                { text: q('Thế năng hấp dẫn kéo thiết bị bay lên cao', 'Gravitational potential energy lifting the device upward'), feedback: q('Thiết bị chạy lâu bị nóng lên chứng tỏ năng lượng hao phí thường ở dạng nhiệt năng.', 'Devices warming up during use show wasted energy is usually heat.') },
                { text: q('Hóa năng mới tự sinh thêm ra từ không khí', 'New chemical energy created out of thin air'), feedback: q('Năng lượng không tự sinh ra; phần hao phí chủ yếu tỏa ra dưới dạng nhiệt năng.', 'Energy cannot be created; wasted energy mostly escapes as heat.') }
              ],
              explain: q('Năng lượng hao phí luôn xuất hiện khi chuyển hóa và thường ở dạng nhiệt năng.', 'Wasted energy always occurs during conversion and is most often thermal energy.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p6es-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Nhóm nào sau đây chỉ gồm các nguồn năng lượng TÁI TẠO theo SGK KHTN 6?',
                'Which group contains ONLY RENEWABLE energy sources per the textbook?'),
              options: [
                { text: q('Mặt Trời, gió, nước, sinh khối, địa nhiệt', 'Solar, wind, water, biomass, geothermal'), correct: true, feedback: q('Chuẩn xác! Cả 5 nguồn này đều có sẵn và được tự nhiên bổ sung liên tục.', 'Spot on! All five are continuously replenished by natural processes.') },
                { text: q('Than đá, dầu mỏ, khí tự nhiên và urani', 'Coal, crude oil, natural gas, and uranium'), feedback: q('Đây là các nguồn năng lượng không tái tạo, mất hàng triệu năm hình thành và sẽ cạn kiệt.', 'Those are non-renewable sources that take millions of years to form.') },
                { text: q('Gió, than đá, xăng dầu và khí đốt tự nhiên', 'Wind, coal, petrol, and natural gas'), feedback: q('Than đá, xăng dầu và khí đốt là nguồn không tái tạo.', 'Coal, petrol, and natural gas are non-renewable.') }
              ],
              explain: q('Các nguồn năng lượng tái tạo gồm Mặt Trời, gió, nước, sinh khối và địa nhiệt.', 'Renewable sources include solar, wind, water, biomass, and geothermal energy.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ bảo toàn năng lượng, năng lượng hao phí, tái tạo và tiết kiệm.', 'Overview map of conservation, waste, renewables, and energy saving.') },
        keyPoints: [
          { svg: picConserve(), alt: q('Bảo toàn năng lượng.', 'Conservation of energy.'), text: q('Năng lượng không tự sinh/mất mà chỉ chuyển hóa hoặc truyền đi.', 'Energy is never created or lost, only converted or transferred.') },
          { svg: picLamps(), alt: q('Hiệu quả đèn LED.', 'LED efficiency.'), text: q('Hao phí luôn có (chủ yếu nhiệt); dùng đèn LED rất tiết kiệm.', 'Waste always occurs (mostly heat); LEDs save much electricity.') },
          { svg: picRenew(), alt: q('Tái tạo và tiết kiệm.', 'Renewables and saving.'), text: q('Ưu tiên nguồn tái tạo và tắt thiết bị điện khi không dùng.', 'Prefer renewables and switch off unused electrical devices.') }
        ],
        links: [
          { lesson: 'p6-energy-forms', note: q('Ôn lại Bài 46–47 (Các dạng năng lượng) để gọi tên chính xác năng lượng vào, có ích và hao phí.', 'Review Lessons 46–47 (Forms of energy) to name input, useful, and wasted energy accurately.') },
          { lesson: 'p6-friction-drag', note: q('Liên hệ Bài 44–45 (Ma sát và lực cản): ma sát làm một phần cơ năng chuyển hóa thành nhiệt năng hao phí.', 'Connect to Lessons 44–45 (Friction & drag): friction converts part of mechanical energy into wasted heat.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6es-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectFuels(), alt: q('Nhiên liệu hóa thạch không tái tạo sẽ cạn kiệt; năng lượng tái tạo ít ô nhiễm hơn.', 'Non-renewable fossil fuels will run out; renewables pollute less.') },
            prompt: q('Liên hệ Bài 14 (Nhiên liệu): vì sao con người cần giảm dần phụ thuộc vào nhiên liệu hóa thạch (than đá, dầu mỏ, khí tự nhiên) và chuyển sang nguồn năng lượng tái tạo?',
              'Connecting to Lesson 14 (Fuels): why should humans reduce reliance on fossil fuels (coal, oil, gas) and shift toward renewable sources?'),
            options: [
              { text: q('Vì nhiên liệu hóa thạch không tái tạo sẽ cạn kiệt và đốt cháy gây ô nhiễm môi trường', 'Because fossil fuels are non-renewable, will run out, and pollute when burned'), correct: true, feedback: q('Đúng rồi! Nguồn không tái tạo mất hàng triệu năm hình thành, sẽ cạn kiệt và gây ô nhiễm khi đốt.', 'Right! Non-renewable fossil fuels take millions of years to form, will run out, and pollute.') },
              { text: q('Vì than đá và dầu mỏ hoàn toàn không thể tạo ra nhiệt năng khi đốt cháy', 'Because coal and oil cannot release any heat energy when burned'), feedback: q('Than đá và dầu mỏ tỏa nhiều nhiệt nhưng sẽ cạn kiệt và gây ô nhiễm môi trường.', 'Coal and oil release lots of heat, yet they are finite and polluting.') },
              { text: q('Vì năng lượng Mặt Trời và gió chỉ có thể dùng được một lần duy nhất rồi biến mất', 'Because solar and wind energy can only be used once before vanishing'), feedback: q('Ngược lại, Mặt Trời và gió là nguồn năng lượng tái tạo, liên tục được tự nhiên bổ sung.', 'On the contrary, solar and wind are continuously replenished renewable sources.') },
              { text: q('Vì đốt nhiên liệu hóa thạch giúp không khí trong lành và mát mẻ hơn nhiều', 'Because burning fossil fuels makes the air cleaner and cooler'), feedback: q('Đốt nhiên liệu hóa thạch sinh nhiều khí thải gây ô nhiễm không khí và nóng lên toàn cầu.', 'Burning fossil fuels emits pollutants and contributes to global warming.') }
            ],
            explain: q('Nhiên liệu hóa thạch không tái tạo nên sẽ cạn kiệt và gây ô nhiễm; nguồn tái tạo bổ sung liên tục và ít ô nhiễm hơn.', 'Fossil fuels are finite and polluting; renewables replenish naturally and pollute less.')
          },
          {
            id: 'p6es-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Khi bật sáng chiếc đèn pin dùng pin (SGK Hình 48.2), chuỗi chuyển hóa năng lượng chính xảy ra theo thứ tự nào?',
              'When you switch on a battery flashlight (Textbook Fig. 48.2), what is the main sequence of energy conversions?'),
            options: [
              { text: q('Hóa năng → Điện năng → Quang năng (và nhiệt năng)', 'Chemical → Electrical → Light (and thermal energy)'), correct: true, feedback: q('Tuyệt vời! Hóa năng trong pin chuyển thành điện năng trong dây dẫn rồi thành quang năng và một phần nhiệt năng ở bóng đèn.', 'Great! Chemical energy in the battery becomes electrical energy, then light and some heat.') },
              { text: q('Quang năng → Thế năng hấp dẫn → Hóa năng dự trữ trong bóng đèn', 'Light → Gravitational potential → Chemical energy stored in the bulb'), feedback: q('Pin dự trữ hóa năng, tạo điện năng để bóng đèn phát ra quang năng và nhiệt năng.', 'The battery’s chemical energy produces electricity, which lights and warms the bulb.') },
              { text: q('Năng lượng âm → Động năng → Điện năng truyền vào tay cầm đèn pin', 'Sound → Kinetic → Electrical energy flowing into the handle'), feedback: q('Đèn pin bắt đầu từ hóa năng trong pin và tạo ra ánh sáng (quang năng).', 'A flashlight starts from chemical energy in the battery and emits light.') },
              { text: q('Nhiệt năng → Năng lượng địa nhiệt → Điện năng chạy ra ngoài không khí', 'Thermal → Geothermal → Electrical energy escaping into air'), feedback: q('Nguồn đầu vào của đèn pin là hóa năng trong pin, không phải địa nhiệt.', 'The flashlight’s input is chemical energy in the battery, not geothermal.') }
            ],
            explain: q('Đèn pin chuyển hóa hóa năng (pin) → điện năng → quang năng và nhiệt năng.', 'A flashlight converts chemical energy → electrical energy → light and thermal energy.')
          },
          {
            id: 'p6es-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Nam nói: "Năng lượng hao phí là phần năng lượng đã biến mất hoàn toàn, và một bóng đèn nhỏ bật quên trong phòng trống không tốn bao nhiêu nên chẳng cần tắt." Nam sai ở đâu?',
              'Nam says: "Wasted energy vanishes completely, and leaving one small light on in an empty room hardly matters so there is no need to turn it off." What is Nam’s mistake?'),
            options: [
              { text: q('Năng lượng không biến mất mà chuyển sang dạng không có ích; tắt thiết bị khi không dùng giúp tiết kiệm chi phí và giảm ô nhiễm', 'Energy converts to unusable forms rather than vanishing; switching off unused lights saves money and cuts pollution'), correct: true, feedback: q('Rất tốt! Năng lượng luôn được bảo toàn; thói quen tắt điện khi rời phòng giúp tiết kiệm chi phí, bảo tồn nhiên liệu và giảm ô nhiễm.', 'Well done! Energy is conserved, and turning off unused lights saves money, resources, and the environment.') },
              { text: q('Nam chỉ sai ở chỗ bóng đèn bật quên thực ra tự tạo thêm nhiều điện năng cho nhà trường', 'Nam is only wrong because forgotten lights actually generate extra electricity'), feedback: q('Bóng đèn tiêu thụ điện năng, không tự tạo thêm điện năng.', 'Lamps consume electricity; they do not generate it.') },
              { text: q('Nam nói đúng hoàn toàn vì năng lượng hao phí bị tiêu hủy và điện dùng miễn phí', 'Nam is completely right because wasted energy is destroyed and power is free'), feedback: q('Năng lượng không bị tiêu hủy và lãng phí điện gây tốn chi phí cùng ô nhiễm môi trường.', 'Energy is never destroyed, and wasting power costs money and harms the environment.') },
              { text: q('Bóng đèn sáng trong phòng trống sẽ tự chuyển hóa điện năng thành than đá dự trữ', 'A lamp left on in an empty room turns electricity back into stored coal'), feedback: q('Điện năng bị lãng phí thành ánh sáng không ai dùng và nhiệt năng tỏa ra phòng.', 'Electricity is wasted as unused light and heat.') }
            ],
            explain: q('Năng lượng hao phí chuyển sang dạng không mong muốn chứ không mất đi; tiết kiệm điện hằng ngày giảm chi phí và ô nhiễm.', 'Wasted energy changes into unwanted forms rather than disappearing; daily savings cut costs and pollution.')
          },
          {
            id: 'p6es-p4',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picLamps(), alt: q('Từ 100 J điện: đèn sợi đốt cho 5 J ánh sáng, đèn LED cho 80 J ánh sáng.', 'From 100 J electricity: incandescent gives 5 J light, LED gives 80 J light.') },
            prompt: q('Theo SGK Hình 49.3, với cùng 100 J điện năng, đèn LED tạo ra 80 J ánh sáng còn đèn sợi đốt chỉ tạo ra 5 J ánh sáng. Năng lượng ánh sáng có ích của đèn LED gấp mấy lần đèn sợi đốt?',
              'Per Textbook Fig. 49.3, from 100 J of electricity an LED yields 80 J of light while an incandescent bulb yields 5 J. How many times more useful light does the LED give?'),
            options: [
              { text: q('16 lần', '16 times'), correct: true, feedback: q('Hoàn toàn đúng! 80 : 5 = 16 lần — đó là lí do nên thay đèn sợi đốt bằng đèn LED.', 'Exactly! 80 ÷ 5 = 16 times—a clear reason to switch from incandescent bulbs to LEDs.') },
              { text: q('4 lần', '4 times'), feedback: q('4 lần là tỉ số giữa đèn compact (20 J) và đèn sợi đốt (5 J); với đèn LED là 80 : 5 = 16 lần.', '4 times compares CFL (20 J) to incandescent (5 J); for LED it is 80 ÷ 5 = 16 times.') },
              { text: q('75 lần', '75 times'), feedback: q('75 J là hiệu (80 − 5), còn đề hỏi gấp mấy lần thì phải chia: 80 : 5 = 16 lần.', '75 J is the difference (80 − 5); "how many times" requires division: 80 ÷ 5 = 16.') },
              { text: q('20 lần', '20 times'), feedback: q('20 J là phần nhiệt hao phí của đèn LED; tỉ số ánh sáng là 80 : 5 = 16 lần.', '20 J is the LED’s heat waste; the light ratio is 80 ÷ 5 = 16.') }
            ],
            explain: q('Tỉ số năng lượng ánh sáng có ích: 80 : 5 = 16 lần.', 'Useful light ratio: 80 ÷ 5 = 16 times.')
          },
          {
            id: 'p6es-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Em bé chơi xích đu trong sân (SGK Hình 48.6). Nếu người mẹ ngừng đẩy xích đu thì sau vài nhịp, độ cao xích đu đạt được sẽ thay đổi ra sao và vì sao?',
              'A child swings on a playground swing (Textbook Fig. 48.6). If the mother stops pushing, what happens to the swing’s height after a few swings and why?'),
            options: [
              { text: q('Thấp dần rồi dừng lại vì một phần năng lượng chuyển hóa thành nhiệt do ma sát và lực cản', 'Gradually gets lower and stops as part of the energy turns into heat via friction and drag'), correct: true, feedback: q('Quá chuẩn! Do ma sát ở trục treo và lực cản không khí, một phần cơ năng chuyển thành nhiệt nên mẹ phải thỉnh thoảng đẩy bổ sung năng lượng.', 'Spot on! Friction and air drag convert some mechanical energy into heat, so occasional pushes replenish it.') },
              { text: q('Tự vọt cao mãi lên trên ngọn cây mà không cần ai tác dụng thêm lực', 'Rises higher and higher above the trees without any extra push'), feedback: q('Năng lượng không thể tự sinh thêm ra; xích đu sẽ thấp dần nếu không được đẩy bổ sung.', 'Energy cannot be created out of nothing; the swing loses height without pushes.') },
              { text: q('Dừng phắt lại ngay lập tức giữa không trung không hề dao động thêm', 'Freezes instantly in mid-air without swinging at all'), feedback: q('Xích đu vẫn còn năng lượng nên tiếp tục đung đưa thấp dần rồi mới dừng.', 'It keeps swinging progressively lower before stopping.') },
              { text: q('Giữ nguyên đúng độ cao ban đầu mãi mãi suốt cả ngày không giảm chút nào', 'Keeps the exact same height forever all day long'), feedback: q('Trong thực tế luôn có ma sát và lực cản không khí làm hao phí một phần năng lượng thành nhiệt.', 'In reality, friction and air drag always convert some energy into heat.') }
            ],
            explain: q('Xích đu thấp dần do một phần năng lượng chuyển hóa thành nhiệt năng bởi ma sát và lực cản không khí.', 'The swing drops lower because friction and air drag convert part of its energy into heat.')
          },
          {
            id: 'p6es-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong ba cách đun sôi cùng một lượng nước ở SGK Hình đầu Bài 49 (nồi treo trên bếp củi, ấm trên bếp than, ấm điện), cách nào ít hao phí năng lượng ra môi trường nhất?',
              'Among three ways to boil the same amount of water (pot hung over firewood, kettle on charcoal, electric kettle), which wastes the least energy to the surroundings?'),
            options: [
              { text: q('Dùng ấm điện đun nước', 'Using an electric kettle'), correct: true, feedback: q('Chính xác! Ấm điện truyền nhiệt trực tiếp vào nước trong vỏ kín nên ít tỏa nhiệt hao phí ra không khí nhất.', 'Correct! An electric kettle heats water directly inside an enclosed body with far less heat escaping.') },
              { text: q('Dùng nồi treo cao trên bếp củi ngoài trời gió thổi mạnh', 'Hanging a pot high above an open wood fire in the wind'), feedback: q('Bếp củi hở tỏa phần lớn nhiệt năng ra không khí xung quanh nên hao phí nhiều nhất.', 'An open wood fire loses most heat to the surrounding air.') },
              { text: q('Dùng bếp than hở miệng đốt lâu ngoài sân', 'Using an open charcoal stove outdoors'), feedback: q('Bếp than hở vẫn thất thoát rất nhiều nhiệt ra không khí so với ấm điện kín.', 'An open charcoal stove still loses far more heat than an enclosed electric kettle.') },
              { text: q('Cả ba cách đều có năng lượng hao phí bằng không hoàn toàn', 'All three methods have zero wasted energy'), feedback: q('Mọi quá trình chuyển hóa đều có hao phí, trong đó ấm điện ít hao phí nhất.', 'Every conversion has some waste, with the electric kettle wasting the least.') }
            ],
            explain: q('Ấm điện truyền nhiệt trực tiếp vào nước trong bình kín nên ít hao phí nhiệt ra môi trường nhất.', 'An electric kettle transfers heat directly in an enclosed vessel, minimising heat loss.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về tiết kiệm năng lượng và nguồn năng lượng tái tạo vào thói quen hằng ngày ở gia đình và lớp học.',
          'Apply energy saving and renewable energy to daily habits at home and in the classroom.'),
        figure: { svg: picSaving(), alt: q('Ba thói quen tiết kiệm năng lượng: tắt thiết bị không dùng, dùng đèn LED và tận dụng nắng, tái chế.', 'Three saving habits: switch off unused devices, use LEDs, and use sunlight/recycling.') },
        mission: q('Lập một danh sách 3 việc tiết kiệm năng lượng mà cả nhà con có thể thực hiện ngay tuần này (như tắt quạt khi ra khỏi phòng, phơi đồ bằng nắng, dùng đèn LED).',
          'Make a 3-item energy-saving checklist your family can start this week (turning off fans, sun-drying clothes, using LEDs).'),
        questions: [
          {
            id: 'p6es-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picSaving(), alt: q('Các biện pháp tiết kiệm điện, nước và ưu tiên năng lượng tái tạo.', 'Measures to save electricity, water, and prefer renewable energy.') },
            prompt: q('Trong các việc làm hằng ngày sau (SGK Bài 51), bộ hành động nào giúp tiết kiệm năng lượng ĐÚNG nhất?',
              'Among these daily actions (Textbook Lesson 51), which combination best saves energy?'),
            options: [
              { text: q('Phơi quần áo bằng ánh nắng thay máy sấy, dùng đèn LED và tắt thiết bị khi không dùng', 'Sun-dry clothes instead of a dryer, use LEDs, and switch off unused devices'), correct: true, feedback: q('Rất tinh ý! Cả ba hành động đều vừa tận dụng năng lượng tái tạo (ánh nắng), vừa giảm điện năng hao phí.', 'Smart! All three actions use renewable sunlight and reduce wasted electricity.') },
              { text: q('Bật ti vi chạy suốt cả ngày ngay cả khi cả nhà ra ngoài và mở cửa tủ lạnh thật lâu', 'Leave the TV on all day when away and keep the fridge door open long'), feedback: q('Bật ti vi không xem và mở tủ lạnh lâu gây lãng phí điện năng rất lớn.', 'Leaving TVs on and fridge doors open wastes a lot of electricity.') },
              { text: q('Luôn bật hết toàn bộ đèn điện trong phòng học vào buổi trưa nắng sáng rực rỡ', 'Keep every classroom lamp turned on during bright sunny midday'), feedback: q('Ban ngày đủ sáng nên mở rèm tận dụng ánh sáng tự nhiên thay vì bật đèn.', 'Use natural daylight during sunny days instead of turning on all lights.') },
              { text: q('Xả vòi nước chảy liên tục trong suốt lúc đánh răng và vứt bỏ mọi chai nhựa dùng một lần', 'Leave the tap running while brushing teeth and throw away all reusable items'), feedback: q('Cần tắt vòi nước khi đánh răng và tái sử dụng, tái chế để tiết kiệm tài nguyên, năng lượng.', 'Turn off taps while brushing and reuse/recycle to conserve energy and resources.') }
            ],
            explain: q('Phơi nắng, dùng đèn LED, tận dụng ánh sáng tự nhiên và tắt thiết bị khi không dùng giúp tiết kiệm năng lượng.', 'Sun-drying, LEDs, natural daylight, and switching off unused devices save energy.')
          },
          {
            id: 'p6es-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Năng lượng sinh khối (như gỗ, rơm, rác hữu cơ, chất thải nông nghiệp) và pin mặt trời có chung ưu điểm nào so với nhiệt điện than?',
              'What shared advantage do biomass energy and solar panels have over coal-fired power plants?'),
            options: [
              { text: q('Đều thuộc nhóm nguồn năng lượng tái tạo, liên tục được bổ sung và ít tác động xấu hơn', 'Both are renewable sources that replenish continuously with lower environmental impact'), correct: true, feedback: q('Chuẩn luôn! Mặt Trời và sinh khối đều là nguồn tái tạo, giúp giảm phụ thuộc than đá và ít gây ô nhiễm hơn.', 'Right on! Both solar and biomass are renewable, reducing coal dependence and pollution.') },
              { text: q('Đều cần hàng trăm triệu năm chôn vùi dưới lòng đất mới hình thành được', 'Both require hundreds of millions of years underground to form'), feedback: q('Đó là đặc điểm của nhiên liệu hóa thạch không tái tạo (than đá, dầu mỏ), không phải nguồn tái tạo.', 'That describes non-renewable fossil fuels, not renewables.') },
              { text: q('Đều hoạt động mà không hề có bất kì sự chuyển hóa năng lượng nào xảy ra', 'Both operate without any energy conversion taking place'), feedback: q('Pin mặt trời chuyển hóa quang năng thành điện năng; sinh khối chuyển hóa hóa năng thành nhiệt/điện.', 'Solar panels convert light to electricity; biomass converts chemical energy to heat/power.') },
              { text: q('Đều sinh ra lượng khí thải độc hại nhiều gấp nhiều lần so với đốt than đá', 'Both produce far more harmful exhaust than burning coal'), feedback: q('Ngược lại, nguồn tái tạo ít tác động tiêu cực đến môi trường hơn nhiên liệu hóa thạch.', 'On the contrary, renewables have less negative environmental impact than fossil fuels.') }
            ],
            explain: q('Mặt Trời và sinh khối là nguồn năng lượng tái tạo, được bổ sung liên tục và ít gây ô nhiễm hơn than đá.', 'Solar and biomass are renewable sources that replenish naturally and pollute less than coal.')
          },
          {
            id: 'p6es-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Nêu 3 lợi ích của việc tiết kiệm năng lượng (theo SGK) và đề xuất 2 việc cụ thể lớp em có thể làm ngay trong tuần này.',
              'State 3 benefits of saving energy (per the textbook) and suggest 2 concrete actions your class can take this week.'),
            points: [
              q('Lợi ích: tiết kiệm chi phí, bảo tồn nguồn không tái tạo, giảm chất thải và ô nhiễm', 'Benefits: save costs, conserve non-renewables, reduce waste and pollution'),
              q('Việc làm 1 ở lớp: tắt đèn, tắt quạt khi ra chơi hoặc ra về; tận dụng ánh sáng tự nhiên', 'Class action 1: switch off lights/fans when leaving; use natural daylight'),
              q('Việc làm 2 ở lớp: đóng kín cửa khi bật điều hòa, tắt vòi nước, thu gom giấy tái chế', 'Class action 2: shut doors with AC, turn off taps, collect paper for recycling')
            ],
            model: q('Tiết kiệm năng lượng giúp tiết kiệm chi phí, bảo tồn nguồn năng lượng không tái tạo và giảm chất thải, ô nhiễm môi trường. Lớp em có thể mở cửa sổ đón ánh sáng tự nhiên, tắt hết đèn quạt khi ra chơi và thu gom giấy đã dùng để tái chế.',
              'Saving energy cuts costs, preserves non-renewable sources, and reduces waste and pollution. Our class can use natural daylight from windows, turn off lights and fans during breaks, and collect used paper for recycling.'),
            explain: q('Nêu đủ 3 lợi ích của tiết kiệm năng lượng và 2 hành động thiết thực trong lớp học.', 'State all 3 benefits of energy saving plus 2 practical classroom habits.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-es-law', front: q('Phát biểu Định luật bảo toàn năng lượng.', 'State the Law of Conservation of Energy.'), back: q('Năng lượng không tự sinh ra hoặc tự mất đi mà chỉ chuyển hóa từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.', 'Energy is neither created nor destroyed; it only converts between forms or transfers between objects.'), figure: { svg: picConserve(), alt: q('Bảo toàn năng lượng.', 'Conservation of energy.') } },
          { id: 'r-es-waste', front: q('Năng lượng hao phí là gì và thường xuất hiện dưới dạng nào?', 'What is wasted energy and what form does it usually take?'), back: q('Phần năng lượng không phục vụ mục đích chính, luôn xuất hiện khi chuyển hóa và thường ở dạng nhiệt năng.', 'Energy not serving the main purpose; always present in conversions and usually released as heat.'), figure: { svg: picHook(), alt: q('Năng lượng hao phí.', 'Wasted energy.') } },
          { id: 'r-es-led', front: q('Vì sao nên thay đèn sợi đốt bằng đèn LED để thắp sáng?', 'Why replace incandescent bulbs with LED lamps?'), back: q('Với 100 J điện, đèn LED tạo 80 J ánh sáng (chỉ 20 J nhiệt), còn đèn sợi đốt chỉ tạo 5 J ánh sáng và hao phí tới 95 J nhiệt.', 'From 100 J electricity, LEDs give 80 J light (20 J heat), whereas incandescent bulbs give only 5 J light and waste 95 J heat.'), figure: { svg: picLamps(), alt: q('So sánh đèn LED và sợi đốt.', 'LED vs incandescent.') } },
          { id: 'r-es-ren', front: q('Phân biệt nguồn năng lượng tái tạo và không tái tạo.', 'Distinguish renewable from non-renewable energy sources.'), back: q('Tái tạo (Mặt Trời, gió, nước, sinh khối, địa nhiệt) được bổ sung liên tục; không tái tạo (than, dầu, khí, urani) sẽ cạn kiệt.', 'Renewables (solar, wind, water, biomass, geothermal) replenish continuously; non-renewables (coal, oil, gas, uranium) will run out.'), figure: { svg: picRenew(), alt: q('Nguồn tái tạo và không tái tạo.', 'Renewable vs non-renewable.') } },
          { id: 'r-es-save', front: q('Nêu 3 lợi ích và các cách tiết kiệm năng lượng hằng ngày.', 'Give 3 benefits and daily ways to save energy.'), back: q('Giảm chi phí, bảo tồn nguồn không tái tạo, giảm ô nhiễm. Cách làm: tắt thiết bị khi không dùng, dùng đèn LED, phơi nắng, tắt vòi nước, tái chế.', 'Cuts costs, conserves non-renewables, reduces pollution. Actions: switch off unused devices, use LEDs, sun-dry, turn off taps, recycle.'), figure: { svg: picSaving(), alt: q('Tiết kiệm năng lượng.', 'Saving energy.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* [new-n3] m3-measure - Đo lường: mm, g, ml, °C (lớp 3). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', DPURPLE = '#6d28d9', BLUE = '#0369a1', RED = '#dc2626', BROWN = '#78350f', GREEN = '#15803d';

  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  /* ruler strip: marks from fromMm to toMm at px per mm; withMm=false draws only the cm marks */
  function ruler(x0, y, px, fromMm, toMm, withMm, size) {
    var s = '<rect x="' + (x0 - 6) + '" y="' + y + '" width="' + ((toMm - fromMm) * px + 12) + '" height="' + (size + 40) + '" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3"/>', mm, x, cm, half, len;
    for (mm = fromMm; mm <= toMm; mm++) {
      cm = mm % 10 === 0; half = mm % 10 === 5;
      if (!withMm && !cm) continue;
      x = x0 + (mm - fromMm) * px; len = cm ? size : half ? size * 0.7 : size * 0.45;
      s += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + len) + '" stroke="' + BROWN + '" stroke-width="' + (cm ? 3 : 1.8) + '"/>';
      if (cm) s += '<text x="' + x + '" y="' + (y + size + 24) + '" text-anchor="middle" font-size="20" font-weight="800" fill="' + BROWN + '">' + (mm / 10) + '</text>';
    }
    return s;
  }

  /* Figure 1 (hook): two erasers on a ruler with only cm marks */
  var figHook = '<svg viewBox="0 0 640 276" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="276" fill="#f8fafc"/>' +
    '<rect x="40" y="24" width="328" height="38" rx="6" fill="#fb7185" stroke="#7f1d1d" stroke-width="3"/>' +
    '<rect x="40" y="74" width="384" height="38" rx="6" fill="#f9a8d4" stroke="#7f1d1d" stroke-width="3"/>' +
    '<line x1="368" y1="24" x2="368" y2="150" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 4"/><line x1="424" y1="74" x2="424" y2="150" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 4"/>' +
    ruler(40, 150, 8, 0, 70, false, 34) +
    T(520, 50, 'Tẩy của Bi', 'Bi’s eraser', { size: 17, weight: 800, fill: INK }) + T(520, 100, 'Tẩy của Na', 'Na’s eraser', { size: 17, weight: 800, fill: INK }) +
    T(320, 248, 'Cả hai đều dừng giữa vạch 4 và vạch 5', 'Both stop between the 4 and the 5', { size: 17, weight: 800, fill: DPURPLE }) +
    '</svg>';

  /* Figure 2: zoomed ruler with mm marks, eraser 42 mm (x of mark m = 50 + (m - 30) * 28) */
  var figRuler = '<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="270" fill="#f8fafc"/>' +
    '<rect x="44" y="52" width="342" height="40" rx="6" fill="#fb7185" stroke="#7f1d1d" stroke-width="3"/>' +
    '<line x1="386" y1="52" x2="386" y2="150" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    ruler(50, 112, 28, 30, 50, true, 44) +
    '<path d="M330,44 L330,36 L386,36 L386,44" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(358, 26, '2 mm', '2 mm', { size: 17, weight: 800, fill: BLUE }) +
    T(200, 238, '4 cm + 2 mm = 42 mm', '4 cm + 2 mm = 42 mm', { size: 24, weight: 800, fill: DPURPLE }) +
    T(560, 168, '1 cm = 10 mm', '1 cm = 10 mm', { size: 15, weight: 800, fill: BROWN }) +
    '</svg>';

  /* Figure 3: pillow (big, light) vs iron block (small, heavy) on a balance - illustrative numbers */
  var figPillow = '<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="320" fill="#f8fafc"/>' +
    '<path d="M320,70 L286,300 L354,300 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>' +
    '<line x1="93" y1="30" x2="547" y2="110" stroke="#334155" stroke-width="9" stroke-linecap="round"/><circle cx="320" cy="70" r="9" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
    '<g stroke="#64748b" stroke-width="2"><line x1="93" y1="30" x2="41" y2="120"/><line x1="93" y1="30" x2="145" y2="120"/><line x1="547" y1="110" x2="495" y2="200"/><line x1="547" y1="110" x2="599" y2="200"/></g>' +
    '<g stroke="#334155" stroke-width="7" stroke-linecap="round"><line x1="35" y1="120" x2="151" y2="120"/><line x1="489" y1="200" x2="605" y2="200"/></g>' +
    '<rect x="33" y="64" width="120" height="54" rx="26" fill="#fce7f3" stroke="#be185d" stroke-width="3"/>' +
    '<rect x="525" y="154" width="44" height="44" rx="3" fill="#475569" stroke="#1e293b" stroke-width="3"/>' +
    T(93, 190, 'Gối bông to', 'Big pillow', { size: 18, weight: 800, fill: INK }) + T(93, 232, '300 g', '300 g', { size: 22, weight: 800, fill: '#be185d' }) +
    T(547, 250, 'Cục sắt nhỏ', 'Small iron block', { size: 18, weight: 800, fill: INK }) + T(547, 292, '800 g', '800 g', { size: 22, weight: 800, fill: '#334155' }) +
    T(320, 24, 'Số liệu minh hoạ', 'Illustrative numbers', { size: 14, weight: 700, fill: MUTED }) +
    '</svg>';

  /* Figure 4: thermometer with three landmarks */
  var th = '';
  (function () {
    var v, y, big;
    for (v = 0; v <= 100; v += 5) {
      y = 310 - v * 2.8; big = v % 10 === 0;
      th += '<line x1="334" y1="' + y + '" x2="' + (334 + (big ? 22 : 13)) + '" y2="' + y + '" stroke="#334155" stroke-width="' + (big ? 2.5 : 1.5) + '"/>';
      if (v % 20 === 0) th += '<text x="364" y="' + (y + 5) + '" font-size="15" font-weight="800" fill="#334155">' + v + '</text>';
    }
  })();
  var figThermo = '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="360" fill="#f8fafc"/>' +
    '<rect x="306" y="16" width="28" height="318" rx="14" fill="#fff" stroke="#475569" stroke-width="4"/><circle cx="320" cy="336" r="20" fill="#ef4444" stroke="#475569" stroke-width="4"/>' +
    '<rect x="313" y="208" width="14" height="136" fill="#ef4444"/>' + th +
    '<text x="396" y="26" font-size="16" font-weight="800" fill="#334155">°C</text>' +
    '<line x1="300" y1="310" x2="200" y2="310" stroke="' + BLUE + '" stroke-width="3"/>' + T(100, 286, '0 °C', '0 °C', { size: 22, weight: 800, fill: BLUE }) + T(100, 330, 'Nước đá tan', 'Melting ice', { size: 15, weight: 700, fill: INK }) +
    '<line x1="300" y1="206" x2="200" y2="206" stroke="' + GREEN + '" stroke-width="3"/>' + T(100, 184, 'khoảng 37 °C', 'about 37 °C', { size: 22, weight: 800, fill: GREEN }) + T(100, 240, 'Người khoẻ', 'A healthy body', { size: 15, weight: 700, fill: INK }) +
    '<line x1="300" y1="30" x2="200" y2="30" stroke="' + RED + '" stroke-width="3"/>' + T(100, 24, '100 °C', '100 °C', { size: 22, weight: 800, fill: RED }) + T(100, 52, 'Nước sôi, chỉ nhìn', 'Boiling water: look only', { size: 15, weight: 700, fill: INK }) +
    '</svg>';

  /* Figure 5: the whole lesson */
  var figMap = '<svg viewBox="0 0 760 520" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="520" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,225 L140,170"/><path d="M380,225 L620,170"/><path d="M380,295 L140,350"/><path d="M380,295 L620,350"/></g>' +
    box(170, 210, 420, 100, '#ede9fe', PURPLE) + T(380, 252, 'CHỌN ĐƠN VỊ VỪA VỚI VẬT', 'PICK THE UNIT THAT FITS', { size: 22, weight: 800, fill: '#4c1d95' }) +
    box(20, 20, 240, 150, '#fff7ed', '#ea580c') + T(140, 52, 'ĐỘ DÀI', 'LENGTH', { size: 20, weight: 800, fill: '#c2410c' }) + T(140, 100, 'mm · cm', 'mm · cm', { size: 20, weight: 800, fill: INK }) + T(140, 146, '1 cm = 10 mm', '1 cm = 10 mm', { size: 17, weight: 800, fill: '#c2410c' }) +
    box(500, 20, 240, 150, '#f0fdf4', GREEN) + T(620, 52, 'KHỐI LƯỢNG', 'MASS', { size: 20, weight: 800, fill: GREEN }) + T(620, 100, 'g · kg', 'g · kg', { size: 20, weight: 800, fill: INK }) + T(620, 146, '1 kg = 1000 g', '1 kg = 1000 g', { size: 17, weight: 800, fill: GREEN }) +
    box(20, 350, 240, 150, '#f0f9ff', BLUE) + T(140, 382, 'THỂ TÍCH', 'VOLUME', { size: 20, weight: 800, fill: BLUE }) + T(140, 430, 'ml · lít', 'ml · litre', { size: 20, weight: 800, fill: INK }) + T(140, 476, '1 lít = 1000 ml', '1 litre = 1000 ml', { size: 17, weight: 800, fill: BLUE }) +
    box(500, 350, 240, 150, '#fef2f2', RED) + T(620, 382, 'NHIỆT ĐỘ', 'TEMPERATURE', { size: 20, weight: 800, fill: RED }) + T(620, 430, '°C · nhiệt kế', '°C · thermometer', { size: 20, weight: 800, fill: INK }) + T(620, 476, '0 · 37 · 100', '0 · 37 · 100', { size: 17, weight: 800, fill: RED }) +
    '</svg>';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-measure',
    version: 1,
    minutes: 25,
    summary: q('Hai cục tẩy đều “khoảng 4 cm” mà vẫn khác nhau. Con sẽ chọn đúng đơn vị: mm, cm, g, kg, ml, lít, °C.', 'Two erasers are both “about 4 cm” yet different. Pick the right unit: mm, cm, g, kg, ml, litre, °C.'),

    terms: [
      { vi: 'mi-li-mét (mm)', en: 'millimetre (mm)', note: q('đơn vị đo độ dài rất nhỏ, 1 cm = 10 mm', 'a tiny unit of length: 1 cm = 10 mm') },
      { vi: 'xăng-ti-mét (cm)', en: 'centimetre (cm)', note: q('đo độ dài vật nhỏ, như cây bút', 'measures small things, like a pen') },
      { vi: 'gam (g)', en: 'gram (g)', note: q('đo khối lượng vật nhẹ, như gói kẹo', 'measures light things, like a bag of sweets') },
      { vi: 'ki-lô-gam (kg)', en: 'kilogram (kg)', note: q('1 kg = 1000 g', '1 kg = 1000 g') },
      { vi: 'mi-li-lít (ml)', en: 'millilitre (ml)', note: q('đo lượng nước ít, như một thìa thuốc', 'measures a little water, like a spoon of medicine') },
      { vi: 'lít (l)', en: 'litre (l)', note: q('1 lít = 1000 ml', '1 litre = 1000 ml') },
      { vi: 'độ C (°C)', en: 'degree Celsius (°C)', note: q('đơn vị đo nhiệt độ', 'the unit of temperature') },
      { vi: 'cân đĩa, ca đong, nhiệt kế', en: 'pan balance, measuring jug, thermometer', note: q('dụng cụ đo khối lượng, nước và nhiệt độ', 'tools for mass, water and temperature') },
      { vi: 'vạch chia', en: 'scale mark', note: q('những vạch nhỏ trên thước, ca đong, nhiệt kế', 'the small lines on a ruler, jug or thermometer') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Cô Giang', verified: '2026-11-30',
        title: { vi: 'Thực hành các đơn vị đo', en: 'Practising units of measurement' },
        url: 'https://www.youtube.com/watch?v=Bg6RgHGA5lw' },
      { kind: 'video', lang: 'en', source: 'Math with Mr. J', verified: '2026-11-30',
        title: { vi: 'Đổi giữa mi-li-lít và lít', en: 'Converting millilitres and litres' },
        url: 'https://www.youtube.com/watch?v=ToGNq7Tf3GY' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đo bằng mm và cm cho trẻ em (tiếng Anh, có hình)', 'Measuring in mm and cm for kids (English, with pictures)'),
        url: search('measuring in millimetres and centimetres for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Gam và ki-lô-gam, đọc cân đĩa (tiếng Anh)', 'Grams and kilograms, reading a balance (English)'),
        url: search('grams and kilograms for kids measuring mass') }
    ],

    steps: {
      hook: {
        scenario: q('Bi và Na đo cục tẩy bằng thước chỉ có vạch cm. Cả hai nói: “Cục tẩy của mình dài khoảng 4 cm.” Đầu cục tẩy của mỗi bạn đều nằm giữa vạch 4 và vạch 5.', 'Bi and Na measure their erasers with a ruler that has cm marks only. Both say: “My eraser is about 4 cm long.” Each eraser ends between the 4 and the 5.'),
        figure: { svg: figHook,
          alt: q('Thước chỉ có vạch cm. Hai cục tẩy khác nhau, đầu nào cũng dừng giữa vạch 4 và vạch 5.', 'A ruler with cm marks only. Two different erasers; each one ends between the 4 and the 5.'),
          caption: q('Cùng “khoảng 4 cm”.', 'Both “about 4 cm”.') },
        prompt: q('Hai cục tẩy có dài bằng nhau không?', 'Are the two erasers the same length?'),
        options: [
          { text: q('Bằng nhau, vì cùng khoảng 4 cm', 'Same, because both are about 4 cm') },
          { text: q('Có thể khác nhau một chút', 'They may differ a little') },
          { text: q('Cục của Bi dài hơn, vì Bi nói trước', 'Bi’s is longer, because Bi spoke first') }
        ],
        answer: 1,
        reveal: q('Hai cục tẩy có thể khác nhau. Một cục dài 41 mm, cục kia dài 48 mm. Thước chỉ có cm không cho con thấy chỗ khác nhau nhỏ này. Con cần một đơn vị nhỏ hơn, đó là mi-li-mét.', 'The erasers can differ. One is 41 mm long, the other 48 mm. A ruler with only cm cannot show this small difference. You need a smaller unit: the millimetre.')
      },

      explore: {
        intro: q('Chào mừng con đến **phòng thí nghiệm bếp**! Ở đây có 4 bàn, là thước, cân đĩa, ca đong và nhiệt kế. Bấm các nút ở trên để đổi bàn. Các số ở đây chỉ để tập, không phải số thật.', 'Welcome to the **kitchen lab**! There are 4 benches: ruler, balance, jug and thermometer. Press the buttons above to switch benches. The numbers are made up for practice.'),
        widget: 'm3-measure/kitchen-lab',
        tasks: [
          { id: 'eraser', auto: true, text: q('Ở bàn thước, đo cục tẩy bằng mm. Nhìn kính lúp, rồi bấm “Kiểm tra”. Con thử cả thước chỉ có cm nữa.', 'Ruler bench: measure the eraser in mm. Look in the magnifier, then press “Check”. Also try the cm-only ruler.') },
          { id: 'balance', auto: true, text: q('Ở bàn cân đĩa, chọn “Gói đường”. Dùng các quả cân 100 g, 200 g, 500 g cho đến khi cân thăng bằng.', 'Balance bench: choose “Bag of sugar”. Use the 100 g, 200 g and 500 g weights until it balances.') },
          { id: 'jug', auto: true, text: q('Ở bàn ca đong, rót nước cho đủ 250 ml. Đọc kỹ vạch chia.', 'Jug bench: pour exactly 250 ml of water. Read the marks with care.') },
          { id: 'thermo', auto: true, text: q('Ở bàn nhiệt kế, đọc đúng nhiệt độ của hai tình huống khác nhau.', 'Thermometer bench: read the temperature correctly in two different situations.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Mỗi đơn vị là một “bước đo”. Bước quá to thì đo vật nhỏ không chính xác. Bước quá nhỏ thì số quá dài. Ta chọn bước **vừa với vật**.', 'Each unit is a “step” for measuring. A step that is too big cannot measure a small thing exactly. A step that is too small makes a very long number. We pick the step that **fits the thing**.') },
          { type: 'figure', svg: figRuler,
            alt: q('Một đoạn thước từ 3 cm đến 5 cm có vạch mm. Cục tẩy dài đến vạch 4 cm rồi thêm 2 vạch mm, vậy là 42 mm.', 'A piece of ruler from 3 cm to 5 cm with mm marks. The eraser reaches the 4 cm mark plus 2 mm: 42 mm.'),
            caption: q('Chia 1 cm thành 10 phần, mỗi phần là 1 mm.', 'Split 1 cm into 10 parts: each part is 1 mm.') },
          { type: 'chain', title: q('Vì sao cần mi-li-mét?', 'Why do we need millimetres?'), items: [
            q('Thước chỉ có vạch cm. Cục tẩy dài hơn 4 cm một chút.', 'The ruler has cm marks only. The eraser is a little longer than 4 cm.'),
            q('Con chỉ nói được “khoảng 4 cm”. Hai cục tẩy khác nhau vẫn cùng “khoảng 4 cm”.', 'You can only say “about 4 cm”. Two different erasers are both “about 4 cm”.'),
            q('Ta chia 1 cm thành 10 phần bằng nhau. Mỗi phần là 1 mm. Vậy 1 cm = 10 mm.', 'We split 1 cm into 10 equal parts. Each part is 1 mm. So 1 cm = 10 mm.'),
            q('Đếm thêm các vạch mm, ta nói chính xác được là 42 mm. Đồ càng nhỏ thì càng cần đơn vị nhỏ.', 'Counting the extra mm marks, we say exactly: 42 mm. The smaller the thing, the smaller the unit we need.')
          ] },
          { type: 'check', question: { id: 'c-mm', type: 'mcq',
            prompt: q('Một cái ghim dài 4 cm 5 mm. Đó là bao nhiêu mm?', 'A pin is 4 cm 5 mm long. How many mm is that?'),
            options: [
              { text: q('45 mm', '45 mm'), correct: true, feedback: q('Đúng! 4 cm = 40 mm, thêm 5 mm là 45 mm.', 'Yes! 4 cm = 40 mm, plus 5 mm makes 45 mm.') },
              { text: q('9 mm', '9 mm'), feedback: q('9 là 4 + 5. Nhưng 4 cm không phải 4 mm. 1 cm là 10 mm.', '9 is 4 + 5. But 4 cm is not 4 mm. 1 cm is 10 mm.') },
              { text: q('405 mm', '405 mm'), feedback: q('Con ghép số 4 và 5 thành 405. 4 cm chỉ là 40 mm, rồi cộng 5 mm.', 'You glued 4 and 5 into 405. 4 cm is just 40 mm, then add 5 mm.') }
            ],
            explain: q('Muốn đổi cm sang mm, con nhân với 10 rồi cộng thêm phần mm lẻ.', 'cm to mm: multiply by 10, then add the extra mm.') } },
          { type: 'callout', kind: 'myth', text: q('**“Luôn đọc số ở đầu kia của vật.”** Không đúng! Nếu một đầu vật đặt ở vạch 1 cm thì số ở đầu kia lớn hơn chiều dài thật 10 mm. Con phải lấy số ở đầu phải trừ số ở đầu trái. Tốt nhất là đặt một đầu vật đúng vạch 0.', '**“Always read the number at the far end.”** Not true! If the object starts at the 1 cm mark, the number at the far end is 10 mm too big. Take the right number minus the left number. Best of all, start the object exactly at 0.') },
          { type: 'chain', title: q('Vì sao có cả gam và ki-lô-gam?', 'Why do we have both grams and kilograms?'), items: [
            q('Gói kẹo rất nhẹ, chỉ nặng khoảng 100 g, nên đo bằng gam là vừa.', 'A bag of sweets is very light. About 100 g, so grams fit well.'),
            q('Bao gạo nặng 5 kg. Viết bằng gam là 5000 g, số dài và khó nhớ.', 'A bag of rice weighs 5 kg. In grams that is 5000 g: a long number, hard to remember.'),
            q('Vật nặng thì dùng đơn vị lớn hơn: 1 kg = 1000 g.', 'For heavy things we use a bigger unit: 1 kg = 1000 g.'),
            q('Vậy gói kẹo cân bằng g, còn bao gạo cân bằng kg. Đơn vị nào vừa thì dùng đơn vị đó.', 'So sweets in g, rice in kg. Use whichever fits.')
          ] },
          { type: 'check', question: { id: 'c-kg', type: 'mcq',
            prompt: q('Bao gạo nặng 5 kg. Bao gạo nặng bao nhiêu gam?', 'A bag of rice weighs 5 kg. How many grams is that?'),
            options: [
              { text: q('5000 g', '5000 g'), correct: true, feedback: q('Đúng! 1 kg = 1000 g, nên 5 kg = 5 × 1000 = 5000 g.', 'Yes! 1 kg = 1000 g, so 5 kg = 5 × 1000 = 5000 g.') },
              { text: q('500 g', '500 g'), feedback: q('500 g mới là nửa ki-lô-gam. 1 kg có tới 1000 g, không phải 100 g.', '500 g is only half a kilogram. 1 kg is 1000 g, not 100 g.') },
              { text: q('1005 g', '1005 g'), feedback: q('Con cộng 1000 với 5. Nhưng 5 kg là 5 lần 1000 g, nên phải nhân.', 'You added 1000 and 5. But 5 kg is 5 times 1000 g, so we multiply.') }
            ],
            explain: q('Muốn đổi kg sang g, con nhân với 1000.', 'kg to g: multiply by 1000.') } },
          { type: 'figure', svg: figPillow,
            alt: q('Cân đĩa nghiêng. Cục sắt nhỏ nặng 800 g ở đĩa phải chúi xuống, gối bông to nặng 300 g ở đĩa trái bay lên. Đây là số minh hoạ.', 'A tilted balance: the small iron block of 800 g on the right sinks, the big pillow of 300 g on the left rises. Illustrative numbers.'),
            caption: q('To không có nghĩa là nặng.', 'Big does not mean heavy.') },
          { type: 'callout', kind: 'myth', text: q('**“Vật to hơn thì nặng hơn.”** Không đúng! Gối bông to mà nhẹ. Cục sắt nhỏ mà nặng. Chỉ nhìn vật to hay nhỏ thì chưa biết vật nặng bao nhiêu. Muốn biết, con phải cân.', '**“A bigger thing is heavier.”** Not true! A big pillow can be light. A small iron block can be heavy. Size alone does not tell the mass. To find out, weigh it.') },
          { type: 'chain', title: q('Vì sao có mi-li-lít và lít?', 'Why do we have millilitres and litres?'), items: [
            q('Một thìa thuốc ho chỉ có vài ml. Dùng lít thì quá to, dùng ml mới vừa.', 'A spoon of cough medicine is only a few ml. A litre is too big; ml fits.'),
            q('Chai nước lớn chứa 1000 ml. Con có thể nói gọn hơn là 1 lít.', 'A big bottle holds 1000 ml. You can say it shorter: 1 litre.'),
            q('Vậy 1 lít = 1000 ml. Chai 500 ml là nửa lít.', 'So 1 litre = 1000 ml. A 500 ml bottle is half a litre.'),
            q('Giống như cm và mm, kg và g. Đơn vị lớn thì nói gọn, đơn vị nhỏ thì chính xác.', 'The same idea as cm and mm, kg and g: a big unit is short, a small unit is exact.')
          ] },
          { type: 'check', question: { id: 'c-ml', type: 'mcq',
            prompt: q('Một chai nước 1 lít rót đầy các ly, mỗi ly 250 ml. Rót được mấy ly?', 'A 1 litre bottle fills cups of 250 ml. How many cups?'),
            options: [
              { text: q('4 ly', '4 cups'), correct: true, feedback: q('Đúng! 1 lít = 1000 ml. 250 ml được lấy 4 lần là 1000 ml.', 'Yes! 1 litre = 1000 ml. 250 ml taken 4 times makes 1000 ml.') },
              { text: q('2 ly', '2 cups'), feedback: q('2 ly mới được 500 ml, là nửa chai. Còn 500 ml nữa.', '2 cups is only 500 ml, half the bottle. 500 ml is left.') },
              { text: q('250 ly', '250 cups'), feedback: q('Con lấy số 250 làm số ly. Hãy xem 250 ml nhân mấy thì được 1000 ml.', 'You used 250 as the number of cups. Ask: 250 ml times what makes 1000 ml?') }
            ],
            explain: q('1000 ml chia cho 250 ml là 4 ly.', '1000 ml shared into 250 ml cups is 4 cups.') } },
          { type: 'figure', svg: figThermo,
            alt: q('Nhiệt kế từ 0 đến 100 °C. Nước đá tan là 0 °C. Người khoẻ khoảng 37 °C. Nước sôi là 100 °C.', 'A thermometer from 0 to 100 °C. Melting ice is 0 °C. A healthy body is about 37 °C. Boiling water is 100 °C.'),
            caption: q('Ba mốc nên nhớ.', 'Three landmarks to remember.') },
          { type: 'callout', kind: 'warning', text: q('Nhiệt kế đo **độ nóng, lạnh** và dùng đơn vị °C. Con chỉ **đọc** nhiệt kế. Con không tự đo nước sôi hay nước nóng vì dễ bị bỏng. Hãy nhờ người lớn.', 'A thermometer measures **how hot or cold** and uses °C. You only **read** it. Never measure boiling or hot water yourself: it can burn you. Ask an adult.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ chọn đơn vị vừa với vật. Về độ dài có mm, cm, và 1 cm = 10 mm. Về khối lượng có g, kg, và 1 kg = 1000 g. Về thể tích có ml, lít, và 1 lít = 1000 ml. Về nhiệt độ có °C với các mốc 0, 37, 100.', 'Diagram: pick the unit that fits. Length: mm, cm, 1 cm = 10 mm. Mass: g, kg, 1 kg = 1000 g. Volume: ml, litre, 1 litre = 1000 ml. Temperature: °C, 0, 37, 100.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          q('Hãy chọn đơn vị vừa với vật. Đồ nhỏ thì dùng đơn vị nhỏ để đo chính xác.', 'Pick a unit that fits: small things need a small unit to be exact.'),
          q('Cần nhớ 1 cm = 10 mm, 1 kg = 1000 g, 1 lít = 1000 ml.', 'Changing units: 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml.'),
          q('Đọc thước từ vạch 0. Vật to chưa chắc nặng, muốn biết thì phải cân.', 'Read a ruler from 0. Big does not mean heavy: to know, weigh it.'),
          q('Nhiệt độ đo bằng °C. Nước đá tan là 0 °C, người khoẻ khoảng 37 °C, nước sôi là 100 °C.', 'Temperature is in °C: melting ice 0 °C, a healthy body about 37 °C, boiling water 100 °C.')
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Đổi từ đơn vị lớn sang đơn vị nhỏ là phép nhân: 4 cm = 4 × 10 mm.', 'Changing from a big unit to a small unit is multiplication: 4 cm = 4 × 10 mm.') },
          { lesson: 'm3-perimeter-area', note: q('Chu vi đo bằng đơn vị độ dài như cm, mm. Hai bài cùng dùng thước.', 'Perimeter uses length units like cm and mm. Both lessons use a ruler.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: q('Chọn đơn vị vừa nhất cho mỗi việc.', 'Pick the best-fitting unit for each job.'),
            buckets: [ { id: 'mm', label: q('mm', 'mm') }, { id: 'cm', label: q('cm', 'cm') }, { id: 'g', label: q('g', 'g') }, { id: 'kg', label: q('kg', 'kg') } ],
            items: [
              { text: q('Bề dày một đồng xu', 'Thickness of a coin'), bucket: 'mm', feedback: q('Đồng xu rất mỏng, chỉ vài mi-li-mét.', 'A coin is very thin, only a few millimetres.') },
              { text: q('Chiều dài cây bút chì', 'Length of a pencil'), bucket: 'cm', feedback: q('Bút chì dài hơn chục xăng-ti-mét, dùng cm là vừa.', 'A pencil is over ten centimetres long, so cm fits.') },
              { text: q('Khối lượng gói kẹo nhỏ', 'Mass of a small bag of sweets'), bucket: 'g', feedback: q('Gói kẹo nhẹ, dùng gam.', 'Sweets are light, so we use grams.') },
              { text: q('Khối lượng bao gạo', 'Mass of a bag of rice'), bucket: 'kg', feedback: q('Bao gạo nặng, dùng ki-lô-gam cho gọn.', 'Rice is heavy, so kilograms keep it short.') },
              { text: q('Bề rộng quyển vở', 'Width of an exercise book'), bucket: 'cm', feedback: q('Quyển vở rộng hơn chục xăng-ti-mét.', 'A book is more than ten centimetres wide.') },
              { text: q('Độ dày một tờ giấy', 'Thickness of a sheet of paper'), bucket: 'mm', feedback: q('Tờ giấy rất mỏng, nhỏ hơn cả 1 mm. Cm quá to cho nó.', 'A sheet of paper is thinner than 1 mm. A cm is far too big.') },
              { text: q('Khối lượng của bé', 'Mass of a child'), bucket: 'kg', feedback: q('Cơ thể bé nặng hàng chục ki-lô-gam.', 'A child weighs tens of kilograms.') },
              { text: q('Khối lượng một chiếc kẹo', 'Mass of one sweet'), bucket: 'g', feedback: q('Một chiếc kẹo chỉ nặng vài gam.', 'One sweet weighs just a few grams.') }
            ],
            explain: q('Vật nhỏ, nhẹ dùng đơn vị nhỏ. Vật lớn, nặng dùng đơn vị lớn.', 'Small, light things use a small unit. Big, heavy things use a big unit.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bi đặt đầu bút ở vạch 1 cm. Đầu kia ở vạch 13 cm. Bi nói: “Bút dài 13 cm.” Bi sai ở đâu?', 'Bi puts one end of a pen at 1 cm. The other end is at 13 cm. Bi says: “The pen is 13 cm.” What is wrong?'),
            options: [
              { text: q('Bi quên trừ vạch đầu, bút dài 13 − 1 = 12 cm', 'Bi forgot the start mark: it is 13 − 1 = 12 cm'), correct: true, feedback: q('Đúng! Bút bắt đầu ở vạch 1 nên phải lấy 13 trừ 1.', 'Yes! The pen starts at 1, so take 13 minus 1.') },
              { text: q('Bi phải đổi sang mm nên đáp án là 13 mm', 'Bi must switch to mm, so the answer is 13 mm'), feedback: q('Đổi đơn vị không làm số đo thành 13 mm. 13 cm vẫn là 130 mm.', 'Changing unit does not turn it into 13 mm. 13 cm is still 130 mm.') },
              { text: q('Bi không sai, vì số đầu kia luôn là chiều dài', 'Bi is right, the far-end number is always the length'), feedback: q('Chỉ đúng khi đầu bút ở vạch 0. Ở đây đầu bút ở vạch 1.', 'That works only if the pen starts at 0. Here it starts at 1.') }
            ],
            explain: q('Chiều dài bằng số ở đầu phải trừ số ở đầu trái.', 'Length = right-end number minus left-end number.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu con đo hạt gạo dài 7 mm bằng thước chỉ có vạch cm thì sao?', 'What if you measure a 7 mm rice grain with a ruler that has cm marks only?'),
            options: [
              { text: q('Chỉ nói được “chưa tới 1 cm”', 'You can only say “less than 1 cm”'), correct: true, feedback: q('Đúng! Thước cm không có vạch nhỏ để đọc 7 mm.', 'Yes! A cm ruler has no small marks to read 7 mm.') },
              { text: q('Đo được đúng 7 cm', 'You measure exactly 7 cm'), feedback: q('7 cm là 70 mm, dài hơn hạt gạo rất nhiều.', '7 cm is 70 mm, far longer than a rice grain.') },
              { text: q('Đo được đúng 1 cm', 'You measure exactly 1 cm'), feedback: q('Hạt gạo ngắn hơn 10 mm nên chưa tới 1 cm.', 'The grain is under 10 mm, so it is less than 1 cm.') }
            ],
            explain: q('Vật nhỏ cần thước có vạch mm.', 'A small thing needs a ruler with mm marks.') },

          { id: 'p-heavy', type: 'mcq', kind: 'explain',
            prompt: q('Có một quả bóng bay rất to và một cục sắt rất nhỏ. Cái nào nặng hơn?', 'A huge balloon. A tiny iron block. Which is heavier?'),
            options: [
              { text: q('Phải cân mới biết', 'You must weigh them to know'), correct: true, feedback: q('Đúng! Kích thước không cho biết khối lượng.', 'Yes! Size does not tell the mass.') },
              { text: q('Quả bóng, vì nó to hơn', 'The balloon, because it is bigger'), feedback: q('Bóng to nhưng bên trong là không khí rất nhẹ. Gối bông cũng vậy.', 'The balloon is big but full of very light air. The pillow was the same.') },
              { text: q('Cục sắt, vì sắt luôn nặng hơn', 'The iron, because iron is always heavier'), feedback: q('Cục sắt rất nhỏ có thể còn nhẹ hơn một vật khác to. Phải cân mới chắc.', 'A tiny iron block can be lighter than a bigger thing. Only weighing makes sure.') }
            ],
            explain: q('Vật to hay nhỏ chưa cho biết vật nặng hay nhẹ. Con hãy dùng cân.', 'Big or small does not say heavy or light. Use a balance.') },

          { id: 'p-cm-mm', type: 'numeric', kind: 'compute',
            prompt: q('Cái bút dài 3 cm. Đó là bao nhiêu mi-li-mét?', 'A pen is 3 cm long. How many millimetres is that?'),
            answer: 30, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 3, feedback: q('3 là số cm. Đổi sang mm thì số phải lớn hơn: mỗi cm có 10 mm.', '3 is the number of cm. In mm the number must be bigger: each cm has 10 mm.') },
              { value: 300, feedback: q('300 là 3 × 100. Nhưng 1 cm chỉ có 10 mm, không phải 100 mm.', '300 is 3 × 100. But 1 cm is only 10 mm, not 100 mm.') }
            ],
            wrongFeedback: q('Mỗi cm có 10 mm. 3 cm là 3 lần 10 mm.', 'Each cm has 10 mm. 3 cm is 3 times 10 mm.'),
            explain: q('3 × 10 = 30 mm.', '3 × 10 = 30 mm.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp từ nhẹ nhất đến nặng nhất.', 'Put in order, LIGHTEST first:'),
            items: [
              { text: q('800 g', '800 g') },
              { text: q('1 kg', '1 kg') },
              { text: q('1100 g', '1100 g') },
              { text: q('2 kg', '2 kg') }
            ],
            wrongFeedback: q('Con hãy đổi hết về gam: 1 kg = 1000 g, 2 kg = 2000 g. Rồi so sánh.', 'Put them all in grams: 1 kg = 1000 g, 2 kg = 2000 g. Then compare.'),
            explain: q('800 g, 1000 g, 1100 g, 2000 g. Đổi về cùng đơn vị rồi so sánh.', '800 g, 1000 g, 1100 g, 2000 g. Change to the same unit, then compare.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            prompt: q('Đổi 5 cm sang mm. Phép tính nào đúng?', 'Change 5 cm to mm. Which sum is right?'),
            options: [
              { text: q('5 × 10', '5 × 10'), correct: true, feedback: q('Đúng! Giống bài phép nhân, 5 nhóm, mỗi nhóm 10 mm, được 50 mm.', 'Yes! Like the multiplication lesson: 5 groups of 10 mm make 50 mm.') },
              { text: q('5 + 10', '5 + 10'), feedback: q('5 + 10 = 15 là cộng hai đơn vị khác nhau. Mỗi cm là một nhóm 10 mm nên phải nhân.', '5 + 10 = 15 mixes the units. Each cm is a group of 10 mm, so we multiply.') },
              { text: q('5 : 10', '5 ÷ 10'), feedback: q('Chia cho ra số nhỏ hơn 1. Đổi sang đơn vị nhỏ thì số phải lớn hơn.', 'Dividing gives less than 1. In a smaller unit the number gets bigger.') }
            ],
            explain: q('Đổi sang đơn vị nhỏ hơn thì nhân.', 'To a smaller unit: multiply.') }
        ]
      },

      apply: {
        intro: q('Số đo có ở khắp nơi, như trong bếp, ngoài chợ và ở nhà thuốc. Mỗi lần, con hãy tự hỏi **đơn vị nào vừa với vật này?**', 'In the kitchen, at the market and at the pharmacy there are numbers. Each time ask: **which unit fits this thing?**'),
        questions: [
          { id: 'a-balance', type: 'mcq', kind: 'real-world',
            prompt: q('Đĩa trái có túi bột. Đĩa phải có quả cân 500 g, 200 g và 100 g. Cân thăng bằng. Túi bột nặng bao nhiêu?', 'The left pan has a bag of flour. The right pan has 500 g, 200 g and 100 g weights. The balance is level. How heavy is the flour?'),
            options: [
              { text: q('800 g', '800 g'), correct: true, feedback: q('Đúng! Cân thăng bằng nên hai bên nặng bằng nhau: 500 + 200 + 100 = 800 g.', 'Yes! Level means both sides weigh the same: 500 + 200 + 100 = 800 g.') },
              { text: q('500 g', '500 g'), feedback: q('Con chỉ nhìn quả cân to nhất. Cả ba quả cân đều có trên đĩa.', 'You looked only at the biggest weight. All three weights are on the pan.') },
              { text: q('700 g', '700 g'), feedback: q('700 g là 500 + 200: con bỏ sót quả cân 100 g. Phải cộng đủ cả ba quả.', '700 g is 500 + 200: you left out the 100 g weight. Add all three.') }
            ],
            explain: q('Cân thăng bằng thì hai bên nặng bằng nhau.', 'A level balance: both sides weigh the same.') },

          { id: 'a-fever', type: 'mcq', kind: 'real-world',
            prompt: q('Nhiệt kế đặt dưới nách bé chỉ 39 °C. Điều này cho biết gì?', 'A thermometer under a child’s arm reads 39 °C. What does it tell us?'),
            options: [
              { text: q('Bé đang sốt, cần báo bố mẹ', 'The child has a fever; tell a parent'), correct: true, feedback: q('Đúng! Người khoẻ khoảng 37 °C. 39 °C cao hơn, nên báo người lớn.', 'Yes! A healthy body is about 37 °C. 39 °C is higher, so tell an adult.') },
              { text: q('Bé khoẻ bình thường, không sao', 'The child is fine and normal'), feedback: q('Bình thường là khoảng 37 °C. 39 °C đã cao hơn rõ.', 'Normal is about 37 °C. 39 °C is clearly higher.') },
              { text: q('Bé bị lạnh vì trời rét', 'The child is cold from the weather'), feedback: q('Số càng lớn thì càng nóng, không phải lạnh. Nước đá tan chỉ 0 °C.', 'A bigger number means hotter, not colder. Melting ice is only 0 °C.') }
            ],
            explain: q('Khoảng 37 °C là bình thường. Cao hơn nhiều thì có thể là sốt.', 'About 37 °C is normal. Much higher may be a fever.') },

          { id: 'a-sort', type: 'classify', kind: 'real-world',
            prompt: q('Đơn vị nào hợp với mỗi việc?', 'Which unit suits each job?'),
            buckets: [ { id: 'ml', label: q('ml', 'ml') }, { id: 'l', label: q('lít', 'litre') }, { id: 'c', label: q('°C', '°C') } ],
            items: [
              { text: q('Một thìa thuốc ho', 'A spoon of cough medicine'), bucket: 'ml', feedback: q('Thuốc ít, vài ml là vừa.', 'A small amount, a few ml fits.') },
              { text: q('Can dầu ăn lớn', 'A big can of cooking oil'), bucket: 'l', feedback: q('Can lớn chứa nhiều, dùng lít cho gọn.', 'A big can holds a lot, so litres keep it short.') },
              { text: q('Độ nóng của nước tắm', 'How warm the bath water is'), bucket: 'c', feedback: q('Độ nóng, lạnh đo bằng °C.', 'Hot and cold are measured in °C.') },
              { text: q('Hộp sữa nhỏ của bé', 'A small carton of milk'), bucket: 'ml', feedback: q('Hộp sữa nhỏ khoảng vài trăm ml.', 'A small carton is a few hundred ml.') },
              { text: q('Bình nước uống ở nhà', 'The drinking-water tank at home'), bucket: 'l', feedback: q('Bình nước chứa hàng chục lít.', 'A water tank holds tens of litres.') },
              { text: q('Sốt hay không sốt', 'A fever or no fever'), bucket: 'c', feedback: q('Nhiệt kế cho số °C.', 'A thermometer gives a number in °C.') }
            ],
            explain: q('Nước ít thì dùng ml, nước nhiều thì dùng lít, nóng hay lạnh thì dùng °C.', 'A little water: ml. A lot: litre. Hot or cold: °C.') },

          { id: 'a-bag', type: 'numeric', kind: 'compute',
            prompt: q('Mẹ mua 2 kg gạo. Mẹ nấu cơm hết 500 g. Còn lại bao nhiêu gam?', 'Mum buys 2 kg of rice. Cooking uses 500 g. How many grams are left?'),
            answer: 1500, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 1000, feedback: q('Con đã đổi 2 kg ra 2000 g, nhưng lại trừ nhầm 1000. Mẹ chỉ nấu hết 500 g.', 'You changed 2 kg to 2000 g but took away 1000. Cooking used only 500 g.') },
              { value: 2500, feedback: q('2500 là 2000 + 500, con đã cộng. Mẹ nấu hết 500 g thì con phải trừ đi.', '2500 is 2000 + 500: you added. Cooking used up 500 g, so subtract.') }
            ],
            wrongFeedback: q('Con hãy đổi 2 kg ra gam, được 2000 g. Rồi trừ đi 500 g.', 'Change 2 kg to grams: 2000 g. Then take away 500 g.'),
            explain: q('2000 g − 500 g = 1500 g.', '2000 g − 500 g = 1500 g.') }
        ],
        mission: q('Con cùng bố mẹ đọc khối lượng in trên bao gạo và gói mì. Rồi dùng thước đo 3 món đồ trong cặp, ghi kết quả bằng mm. Nhớ đặt một đầu vật ở vạch 0. Đừng đụng vào nước nóng.', 'With a parent, read the mass printed on a rice bag and a noodle packet. Then measure 3 things in your school bag with a ruler and write the answer in mm. Start each thing at 0. Do not touch hot water.')
      },

      review: {
        cards: [
          { id: 'cm-mm', front: q('1 cm bằng mấy mm? Vì sao cần mm?', '1 cm equals how many mm? Why do we need mm?'),
            back: q('1 cm = 10 mm. Đồ nhỏ cần đơn vị nhỏ để đo chính xác.', '1 cm = 10 mm. Small things need a small unit to be exact.'),
            figure: { svg: figRuler, alt: q('Thước có vạch mm, cục tẩy dài 42 mm.', 'A ruler with mm marks; the eraser is 42 mm.') } },
          { id: 'kg-g', front: q('1 kg bằng mấy g? Khi nào dùng kg?', '1 kg equals how many g? When do we use kg?'),
            back: q('1 kg = 1000 g. Vật nặng như bao gạo dùng kg cho gọn.', '1 kg = 1000 g. Heavy things like rice use kg to stay short.') },
          { id: 'l-ml', front: q('1 lít bằng mấy ml? Cho ví dụ dùng ml.', '1 litre equals how many ml? Give an example for ml.'),
            back: q('1 lít = 1000 ml. Một thìa thuốc ho chỉ vài ml.', '1 litre = 1000 ml. A spoon of cough medicine is a few ml.') },
          { id: 'ruler-zero', front: q('Vật đặt ở vạch 1 cm, đầu kia ở 9 cm. Dài bao nhiêu?', 'An object starts at 1 cm and ends at 9 cm. How long?'),
            back: q('9 − 1 = 8 cm. Lấy số đầu phải trừ số đầu trái, hoặc đặt vật ở vạch 0.', '9 − 1 = 8 cm. Right number minus left number, or start at 0.') },
          { id: 'big-heavy', front: q('Vật to có luôn nặng hơn không? Cho ví dụ.', 'Is a bigger thing always heavier? Give an example.'),
            back: q('Không. Gối bông to mà nhẹ, cục sắt nhỏ mà nặng. Phải cân mới biết.', 'No. A big pillow is light, a small iron block is heavy. Weigh to know.'),
            figure: { svg: figPillow, alt: q('Cục sắt nhỏ nặng hơn gối bông to trên cân đĩa.', 'The small iron block outweighs the big pillow on a balance.') } },
          { id: 'balance', front: q('Cân đĩa thăng bằng nghĩa là gì?', 'What does a level pan balance mean?'),
            back: q('Hai đĩa nặng bằng nhau. Cộng các quả cân là biết khối lượng vật.', 'Both pans weigh the same. Add the weights to know the mass.') },
          { id: 'celsius', front: q('Kể ba mốc nhiệt độ °C nên nhớ.', 'Name three temperatures in °C worth remembering.'),
            back: q('Nước đá tan 0 °C. Người khoẻ khoảng 37 °C. Nước sôi 100 °C.', 'Melting ice 0 °C. A healthy body about 37 °C. Boiling water 100 °C.'),
            figure: { svg: figThermo, alt: q('Nhiệt kế với ba mốc 0, 37 và 100 °C.', 'A thermometer with 0, 37 and 100 °C.') } },
          { id: 'pick-unit', front: q('Cân gói kẹo dùng đơn vị nào? Cân bao gạo thì sao?', 'Which unit weighs sweets? And a bag of rice?'),
            back: q('Gói kẹo: gam. Bao gạo: ki-lô-gam. Chọn đơn vị vừa với vật.', 'Sweets: grams. Rice: kilograms. Pick the unit that fits.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

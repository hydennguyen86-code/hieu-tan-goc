/* [Opus-C] c7-atom - "Nguyên tử / The atom" (KHTN 7, Bài 2).
 * All explanations, questions and figures are original. Graph data lives in lessons/manifest.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', TEAL = '#0f766e', RED = '#dc2626', BLUE = '#2563eb', GREY = '#94a3b8', MUTED = '#64748b', AMBER = '#b45309';

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function marker(id, color) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>';
  }
  function particle(x, y, kind, r) {
    r = r || 10;
    var col = kind === 'p' ? RED : kind === 'n' ? GREY : BLUE;
    var sign = kind === 'p' ? '+' : kind === 'e' ? '−' : '';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '" stroke="#fff" stroke-width="1.5"/>' +
      (sign ? '<text x="' + x + '" y="' + (y + r * 0.48) + '" text-anchor="middle" font-size="' + Math.max(13, Math.round(r * 1.4)) + '" font-weight="900" fill="#fff">' + sign + '</text>' : '');
  }
  /** Bohr-style shell diagram as an SVG string fragment. */
  function shellDiagram(cx, cy, shells, label, scale) {
    scale = scale || 1;
    var out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (16 * scale) + '" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' +
      '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#7f1d1d">' + label + '</text>';
    shells.forEach(function (k, i) {
      var r = (32 + i * 20) * scale;
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + GREY + '" stroke-width="2.5" stroke-dasharray="5 5"/>';
      for (var j = 0; j < k; j++) {
        var a = -Math.PI / 2 + j / k * Math.PI * 2 + i * 0.35;
        out += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * Math.sin(a)).toFixed(1) + '" r="5.5" fill="' + BLUE + '"/>';
      }
    });
    return out;
  }

  /* Hook: cutting a piece of aluminium foil in half again and again */
  var figCut = '<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg">' + marker('ac-cut', MUTED) +
    '<rect width="680" height="230" fill="#f8fafc"/>' +
    [[30, 150], [190, 100], [310, 70], [400, 50], [460, 30]].map(function (s, i) {
      var y = 120 - s[1] / 2;
      return '<rect x="' + s[0] + '" y="' + y + '" width="' + s[1] + '" height="' + s[1] + '" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>' +
        (i < 4 ? '<line x1="' + (s[0] + s[1] / 2) + '" y1="' + (y - 8) + '" x2="' + (s[0] + s[1] / 2) + '" y2="' + (y + s[1] + 8) + '" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="6 4"/>' : '');
    }).join('') +
    '<line x1="505" y1="120" x2="575" y2="120" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="4 6" marker-end="url(#ac-cut)"/>' +
    '<text x="625" y="135" text-anchor="middle" font-size="44" font-weight="900" fill="' + INK + '">?</text>' +
    T(340, 205, 'Cắt đôi, cắt đôi nữa, cắt mãi...', 'Cut in half, and in half again, and again...', { size: 17, weight: 700, fill: INK }) +
    '</svg>';

  /* Rutherford's gold-foil experiment (simplified, not to scale) */
  var figGold = '<svg viewBox="0 0 700 330" xmlns="http://www.w3.org/2000/svg">' + marker('ag-a', TEAL) + marker('ag-b', AMBER) +
    '<rect width="700" height="330" fill="#f8fafc"/>' +
    '<rect x="20" y="130" width="70" height="60" rx="8" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    T(55, 215, 'nguồn hạt (+)', 'source of (+) particles', { size: 13, fill: INK, weight: 700 }) +
    '<rect x="300" y="58" width="10" height="222" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
    T(305, 24, 'lá vàng rất mỏng', 'very thin gold foil', { size: 14, fill: '#854d0e', weight: 700 }) +
    [140, 150, 160, 170, 180].map(function (y) { return '<line x1="95" y1="' + y + '" x2="515" y2="' + y + '" stroke="' + TEAL + '" stroke-width="2.5" marker-end="url(#ag-a)"/>'; }).join('') +
    '<path d="M95,135 L305,135 L520,60" fill="none" stroke="' + AMBER + '" stroke-width="3" marker-end="url(#ag-b)"/>' +
    '<path d="M95,185 L305,185 L500,272" fill="none" stroke="' + AMBER + '" stroke-width="3" marker-end="url(#ag-b)"/>' +
    '<path d="M95,165 L300,165 L160,236" fill="none" stroke="' + RED + '" stroke-width="3" marker-end="url(#ag-b)"/>' +
    T(610, 150, 'Hầu hết: đi thẳng', 'Almost all: go straight', { size: 14, fill: TEAL, weight: 800 }) +
    T(600, 52, 'Một ít: bị lệch', 'A few: deflected', { size: 14, fill: AMBER, weight: 800 }) +
    T(170, 265, 'Rất hiếm: bật ngược lại', 'Very rarely: bounce back', { size: 14, fill: RED, weight: 800 }) +
    T(560, 300, 'Hình đơn giản hoá, không theo tỉ lệ', 'Simplified, not to scale', { size: 13, fill: MUTED }) +
    '</svg>';

  /* Scale: if the atom were a stadium */
  var figScale = '<svg viewBox="0 0 700 330" xmlns="http://www.w3.org/2000/svg">' + marker('as-z', INK) +
    '<rect width="700" height="330" fill="#f8fafc"/>' +
    '<ellipse cx="230" cy="175" rx="200" ry="120" fill="#bbf7d0" stroke="#15803d" stroke-width="4"/>' +
    '<ellipse cx="230" cy="175" rx="150" ry="80" fill="none" stroke="#ffffff" stroke-width="3"/>' +
    '<ellipse cx="230" cy="175" rx="200" ry="120" fill="none" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="8 8"/>' +
    '<circle cx="230" cy="175" r="2.5" fill="' + RED + '"/>' +
    '<circle cx="230" cy="175" r="16" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<line x1="246" y1="170" x2="478" y2="120" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#as-z)"/>' +
    '<circle cx="560" cy="120" r="70" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' +
    '<circle cx="560" cy="120" r="9" fill="' + RED + '"/>' +
    T(560, 220, 'Hạt nhân: cỡ hạt cát', 'Nucleus: about a grain of sand', { size: 15, fill: RED, weight: 800 }) +
    T(560, 262, 'ở giữa sân', 'in the middle of the pitch', { size: 15, fill: RED, weight: 800 }) +
    T(230, 34, 'Nếu nguyên tử to bằng một sân vận động', 'If an atom were as big as a stadium', { size: 17, fill: INK, weight: 800 }) +
    T(230, 315, 'Vỏ electron: tận khán đài ngoài cùng', 'Electron shells: out at the far stands', { size: 14, fill: BLUE, weight: 700 }) +
    '</svg>';

  /* Summary map */
  var figMap = '<svg viewBox="0 0 760 500" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="760" height="500" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,200 L150,150"/><path d="M380,200 L610,150"/><path d="M380,290 L190,350"/><path d="M380,290 L570,350"/></g>' +
    box(230, 196, 300, 96, '#ccfbf1', TEAL) +
    T(380, 232, 'NGUYÊN TỬ', 'THE ATOM', { size: 23, weight: 800, fill: '#134e4a' }) +
    T(380, 272, 'hạt cực nhỏ tạo nên mọi chất', 'the tiny particle all matter is made of', { size: 13.5, fill: INK }) +
    // nucleus box
    box(14, 20, 320, 150, '#fff1f2', RED) +
    T(174, 48, 'Hạt nhân (ở giữa, rất nhỏ)', 'Nucleus (centre, tiny)', { size: 16, weight: 800, fill: '#7f1d1d' }) +
    particle(54, 100, 'p', 12) + T(190, 98, 'proton: điện +, ~1 amu', 'proton: charge +, ~1 amu', { size: 14, fill: INK }) +
    particle(54, 140, 'n', 12) + T(190, 138, 'neutron: không điện, ~1 amu', 'neutron: no charge, ~1 amu', { size: 14, fill: INK }) +
    // shell box
    box(426, 20, 320, 150, '#eff6ff', BLUE) +
    T(586, 48, 'Vỏ: các lớp electron', 'Shells of electrons', { size: 16, weight: 800, fill: '#1e3a8a' }) +
    particle(466, 100, 'e', 12) + T(600, 98, 'electron: điện −, rất nhẹ', 'electron: charge −, very light', { size: 14, fill: INK }) +
    T(586, 138, 'Lớp 1 tối đa 2, lớp 2 tối đa 8', 'Shell 1 up to 2, shell 2 up to 8', { size: 14, fill: INK }) +
    // bottom boxes
    box(20, 350, 340, 130, '#dcfce7', '#15803d') +
    T(190, 378, 'Trung hoà điện', 'Electrically neutral', { size: 16, weight: 800, fill: '#14532d' }) +
    T(190, 414, 'số proton = số electron', 'protons = electrons', { size: 15, fill: INK }) +
    T(190, 452, 'Số proton quyết định nguyên tố', 'Protons decide the element', { size: 14, fill: INK, weight: 700 }) +
    box(400, 350, 340, 130, '#fef3c7', AMBER) +
    T(570, 378, 'Gần như rỗng', 'Mostly empty space', { size: 16, weight: 800, fill: '#78350f' }) +
    T(570, 414, 'khối lượng dồn ở hạt nhân', 'mass packed in the nucleus', { size: 15, fill: INK }) +
    T(570, 452, 'Sang bài sau: nguyên tố', 'Next: elements', { size: 14, fill: TEAL, weight: 800 }) +
    '</svg>';

  /* Sodium shells: used in why-step and in a card */
  var figSodium = '<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="260" fill="#f8fafc"/>' +
    shellDiagram(150, 130, [2, 8, 1], '11+', 1.25) +
    T(440, 70, 'Sodium: 11 electron', 'Sodium: 11 electrons', { size: 18, weight: 800, fill: INK }) +
    T(440, 120, 'lớp 1: 2 (đầy)', 'shell 1: 2 (full)', { size: 16, fill: INK }) +
    T(440, 160, 'lớp 2: 8 (đầy)', 'shell 2: 8 (full)', { size: 16, fill: INK }) +
    T(440, 200, 'lớp 3: 1 (lớp ngoài cùng)', 'shell 3: 1 (outer shell)', { size: 16, fill: BLUE, weight: 700 }) +
    '</svg>';

  KL.registerLesson({
    id: 'c7-atom',
    version: 2,
    minutes: 35,
    summary: { vi: 'Cắt mãi một mẩu nhôm thì tới đâu là hết? Bên trong hạt nhỏ nhất ấy có gì, và vì sao nó gần như rỗng?', en: 'Keep cutting a piece of aluminium: where does it end? What is inside that smallest bit, and why is it almost empty?' },

    terms: [
      { vi: 'nguyên tử', en: 'atom' },
      { vi: 'hạt nhân', en: 'nucleus', note: { vi: 'số nhiều tiếng Anh: nuclei', en: 'plural: nuclei' } },
      { vi: 'proton', en: 'proton' },
      { vi: 'neutron', en: 'neutron' },
      { vi: 'electron', en: 'electron' },
      { vi: 'lớp electron', en: 'electron shell' },
      { vi: 'lớp ngoài cùng', en: 'outer shell', note: { vi: 'lớp electron xa hạt nhân nhất', en: 'the electron shell farthest from the nucleus' } },
      { vi: 'trung hoà về điện', en: 'electrically neutral' },
      { vi: 'điện tích', en: 'electric charge' },
      { vi: 'đơn vị khối lượng nguyên tử (amu)', en: 'atomic mass unit (amu)' }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Nguyên tử (KHTN 7): proton, neutron, electron và lớp electron', en: 'Vietnamese lessons on the atom (Science 7): protons, neutrons, electrons and shells' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('nguyên tử KHTN 7 kết nối tri thức proton neutron electron lớp electron') },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-28',
        title: { vi: 'Proton, neutron và electron trong nguyên tử', en: 'Protons, neutrons, and electrons in atoms' },
        url: 'https://www.youtube.com/watch?v=lz_gMkQr7YE' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Video tiếng Anh: thí nghiệm lá vàng của Rutherford', en: 'English videos: Rutherford\'s gold foil experiment' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('Rutherford gold foil experiment explained simply') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Mô hình nguyên tử Rutherford – Bohr', en: 'The Rutherford-Bohr atom model (Vietnamese)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('mô hình nguyên tử Rutherford Bohr lớp 7') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con lấy một mẩu giấy nhôm bọc thức ăn và cắt đôi. Rồi cắt đôi một nửa. Rồi lại cắt đôi nữa. Giả sử con có một con dao nhỏ vô cùng, sắc vô cùng, và cứ cắt mãi như thế.', en: 'You take a piece of kitchen aluminium foil and cut it in half. Then cut one half in half. Then again. Imagine you had an endlessly tiny, endlessly sharp knife and just kept going.' },
        figure: { svg: figCut,
          alt: { vi: 'Một mẩu nhôm vuông bị cắt đôi nhiều lần, mỗi lần nhỏ hơn, cuối cùng là một dấu hỏi.', en: 'A square of aluminium cut in half again and again, getting smaller each time, ending with a question mark.' } },
        prompt: { vi: 'Cuối cùng chuyện gì xảy ra?', en: 'What happens in the end?' },
        options: [
          { text: { vi: 'Cắt mãi vẫn là nhôm: nhỏ đến đâu cũng chia đôi được tiếp, không bao giờ có hạt nhỏ nhất.', en: 'It stays aluminium forever: however small, you can always halve it again, so there is no smallest bit.' } },
          { text: { vi: 'Có một hạt nhỏ nhất vẫn là nhôm. Tách nó nữa thì ra những hạt không còn là nhôm.', en: 'There is a smallest bit that is still aluminium. Split it and the pieces are no longer aluminium.' } },
          { text: { vi: 'Cuối cùng còn một viên bi nhôm đặc ruột, nhỏ và cứng tới mức không gì tách ra được nữa.', en: 'You end up with a tiny solid ball of aluminium, so hard that nothing can split it any further.' } }
        ],
        answer: 1,
        reveal: { vi: 'Hạt nhỏ nhất còn là nhôm chính là **nguyên tử nhôm**. Nó không phải viên bi đặc: bên trong có hạt nhân (proton, neutron) và các electron. Tách nguyên tử ra thì được những hạt này, và chúng không còn là nhôm nữa. Proton, neutron, electron của nhôm giống hệt của sắt hay của carbon; chỉ có **số lượng** là khác.', en: 'The smallest bit that is still aluminium is an **aluminium atom**. It is not a solid ball: inside are a nucleus (protons, neutrons) and electrons. Split the atom and you get those particles, which are no longer aluminium. The protons, neutrons and electrons of aluminium are exactly like those of iron or carbon; only the **numbers** differ.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là **xưởng lắp nguyên tử** của con. Hạt **đỏ** là proton, hạt **xám** là neutron, hạt **xanh** là electron. Bấm + và − để thêm, bớt từng hạt, rồi để ý xem tên nguyên tố, điện tích và khối lượng đổi theo hạt nào.', en: 'This is your **atom workshop**. **Red** particles are protons, **grey** ones are neutrons, **blue** ones are electrons. Press + and − to add or remove particles, and watch which particle changes the element name, the charge and the mass.' },
        widget: 'c7-atom/builder',
        tasks: [
          { id: 'carbon', auto: true, text: { vi: 'Lắp một nguyên tử carbon trung hoà: 6 proton, 6 neutron, 6 electron.', en: 'Build a neutral carbon atom: 6 protons, 6 neutrons, 6 electrons.' } },
          { id: 'neutron', auto: true, text: { vi: 'Thêm một neutron. Cái gì thay đổi (tên, điện tích, khối lượng)? Cái gì giữ nguyên?', en: 'Add one neutron. What changes (name, charge, mass)? What stays the same?' } },
          { id: 'ion', auto: true, text: { vi: 'Từ một nguyên tử trung hoà, thêm hoặc bớt một electron. Nguyên tố có đổi tên không?', en: 'Starting from a neutral atom, add or remove one electron. Does the element change its name?' } },
          { id: 'proton', auto: true, text: { vi: 'Bây giờ thêm hoặc bớt một proton. Lần này chuyện gì xảy ra với tên nguyên tố?', en: 'Now add or remove one proton. What happens to the element name this time?' } },
          { id: 'shell2', auto: true, text: { vi: 'Thêm electron cho tới khi lớp thứ hai đầy. Lớp này chứa tối đa bao nhiêu electron?', en: 'Add electrons until the second shell is full. How many electrons does it hold at most?' } }
        ],
        phet: {
          sim: 'build-an-atom', locale: 'vi',
          title: { vi: 'Tạo dựng nguyên tử', en: 'Build an Atom' },
          task: { vi: 'Chọn màn **Nguyên tử** (Atom). Kéo proton, neutron, electron từ các khay vào nguyên tử và mở các ô hiển thị nguyên tố, điện tích, khối lượng. Con hãy tìm: thêm loại hạt nào thì tên nguyên tố đổi?', en: 'Open the **Atom** screen. Drag protons, neutrons and electrons from the bins into the atom and open the boxes that show the element, charge and mass. Find out: adding which particle changes the element name?' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trong xưởng, con đã thấy ba điều: chỉ **số proton** làm đổi tên nguyên tố; thêm neutron chỉ làm nguyên tử nặng hơn; thêm bớt electron làm nguyên tử mang điện. Nhưng nguyên tử nhỏ tới mức không ai nhìn thấy trực tiếp. Vậy làm sao các nhà khoa học biết bên trong nó có gì?', en: 'In the workshop you saw three things: only the **number of protons** changes the element; adding neutrons only makes the atom heavier; adding or removing electrons gives the atom a charge. But atoms are far too small to see directly. So how did scientists find out what is inside?' } },
          { type: 'chain', title: { vi: 'Thí nghiệm "bắn" vào lá vàng', en: 'The experiment of "shooting" at gold foil' }, items: [
            { vi: 'Khoảng năm 1909–1911, nhóm của nhà khoa học Rutherford bắn những hạt cực nhỏ mang điện dương vào một lá vàng mỏng hơn sợi tóc hàng trăm lần.', en: 'Around 1909-1911, Rutherford\'s team fired tiny positively charged particles at a gold foil hundreds of times thinner than a hair.' },
            { vi: 'Theo cách nghĩ thời đó (nguyên tử là một khối đặc, điện dương dàn đều), các hạt sẽ đi qua và chỉ lệch rất ít; không hạt nào bật ngược lại được.', en: 'On the picture of that time (an atom as a filled ball with its positive charge spread out), the particles should pass through with only tiny deflections; none could bounce back.' },
            { vi: 'Thực tế: **hầu hết** hạt đi thẳng qua như không có gì. Vậy nguyên tử phần lớn là **khoảng trống**.', en: 'In fact **almost all** of them went straight through as if nothing was there. So an atom is mostly **empty space**.' },
            { vi: 'Nhưng thỉnh thoảng có hạt bị lệch mạnh, rất hiếm hạt bật ngược trở lại. Vậy giữa nguyên tử có một phần **rất nhỏ, rất nặng, mang điện dương** đẩy chúng ra: đó là **hạt nhân**.', en: 'But now and then a particle swerved sharply, and very rarely one bounced straight back. So the atom has a **tiny, heavy, positively charged** centre pushing them away: the **nucleus**.' },
            { vi: 'Còn các electron mang điện âm ở phía ngoài, quanh hạt nhân, tạo thành **vỏ nguyên tử**.', en: 'The negatively charged electrons are further out, around the nucleus, forming the **shell region** of the atom.' }
          ] },
          { type: 'figure', svg: figGold,
            alt: { vi: 'Sơ đồ thí nghiệm: nguồn bắn các hạt mang điện dương vào lá vàng mỏng. Hầu hết đi thẳng, một ít bị lệch, rất hiếm hạt bật ngược lại.', en: 'Experiment diagram: a source fires positive particles at thin gold foil. Most go straight, a few are deflected, very rarely one bounces back.' },
            caption: { vi: 'Hạt bật ngược hiếm đến mức phải bắn rất nhiều hạt mới thấy một lần.', en: 'Bounce-backs were so rare that a huge number of particles had to be fired to see one.' } },
          { type: 'chain', title: { vi: 'Ba loại hạt và hai con số quan trọng', en: 'Three particles and two key numbers' }, items: [
            { vi: '**Proton** nằm trong hạt nhân, mang một điện tích dương (+1), nặng khoảng **1 amu**. amu là đơn vị khối lượng dùng riêng cho nguyên tử vì gam quá lớn.', en: 'The **proton** sits in the nucleus, carries one positive charge (+1) and has a mass of about **1 amu**. The amu is a mass unit made for atoms, because grams are far too big.' },
            { vi: '**Neutron** cũng nằm trong hạt nhân, không mang điện, nặng cũng khoảng 1 amu.', en: 'The **neutron** is also in the nucleus, has no charge, and also weighs about 1 amu.' },
            { vi: '**Electron** ở vỏ, mang một điện tích âm (−1) có độ lớn đúng bằng điện tích của proton, nhưng nhẹ hơn proton khoảng 1840 lần. Vì thế khối lượng nguyên tử gần như dồn hết vào hạt nhân.', en: 'The **electron** is in the shells and carries one negative charge (−1), exactly as big as a proton\'s charge, but it is about 1840 times lighter than a proton. So almost all of an atom\'s mass is in the nucleus.' },
            { vi: 'Một nguyên tử có **số proton = số electron**, nên điện dương và điện âm triệt tiêu nhau: nguyên tử **trung hoà về điện**.', en: 'An atom has **as many electrons as protons**, so the positive and negative charges cancel: the atom is **electrically neutral**.' },
            { vi: 'Vậy khối lượng nguyên tử (amu) ≈ số proton + số neutron. Ví dụ carbon thường gặp: 6 + 6 = 12 amu.', en: 'So an atom\'s mass (amu) ≈ protons + neutrons. Example, the common carbon atom: 6 + 6 = 12 amu.' }
          ] },
          { type: 'check', question: { id: 'c-count', type: 'mcq',
            prompt: { vi: 'Một nguyên tử trung hoà có 11 proton và 12 neutron. Nó có bao nhiêu electron?', en: 'A neutral atom has 11 protons and 12 neutrons. How many electrons does it have?' },
            options: [
              { text: { vi: '11', en: '11' }, correct: true, feedback: { vi: 'Trung hoà nghĩa là điện dương và điện âm cân bằng: 11 proton cần đúng 11 electron. Đây là nguyên tử sodium.', en: 'Neutral means the positive and negative charges balance: 11 protons need exactly 11 electrons. This is a sodium atom.' } },
              { text: { vi: '12', en: '12' }, feedback: { vi: 'Neutron không mang điện nên không cần electron nào để cân bằng. Chỉ proton mới cần electron "đối trọng".', en: 'Neutrons carry no charge, so no electrons are needed to balance them. Only protons need electrons to cancel them out.' } },
              { text: { vi: '23', en: '23' }, feedback: { vi: '23 là tổng proton và neutron, dùng để ước khối lượng (khoảng 23 amu), không phải số electron.', en: '23 is protons plus neutrons, which estimates the mass (about 23 amu), not the number of electrons.' } }
            ],
            explain: { vi: 'Nguyên tử trung hoà: số electron = số proton. Neutron không ảnh hưởng tới điện tích.', en: 'Neutral atom: electrons = protons. Neutrons do not affect the charge.' } } },
          { type: 'chain', title: { vi: 'Electron xếp thành từng lớp', en: 'Electrons are arranged in shells' }, items: [
            { vi: 'Electron không chen chúc lộn xộn mà xếp thành **từng lớp** quanh hạt nhân, lớp trong gần hạt nhân nhất.', en: 'Electrons do not crowd randomly; they are arranged in **shells** around the nucleus, the inner shell closest to it.' },
            { vi: 'Electron vào lớp trong trước. Lớp thứ nhất chứa **tối đa 2** electron, lớp thứ hai **tối đa 8**.', en: 'Electrons fill the inner shell first. The first shell holds **at most 2** electrons, the second **at most 8**.' },
            { vi: 'Với 20 nguyên tố đầu tiên, lớp thứ ba nhận tới 8 rồi electron tiếp theo sang lớp thứ tư. Ví dụ sodium có 11 electron: 2, 8, 1.', en: 'For the first 20 elements the third shell takes up to 8, and then the next electrons go to the fourth shell. Example: sodium has 11 electrons: 2, 8, 1.' },
            { vi: 'Lớp xa hạt nhân nhất có electron gọi là **lớp ngoài cùng**. Số electron ở lớp này sẽ giải thích rất nhiều điều ở bài sau.', en: 'The farthest shell that has electrons is called the **outer shell**. The number of electrons there will explain a lot in the next lesson.' }
          ] },
          { type: 'figure', svg: figSodium,
            alt: { vi: 'Sơ đồ nguyên tử sodium: hạt nhân 11+ ở giữa, lớp 1 có 2 electron, lớp 2 có 8, lớp 3 có 1.', en: 'Sodium atom diagram: a 11+ nucleus in the middle, 2 electrons in shell 1, 8 in shell 2, 1 in shell 3.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình các vòng tròn là **mô hình Rutherford – Bohr**, một mô hình đơn giản hoá. Electron thật không chạy theo quỹ đạo tròn như hành tinh quanh Mặt Trời; ta không biết được đường đi chính xác của nó. Quy tắc 2, 8, 8, 2 ở đây chỉ dùng cho nguyên tử trung hoà ở trạng thái cơ bản của 20 nguyên tố đầu; với nguyên tố nặng hơn, lớp thứ ba còn chứa được nhiều hơn 8.', en: 'The ring picture is the **Rutherford-Bohr model**, a simplified model. Real electrons do not orbit in circles like planets round the Sun; they have no exact path we can know. The 2, 8, 8, 2 filling used here is for neutral atoms in their ground state among the first 20 elements; in heavier elements the third shell can hold more than 8.' } },
          { type: 'figure', svg: figScale,
            alt: { vi: 'Một sân vận động nhìn từ trên xuống tượng trưng cho nguyên tử. Hạt nhân ở chính giữa chỉ nhỏ bằng hạt cát; vỏ electron ở tận khán đài ngoài cùng.', en: 'A stadium seen from above stands for an atom. The nucleus at the very centre is only the size of a grain of sand; the electron shells are out at the far stands.' },
            caption: { vi: 'Hạt nhân nhỏ hơn cả nguyên tử khoảng 100 000 lần (tính theo đường kính).', en: 'The nucleus is roughly 100,000 times smaller than the whole atom (across).' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Nguyên tử là quả cầu đặc, soi kính hiển vi là thấy."** Sai cả hai. Nguyên tử gần như rỗng, như thí nghiệm lá vàng cho thấy. Và nó nhỏ hơn rất nhiều so với những gì kính hiển vi thường ở trường có thể soi được; muốn "chụp" nguyên tử cần những kính hiển vi đặc biệt không dùng ánh sáng.', en: '**"An atom is a solid ball you can see with a microscope."** Both parts are wrong. An atom is mostly empty, as the gold foil showed. And it is far smaller than anything a school light microscope can show; "imaging" atoms needs special microscopes that do not use light.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Số neutron luôn bằng số proton."** Không. Hydrogen thường gặp có 1 proton và **0 neutron**. Sodium có 11 proton nhưng 12 neutron; chlorine thường gặp có 17 proton và 18 neutron. Neutron không quyết định tên nguyên tố nên số của nó có thể khác số proton.', en: '**"There are always as many neutrons as protons."** No. Ordinary hydrogen has 1 proton and **0 neutrons**. Sodium has 11 protons but 12 neutrons; common chlorine has 17 protons and 18 neutrons. Neutrons do not decide the element, so their number can differ from the proton number.' } },
          { type: 'check', question: { id: 'c-oxygen', type: 'mcq',
            prompt: { vi: 'Nguyên tử oxygen có 8 proton và 8 electron. Nếu nó nhận thêm 1 electron thì nó trở thành gì?', en: 'An oxygen atom has 8 protons and 8 electrons. If it gains 1 more electron, what does it become?' },
            options: [
              { text: { vi: 'Vẫn là oxygen, nhưng mang điện âm (−1)', en: 'Still oxygen, but with a negative charge (−1)' }, correct: true, feedback: { vi: 'Số proton vẫn là 8 nên vẫn là oxygen. 8 điện dương, 9 điện âm: dư một điện âm.', en: 'It still has 8 protons, so it is still oxygen. 8 positive, 9 negative: one extra negative charge.' } },
              { text: { vi: 'Nguyên tố fluorine, vì fluorine có 9 electron', en: 'The element fluorine, because fluorine has 9 electrons' }, feedback: { vi: 'Tên nguyên tố do số proton quyết định, không phải số electron. Trong xưởng, thêm electron chỉ làm đổi điện tích, tên vẫn giữ nguyên.', en: 'The element is decided by protons, not electrons. In the workshop, adding an electron only changed the charge; the name stayed.' } },
              { text: { vi: 'Vẫn là oxygen trung hoà, electron nhẹ quá nên không tính', en: 'Still neutral oxygen; electrons are too light to count' }, feedback: { vi: 'Electron rất nhẹ nên gần như không đổi khối lượng, nhưng điện tích của nó lớn bằng điện tích proton. Thêm một electron là mất cân bằng điện.', en: 'Electrons are so light they barely change the mass, but their charge is as big as a proton\'s. One extra electron upsets the balance.' } }
            ],
            explain: { vi: 'Proton quyết định nguyên tố. Electron quyết định nguyên tử trung hoà hay mang điện. Neutron chỉ làm thay đổi khối lượng.', en: 'Protons decide the element. Electrons decide whether the atom is neutral or charged. Neutrons only change the mass.' } } },
          { type: 'callout', kind: 'real', text: { vi: 'Nguyên tử gần như rỗng, vậy sao tay con không xuyên qua mặt bàn? Vì bề mặt mỗi nguyên tử là các electron mang điện âm. Khi tay ép vào bàn, electron của tay và của bàn đẩy nhau rất mạnh, và các electron không thể tuỳ ý chồng lên nhau, nên hai vật không lồng vào nhau. (Giải thích đơn giản; lớp trên con sẽ học đầy đủ hơn.)', en: 'If atoms are mostly empty, why does your hand not pass through the table? Because the outside of every atom is made of negatively charged electrons. When your hand presses on the table, its electrons and the table\'s push each other away very strongly, and electrons cannot simply overlap at will, so the two cannot merge. (A simplified explanation; you will meet the full story in later grades.)' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: Nguyên tử ở giữa. Nhánh hạt nhân: proton (điện dương, khoảng 1 amu) và neutron (không mang điện, khoảng 1 amu). Nhánh vỏ: electron (điện âm, rất nhẹ), lớp 1 tối đa 2, lớp 2 tối đa 8. Dưới: trung hoà vì số proton bằng số electron; gần như rỗng, khối lượng dồn ở hạt nhân; mũi tên sang bài nguyên tố.', en: 'Diagram: the atom in the centre. Nucleus branch: proton (positive, about 1 amu) and neutron (no charge, about 1 amu). Shell branch: electron (negative, very light), shell 1 up to 2, shell 2 up to 8. Below: neutral because protons equal electrons; mostly empty, mass in the nucleus; arrow to the elements lesson.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Mọi chất đều được tạo từ những hạt cực nhỏ gọi là nguyên tử.', en: 'All matter is made of extremely tiny particles called atoms.' },
          { vi: 'Hạt nhân ở giữa gồm proton (+) và neutron (không mang điện); vỏ gồm các electron (−). Hydrogen thường gặp không có neutron.', en: 'The central nucleus holds protons (+) and neutrons (no charge); the shells hold electrons (−). Ordinary hydrogen has no neutron.' },
          { vi: 'Số proton = số electron nên nguyên tử trung hoà về điện.', en: 'Protons = electrons, so an atom is electrically neutral.' },
          { vi: 'Electron xếp lớp: lớp 1 tối đa 2, lớp 2 tối đa 8 (20 nguyên tố đầu: 2, 8, 8, rồi lớp 4).', en: 'Electrons fill shells: shell 1 up to 2, shell 2 up to 8 (first 20 elements: 2, 8, 8, then shell 4).' },
          { vi: 'Khối lượng (amu) ≈ số proton + số neutron; nguyên tử gần như rỗng, khối lượng dồn ở hạt nhân rất nhỏ.', en: 'Mass (amu) ≈ protons + neutrons; the atom is mostly empty, its mass packed into a tiny nucleus.' }
        ],
        links: [
          { lesson: 'c7-elements', note: { vi: 'Số proton quyết định nguyên tố; số lớp electron và số electron lớp ngoài cùng giải thích cách xếp bảng tuần hoàn.', en: 'The proton number decides the element; the number of shells and of outer electrons explain how the periodic table is laid out.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-neutral', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Nguyên tử chứa cả hạt mang điện dương và hạt mang điện âm. Vì sao cả nguyên tử lại không mang điện?', en: 'An atom contains both positive and negative particles. Why does the whole atom have no charge?' },
            options: [
              { text: { vi: 'Vì có bao nhiêu proton thì có bấy nhiêu electron, điện của chúng bằng nhau mà trái dấu', en: 'Because there are as many electrons as protons, and their charges are equal but opposite' }, correct: true, feedback: { vi: 'Đúng: +1 và −1 từng cặp triệt tiêu nhau. Bao nhiêu proton thì bấy nhiêu electron.', en: 'Right: each +1 cancels a −1. As many protons, as many electrons.' } },
              { text: { vi: 'Vì neutron trong hạt nhân hút hết điện tích của proton và electron nên chúng triệt tiêu', en: 'Because the neutrons in the nucleus soak up the charge of protons and electrons, so it cancels' }, feedback: { vi: 'Neutron không mang điện và không "hút" điện tích của hạt khác. Hydrogen thường gặp không có neutron nào mà vẫn trung hoà.', en: 'Neutrons have no charge and do not "absorb" other charges. Ordinary hydrogen has no neutron at all and is still neutral.' } },
              { text: { vi: 'Vì số proton bằng số neutron nên điện dương và điện âm trong hạt nhân cân bằng nhau', en: 'Because protons and neutrons are equal in number, so positive and negative balance in the nucleus' }, feedback: { vi: 'Neutron không mang điện nên dù bao nhiêu neutron cũng không cân bằng được điện dương của proton. Sodium có 11 proton, 12 neutron mà vẫn trung hoà.', en: 'Neutrons have no charge, so no number of them can balance the protons\' positive charge. Sodium has 11 protons and 12 neutrons and is still neutral.' } },
              { text: { vi: 'Vì electron nhẹ hơn proton rất nhiều nên điện tích của chúng không đáng kể so với proton', en: 'Because electrons are far lighter than protons, so their charge is tiny compared with the protons\'' }, feedback: { vi: 'Nhẹ không có nghĩa là điện tích nhỏ. Điện tích electron lớn bằng điện tích proton, chỉ ngược dấu.', en: 'Light does not mean small charge. An electron\'s charge is as big as a proton\'s, just opposite.' } }
            ],
            explain: { vi: 'Trung hoà điện = tổng điện dương bằng tổng điện âm. Ở nguyên tử: số proton = số electron.', en: 'Neutral = total positive equals total negative. In an atom: protons = electrons.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan nói: "Nguyên tử giống quả bi ve thu nhỏ: đặc ruột, các electron chạy vòng tròn quanh nó như Trái Đất quanh Mặt Trời." Lan sai ở đâu?', en: 'Lan says: "An atom is like a tiny marble: solid inside, with electrons running in circles round it like Earth round the Sun." Where is Lan wrong?' },
            options: [
              { text: { vi: 'Nguyên tử gần như rỗng, còn các vòng tròn chỉ là mô hình chứ không phải đường đi thật', en: 'An atom is almost empty, and the circles are only a model, not the real paths' }, correct: true, feedback: { vi: 'Thí nghiệm lá vàng: hầu hết hạt đi thẳng qua, nên nguyên tử không đặc. Còn vòng tròn chỉ cho biết electron thuộc lớp nào.', en: 'The gold foil experiment: almost all particles passed straight through, so atoms are not solid. The circles only tell which shell an electron belongs to.' } },
              { text: { vi: 'Không sai gì: nguyên tử đặc ruột và electron chạy đúng như hành tinh quanh Mặt Trời', en: 'Nothing: an atom is solid and its electrons orbit just like planets round the Sun' }, feedback: { vi: 'Nếu nguyên tử đặc như bi ve, các hạt bắn vào lá vàng đã bị chặn gần hết. Thực tế hầu hết đi thẳng qua.', en: 'If atoms were solid like marbles, the particles fired at the gold foil would almost all be blocked. In fact almost all went straight through.' } },
              { text: { vi: 'Chỉ sai chỗ electron: chúng nằm trong hạt nhân cùng proton chứ không ở vỏ ngoài', en: 'Only the electrons: they sit in the nucleus with the protons, not in outer shells' }, feedback: { vi: 'Hạt nhân chỉ gồm proton và neutron. Electron ở vỏ, bên ngoài hạt nhân.', en: 'The nucleus holds only protons and neutrons. Electrons are in the shells, outside the nucleus.' } }
            ],
            explain: { vi: 'Nguyên tử = hạt nhân rất nhỏ ở giữa + vỏ electron, phần lớn là khoảng trống. Vòng tròn electron là mô hình đơn giản hoá.', en: 'Atom = a tiny nucleus in the middle + electron shells, mostly empty space. Electron rings are a simplified model.' } },

          { id: 'p-neutron', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một nguyên tử carbon trung hoà (6 proton, 6 neutron, 6 electron) được thêm 1 neutron. Điều gì xảy ra?', en: 'A neutral carbon atom (6 protons, 6 neutrons, 6 electrons) gains 1 neutron. What happens?' },
            options: [
              { text: { vi: 'Vẫn là carbon và vẫn trung hoà, chỉ nặng thêm khoảng 1 amu', en: 'Still carbon and still neutral, just about 1 amu heavier' }, correct: true, feedback: { vi: 'Neutron không mang điện và không đổi số proton. Nó chỉ thêm khoảng 1 amu vào hạt nhân.', en: 'A neutron has no charge and does not change the proton number. It only adds about 1 amu to the nucleus.' } },
              { text: { vi: 'Thành nitrogen, vì thêm một hạt thì lên nguyên tố kế tiếp trong bảng', en: 'It becomes nitrogen, because one more particle moves it to the next element' }, feedback: { vi: 'Nitrogen là nguyên tố có 7 **proton**. Đổi số neutron không đổi được nguyên tố; trong xưởng tên vẫn giữ nguyên khi con thêm neutron.', en: 'Nitrogen is the element with 7 **protons**. Changing neutrons cannot change the element; in the workshop the name stayed when you added a neutron.' } },
              { text: { vi: 'Mang điện dương, vì hạt nhân có thêm một hạt nên nhiều điện dương hơn', en: 'It turns positive, because the nucleus has one more particle and more positive charge' }, feedback: { vi: 'Chỉ proton mới mang điện dương. Neutron trung hoà nên điện tích vẫn là 0.', en: 'Only protons carry positive charge. A neutron is neutral, so the charge stays 0.' } }
            ],
            explain: { vi: 'Neutron: đổi khối lượng, không đổi nguyên tố, không đổi điện tích.', en: 'Neutron: changes the mass, not the element, not the charge.' } },

          { id: 'p-aluminium', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Nguyên tử aluminium (nhôm) có 13 electron. Chúng xếp vào các lớp thế nào?', en: 'An aluminium atom has 13 electrons. How are they arranged in shells?' },
            options: [
              { text: { vi: '2, 8, 3', en: '2, 8, 3' }, correct: true, feedback: { vi: 'Lớp 1 đầy với 2, lớp 2 đầy với 8, còn 13 − 10 = 3 electron ở lớp 3 (lớp ngoài cùng).', en: 'Shell 1 is full with 2, shell 2 is full with 8, leaving 13 − 10 = 3 electrons in shell 3 (the outer shell).' } },
              { text: { vi: '2, 10, 1', en: '2, 10, 1' }, feedback: { vi: 'Lớp thứ hai chỉ chứa tối đa 8 electron, không phải 10. Khi đủ 8, electron mới sang lớp tiếp theo.', en: 'The second shell holds at most 8, not 10. Only after 8 do electrons go to the next shell.' } },
              { text: { vi: '8, 3, 2', en: '8, 3, 2' }, feedback: { vi: 'Lớp thứ nhất, gần hạt nhân nhất, chỉ chứa tối đa 2 electron chứ không phải 8.', en: 'The first shell, closest to the nucleus, holds at most 2 electrons, not 8.' } },
              { text: { vi: '2, 3, 8', en: '2, 3, 8' }, feedback: { vi: 'Electron lấp đầy lớp trong trước: lớp 2 phải có đủ 8 rồi mới có electron ở lớp 3, không thể để lớp 2 chỉ có 3.', en: 'Electrons fill the inner shell first: shell 2 must have all 8 before shell 3 gets any, so shell 2 cannot hold just 3.' } }
            ],
            explain: { vi: 'Xếp electron theo quy tắc 2, 8, 8, 2 của mô hình: lấp lớp trong trước (2), rồi lớp hai (8), phần còn lại sang lớp tiếp theo. Quy tắc này chỉ dùng cho nguyên tử trung hoà ở trạng thái cơ bản của 20 nguyên tố đầu.', en: 'Arrange electrons with the model\'s 2, 8, 8, 2 rule: fill the inner shell first (2), then the second (8), and the rest go to the next shell. The rule is only for neutral, ground-state atoms of the first 20 elements.' } },

          { id: 'p-mass', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một nguyên tử có 8 proton, 8 neutron và 8 electron. Khối lượng của nó khoảng bao nhiêu amu?', en: 'An atom has 8 protons, 8 neutrons and 8 electrons. About how many amu is its mass?' },
            answer: 16, tolerance: 0, unit: { vi: 'amu', en: 'amu' },
            commonErrors: [
              { value: 24, feedback: { vi: 'Con đã cộng cả 8 electron. Electron nhẹ hơn proton khoảng 1840 lần, 8 electron cộng lại vẫn chưa tới 0,01 amu.', en: 'You counted the 8 electrons too. An electron is about 1840 times lighter than a proton; 8 of them add less than 0.01 amu.' } },
              { value: 8, feedback: { vi: 'Neutron cũng nặng khoảng 1 amu như proton. Hãy cộng cả hai loại hạt trong hạt nhân.', en: 'Neutrons weigh about 1 amu each, just like protons. Add both kinds of particle in the nucleus.' } }
            ],
            wrongFeedback: { vi: 'Hạt nào nặng khoảng 1 amu, hạt nào nhẹ gần như không đáng kể?', en: 'Which particles weigh about 1 amu, and which are almost weightless?' },
            explain: { vi: '8 proton + 8 neutron ≈ 16 amu; electron gần như không đáng kể. Đây là nguyên tử oxygen.', en: '8 protons + 8 neutrons ≈ 16 amu; electrons barely count. This is an oxygen atom.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi đặc điểm sau là của hạt nào?', en: 'Which particle does each description belong to?' },
            buckets: [ { id: 'p', label: { vi: 'Proton', en: 'Proton' } }, { id: 'n', label: { vi: 'Neutron', en: 'Neutron' } }, { id: 'e', label: { vi: 'Electron', en: 'Electron' } } ],
            items: [
              { text: { vi: 'Mang điện dương', en: 'Positively charged' }, bucket: 'p', feedback: { vi: 'Proton mang điện +1.', en: 'A proton carries a +1 charge.' } },
              { text: { vi: 'Không mang điện', en: 'No charge' }, bucket: 'n', feedback: { vi: 'Neutron trung hoà, đúng như tên gọi "neutral".', en: 'The neutron is neutral, just as its name suggests.' } },
              { text: { vi: 'Mang điện âm', en: 'Negatively charged' }, bucket: 'e', feedback: { vi: 'Electron mang điện −1.', en: 'An electron carries a −1 charge.' } },
              { text: { vi: 'Số lượng của nó quyết định đây là nguyên tố nào', en: 'Its number decides which element this is' }, bucket: 'p', feedback: { vi: 'Đổi số proton là đổi nguyên tố, như con thấy trong xưởng.', en: 'Change the proton number and you change the element, as you saw in the workshop.' } },
              { text: { vi: 'Xếp thành từng lớp ở vỏ nguyên tử', en: 'Arranged in shells around the nucleus' }, bucket: 'e', feedback: { vi: 'Proton và neutron ở trong hạt nhân; chỉ electron ở các lớp vỏ.', en: 'Protons and neutrons are in the nucleus; only electrons are in the shells.' } },
              { text: { vi: 'Thêm vào chỉ làm nguyên tử nặng hơn, không đổi điện tích hay tên', en: 'Adding one only makes the atom heavier; charge and name stay' }, bucket: 'n', feedback: { vi: 'Neutron nặng khoảng 1 amu nhưng không mang điện và không đổi số proton.', en: 'A neutron weighs about 1 amu but has no charge and does not change the proton number.' } },
              { text: { vi: 'Nhẹ đến mức thường bỏ qua khi tính khối lượng nguyên tử', en: 'So light it is usually ignored when working out an atom\'s mass' }, bucket: 'e', feedback: { vi: 'Electron nhẹ hơn proton khoảng 1840 lần.', en: 'An electron is about 1840 times lighter than a proton.' } }
            ],
            explain: { vi: 'Proton: điện +, quyết định nguyên tố. Neutron: không điện, thêm khối lượng. Electron: điện −, rất nhẹ, xếp lớp ở vỏ.', en: 'Proton: + charge, decides the element. Neutron: no charge, adds mass. Electron: − charge, very light, arranged in shells.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Nguyên tử ở quanh con mọi lúc: trong mặt bàn, trong lõi bút chì, trong quả bóng bay. Hãy dùng những gì vừa học để giải thích vài chuyện rất đời thường.', en: 'Atoms are all around you all the time: in the table, in pencil lead, in a balloon. Use what you just learned to explain a few everyday things.' },
        questions: [
          { id: 'a-balloon', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con cọ quả bóng bay vào tóc khô, rồi đưa bóng lại gần: tóc dựng lên bám theo bóng. Khi cọ, loại hạt nào đã chuyển từ tóc sang bóng?', en: 'You rub a balloon on dry hair, then hold it nearby: the hair stands up and follows the balloon. While rubbing, which particles moved from the hair to the balloon?' },
            options: [
              { text: { vi: 'Electron, vì chúng ở vỏ ngoài nguyên tử nên dễ bị cọ chuyển đi', en: 'Electrons, because they are on the outside of atoms and rub off easily' }, correct: true, feedback: { vi: 'Electron ở vỏ nên dễ bị cọ đi. Bóng nhận thêm electron nên mang điện âm, tóc mất electron nên mang điện dương, và hai bên hút nhau.', en: 'Electrons are on the outside, so they rub off easily. The balloon gains electrons and turns negative, the hair loses some and turns positive, and they attract.' } },
              { text: { vi: 'Proton, vì proton là hạt mang điện nên bị cọ kéo từ tóc sang bóng', en: 'Protons, because protons are the charged particles and get dragged from hair to balloon' }, feedback: { vi: 'Proton nằm sâu trong hạt nhân, bị giữ rất chặt. Cọ xát không lấy được proton; nếu lấy được thì nguyên tử đã đổi thành nguyên tố khác.', en: 'Protons sit deep in the nucleus, held very tightly. Rubbing cannot remove them; if it could, the atoms would turn into other elements.' } },
              { text: { vi: 'Không hạt nào chuyển cả; cọ xát tự tạo ra điện tích mới ở quả bóng', en: 'No particle moves; rubbing makes brand-new charge appear on the balloon' }, feedback: { vi: 'Điện tích không tự sinh ra. Cọ xát chỉ chuyển electron sẵn có từ vật này sang vật kia.', en: 'Charge does not appear from nothing. Rubbing only moves existing electrons from one object to the other.' } }
            ],
            explain: { vi: 'Vật nhiễm điện khi nhận thêm hoặc mất bớt electron. Hạt nhân không thay đổi.', en: 'An object becomes charged when it gains or loses electrons. The nuclei do not change.' } },

          { id: 'a-microscope', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bạn của con nói: "Mượn kính hiển vi của phòng thí nghiệm trường, soi giấy nhôm thật kĩ là sẽ thấy từng nguyên tử nhôm." Con nghĩ sao?', en: 'Your friend says: "Borrow the school lab microscope, look at foil closely enough and you will see each aluminium atom." What do you think?' },
            options: [
              { text: { vi: 'Không thấy: nguyên tử nhỏ hơn rất nhiều mức nhỏ nhất mà kính hiển vi ánh sáng nhìn được', en: 'No: atoms are far smaller than the smallest thing a light microscope can show' }, correct: true, feedback: { vi: 'Kính hiển vi trường học thấy được tế bào, cỡ phần trăm milimét. Nguyên tử nhỏ hơn tế bào khoảng 100 000 lần.', en: 'A school microscope can show cells, about a hundredth of a millimetre. Atoms are roughly 100,000 times smaller than a cell.' } },
              { text: { vi: 'Thấy được, nếu chỉnh độ phóng đại lên lớn nhất và soi thật kĩ mép giấy nhôm', en: 'Yes, if you turn the magnification to the maximum and study the edge of the foil closely' }, feedback: { vi: 'Kính hiển vi ánh sáng có giới hạn: vật nhỏ hơn mức đó thì phóng to thêm chỉ thấy nhoè. Nguyên tử nhỏ hơn giới hạn đó rất nhiều.', en: 'Light microscopes have a limit: below it, more magnification only gives a blur. Atoms are far below that limit.' } },
              { text: { vi: 'Thấy hạt nhân nhưng không thấy electron, vì hạt nhân nặng hơn nên dễ nhìn hơn', en: 'You see the nuclei but not the electrons, because the heavier nuclei are easier to see' }, feedback: { vi: 'Hạt nhân còn nhỏ hơn cả nguyên tử khoảng 100 000 lần, nên càng không thể thấy bằng kính hiển vi thường. Nặng hay nhẹ không giúp nhìn thấy.', en: 'A nucleus is about 100,000 times smaller than the atom, so it is even less visible in an ordinary microscope. Being heavier does not make it visible.' } }
            ],
            explain: { vi: 'Biết về nguyên tử không phải nhờ nhìn trực tiếp mà nhờ thí nghiệm khéo léo (như lá vàng) và các kính hiển vi đặc biệt.', en: 'We know about atoms not by looking directly but through clever experiments (like the gold foil) and special microscopes.' } },

          { id: 'a-carbon', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Lõi bút chì (than chì) và kim cương trông rất khác nhau nhưng đều được tạo từ nguyên tử carbon. Mọi nguyên tử carbon chắc chắn giống nhau ở điểm nào?', en: 'Pencil lead (graphite) and diamond look nothing alike, yet both are made of carbon atoms. What is certainly the same in every carbon atom?' },
            options: [
              { text: { vi: 'Đều có đúng 6 proton', en: 'They all have exactly 6 protons' }, correct: true, feedback: { vi: 'Có 6 proton mới là carbon. Than chì và kim cương khác nhau ở cách các nguyên tử carbon sắp xếp với nhau.', en: 'Having 6 protons is what makes it carbon. Graphite and diamond differ in how the carbon atoms are arranged together.' } },
              { text: { vi: 'Đều có đúng 6 neutron', en: 'They all have exactly 6 neutrons' }, feedback: { vi: 'Phần lớn carbon có 6 neutron, nhưng có những nguyên tử carbon có 7 hoặc 8 neutron mà vẫn là carbon. Neutron không quyết định nguyên tố.', en: 'Most carbon has 6 neutrons, but some carbon atoms have 7 or 8 and are still carbon. Neutrons do not decide the element.' } },
              { text: { vi: 'Đều có cùng màu đen', en: 'They are all black' }, feedback: { vi: 'Một nguyên tử không có màu như vật ta nhìn thấy; màu là tính chất của rất nhiều nguyên tử gộp lại. Kim cương trong suốt mà vẫn là carbon.', en: 'A single atom has no colour like the objects we see; colour belongs to huge numbers of atoms together. Diamond is clear and still carbon.' } }
            ],
            explain: { vi: 'Số proton là "căn cước" của nguyên tử: 6 proton là carbon, bất kể nó nằm trong vật gì.', en: 'The proton number is an atom\'s "ID card": 6 protons means carbon, whatever object it is in.' } }
        ],
        mission: { vi: 'Lấy hạt đậu (hoặc nút áo) ba màu làm proton, neutron, electron và vẽ các vòng tròn trên giấy. Lắp mô hình nguyên tử oxygen (8 proton, 8 neutron, 8 electron) và xếp electron đúng 2, 6. Giải thích cho bố mẹ vì sao nó trung hoà và vì sao hình này không đúng tỉ lệ.', en: 'Use beans (or buttons) of three colours as protons, neutrons and electrons and draw rings on paper. Build an oxygen atom (8 protons, 8 neutrons, 8 electrons) with electrons placed 2, 6. Explain to your parents why it is neutral and why the picture is not to scale.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'parts', front: { vi: 'Nguyên tử gồm những phần nào? Mỗi phần chứa hạt gì?', en: 'What are the parts of an atom? Which particles does each part hold?' },
            back: { vi: 'Hạt nhân ở giữa gồm proton (+) và neutron (không điện); hydrogen thường gặp chỉ có 1 proton, không có neutron. Vỏ gồm các electron (−) xếp thành lớp.', en: 'A central nucleus of protons (+) and neutrons (no charge); ordinary hydrogen has just 1 proton and no neutron. Shells of electrons (−) around it.' } },
          { id: 'neutral', front: { vi: 'Vì sao nguyên tử trung hoà về điện?', en: 'Why is an atom electrically neutral?' },
            back: { vi: 'Vì số proton bằng số electron, và điện tích mỗi hạt lớn bằng nhau nhưng trái dấu.', en: 'Because it has as many electrons as protons, and their charges are equal in size but opposite.' } },
          { id: 'identity', front: { vi: 'Thêm 1 electron, 1 neutron hay 1 proton thì nguyên tố mới đổi tên? Vì sao?', en: 'Adding 1 electron, 1 neutron or 1 proton: which one changes the element? Why?' },
            back: { vi: 'Chỉ thêm proton. Số proton quyết định nguyên tố; electron đổi điện tích, neutron đổi khối lượng.', en: 'Only a proton. The proton number decides the element; electrons change the charge, neutrons change the mass.' } },
          { id: 'shells', front: { vi: 'Xếp 11 electron của sodium vào các lớp. Lớp nào tối đa bao nhiêu?', en: 'Arrange sodium\'s 11 electrons in shells. What is the limit of each shell?' },
            back: { vi: '2, 8, 1. Lớp 1 tối đa 2, lớp 2 tối đa 8 (với 20 nguyên tố đầu, lớp 3 tới 8).', en: '2, 8, 1. Shell 1 holds up to 2, shell 2 up to 8 (for the first 20 elements, shell 3 up to 8).' },
            figure: { svg: figSodium, alt: { vi: 'Sơ đồ nguyên tử sodium với các lớp 2, 8, 1.', en: 'Sodium atom with shells 2, 8, 1.' } } },
          { id: 'empty', front: { vi: 'Thí nghiệm lá vàng cho biết hai điều gì về nguyên tử?', en: 'What two things did the gold foil experiment reveal about atoms?' },
            back: { vi: 'Hầu hết hạt đi thẳng: nguyên tử phần lớn là khoảng trống. Rất hiếm hạt bật lại: có hạt nhân rất nhỏ, nặng, mang điện dương.', en: 'Most particles went straight through: atoms are mostly empty. Very rarely one bounced back: there is a tiny, heavy, positive nucleus.' } },
          { id: 'mass', front: { vi: 'Làm sao ước khối lượng một nguyên tử theo amu? Vì sao bỏ qua electron?', en: 'How do you estimate an atom\'s mass in amu? Why ignore the electrons?' },
            back: { vi: 'Cộng số proton và số neutron (mỗi hạt khoảng 1 amu). Electron nhẹ hơn proton khoảng 1840 lần.', en: 'Add the protons and the neutrons (about 1 amu each). An electron is about 1840 times lighter than a proton.' } },
          { id: 'myth-neutrons', front: { vi: 'Đúng hay sai: "Nguyên tử nào cũng có số neutron bằng số proton." Cho ví dụ.', en: 'True or false: "Every atom has as many neutrons as protons." Give an example.' },
            back: { vi: 'Sai. Hydrogen thường gặp có 1 proton, 0 neutron; sodium có 11 proton, 12 neutron.', en: 'False. Ordinary hydrogen has 1 proton and 0 neutrons; sodium has 11 protons and 12 neutrons.' } },
          { id: 'model', front: { vi: 'Electron có thật sự chạy theo vòng tròn quanh hạt nhân như hành tinh không?', en: 'Do electrons really travel in circles round the nucleus like planets?' },
            back: { vi: 'Không. Vòng tròn là mô hình đơn giản hoá cho biết electron thuộc lớp nào; electron thật không có đường đi xác định.', en: 'No. The circles are a simplified model showing which shell an electron is in; real electrons have no fixed path.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

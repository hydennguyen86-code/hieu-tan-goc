/* [Opus-B] p7-sound - Sóng âm, độ to và độ cao / Sound waves, loudness and pitch (KHTN 7 Bài 12-13).
 * Content only (graph data lives in lessons/manifest.js). All words and figures are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', ORANGE = '#ea580c';

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function marker(id, color) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker>';
  }
  function arrow(x1, y1, x2, y2, color, id, w) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 5) + '" stroke-linecap="round" marker-end="url(#' + id + ')"/>';
  }
  /** Sine path from x0 to x1 around y: `cycles` full waves of amplitude a. */
  function sine(x0, x1, y, a, cycles) {
    var d = '', n = 160;
    for (var i = 0; i <= n; i++) {
      var x = x0 + (x1 - x0) * i / n;
      d += (i ? ' L' : 'M') + x.toFixed(1) + ',' + (y - a * Math.sin(2 * Math.PI * cycles * i / n)).toFixed(1);
    }
    return '<path d="' + d + '" fill="none" stroke="' + RED + '" stroke-width="3.5" stroke-linejoin="round"/>';
  }
  /** One row of air particles with compressions: dots crowd where the density is high. */
  function crowdRow(x0, x1, y, cycles, strength) {
    var out = '', n = 46;
    for (var i = 0; i < n; i++) {
      var u = i / (n - 1), x = x0 + (x1 - x0) * u;
      x += strength * Math.sin(2 * Math.PI * cycles * u) * (x1 - x0) / n * -1;
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="4.5" fill="#3b82f6"/>';
    }
    return out;
  }

  /* Hook: two spaceships and an explosion in space */
  var figSpace = '<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="220" fill="#0f172a"/>' +
    [[40, 30], [120, 180], [210, 60], [300, 190], [380, 24], [470, 150], [560, 40], [610, 196], [90, 110], [520, 96]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="#e2e8f0"/>'; }).join('') +
    '<path d="M150,110 L170,70 L180,104 L214,82 L196,116 L232,128 L192,138 L204,172 L172,148 L150,180 L146,144 L110,156 L132,128 L98,110 L138,108 Z" fill="#f59e0b" stroke="#fde68a" stroke-width="3"/>' +
    T(165, 192, 'Vụ nổ', 'Explosion', { size: 15, weight: 700, fill: '#fde68a' }) +
    '<path d="M430,100 L520,100 L548,116 L520,132 L430,132 L444,116 Z" fill="#cbd5e1" stroke="#f8fafc" stroke-width="3"/>' +
    '<circle cx="512" cy="116" r="8" fill="#38bdf8"/>' +
    T(490, 166, 'Tàu cách vài kilômét', 'A ship a few kilometres away', { size: 15, weight: 700, fill: '#e2e8f0' }) +
    '<line x1="250" y1="116" x2="410" y2="116" stroke="#94a3b8" stroke-width="3" stroke-dasharray="8 8"/>' +
    T(330, 90, 'chân không', 'vacuum', { size: 15, weight: 700, fill: '#94a3b8' }) +
    '</svg>';

  /* Why 1: what a sound wave in air really is, and what the graph is */
  var figWave = '<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('sw-go', GREEN) + marker('sw-sh', RED) + '</defs>' +
    '<rect width="680" height="400" fill="#f8fafc"/>' +
    T(340, 26, 'Sóng âm trong không khí: các lớp không khí bị nén, dãn nối tiếp nhau', 'A sound wave in air: layers of air squeezed and stretched one after another', { size: 15, weight: 800, fill: INK }) +
    '<rect x="14" y="66" width="26" height="92" rx="5" fill="#334155"/>' +
    [80, 102, 124, 146].map(function (y) { return crowdRow(60, 650, y, 3, 1.6); }).join('') +
    T(257, 186, 'vùng nén', 'compression', { size: 14, weight: 700, fill: BLUE }) +
    T(355, 186, 'vùng dãn', 'rarefaction', { size: 14, weight: 700, fill: MUTED }) +
    arrow(470, 196, 640, 196, GREEN, 'sw-go') + T(556, 222, 'dao động truyền đi', 'the vibration travels', { size: 14, weight: 700, fill: GREEN }) +
    '<line x1="100" y1="204" x2="70" y2="204" stroke="' + RED + '" stroke-width="4" marker-end="url(#sw-sh)"/><line x1="110" y1="204" x2="140" y2="204" stroke="' + RED + '" stroke-width="4" marker-end="url(#sw-sh)"/>' +
    T(105, 234, 'mỗi lớp chỉ lắc tại chỗ', 'each layer only shakes in place', { size: 14, weight: 700, fill: RED }) +
    '<line x1="20" y1="262" x2="660" y2="262" stroke="#cbd5e1" stroke-width="2"/>' +
    T(340, 288, 'Đồ thị dao động (như trên dao động kí): một CÁCH BIỂU DIỄN, không phải hình dạng sóng', 'Vibration graph (as on an oscilloscope): a WAY TO SHOW it, not the shape of the wave', { size: 14, weight: 800, fill: INK }) +
    '<line x1="60" y1="350" x2="650" y2="350" stroke="#94a3b8" stroke-width="2"/><line x1="60" y1="310" x2="60" y2="390" stroke="#94a3b8" stroke-width="2"/>' +
    sine(60, 650, 350, 30, 3) +
    T(640, 392, 'thời gian', 'time', { size: 13, fill: MUTED, anchor: 'end' }) +
    '</svg>';

  /* Why 2: amplitude and frequency on vibration graphs */
  var figAF = '<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="680" height="330" fill="#f8fafc"/>' +
    box(10, 10, 325, 310, '#ffffff', '#cbd5e1') + box(345, 10, 325, 310, '#ffffff', '#cbd5e1') +
    T(172, 38, 'Biên độ: độ to', 'Amplitude: loudness', { size: 16, weight: 800, fill: INK }) +
    T(507, 38, 'Tần số: độ cao', 'Frequency: pitch', { size: 16, weight: 800, fill: INK }) +
    sine(30, 315, 120, 12, 3) + T(172, 160, 'dao động nhẹ: âm nhỏ', 'small swing: quiet', { size: 14, fill: INK }) +
    sine(30, 315, 240, 40, 3) + T(172, 306, 'dao động mạnh: âm to', 'big swing: loud', { size: 14, fill: INK }) +
    sine(365, 650, 120, 26, 2) + T(507, 160, 'ít dao động mỗi giây: âm trầm', 'few vibrations per second: low', { size: 14, fill: INK }) +
    sine(365, 650, 240, 26, 6) + T(507, 306, 'nhiều dao động mỗi giây: âm bổng', 'many vibrations per second: high', { size: 14, fill: INK }) +
    '</svg>';

  /* Why 3: speed of sound in different media */
  function bar(y, w, label, en, val, valEn, fill) {
    return T(20, y + 22, label, en, { size: 15, weight: 700, fill: INK, anchor: 'start' }) +
      '<rect x="190" y="' + y + '" width="' + w + '" height="30" rx="8" fill="' + fill + '"/>' +
      T(200 + w, y + 22, val, valEn, { size: 14, weight: 800, fill: INK, anchor: 'start' });
  }
  var figMedia = '<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="680" height="300" fill="#f8fafc"/>' +
    T(340, 26, 'Âm đi nhanh cỡ nào? (số làm tròn, thanh vẽ đúng tỉ lệ)', 'How fast is sound? (rounded, bars drawn to scale)', { size: 15, weight: 800, fill: INK }) +
    bar(56, 4, 'Chân không', 'Vacuum', 'không truyền được', 'does not travel', '#cbd5e1') +
    bar(116, 25, 'Không khí', 'Air', 'khoảng 340 m/s', 'about 340 m/s', '#93c5fd') +
    bar(176, 108, 'Nước', 'Water', 'khoảng 1 500 m/s', 'about 1,500 m/s', '#38bdf8') +
    bar(236, 360, 'Thép', 'Steel', 'hơn 5 000 m/s', 'over 5,000 m/s', '#64748b') +
    '</svg>';

  /* Practice figure: two vibration graphs drawn on the same scale */
  var figTwo = '<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="250" fill="#f8fafc"/>' +
    T(30, 70, 'A', 'A', { size: 20, weight: 800, fill: INK }) + '<line x1="60" y1="64" x2="620" y2="64" stroke="#cbd5e1" stroke-width="2"/>' + sine(60, 620, 64, 14, 8) +
    T(30, 180, 'B', 'B', { size: 20, weight: 800, fill: INK }) + '<line x1="60" y1="174" x2="620" y2="174" stroke="#cbd5e1" stroke-width="2"/>' + sine(60, 620, 174, 46, 2) +
    T(620, 240, 'cùng một khoảng thời gian, cùng thang đo', 'same stretch of time, same scale', { size: 13, fill: MUTED, anchor: 'end' }) +
    '</svg>';

  /* Summary: the whole lesson in one picture */
  var figMap = '<svg viewBox="0 0 760 480" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('sm-a', '#94a3b8') + '</defs>' +
    '<rect width="760" height="480" fill="#f8fafc"/>' +
    box(20, 30, 200, 100, '#fef3c7', '#b45309') +
    T(120, 62, 'Nguồn âm', 'Sound source', { size: 18, weight: 800, fill: '#78350f' }) +
    T(120, 100, 'luôn đang dao động', 'is always vibrating', { size: 14, fill: INK }) +
    arrow(222, 80, 270, 80, '#94a3b8', 'sm-a', 4) +
    box(278, 22, 220, 116, '#dbeafe', BLUE) +
    T(388, 54, 'SÓNG ÂM', 'SOUND WAVE', { size: 20, weight: 800, fill: '#1e3a8a' }) +
    T(388, 88, 'dao động lan qua môi trường;', 'vibration spreads through a medium;', { size: 13, fill: INK }) +
    T(388, 118, 'hạt chỉ lắc tại chỗ', 'particles only shake in place', { size: 13, fill: INK }) +
    arrow(500, 80, 548, 80, '#94a3b8', 'sm-a', 4) +
    box(556, 30, 190, 100, '#dcfce7', GREEN) +
    T(651, 62, 'Tai nghe thấy', 'The ear hears', { size: 18, weight: 800, fill: '#14532d' }) +
    T(651, 100, 'khoảng 20 – 20 000 Hz', 'about 20 to 20,000 Hz', { size: 14, fill: INK }) +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M388,140 L388,170 L130,170 L130,200"/><path d="M388,170 L388,200"/><path d="M388,170 L640,170 L640,200"/></g>' +
    box(14, 200, 236, 150, '#ffffff', MUTED) +
    T(132, 230, 'Môi trường truyền âm', 'What carries sound', { size: 16, weight: 800, fill: INK }) +
    T(132, 266, 'thường rắn nhanh nhất, rồi', 'usually fastest in solids,', { size: 13, fill: INK }) +
    T(132, 298, 'lỏng, rồi khí (không khí ~340 m/s)', 'then liquids, gases (air ~340 m/s)', { size: 13, fill: INK }) +
    T(132, 330, 'Chân không: KHÔNG truyền', 'Vacuum: does NOT carry it', { size: 13, weight: 800, fill: RED }) +
    box(262, 200, 236, 150, '#ffffff', MUTED) +
    T(380, 230, 'Biên độ lớn', 'Bigger amplitude', { size: 16, weight: 800, fill: INK }) +
    sine(290, 470, 278, 20, 2) +
    T(380, 330, 'mức âm lớn hơn (dB)', 'higher sound level (dB)', { size: 13, fill: INK }) +
    box(510, 200, 236, 150, '#ffffff', MUTED) +
    T(628, 230, 'Tần số lớn', 'Higher frequency', { size: 16, weight: 800, fill: INK }) +
    sine(538, 718, 278, 14, 6) +
    T(628, 330, 'âm cao hơn; tần số đo bằng Hz', 'higher pitch; frequency in Hz', { size: 13, fill: INK }) +
    box(130, 380, 500, 80, '#fee2e2', RED) +
    T(380, 410, 'Âm to KHÔNG đi nhanh hơn. Độ to và độ cao là hai chuyện khác nhau.', 'Loud is NOT faster. Loudness and pitch are two different things.', { size: 14, weight: 800, fill: '#7f1d1d' }) +
    '</svg>';

  KL.registerLesson({
    id: 'p7-sound',
    version: 2,
    minutes: 35,
    summary: { vi: 'Âm thanh không phải không khí bay từ loa tới tai. Vậy thứ gì đang bay? Và vì sao ngoài vũ trụ lại im phăng phắc?', en: 'Sound is not air flying from the speaker to your ear. So what does travel? And why is outer space completely silent?' },

    terms: [
      { vi: 'nguồn âm', en: 'sound source' },
      { vi: 'dao động', en: 'vibration', note: { vi: 'chuyển động qua lại quanh một vị trí', en: 'moving back and forth about one position' } },
      { vi: 'sóng âm', en: 'sound wave' },
      { vi: 'môi trường truyền âm', en: 'medium (that carries sound)' },
      { vi: 'chân không', en: 'vacuum' },
      { vi: 'biên độ dao động', en: 'amplitude' },
      { vi: 'tần số', en: 'frequency', note: { vi: 'số dao động trong 1 giây, đơn vị hertz (Hz)', en: 'vibrations per second, unit hertz (Hz)' } },
      { vi: 'độ to của âm', en: 'loudness', note: { vi: 'thường đo bằng đêxiben (dB)', en: 'often measured in decibels (dB)' } },
      { vi: 'độ cao của âm (trầm, bổng)', en: 'pitch (low, high)' },
      { vi: 'hạ âm, siêu âm', en: 'infrasound, ultrasound' },
      { vi: 'dao động kí', en: 'oscilloscope' }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Sóng âm (KHTN 7): nguồn âm, sự truyền âm', en: 'Vietnamese lessons on sound waves (Science 7): sources and how sound travels' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('sóng âm KHTN 7 kết nối tri thức thí nghiệm') },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-28',
        title: { vi: 'Sóng âm (vật lí trung học cơ sở)', en: 'Sound waves (middle school physics)' },
        url: 'https://www.youtube.com/watch?v=9u1PjsBfrmg' },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Thí nghiệm chuông điện trong bình hút chân không', en: 'Experiment: an electric bell in a jar as the air is pumped out' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('thí nghiệm chuông trong bình chân không âm không truyền') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Độ to và độ cao của âm (KHTN 7)', en: 'Vietnamese lessons on loudness and pitch (Science 7)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('độ to và độ cao của âm KHTN 7 biên độ tần số') },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-28',
        title: { vi: 'Giới thiệu về sóng (nâng cao hơn)', en: 'Introduction to waves (more advanced)' },
        url: 'https://www.youtube.com/watch?v=c38H6UKt3_I' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Trong phim, một con tàu vũ trụ nổ tung với một tiếng "ẦM" rung cả rạp. Ngoài đời, giả sử có một vụ nổ thật trong không gian, cách tàu của con vài kilômét. Giữa hai nơi chỉ có chân không: không có không khí, không có gì cả.', en: 'In films, a spaceship explodes with a "BOOM" that shakes the cinema. In real life, imagine a real explosion in space a few kilometres from your ship. Between the two there is only vacuum: no air, nothing at all.' },
        figure: { svg: figSpace,
          alt: { vi: 'Một vụ nổ trong vũ trụ và một con tàu cách xa, ở giữa là chân không.', en: 'An explosion in space and a ship far away, with vacuum in between.' } },
        prompt: { vi: 'Con ngồi trong tàu. Con có nghe thấy tiếng nổ không?', en: 'You sit inside the ship. Do you hear the explosion?' },
        options: [
          { text: { vi: 'Có, nghe rất to, vì vụ nổ rất mạnh.', en: 'Yes, very loud, because the explosion is so powerful.' } },
          { text: { vi: 'Có, nhưng nghe muộn hơn một chút vì ở xa.', en: 'Yes, but a little later because it is far away.' } },
          { text: { vi: 'Không. Con chỉ thấy chớp sáng mà không nghe gì.', en: 'No. You only see a flash and hear nothing.' } }
        ],
        answer: 2,
        reveal: { vi: 'Con không nghe gì cả. Âm thanh là dao động được các hạt của môi trường truyền cho nhau; chân không không có hạt nào để truyền. Ánh sáng thì đi được qua chân không, nên con vẫn thấy chớp sáng. (Chỉ khi mảnh vỡ bay tới đập vào vỏ tàu, dao động mới truyền qua vỏ tàu tới tai con.)', en: 'You hear nothing at all. Sound is a vibration passed from particle to particle of a medium; a vacuum has no particles to pass it on. Light does cross a vacuum, so you still see the flash. (Only if debris flies over and hits the hull does a vibration travel through the hull to your ear.)' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là một loa và các hàng **hạt không khí** trước nó. Hình đã được làm chậm hàng trăm lần và phóng to dao động để con nhìn thấy. Hãy theo dõi **hạt đỏ** và vạch đứt đánh dấu chỗ cũ của nó.', en: 'Here is a loudspeaker and rows of **air particles** in front of it. The picture is slowed down hundreds of times and the swings are enlarged so you can see them. Keep an eye on the **red particle** and the dashed mark at its home.' },
        widget: 'p7-sound/air-row',
        tasks: [
          { id: 'reach', auto: true, text: { vi: 'Bấm "Cho loa rung". Chờ tới khi tai nghe thấy. Âm có tới tai ngay lập tức không?', en: 'Press "Start the speaker". Wait until the ear hears it. Does the sound arrive instantly?' } },
          { id: 'stay', auto: true, text: { vi: 'Nhìn hạt đỏ dao động vài lần. Nó có bay tới tai không, hay chỉ lắc quanh vạch đứt?', en: 'Watch the red particle vibrate a few times. Does it fly to the ear, or only shake around its dashed mark?' } },
          { id: 'loud', auto: true, text: { vi: 'Đổi **biên độ** (nhỏ, vừa, lớn) và chờ cho thay đổi tới tai. Cái gì thay đổi trên đồ thị của hạt đỏ? Âm có tới tai nhanh hơn không?', en: 'Change the **amplitude** (small, medium, large) and wait for the change to reach the ear. What changes on the red particle\'s graph? Does the sound arrive sooner?' } },
          { id: 'pitch', auto: true, text: { vi: 'Đổi **tần số** và chờ cho thay đổi tới tai. Đồ thị dày lên hay thưa ra? Âm trầm hay bổng hơn?', en: 'Change the **frequency** and wait for the change to reach the ear. Does the graph get more crowded or more spread out? Is the sound lower or higher?' } },
          { id: 'vacuum', auto: true, text: { vi: 'Khi loa đang rung, bấm "Hút hết không khí". Màng loa còn rung không? Tai còn nghe không?', en: 'While the speaker is vibrating, press "Pump out all the air". Is the membrane still vibrating? Can the ear still hear?' } }
        ],
        phet: {
          sim: 'sound-waves', locale: 'vi',
          title: { vi: 'Sóng âm', en: 'Sound Waves' },
          task: { vi: 'Đầu tiên chọn màn có một loa: đổi tần số và biên độ, xem sóng thay đổi. Sau đó tìm màn có chiếc hộp mà con rút được không khí ra: cho loa phát rồi rút dần không khí. Sóng và độ to thay đổi thế nào?', en: 'First pick the screen with one speaker: change the frequency and amplitude and watch the waves. Then find the screen with a box you can remove air from: let the speaker play and slowly take the air out. How do the waves and the loudness change?' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Đặt nhẹ mấy ngón tay lên cổ họng rồi nói "aaa": con thấy cổ họng rung. Chạm vào loa đang mở nhạc, mặt trống vừa gõ, dây đàn vừa gảy: chỗ nào phát ra âm cũng đang rung. Vật phát ra âm gọi là **nguồn âm**, và mọi nguồn âm đều đang **dao động** (chuyển động qua lại quanh một vị trí).', en: 'Rest your fingers lightly on your throat and say "aaa": you feel it buzz. Touch a speaker playing music, a drum just hit, a string just plucked: whatever makes a sound is vibrating. An object that makes sound is a **sound source**, and every sound source is **vibrating** (moving back and forth about one position).' } },
          { type: 'chain', title: { vi: 'Dao động đi từ loa tới tai bằng cách nào?', en: 'How does the vibration get from the speaker to the ear?' }, items: [
            { vi: 'Màng loa đẩy ra: nó ép lớp không khí sát nó dồn lại (**vùng nén**). Màng loa lùi vào: lớp đó được giãn ra (**vùng dãn**).', en: 'The membrane pushes out: it squeezes the layer of air next to it (a **compression**). It moves back: that layer is stretched out (a **rarefaction**).' },
            { vi: 'Lớp không khí bị ép lại đẩy lớp kế bên, lớp kế bên đẩy lớp tiếp theo... Mỗi lớp lại bị kéo về chỗ cũ. Cứ thế, dao động được chuyền dần đi xa, như một cái huých truyền dọc hàng người xếp hàng.', en: 'The squeezed layer pushes the next layer, which pushes the one after... and each layer is pulled back to its place. So the vibration is handed on further and further, like a nudge passing down a queue of people.' },
            { vi: 'Vì phải chuyền qua từng lớp nên âm cần thời gian để tới tai. Trong thí nghiệm, tai chỉ nghe thấy sau một lúc.', en: 'Because it is passed layer by layer, sound needs time to reach the ear. In the lab, the ear heard it only after a while.' },
            { vi: 'Dao động lan truyền trong môi trường như vậy gọi là **sóng âm**. Thứ đi tới tai là **dao động** (mang theo năng lượng), còn mỗi hạt không khí chỉ lắc quanh chỗ của nó, như hạt đỏ.', en: 'A vibration spreading through a medium like this is a **sound wave**. What reaches the ear is the **vibration** (carrying energy); each air particle only shakes about its own place, like the red particle.' },
            { vi: 'Tới tai, các lớp không khí làm **màng nhĩ** dao động theo đúng nhịp của nguồn âm. Tai và não biến dao động đó thành cảm giác nghe.', en: 'At the ear, the air layers make the **eardrum** vibrate to the same rhythm as the source. The ear and brain turn that vibration into hearing.' }
          ] },
          { type: 'figure', svg: figWave,
            alt: { vi: 'Trên: các hàng hạt không khí trước loa có chỗ dồn sát (vùng nén) và chỗ thưa (vùng dãn); mũi tên xanh lá cho thấy dao động truyền đi, mũi tên đỏ hai chiều cho thấy mỗi lớp chỉ lắc tại chỗ. Dưới: đồ thị dao động hình sin, ghi chú đây chỉ là cách biểu diễn.', en: 'Top: rows of air particles in front of a speaker with crowded spots (compressions) and sparse spots (rarefactions); a green arrow shows the vibration travelling, a two-way red arrow shows each layer only shaking in place. Bottom: a wavy vibration graph, labelled as only a way of showing it.' },
            caption: { vi: 'Trong không khí, các hạt dao động dọc theo đúng hướng sóng truyền (sóng dọc). Đường lượn sóng chỉ là đồ thị.', en: 'In air the particles vibrate along the same direction the wave travels (a longitudinal wave). The wavy line is only a graph.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình "hàng hạt" là mô hình đơn giản hoá. Phân tử không khí thật nhỏ hơn rất nhiều, nhiều vô kể, và luôn chạy lung tung rất nhanh. Mô hình chỉ vẽ phần **dao động thêm** mà âm gây ra, và phóng to nó lên: với tiếng nói chuyện bình thường, phần lắc này nhỏ hơn bề dày sợi tóc rất nhiều.', en: 'The "rows of particles" picture is a simplified model. Real air molecules are far smaller, countless, and always darting around very fast. The model only draws the **extra vibration** caused by sound, enlarged: for normal talking, this shaking is far smaller than the width of a hair.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Loa thổi không khí bay tới tai."** Không đúng. Nếu vậy, nghe nhạc cả buổi thì phải có gió thổi liên tục từ loa ra. Hạt đỏ trong thí nghiệm lắc quanh vạch đứt mãi mà không rời đi. Thứ đi tới tai là dao động, không phải bản thân không khí.', en: '**"The speaker blows air over to your ear."** Not true. If it did, an evening of music would mean a steady wind blowing out of the speaker. The red particle in the lab kept shaking around its dashed mark and never left. What reaches the ear is the vibration, not the air itself.' } },
          { type: 'check', question: { id: 'c-travel', type: 'mcq',
            prompt: { vi: 'Khi con nghe tiếng cô giáo giảng bài, thứ gì đã đi từ miệng cô tới tai con?', en: 'When you hear your teacher speaking, what has travelled from her mouth to your ear?' },
            options: [
              { text: { vi: 'Dao động, chuyền qua các lớp không khí', en: 'A vibration passed along the air' }, correct: true, feedback: { vi: 'Mỗi lớp không khí chỉ lắc tại chỗ và chuyền dao động cho lớp bên cạnh, cho tới màng nhĩ của con.', en: 'Each layer of air only shakes in place and passes the vibration to the next one, all the way to your eardrum.' } },
              { text: { vi: 'Chính luồng không khí từ miệng cô thổi thẳng tới tai con', en: 'The very air from her mouth, blown straight to your ear' }, feedback: { vi: 'Hơi thở của cô chỉ đi được vài chục xăngtimét rồi tan ra, vậy mà con ngồi cuối lớp vẫn nghe rõ. Như hạt đỏ: không khí không bay đi, chỉ dao động.', en: 'Her breath only goes a few tens of centimetres before it spreads out, yet you hear her clearly from the back of the room. Like the red particle: the air does not fly over, it only vibrates.' } },
              { text: { vi: 'Không có gì đi cả, vì tai con tự nghe được mà không cần gì truyền tới', en: 'Nothing travels, because the ear just hears without anything reaching it' }, feedback: { vi: 'Nếu không có gì truyền tới thì trong chân không ta cũng nghe được. Thí nghiệm hút không khí cho thấy: không có môi trường thì tai im lặng.', en: 'If nothing had to travel, we could hear in a vacuum too. The pump-out experiment showed: with no medium, the ear is silent.' } }
            ],
            explain: { vi: 'Sóng âm truyền dao động và năng lượng, không chở vật chất đi theo.', en: 'A sound wave carries vibration and energy, not the material itself.' } } },
          { type: 'figure', svg: figAF,
            alt: { vi: 'Bên trái: hai đồ thị cùng số dao động, đồ thị biên độ lớn ứng với âm to. Bên phải: hai đồ thị cùng biên độ, đồ thị nhiều dao động hơn ứng với âm bổng.', en: 'Left: two graphs with the same number of vibrations; the larger amplitude is the louder sound. Right: two graphs with the same amplitude; the one with more vibrations is the higher sound.' },
            caption: { vi: 'Hai thứ khác nhau: dao động mạnh hay nhẹ, và dao động nhanh hay chậm.', en: 'Two different things: how big the vibration is, and how fast it is.' } },
          { type: 'chain', title: { vi: 'To hay nhỏ, trầm hay bổng do đâu?', en: 'What makes a sound loud or quiet, low or high?' }, items: [
            { vi: 'Khi con đổi **biên độ** (màng loa lắc xa hay gần), hạt đỏ lắc rộng hơn và âm **to** hơn. Biên độ là độ lệch lớn nhất khỏi vị trí cân bằng.', en: 'When you changed the **amplitude** (how far the membrane swings), the red particle swung wider and the sound got **louder**. Amplitude is the biggest shift away from the rest position.' },
            { vi: 'Khi con đổi **tần số**, hạt đỏ lắc nhanh hơn: đồ thị dày hơn. **Tần số** là số dao động trong 1 giây, đơn vị **hertz (Hz)**: 440 Hz nghĩa là 440 dao động mỗi giây.', en: 'When you changed the **frequency**, the red particle shook faster: the graph got more crowded. **Frequency** is the number of vibrations per second, in **hertz (Hz)**: 440 Hz means 440 vibrations every second.' },
            { vi: 'Tần số càng lớn thì âm càng **cao (bổng)**, như tiếng sáo, tiếng chim. Tần số càng nhỏ thì âm càng **thấp (trầm)**, như tiếng trống cái.', en: 'The higher the frequency, the **higher** the pitch, like a flute or a bird. The lower the frequency, the **lower** the pitch, like a big drum.' },
            { vi: 'Đổi biên độ không làm âm tới tai sớm hơn, đổi tần số cũng vậy: thời gian đi tới tai vẫn thế. Tốc độ của âm do **môi trường** quyết định.', en: 'Changing the amplitude did not make the sound arrive sooner, and neither did changing the frequency: the travel time stayed the same. The speed of sound is set by the **medium**.' }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Âm cao là âm to."** Không phải. Trong đời thường ta hay nói "vặn nhạc cao lên" khi muốn to hơn, nhưng trong khoa học, *cao* nói về tần số còn *to* nói về biên độ. Tiếng muỗi vo ve khá cao mà rất nhỏ; một tiếng sấm rền rất trầm mà rất to.', en: '**"A high sound is a loud sound."** No. People say "turn it up" for louder, but in science *high* is about frequency and *loud* is about amplitude. A mosquito\'s whine is fairly high yet very quiet; a rumble of thunder is very low yet very loud.' } },
          { type: 'text', text: { vi: 'Mức cường độ âm đo bằng **đêxiben (dB)**; cùng tần số và cùng điều kiện nghe, mức dB lớn hơn thì âm to hơn. Vài con số để hình dung (làm tròn): tiếng thì thầm khoảng 30 dB, nói chuyện khoảng 60 dB, đường phố đông xe khoảng 80 dB. Âm rất to, kéo dài có thể làm hỏng tai vĩnh viễn. Đứng càng xa nguồn âm thì nghe càng nhỏ, vì dao động bị dàn ra và yếu dần.', en: 'Sound intensity level is measured in **decibels (dB)**; at the same frequency and listening conditions, a higher dB level means a louder sound. Some rounded numbers to picture it: a whisper is about 30 dB, conversation about 60 dB, a busy street about 80 dB. Very loud sound for a long time can damage hearing for good. The further you are from the source, the quieter it sounds, because the vibration spreads out and weakens.' } },
          { type: 'figure', svg: figMedia,
            alt: { vi: 'Biểu đồ thanh: chân không không truyền âm; không khí khoảng 340 m/s; nước khoảng 1 500 m/s; thép hơn 5 000 m/s.', en: 'Bar chart: a vacuum does not carry sound; air about 340 m/s; water about 1,500 m/s; steel over 5,000 m/s.' },
            caption: { vi: 'Âm truyền được trong chất rắn, lỏng, khí; nói chung nhanh nhất trong chất rắn.', en: 'Sound travels through solids, liquids and gases; in general fastest in solids.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Quy tắc "rắn nhanh hơn lỏng, lỏng nhanh hơn khí" đúng với phần lớn vật quen thuộc, nhưng không tuyệt đối: âm đi trong cao su mềm hay nút bần còn chậm hơn trong nước. Tốc độ phụ thuộc vào chất đó cứng tới đâu và nặng tới đâu. Trong không khí, âm cũng đi nhanh hơn một chút khi trời nóng.', en: 'The rule "solids faster than liquids, liquids faster than gases" holds for most familiar materials, but not always: sound is slower in soft rubber or cork than in water. Speed depends on how stiff and how heavy the material is. In air, sound also goes a little faster when it is hot.' } },
          { type: 'check', question: { id: 'c-loud-speed', type: 'mcq',
            prompt: { vi: 'Bạn Minh hét to còn bạn Lan nói nhỏ, cùng lúc, cùng đứng cách con 34 m. Âm của ai tới tai con trước?', en: 'Minh shouts while Lan speaks softly, at the same moment, both 34 m from you. Whose sound reaches you first?' },
            options: [
              { text: { vi: 'Tới cùng lúc', en: 'They arrive together' }, correct: true, feedback: { vi: 'Cả hai cùng đi trong không khí nên cùng tốc độ, khoảng 340 m/s: cả hai tới sau khoảng 0,1 giây. Tiếng hét chỉ có biên độ lớn hơn.', en: 'Both travel through air, so at the same speed, about 340 m/s: both arrive after about 0.1 s. The shout just has a bigger amplitude.' } },
              { text: { vi: 'Tiếng hét của Minh, vì nó mạnh hơn', en: 'Minh\'s shout, because it is stronger' }, feedback: { vi: 'Trong thí nghiệm, đổi biên độ không làm âm tới tai sớm hơn. "Mạnh" làm âm to hơn, không làm nó nhanh hơn.', en: 'In the lab, changing the amplitude did not make the sound arrive sooner. "Stronger" makes it louder, not faster.' } },
              { text: { vi: 'Tiếng của Lan, vì âm nhỏ nhẹ hơn nên bay nhanh hơn', en: 'Lan\'s, because a soft sound is lighter and flies faster' }, feedback: { vi: 'Âm không phải vật bay đi nên không có chuyện "nhẹ hơn". Tốc độ của âm do môi trường quyết định, ở đây cả hai cùng là không khí.', en: 'Sound is not an object that flies, so "lighter" does not apply. Its speed is set by the medium, and here both are in air.' } }
            ],
            explain: { vi: 'Cùng một môi trường thì âm to hay nhỏ, trầm hay bổng đều đi với cùng tốc độ.', en: 'In the same medium, loud or quiet, low or high, sounds all travel at the same speed.' } } },
          { type: 'callout', kind: 'real', text: { vi: 'Tai người nghe được âm có tần số khoảng **20 Hz đến 20 000 Hz**; lớn tuổi thì nghe âm rất cao kém đi. Âm dưới 20 Hz gọi là **hạ âm** (voi dùng để "nói chuyện" từ xa), trên 20 000 Hz gọi là **siêu âm** (dơi dùng để định hướng, bác sĩ dùng để siêu âm). Khi gặp vật cản, âm có thể bị hắt lại thành tiếng vang: con sẽ học ở bài phản xạ âm.', en: 'People hear frequencies from about **20 Hz to 20,000 Hz**; with age, very high sounds become harder to hear. Below 20 Hz is **infrasound** (elephants use it to "talk" over long distances); above 20,000 Hz is **ultrasound** (bats use it to find their way, doctors use it for scans). When sound meets an obstacle it can bounce back as an echo: you will meet that in the lesson on reflection of sound.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: nguồn âm dao động, tạo sóng âm lan qua môi trường tới tai. Ba nhánh: môi trường truyền âm (rắn, lỏng, khí; chân không không truyền), biên độ lớn thì âm to (dB), tần số lớn thì âm cao (Hz). Ô đỏ: âm to không đi nhanh hơn.', en: 'Diagram: a vibrating source makes a sound wave that spreads through a medium to the ear. Three branches: what carries sound (solid, liquid, gas; not a vacuum), bigger amplitude means louder (dB), higher frequency means higher pitch (Hz). Red box: loud is not faster.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Mọi nguồn âm đều đang dao động.', en: 'Every sound source is vibrating.' },
          { vi: 'Sóng âm là dao động lan truyền qua môi trường; các hạt chỉ dao động tại chỗ, không bay tới tai.', en: 'A sound wave is a vibration spreading through a medium; particles only vibrate in place, they do not fly to the ear.' },
          { vi: 'Âm truyền được trong chất rắn, lỏng, khí (nói chung rắn nhanh nhất), không truyền được trong chân không. Trong không khí khoảng 340 m/s.', en: 'Sound travels through solids, liquids and gases (usually fastest in solids) but not through a vacuum. In air: about 340 m/s.' },
          { vi: 'Biên độ dao động càng lớn thì âm càng to; mức cường độ âm đo bằng dB.', en: 'The bigger the amplitude, the louder the sound; sound intensity level is measured in dB.' },
          { vi: 'Tần số (số dao động mỗi giây, Hz) càng lớn thì âm càng cao (bổng); người nghe được khoảng 20 Hz đến 20 000 Hz.', en: 'The higher the frequency (vibrations per second, Hz), the higher the pitch; people hear about 20 Hz to 20,000 Hz.' }
        ],
        links: [
          { lesson: 'p7-speed', note: { vi: 'Đã biết tốc độ của âm và quãng đường, con tính được thời gian âm đi bằng đúng cách tính tốc độ = quãng đường / thời gian.', en: 'Knowing the speed of sound and the distance, you can work out the travel time with the same idea: speed = distance / time.' } },
          { lesson: 'p7-reflection', note: { vi: 'Âm và ánh sáng đều có thể bị hắt lại khi gặp vật cản; nhưng ánh sáng đi được qua chân không, âm thì không.', en: 'Sound and light can both bounce off obstacles; but light crosses a vacuum and sound does not.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-wind', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hoa giải thích: "Loa phát nhạc là vì nó đẩy không khí bay thẳng tới tai mình." Cách giải thích này sai ở đâu?', en: 'Hoa explains: "A speaker plays music by pushing air straight over to my ear." What is wrong with this?' },
            options: [
              { text: { vi: 'Không khí không bay tới tai, mỗi lớp chỉ lắc tại chỗ rồi chuyền dao động đi', en: 'The air does not fly to the ear; each layer only shakes in place and passes the vibration on' }, correct: true, feedback: { vi: 'Đúng như hạt đỏ: lắc quanh vạch đứt mãi mà không rời đi, trong khi tai vẫn nghe thấy.', en: 'Just like the red particle: it kept shaking around its dashed mark without leaving, while the ear still heard the sound.' } },
              { text: { vi: 'Không sai: âm thanh thực chất là một luồng gió nhỏ từ loa thổi tới tai mình', en: 'Nothing is wrong: sound is really a small stream of wind from the speaker to your ear' }, feedback: { vi: 'Gió là không khí chảy theo một hướng. Nếu âm là gió thì mở nhạc lâu sẽ có gió thổi đều từ loa ra, và gió ngược chiều sẽ làm ta không nghe được gì. Thực tế không như vậy.', en: 'Wind is air flowing one way. If sound were wind, long music would mean a steady breeze from the speaker, and a headwind would stop you hearing anything. That is not what happens.' } },
              { text: { vi: 'Sai vì loa không hề tác động gì lên không khí, mà chỉ phát ra tiếng riêng của nó', en: 'Wrong because the speaker does nothing to the air, it just makes a sound of its own' }, feedback: { vi: 'Loa có tác động lên không khí: màng loa dao động, ép và giãn lớp không khí sát nó. Chỉ là không khí không bị đẩy bay đi.', en: 'The speaker does act on the air: its membrane vibrates, squeezing and stretching the layer next to it. It just does not blow that air away.' } }
            ],
            explain: { vi: 'Sóng âm là dao động được chuyền qua môi trường. Vật chất của môi trường ở lại, dao động và năng lượng đi tiếp.', en: 'A sound wave is a vibration handed through a medium. The material stays; the vibration and energy move on.' } },

          { id: 'p-louder-faster', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Ở sân trường, con đứng cách loa phát thanh 170 m. Coi tốc độ âm trong không khí khoảng 340 m/s. Nếu thầy vặn loa to gấp đôi thì âm tới tai con sớm hơn hay muộn hơn so với lúc trước?', en: 'In the schoolyard you stand 170 m from the loudspeaker. Take the speed of sound in air as about 340 m/s. If the teacher turns it up to twice as loud, does the sound reach you sooner or later than before?' },
            options: [
              { text: { vi: 'Vẫn mất khoảng nửa giây như cũ; chỉ to hơn thôi', en: 'Still about half a second, as before; it is only louder' }, correct: true, feedback: { vi: '170 m chia cho khoảng 340 m/s là khoảng 0,5 giây, dù to hay nhỏ. Tăng âm lượng chỉ làm biên độ lớn hơn.', en: '170 m divided by about 340 m/s is about 0.5 s, loud or quiet. Turning it up only makes the amplitude bigger.' } },
              { text: { vi: 'Sớm hơn, vì âm to có nhiều năng lượng nên đi nhanh hơn', en: 'Sooner, because a loud sound has more energy so it goes faster' }, feedback: { vi: 'Âm to mang nhiều năng lượng hơn thật, nhưng năng lượng đó làm các lớp không khí lắc mạnh hơn chứ không chuyền nhau nhanh hơn. Trong thí nghiệm, đổi biên độ không làm âm tới tai sớm hơn.', en: 'A loud sound does carry more energy, but it makes the air layers swing harder, not pass the vibration on faster. In the lab, changing the amplitude did not make the sound arrive sooner.' } },
              { text: { vi: 'Muộn hơn, vì âm to nặng hơn', en: 'Later, because a loud sound is heavier' }, feedback: { vi: 'Âm không phải vật có cân nặng. Thứ truyền đi là dao động, và tốc độ của nó do không khí quyết định.', en: 'Sound is not an object with weight. What travels is a vibration, and the air sets its speed.' } }
            ],
            explain: { vi: 'Tốc độ âm phụ thuộc vào môi trường, không phụ thuộc vào âm to hay nhỏ, trầm hay bổng.', en: 'The speed of sound depends on the medium, not on whether the sound is loud or quiet, low or high.' } },

          { id: 'p-graphs', type: 'mcq', kind: 'explain',
            figure: { svg: figTwo, alt: { vi: 'Hai đồ thị dao động cùng thang đo: A biên độ nhỏ, rất nhiều dao động; B biên độ lớn, ít dao động.', en: 'Two vibration graphs on the same scale: A has a small amplitude and many vibrations; B has a large amplitude and few vibrations.' } },
            prompt: { vi: 'Hai đồ thị dao động của hai âm, vẽ cùng thang đo và cùng khoảng thời gian. Nhận xét nào đúng?', en: 'Vibration graphs of two sounds, same scale and same stretch of time. Which statement is right?' },
            options: [
              { text: { vi: 'A bổng hơn nhưng nhỏ hơn; B trầm hơn nhưng to hơn', en: 'A is higher but quieter; B is lower but louder' }, correct: true, feedback: { vi: 'A có nhiều dao động hơn trong cùng thời gian: tần số lớn, âm bổng. B lệch xa hơn: biên độ lớn, âm to.', en: 'A has more vibrations in the same time: higher frequency, higher pitch. B swings further: bigger amplitude, louder.' } },
              { text: { vi: 'B bổng hơn, vì đồ thị B vẽ lệch cao hơn đồ thị A trên hình', en: 'B is higher-pitched, because graph B reaches higher up the picture than graph A' }, feedback: { vi: 'Đây là nhầm "cao" của hình vẽ với "cao" của âm. Đồ thị lệch xa hơn nghĩa là biên độ lớn, tức âm to hơn, không phải bổng hơn.', en: 'This mixes up "high" on the drawing with high pitch. A graph that swings further means a bigger amplitude, so a louder sound, not a higher one.' } },
              { text: { vi: 'A to hơn, vì A có nhiều đỉnh hơn trong cùng khoảng thời gian', en: 'A is louder, because it has more peaks in the same stretch of time' }, feedback: { vi: 'Số đỉnh trong cùng thời gian cho biết tần số (độ cao), không cho biết độ to. Độ to xem ở chỗ đồ thị lệch xa tới đâu.', en: 'The number of peaks in the same time gives the frequency (pitch), not the loudness. For loudness, look at how far the graph swings.' } }
            ],
            explain: { vi: 'Đọc đồ thị dao động: lệch xa hay gần cho biết to hay nhỏ; dày hay thưa cho biết bổng hay trầm. (Ở đây ta chỉ xét độ to theo biên độ.)', en: 'Reading a vibration graph: how far it swings tells loud or quiet; how crowded it is tells high or low. (Here we judge loudness by amplitude only.)' } },

          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: { vi: 'Mỗi việc sau chủ yếu làm thay đổi độ to hay độ cao của âm?', en: 'Does each action mainly change the loudness or the pitch of the sound?' },
            buckets: [ { id: 'loud', label: { vi: 'Đổi độ to (biên độ)', en: 'Changes loudness (amplitude)' } }, { id: 'pitch', label: { vi: 'Đổi độ cao (tần số)', en: 'Changes pitch (frequency)' } } ],
            items: [
              { text: { vi: 'Gảy cùng một dây đàn mạnh tay hơn', en: 'Plucking the same string harder' }, bucket: 'loud', feedback: { vi: 'Gảy mạnh làm dây lệch xa hơn: biên độ lớn, âm to hơn. Nốt nhạc vẫn thế.', en: 'Plucking harder makes the string swing further: bigger amplitude, louder. The note stays the same.' } },
              { text: { vi: 'Lên dây đàn căng hơn', en: 'Tightening a guitar string' }, bucket: 'pitch', feedback: { vi: 'Dây căng hơn dao động nhanh hơn: tần số lớn hơn, âm bổng hơn.', en: 'A tighter string vibrates faster: higher frequency, higher pitch.' } },
              { text: { vi: 'Vặn núm âm lượng của tivi', en: 'Turning the TV volume knob' }, bucket: 'loud', feedback: { vi: 'Núm âm lượng làm màng loa lắc rộng hay hẹp: đổi biên độ, giọng người trên tivi không trầm hay bổng đi.', en: 'The volume knob makes the speaker swing wider or narrower: amplitude changes, voices do not get lower or higher.' } },
              { text: { vi: 'Bấm phím đàn piano xa hơn về bên phải', en: 'Pressing a piano key further to the right' }, bucket: 'pitch', feedback: { vi: 'Phím bên phải ứng với dây ngắn, mảnh hơn, dao động nhanh hơn: tần số lớn, âm bổng.', en: 'Keys to the right use shorter, thinner strings that vibrate faster: higher frequency, higher pitch.' } },
              { text: { vi: 'Đổ thêm nước vào chai thuỷ tinh rồi gõ vào thân chai', en: 'Adding water to a glass bottle and tapping its side' }, bucket: 'pitch', feedback: { vi: 'Nhiều nước hơn thì chai (cùng nước) dao động chậm hơn, nên tiếng gõ trầm hơn. (Thổi ngang miệng chai thì ngược lại: nước nhiều, cột khí ngắn, âm bổng hơn.)', en: 'More water makes the bottle (with its water) vibrate more slowly, so the tap sounds lower. (Blowing across the mouth is the opposite: more water, shorter air column, higher note.)' } },
              { text: { vi: 'Đứng xa loa hơn', en: 'Standing further from the speaker' }, bucket: 'loud', feedback: { vi: 'Đi xa, dao động bị dàn ra và yếu dần nên con nghe nhỏ hơn. Bài hát không bị trầm đi.', en: 'Further away, the vibration spreads out and weakens, so it sounds quieter. The song does not get lower.' } }
            ],
            explain: { vi: 'Mạnh hay nhẹ (biên độ) quyết định độ to; nhanh hay chậm (tần số) quyết định độ cao.', en: 'How big the vibration is (amplitude) sets the loudness; how fast it is (frequency) sets the pitch.' } },

          { id: 'p-bell', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một chuông điện đang reo trong bình thuỷ tinh kín. Người ta dùng bơm hút dần không khí ra. Con sẽ nghe và thấy gì?', en: 'An electric bell rings inside a sealed glass jar. The air is slowly pumped out. What will you hear and see?' },
            options: [
              { text: { vi: 'Tiếng chuông nhỏ dần gần như mất, dù búa vẫn gõ liên tục', en: 'The ringing fades almost away, though the hammer keeps striking' }, correct: true, feedback: { vi: 'Chuông vẫn dao động, nhưng không khí loãng dần nên dao động truyền ra yếu dần; chút âm còn lại có thể theo dây treo và đế chuông truyền ra. Ánh sáng vẫn đi qua được nên con vẫn thấy búa gõ.', en: 'The bell still vibrates, but the thinning air passes on less and less of it; the little sound left can travel out through the suspension thread and the bell\'s base. Light still gets through, so you still see the hammer.' } },
              { text: { vi: 'Tiếng chuông to như cũ, vì thuỷ tinh truyền âm tốt', en: 'The ringing stays just as loud, because glass carries sound well' }, feedback: { vi: 'Thuỷ tinh truyền âm thật, nhưng dao động phải đi từ chuông qua không khí trong bình rồi mới tới thuỷ tinh. Hút không khí là cắt mất đoạn đường đó.', en: 'Glass does carry sound, but the vibration must first go from the bell through the air in the jar to reach the glass. Pumping out the air cuts that link.' } },
              { text: { vi: 'Chuông ngừng gõ hẳn, vì không có không khí thì chuông không chạy được nữa', en: 'The bell stops striking altogether, because a bell cannot work without air any more' }, feedback: { vi: 'Chuông điện chạy bằng điện, không cần không khí. Trong thí nghiệm, màng loa vẫn rung khi đã hút hết không khí; chỉ có tai là không nghe.', en: 'An electric bell runs on electricity, not air. In the lab the membrane kept vibrating after the air was gone; only the ear heard nothing.' } }
            ],
            explain: { vi: 'Âm cần môi trường (rắn, lỏng hoặc khí) để truyền. Chân không không truyền được âm.', en: 'Sound needs a medium (solid, liquid or gas) to travel. A vacuum cannot carry sound.' } },

          { id: 'p-freq', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một dây đàn thực hiện 1 320 dao động trong 3 giây. Tần số của nó là bao nhiêu hertz?', en: 'A guitar string makes 1,320 vibrations in 3 seconds. What is its frequency in hertz?' },
            answer: 440, tolerance: 0, unit: { vi: 'Hz', en: 'Hz' },
            commonErrors: [
              { value: 1320, feedback: { vi: '1 320 là số dao động trong 3 giây. Tần số hỏi số dao động trong MỘT giây.', en: '1,320 is the count over 3 seconds. Frequency asks for the count in ONE second.' } },
              { value: 3960, feedback: { vi: 'Con đã nhân với 3. Trong 1 giây, dây chỉ thực hiện một phần ba số dao động đó.', en: 'You multiplied by 3. In 1 second the string makes only a third of those vibrations.' } }
            ],
            wrongFeedback: { vi: 'Tần số là số dao động trong 1 giây. Trong 3 giây có 1 320 dao động, vậy 1 giây có bao nhiêu?', en: 'Frequency is vibrations per second. 1,320 vibrations in 3 seconds: how many in 1 second?' },
            explain: { vi: '1 320 : 3 = 440 dao động mỗi giây, tức 440 Hz. Đây cũng là nốt La dùng để lên dây đàn.', en: '1,320 / 3 = 440 vibrations per second, that is 440 Hz. This is also the note A that musicians tune to.' } },

          { id: 'p-media', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp theo tốc độ truyền âm, từ CHẬM NHẤT đến NHANH NHẤT:', en: 'Put these in order of the speed of sound, from SLOWEST to FASTEST:' },
            items: [
              { text: { vi: 'Không khí', en: 'Air' } },
              { text: { vi: 'Nước', en: 'Water' } },
              { text: { vi: 'Thép', en: 'Steel' } }
            ],
            wrongFeedback: { vi: 'Nhớ hình biểu đồ thanh: chất khí chậm nhất, chất lỏng nhanh hơn, chất rắn cứng như thép nhanh nhất.', en: 'Remember the bar chart: gas is slowest, liquid faster, a stiff solid like steel fastest.' },
            explain: { vi: 'Không khí khoảng 340 m/s, nước khoảng 1 500 m/s, thép hơn 5 000 m/s.', en: 'Air about 340 m/s, water about 1,500 m/s, steel over 5,000 m/s.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Âm thanh có mặt ở khắp nơi quanh con: tiếng sấm, tai nghe, cái bàn học. Hãy dùng những gì con vừa hiểu để giải thích chúng.', en: 'Sound is all around you: thunder, earphones, your desk. Use what you just understood to explain them.' },
        questions: [
          { id: 'a-thunder', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Con thấy tia chớp, đếm được 3 giây thì nghe tiếng sấm. Ánh sáng tới gần như ngay lập tức. Chỗ tia chớp cách con khoảng bao nhiêu mét? (Âm trong không khí đi khoảng 340 m/s.)', en: 'You see lightning and count 3 seconds before you hear the thunder. The light arrives almost instantly. About how many metres away is the lightning? (Sound travels about 340 m/s in air.)' },
            answer: 1020, tolerance: 30, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 340, feedback: { vi: '340 m là quãng đường âm đi trong 1 giây. Tiếng sấm đã đi 3 giây.', en: '340 m is how far sound goes in 1 second. The thunder travelled for 3 seconds.' } },
              { value: 113, feedback: { vi: 'Con đã chia. Âm đi càng lâu thì càng xa, nên phải nhân: 340 m mỗi giây, trong 3 giây.', en: 'You divided. The longer sound travels, the further it goes, so multiply: 340 m each second, for 3 seconds.' } }
            ],
            wrongFeedback: { vi: 'Mỗi giây âm đi khoảng 340 m. Sau 3 giây nó đi được bao xa?', en: 'Each second sound covers about 340 m. How far after 3 seconds?' },
            explain: { vi: '340 m/s × 3 s ≈ 1 020 m, khoảng 1 km. Mẹo nhanh: cứ 3 giây là khoảng 1 km.', en: '340 m/s × 3 s ≈ 1,020 m, about 1 km. Quick rule: every 3 seconds is roughly 1 km.' } },

          { id: 'a-desk', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con áp tai xuống một đầu bàn học, bạn gõ thật nhẹ bằng đầu bút vào đầu bàn bên kia. Con nghe tiếng gõ rõ hơn hẳn so với khi ngẩng đầu lên. Vì sao?', en: 'You press your ear to one end of your desk while a friend taps very gently with a pen at the other end. You hear it far more clearly than with your head raised. Why?' },
            options: [
              { text: { vi: 'Dao động truyền qua gỗ tốt hơn và ít bị toả ra hơn so với qua không khí', en: 'The vibration travels through wood better and spreads out less than through air' }, correct: true, feedback: { vi: 'Gỗ là môi trường truyền âm tốt. Dao động đi dọc theo mặt bàn tới thẳng tai con thay vì toả ra khắp phòng.', en: 'Wood carries sound well. The vibration runs along the desk straight to your ear instead of spreading round the room.' } },
              { text: { vi: 'Vì gỗ làm âm to lên nên tai nghe rõ hơn, dù âm vẫn đi qua không khí tới tai', en: 'Because wood makes the sound louder, so the ear hears better, though the sound still reaches it through the air' }, feedback: { vi: 'Gỗ không tự làm âm to lên. Thứ thay đổi là đường đi của dao động: qua gỗ thay vì qua không khí.', en: 'Wood does not make the sound louder by itself. What changes is the path of the vibration: through wood instead of through air.' } },
              { text: { vi: 'Vì chất rắn không truyền âm, nên bàn gỗ chặn bớt tiếng ồn khác trong phòng', en: 'Because solids do not carry sound, so the wooden desk blocks other noise in the room' }, feedback: { vi: 'Ngược lại: chất rắn truyền âm, thường còn nhanh hơn không khí. Chính vì gỗ truyền âm nên con mới nghe rõ tiếng gõ.', en: 'The opposite: solids do carry sound, usually faster than air. It is because wood carries sound that you hear the tap so clearly.' } }
            ],
            explain: { vi: 'Âm truyền được qua chất rắn, lỏng, khí. Ở chất rắn như gỗ, kim loại, âm thường đi nhanh hơn và ít yếu đi hơn.', en: 'Sound travels through solids, liquids and gases. In solids such as wood and metal it is usually faster and weakens less.' } },

          { id: 'a-ears', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bạn của con thích đeo tai nghe vặn thật to suốt nhiều giờ. Lời khuyên nào đúng nhất về mặt khoa học?', en: 'Your friend likes wearing earphones turned up very loud for hours. Which advice is most scientifically right?' },
            options: [
              { text: { vi: 'Nên vặn nhỏ lại và nghỉ giữa chừng: âm quá to lâu ngày làm hỏng tai trong, không hồi phục', en: 'Turn it down and take breaks: very loud sound, over time, damages the inner ear for good' }, correct: true, feedback: { vi: 'Biên độ lớn đẩy màng nhĩ và các tế bào cảm nhận âm trong tai rất mạnh. Các tế bào này hỏng thì không mọc lại.', en: 'A big amplitude pushes the eardrum and the sound-sensing cells inside the ear very hard. Once those cells are damaged they do not grow back.' } },
              { text: { vi: 'Không sao, vì tai tự hồi phục hoàn toàn sau mỗi đêm ngủ, dù đã nghe to nhiều giờ', en: 'It is fine, because the ear fully recovers after every night of sleep, however many loud hours' }, feedback: { vi: 'Tai mệt thì có thể phục hồi, nhưng các tế bào cảm nhận âm trong tai khi đã hỏng thì không mọc lại, và nghe quá to nhiều lần sẽ cộng dồn. Âm là dao động mang năng lượng, đủ lớn thì làm vỡ cả kính.', en: 'A tired ear can recover, but sound-sensing cells that are damaged do not grow back, and many loud sessions add up. Sound is a vibration carrying energy; enough of it can even break glass.' } },
              { text: { vi: 'Chỉ cần chọn bài hát có tiếng trầm hơn thì an toàn, vì âm trầm không làm hại tai dù vặn to', en: 'Just choose songs with lower pitch, because low sounds do not harm the ear even when loud' }, feedback: { vi: 'Đây là nhầm độ cao với độ to. Thứ làm hại tai là âm quá to (biên độ lớn) kéo dài, dù trầm hay bổng.', en: 'This confuses pitch with loudness. What harms hearing is sound that is too loud (big amplitude) for too long, low or high.' } }
            ],
            explain: { vi: 'Độ to (biên độ) và thời gian nghe quyết định nguy cơ hại tai. Vặn nhỏ và cho tai nghỉ.', en: 'Loudness (amplitude) and listening time decide the risk to hearing. Turn it down and let your ears rest.' } },

          { id: 'a-whistle', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Có loại còi huấn luyện chó phát âm khoảng 25 000 Hz: thổi thì chó vểnh tai chạy tới, còn người đứng cạnh không nghe thấy gì. Giải thích nào đúng?', en: 'Some dog-training whistles make a sound of about 25,000 Hz: blow one and the dog pricks up its ears and runs over, while the person next to it hears nothing. Which explanation is right?' },
            options: [
              { text: { vi: 'Còi phát siêu âm, trên 20 000 Hz: tai người không nghe được còn tai chó thì nghe được', en: 'The whistle makes ultrasound, above 20,000 Hz: human ears cannot hear it but dog ears can' }, correct: true, feedback: { vi: 'Mỗi loài nghe được một khoảng tần số riêng. Chó nghe được những âm bổng hơn mức cao nhất mà người nghe được.', en: 'Each animal hears its own range of frequencies. Dogs hear sounds higher than the highest a person can.' } },
              { text: { vi: 'Còi phát âm rất nhỏ nên người không nghe thấy, chỉ tai thính như tai chó mới nghe được', en: 'The whistle is very quiet so people cannot hear it; only sharp ears like a dog\'s can' }, feedback: { vi: 'Nếu chỉ là âm nhỏ thì người ghé sát tai vào còi sẽ nghe thấy. Người không nghe được vì tần số nằm ngoài khoảng tai người cảm nhận, không phải vì nhỏ.', en: 'If it were only quiet, a person putting an ear close would hear it. People miss it because the frequency is outside the human range, not because it is quiet.' } },
              { text: { vi: 'Âm của còi đi nhanh hơn âm thường nên tới tai chó trước khi người kịp nghe thấy', en: 'The whistle\'s sound goes faster than normal sound, so it reaches the dog before a person can hear it' }, feedback: { vi: 'Mọi âm trong không khí đều đi với cùng tốc độ. Hơn nữa, tới trước hay sau thì người vẫn phải nghe được nếu tai người cảm nhận được tần số đó.', en: 'All sounds in air go at the same speed. And early or late, a person would still hear it if human ears could sense that frequency.' } }
            ],
            explain: { vi: 'Người nghe được khoảng 20 Hz đến 20 000 Hz. Âm trên 20 000 Hz là siêu âm, dưới 20 Hz là hạ âm.', en: 'People hear about 20 Hz to 20,000 Hz. Above 20,000 Hz is ultrasound; below 20 Hz is infrasound.' } }
        ],
        mission: { vi: 'Căng vài sợi dây thun quanh một hộp nhựa hoặc hộp giấy rỗng (không nắp) để làm "đàn". (1) Gảy nhẹ rồi gảy mạnh một sợi: cái gì thay đổi? (2) Kéo căng thêm sợi đó rồi gảy: cái gì thay đổi? (3) Đặt vài hạt gạo lên mặt đáy kín của hộp (không phải miệng hộp hở) và gảy: con thấy gì chứng tỏ hộp đang dao động?', en: 'Stretch a few rubber bands around an empty plastic or cardboard box (no lid) to make a "guitar". (1) Pluck one band gently, then hard: what changes? (2) Stretch that band tighter and pluck again: what changes? (3) Put a few grains of rice on the closed bottom of the box (not the open mouth) and pluck: what shows you the box is vibrating?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'source', front: { vi: 'Mọi nguồn âm có điểm gì chung? Cho một cách tự kiểm chứng.', en: 'What do all sound sources have in common? Give a way to check it yourself.' },
            back: { vi: 'Chúng đều đang dao động. Đặt tay lên cổ khi nói, hoặc rắc vài hạt gạo lên mặt trống rồi gõ.', en: 'They are all vibrating. Touch your throat while talking, or put rice grains on a drum and hit it.' } },
          { id: 'what-travels', front: { vi: 'Khi âm truyền từ loa tới tai, không khí có bay tới tai không? Vậy cái gì đi tới?', en: 'When sound goes from a speaker to your ear, does the air fly to your ear? So what travels?' },
            back: { vi: 'Không. Mỗi lớp không khí chỉ dao động tại chỗ; thứ đi tới tai là dao động (và năng lượng) được chuyền qua các lớp.', en: 'No. Each layer of air only vibrates in place; what reaches the ear is the vibration (and energy) handed from layer to layer.' },
            figure: { svg: figWave, alt: { vi: 'Sóng âm: vùng nén, vùng dãn lan đi, mỗi lớp chỉ lắc tại chỗ.', en: 'Sound wave: compressions and rarefactions travel; each layer only shakes in place.' } } },
          { id: 'vacuum', front: { vi: 'Vì sao trong chân không không nghe được âm, nhưng vẫn nhìn thấy ánh sáng?', en: 'Why can sound not be heard in a vacuum, though light can still be seen?' },
            back: { vi: 'Âm cần các hạt của môi trường để chuyền dao động; chân không không có hạt nào. Ánh sáng thì truyền được qua chân không.', en: 'Sound needs the particles of a medium to pass the vibration on; a vacuum has none. Light can cross a vacuum.' } },
          { id: 'media', front: { vi: 'Âm đi nhanh nhất trong chất rắn, lỏng hay khí? Trong không khí khoảng bao nhiêu?', en: 'Is sound usually fastest in solids, liquids or gases? About how fast in air?' },
            back: { vi: 'Nói chung nhanh nhất trong chất rắn, rồi lỏng, chậm nhất là khí. Trong không khí khoảng 340 m/s.', en: 'Usually fastest in solids, then liquids, slowest in gases. In air about 340 m/s.' } },
          { id: 'loudness', front: { vi: 'Âm to hay nhỏ do đâu? Đơn vị đo độ to là gì?', en: 'What makes a sound loud or quiet? What unit measures loudness?' },
            back: { vi: 'Do biên độ dao động: biên độ càng lớn, âm càng to. Mức cường độ âm đo bằng đêxiben (dB).', en: 'The amplitude: the bigger it is, the louder the sound. Sound intensity level is measured in decibels (dB).' } },
          { id: 'pitch', front: { vi: 'Tần số là gì? Tần số lớn thì âm thế nào?', en: 'What is frequency? What does a higher frequency sound like?' },
            back: { vi: 'Số dao động trong 1 giây, đo bằng hertz (Hz). Tần số càng lớn thì âm càng cao (bổng).', en: 'The number of vibrations per second, in hertz (Hz). The higher the frequency, the higher the pitch.' } },
          { id: 'high-not-loud', front: { vi: 'Đúng hay sai: "Âm to hơn thì cũng cao hơn và đi nhanh hơn." Giải thích.', en: 'True or false: "A louder sound is also higher and faster." Explain.' },
            back: { vi: 'Sai. To là biên độ, cao là tần số: hai thứ khác nhau. Và trong cùng môi trường, mọi âm đi cùng tốc độ.', en: 'False. Loud is amplitude, high is frequency: two different things. And in the same medium, all sounds travel at the same speed.' } },
          { id: 'hearing', front: { vi: 'Tai người nghe được khoảng tần số nào? Hạ âm và siêu âm là gì? Cho một ví dụ.', en: 'What range of frequencies do people hear? What are infrasound and ultrasound? Give an example.' },
            back: { vi: 'Khoảng 20 Hz đến 20 000 Hz. Dưới 20 Hz là hạ âm (voi), trên 20 000 Hz là siêu âm (dơi, máy siêu âm).', en: 'About 20 Hz to 20,000 Hz. Below 20 Hz is infrasound (elephants); above 20,000 Hz is ultrasound (bats, medical scans).' } },
          { id: 'thunder', front: { vi: 'Thấy chớp, 6 giây sau mới nghe sấm. Cơn dông cách khoảng bao xa? Vì sao lại có khoảng trễ?', en: 'You see lightning and hear thunder 6 seconds later. About how far is the storm? Why the delay?' },
            back: { vi: 'Khoảng 340 × 6 ≈ 2 000 m, tức 2 km. Ánh sáng tới gần như tức thì, còn âm chỉ đi khoảng 340 m mỗi giây.', en: 'About 340 × 6 ≈ 2,000 m, so 2 km. Light arrives almost instantly; sound only covers about 340 m per second.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

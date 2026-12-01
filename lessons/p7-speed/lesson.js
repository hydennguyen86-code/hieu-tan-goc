/* [Opus-A] p7-speed - Tốc độ chuyển động / Speed (KHTN 7, Bài 8-10).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Level: "tốc độ" (speed) only - no velocity, no direction. One-way motion; the graph shows distance travelled, which cannot go down.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', PURPLE = '#7c3aed', RED = '#dc2626';

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function line(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function stopwatch(cx, cy, label) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="22" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="' + (cx - 5) + '" y="' + (cy - 31) + '" width="10" height="7" fill="' + INK + '"/>' +
      line(cx, cy, cx, cy - 13, INK, 3) + line(cx, cy, cx + 9, cy + 5, INK, 3) +
      '<text x="' + (cx + 32) + '" y="' + (cy + 7) + '" font-size="20" font-weight="800" fill="' + INK + '">' + label + '</text>';
  }

  /* A distance-time graph as an SVG string. o = { w, h, tMax, sMax, tStep, sStep, lines: [{pts:[[t,s]], color, dash, label:{vi,en,t,s}}], notes: [] } */
  function graph(o) {
    var X0 = 76, X1 = o.w - 24, Y0 = o.h - 56, Y1 = 30, out = '';
    function gx(t) { return (X0 + (X1 - X0) * t / o.tMax).toFixed(1); }
    function gy(s) { return (Y0 - (Y0 - Y1) * s / o.sMax).toFixed(1); }
    out += '<rect x="' + X0 + '" y="' + Y1 + '" width="' + (X1 - X0) + '" height="' + (Y0 - Y1) + '" fill="#fff" stroke="#94a3b8" stroke-width="2"/>';
    for (var s = 0; s <= o.sMax; s += o.sStep) out += line(X0, gy(s), X1, gy(s), '#e2e8f0', 1.5) + '<text x="' + (X0 - 8) + '" y="' + (+gy(s) + 5) + '" text-anchor="end" font-size="13" fill="' + MUTED + '">' + s + '</text>';
    for (var t = 0; t <= o.tMax; t += o.tStep) out += line(gx(t), Y0, gx(t), Y1, '#e2e8f0', 1.5) + '<text x="' + gx(t) + '" y="' + (Y0 + 18) + '" text-anchor="middle" font-size="13" fill="' + MUTED + '">' + t + '</text>';
    out += T(X1, Y0 + 40, 'Thời gian (s)', 'Time (s)', { size: 14, weight: 700, fill: INK, anchor: 'end' });
    out += T(X0 + 6, Y1 - 12, 'Quãng đường (m)', 'Distance (m)', { size: 14, weight: 700, fill: INK, anchor: 'start' });
    (o.lines || []).forEach(function (l) {
      out += '<polyline fill="none" stroke="' + l.color + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"' + (l.dash ? ' stroke-dasharray="' + l.dash + '"' : '') +
        ' points="' + l.pts.map(function (p) { return gx(p[0]) + ',' + gy(p[1]); }).join(' ') + '"/>';
      if (l.label) out += T(+gx(l.label.t), +gy(l.label.s), l.label.vi, l.label.en, { size: 15, weight: 800, fill: l.color, anchor: l.label.anchor || 'middle' });
    });
    (o.marks || []).forEach(function (m) { out += line(gx(m.t), Y0, gx(m.t), Y1, m.color || MUTED, 2.5, '6 5'); });
    return '<svg viewBox="0 0 ' + o.w + ' ' + o.h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + o.w + '" height="' + o.h + '" fill="#f8fafc"/>' + out + '</svg>';
  }

  /* Figure 1 (hook): two runners, different distances AND different times */
  var figHook = '<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="290" fill="#f8fafc"/>' +
    '<rect x="30" y="50" width="580" height="60" rx="10" fill="#fde4cf"/><rect x="30" y="180" width="580" height="60" rx="10" fill="#fde4cf"/>' +
    line(40, 50, 40, 110, INK, 3) + line(40, 180, 40, 240, INK, 3) +
    '<circle cx="40" cy="80" r="14" fill="' + BLUE + '"/><rect x="26" y="196" width="28" height="28" rx="5" fill="' + ORANGE + '"/>' +
    '<defs><marker id="sph-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + BLUE + '"/></marker>' +
    '<marker id="sph-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + ORANGE + '"/></marker></defs>' +
    '<line x1="62" y1="80" x2="420" y2="80" stroke="' + BLUE + '" stroke-width="5" marker-end="url(#sph-a)"/>' +
    '<line x1="62" y1="210" x2="300" y2="210" stroke="' + ORANGE + '" stroke-width="5" marker-end="url(#sph-b)"/>' +
    T(240, 30, 'An: 60 m', 'An: 60 m', { size: 17, weight: 800, fill: BLUE }) +
    T(180, 146, 'Bình: 40 m', 'Binh: 40 m', { size: 17, weight: 800, fill: ORANGE }) +
    stopwatch(480, 80, '15 s') + stopwatch(480, 210, '8 s') +
    T(320, 268, 'Hình minh hoạ, không theo tỉ lệ', 'Illustration, not to scale', { size: 13, fill: MUTED }) +
    '</svg>';

  /* Figure 2 (why): reading a distance-time graph - fast, stopped, slow */
  var figRead = graph({ w: 640, h: 330, tMax: 60, sMax: 120, tStep: 10, sStep: 20, lines: [
    { pts: [[0, 0], [20, 80]], color: BLUE },
    { pts: [[20, 80], [35, 80]], color: PURPLE },
    { pts: [[35, 80], [60, 110]], color: GREEN }
  ] }).replace('</svg>',
    T(170, 112, 'Dốc: đi nhanh', 'Steep: fast', { size: 15, weight: 800, fill: BLUE, anchor: 'end' }) +
    T(323, 80, 'Ngang: đứng yên', 'Flat: standing still', { size: 15, weight: 800, fill: PURPLE }) +
    T(530, 140, 'Thoải: đi chậm', 'Gentle: slow', { size: 15, weight: 800, fill: GREEN }) + '</svg>');

  /* Figure 3 (check): higher is not the same as faster */
  var figHigher = graph({ w: 640, h: 330, tMax: 40, sMax: 120, tStep: 5, sStep: 20, marks: [{ t: 25 }], lines: [
    { pts: [[0, 0], [40, 80]], color: BLUE, label: { vi: 'A', en: 'A', t: 37, s: 62 } },
    { pts: [[0, 0], [20, 0], [40, 100]], color: ORANGE, dash: '12 7', label: { vi: 'B', en: 'B', t: 38, s: 104, anchor: 'end' } }
  ] }).replace('</svg>', T(422, 60, 'giây thứ 25', 'second 25', { size: 14, weight: 700, fill: MUTED, anchor: 'start' }) + '</svg>');

  /* Figure 4 (summary): the whole lesson in one picture */
  var figMap = '<svg viewBox="0 0 760 520" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="760" height="520" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none">' +
      '<path d="M380,180 L130,128"/><path d="M380,180 L380,128"/><path d="M380,180 L630,128"/>' +
      '<path d="M380,326 L190,340"/><path d="M380,326 L570,340"/>' +
    '</g>' +
    box(200, 180, 360, 146, '#dbeafe', BLUE) +
    T(380, 212, 'TỐC ĐỘ', 'SPEED', { size: 24, weight: 800, fill: '#1e3a8a' }) +
    T(380, 264, 'quãng đường đi được trong 1 đơn vị thời gian', 'distance covered in one unit of time', { size: 13.5, fill: INK }) +
    T(380, 300, 'v = s : t', 'v = s / t', { size: 17, weight: 800, fill: '#1e3a8a' }) +
    box(10, 26, 240, 102, '#ffffff', MUTED) +
    T(130, 54, 'So cho công bằng', 'Compare fairly', { size: 17, weight: 800, fill: INK }) +
    T(130, 92, 'cùng thời gian hoặc cùng quãng đường', 'same time or same distance', { size: 12.5, fill: INK }) +
    box(260, 26, 240, 102, '#ffffff', MUTED) +
    T(380, 54, 'Đơn vị', 'Units', { size: 17, weight: 800, fill: INK }) +
    T(380, 92, '1 m/s = 3,6 km/h', '1 m/s = 3.6 km/h', { size: 14, weight: 700, fill: INK }) +
    box(510, 26, 240, 102, '#ffffff', MUTED) +
    T(630, 54, 'Trung bình', 'Average', { size: 17, weight: 800, fill: INK }) +
    T(630, 92, 'tổng quãng đường : tổng thời gian', 'total distance / total time', { size: 12.5, fill: INK }) +
    box(20, 340, 340, 160, '#ede9fe', PURPLE) +
    T(190, 366, 'Đồ thị quãng đường – thời gian', 'Distance-time graph', { size: 16, weight: 800, fill: '#4c1d95' }) +
    line(50, 470, 50, 400, INK, 2.5) + line(50, 470, 150, 470, INK, 2.5) +
    '<polyline fill="none" stroke="' + BLUE + '" stroke-width="4" points="50,470 85,420 115,420 150,405"/>' +
    T(255, 412, 'dốc hơn = nhanh hơn', 'steeper = faster', { size: 13.5, fill: INK }) +
    T(255, 446, 'nằm ngang = đứng yên', 'flat = not moving', { size: 13.5, fill: INK }) +
    T(255, 480, 'đi rồi không giảm', 'travelled: never drops', { size: 13.5, fill: INK }) +
    box(400, 340, 340, 160, '#dcfce7', GREEN) +
    T(570, 366, 'Đo tốc độ', 'Measuring speed', { size: 16, weight: 800, fill: '#14532d' }) +
    T(570, 404, 'thước + đồng hồ bấm giây', 'tape measure + stopwatch', { size: 13.5, fill: INK }) +
    T(570, 438, 'cổng quang điện + đồng hồ hiện số', 'light gates + digital timer', { size: 13.5, fill: INK }) +
    T(570, 472, 'thiết bị "bắn tốc độ"', 'speed gun', { size: 13.5, fill: INK }) +
    '</svg>';

  /* Figure 5 (apply): a walk to school */
  var figTrip = graph({ w: 640, h: 330, tMax: 16, sMax: 1200, tStep: 2, sStep: 200, lines: [
    { pts: [[0, 0], [6, 480], [9, 480], [13, 1200]], color: BLUE }
  ] }).replace('Thời gian (s)', 'Thời gian (phút)').replace('Time (s)', 'Time (min)')
    .replace('</svg>', T(178, 175, 'P', 'P', { size: 18, weight: 800, fill: INK }) + T(329, 160, 'Q', 'Q', { size: 18, weight: 800, fill: INK }) + T(500, 110, 'R', 'R', { size: 18, weight: 800, fill: INK }) + '</svg>');

  KL.registerLesson({
    id: 'p7-speed',
    version: 2,
    minutes: 35,
    summary: { vi: 'Bạn chạy xa hơn có chắc là nhanh hơn không? Cách so nhanh chậm cho công bằng, và cách đọc cả một chuyến đi từ một đồ thị.', en: 'Is the runner who goes further really faster? How to compare fairly, and how to read a whole trip from one graph.' },

    terms: [
      { vi: 'tốc độ', en: 'speed' },
      { vi: 'quãng đường', en: 'distance' },
      { vi: 'thời gian', en: 'time' },
      { vi: 'tốc độ trung bình', en: 'average speed' },
      { vi: 'mét trên giây (m/s)', en: 'metres per second (m/s)' },
      { vi: 'ki-lô-mét trên giờ (km/h)', en: 'kilometres per hour (km/h)' },
      { vi: 'đồ thị quãng đường – thời gian', en: 'distance-time graph' },
      { vi: 'độ dốc', en: 'steepness (slope)' },
      { vi: 'đồng hồ bấm giây', en: 'stopwatch' },
      { vi: 'cổng quang điện', en: 'light gate', note: { vi: 'còn gọi là cảm biến quang điện', en: 'also called a photogate' } },
      { vi: 'thiết bị bắn tốc độ', en: 'speed gun' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Đồ thị quãng đường – thời gian', en: 'Distance–time graphs' },
        url: 'https://www.youtube.com/watch?v=eHOB5Vc_MVk' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-11-30',
        title: { vi: 'Đo tốc độ bằng cổng quang điện', en: 'Measuring speed with light gates' },
        url: 'https://www.youtube.com/watch?v=lmwtNbx6R50' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-11-30',
        title: { vi: 'Đồ thị quãng đường – thời gian và tốc độ', en: 'Distance–time graphs and speed' },
        url: 'https://www.youtube.com/watch?v=RM02SnuJ0MY' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Giờ thể dục, cô cho mỗi bạn chạy một đoạn tuỳ thích rồi bấm giờ. An chạy được 60 m hết 15 giây. Bình chạy được 40 m hết 8 giây. Cả lớp tranh cãi xem ai chạy nhanh hơn.', en: 'In PE the teacher lets each pupil run as far as they like and times them. An runs 60 m in 15 seconds. Binh runs 40 m in 8 seconds. The class argues: who ran faster?' },
        figure: { svg: figHook,
          alt: { vi: 'Hai đường chạy: An chạy 60 m hết 15 giây, Bình chạy 40 m hết 8 giây.', en: 'Two lanes: An runs 60 m in 15 seconds, Binh runs 40 m in 8 seconds.' } },
        prompt: { vi: 'Con đoán ai chạy nhanh hơn?', en: 'Who do you think ran faster?' },
        options: [
          { text: { vi: 'An, vì An chạy được quãng đường dài hơn.', en: 'An, because An covered a longer distance.' } },
          { text: { vi: 'Bình.', en: 'Binh.' } },
          { text: { vi: 'Không so được, vì cả quãng đường lẫn thời gian đều khác nhau.', en: 'You cannot tell, because both the distance and the time are different.' } }
        ],
        answer: 1,
        reveal: { vi: 'Bình chạy nhanh hơn, vì tốc độ trung bình của Bình lớn hơn. Ta xem mỗi bạn đi được bao nhiêu mét trong **một giây**. An chạy 60 m : 15 s = 4 m mỗi giây, còn Bình chạy 40 m : 8 s = 5 m mỗi giây. Chạy xa hơn chưa chắc là nhanh hơn, vì An cũng chạy lâu hơn. Hai bạn vẫn so được, chỉ cần đưa về cùng một khoảng thời gian.', en: 'Binh had the higher average speed. Look at how many metres each covers in **one second**: An 60 m / 15 s = 4 m each second; Binh 40 m / 8 s = 5 m each second. Going further does not mean going faster, because An also ran for longer. And you can compare them: just bring both to the same amount of time.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Hai bạn A và B chạy trên đường đua dài 120 m. Con chọn tốc độ, lúc xuất phát, và chọn xem bạn ấy có nghỉ giữa đường hay không. Bấm **Chạy!** rồi nhìn **đồ thị quãng đường – thời gian** bên dưới được vẽ dần. Mỗi điểm cho biết đến giây đó, bạn ấy đã đi được bao nhiêu mét.', en: 'Runners A and B race along a 120 m track. You choose each one\'s speed, start time and whether they rest on the way. Press **Run!** and watch the **distance-time graph** below being drawn: each point tells how many metres that runner has covered by that second.' },
        widget: 'p7-speed/race',
        tasks: [
          { id: 'run', auto: true, text: { vi: 'Cho hai bạn chạy với tốc độ khác nhau. Trên đồ thị, đường của bạn nhanh hơn trông khác thế nào?', en: 'Make the two run at different speeds. On the graph, how does the faster runner\'s line look different?' } },
          { id: 'tie', auto: true, text: { vi: 'Cho một bạn xuất phát muộn hơn bạn kia, nhưng hai bạn vẫn về đích **cùng lúc**. (Gợi ý: thử A chạy 10 m/s, xuất phát lúc 0 s.)', en: 'Make one runner start later than the other, yet both finish AT THE SAME TIME. (Hint: try A at 10 m/s starting at 0 s.)' } },
          { id: 'flat', auto: true, text: { vi: 'Bật "Nghỉ 3 s ở mốc 60 m" cho một bạn rồi chạy. Lúc bạn ấy nghỉ, đồ thị trông thế nào?', en: 'Turn on "Rest 3 s at 60 m" for one runner and run. While resting, what does the graph look like?' } },
          { id: 'read', auto: true, text: { vi: 'Bấm "Đố vui", lúc này tốc độ bị giấu đi. Con chỉ nhìn đồ thị và đoán xem ai nhanh hơn.', en: 'Press "Puzzle": the speeds are hidden. Using only the graph, guess who is faster.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trong một cuộc đua, ai về đích trước thì nhanh hơn, vì mọi người chạy **cùng một quãng đường** và xuất phát cùng lúc, nên ta chỉ cần so thời gian. Nhưng ở giờ thể dục, An và Bình chạy quãng đường khác nhau, trong thời gian khác nhau. Làm sao so cho công bằng?', en: 'In a race, whoever finishes first is faster: everyone runs **the same distance** and starts at the same moment, so we only compare times. But in PE, An and Binh ran different distances in different times. How can we compare them fairly?' } },
          { type: 'chain', title: { vi: 'Từ "ai nhanh hơn?" đến tốc độ', en: 'From "who is faster?" to speed' }, items: [
            { vi: 'Cách 1 là cho mọi người đi **cùng một quãng đường**. Ai mất ít thời gian hơn thì nhanh hơn. Đó là cách của một cuộc đua.', en: 'Way 1: everyone covers **the same distance**. Whoever takes less time is faster. That is how a race works.' },
            { vi: 'Cách 2 là cho mọi người đi trong **cùng một khoảng thời gian**. Ai đi được xa hơn thì nhanh hơn.', en: 'Way 2: everyone moves for **the same amount of time**. Whoever gets further is faster.' },
            { vi: 'Khi cả quãng đường lẫn thời gian đều khác, ta tự tạo ra "cùng thời gian". Ta tính xem trung bình mỗi người đi được bao nhiêu mét trong **1 giây**. An chạy 60 m trong 15 giây, chia đều ra thì mỗi giây được 4 m. Bình chạy 40 m trong 8 giây, mỗi giây được 5 m.', en: 'When both the distance and the time differ, we create "the same time" ourselves: work out how many metres each covers on average in **1 second**. An: 60 m shared over 15 seconds is 4 m each second. Binh: 40 m over 8 seconds is 5 m each second.' },
            { vi: 'Con số "quãng đường đi được trong một đơn vị thời gian" ấy gọi là **tốc độ trung bình**. Muốn tính nó, ta lấy tổng quãng đường chia cho tổng thời gian. Viết gọn là **v = s : t** (s là quãng đường, t là thời gian, v là tốc độ trung bình).', en: 'That number, "the distance covered in one unit of time", is called **average speed**. To get it, divide the total distance by the total time. In short: **v = s / t** (s is distance, t is time, v is average speed).' }
          ] },
          { type: 'check', question: { id: 'c-who', type: 'mcq',
            prompt: { vi: 'Xe A đi 100 m trong 5 s. Xe B đi 150 m trong 10 s. Xe nào nhanh hơn?', en: 'Car A covers 100 m in 5 s. Car B covers 150 m in 10 s. Which car is faster?' },
            options: [
              { text: { vi: 'Xe A', en: 'Car A' }, correct: true, feedback: { vi: 'Mỗi giây, xe A đi 100 : 5 = 20 m, xe B chỉ đi 150 : 10 = 15 m. Xe A nhanh hơn dù đi ít mét hơn.', en: 'Each second car A covers 100 / 5 = 20 m and car B only 150 / 10 = 15 m. Car A is faster even though it covers fewer metres.' } },
              { text: { vi: 'Xe B, vì đi được 150 m, xa hơn', en: 'Car B, because it covers 150 m, further' }, feedback: { vi: 'Xe B đi xa hơn nhưng cũng đi lâu gấp đôi. Phải đưa về cùng 1 giây mới so được, và B chỉ đi 15 m mỗi giây.', en: 'Car B goes further but also takes twice as long. Bring both to 1 second before comparing: B manages only 15 m each second.' } },
              { text: { vi: 'Bằng nhau', en: 'Equally fast' }, feedback: { vi: 'Thử chia: 100 : 5 = 20, còn 150 : 10 = 15. Hai số khác nhau nên hai xe không nhanh như nhau.', en: 'Try dividing: 100 / 5 = 20 and 150 / 10 = 15. The numbers differ, so the cars are not equally fast.' } }
            ],
            explain: { vi: 'So nhanh chậm bằng tốc độ, tức là quãng đường trong 1 giây, chứ không bằng riêng quãng đường hay riêng thời gian.', en: 'Compare speeds, the distance in 1 second, not the distance alone or the time alone.' } } },
          { type: 'chain', title: { vi: 'Vì sao 1 m/s = 3,6 km/h?', en: 'Why is 1 m/s = 3.6 km/h?' }, items: [
            { vi: 'Đơn vị của tốc độ ghép từ đơn vị quãng đường và đơn vị thời gian. **m/s** đọc là "mét trên giây", nghĩa là số mét đi được mỗi giây. **km/h** là số ki-lô-mét đi được mỗi giờ.', en: 'A unit of speed joins a unit of distance and a unit of time: **m/s**, "metres per second", is the metres covered each second. **km/h** is the kilometres covered each hour.' },
            { vi: 'Đi 1 m/s nghĩa là mỗi giây đi 1 m. Một giờ có 60 × 60 = 3600 giây, nên trong một giờ đi được 3600 m.', en: 'Going at 1 m/s means 1 m every second. An hour has 60 × 60 = 3600 seconds, so in one hour you cover 3600 m.' },
            { vi: '3600 m = 3,6 km. Vậy 1 m/s = 3,6 km/h. Đổi m/s sang km/h thì **nhân 3,6**; đổi km/h sang m/s thì **chia 3,6**. Ví dụ 36 km/h = 10 m/s.', en: '3600 m = 3.6 km. So 1 m/s = 3.6 km/h. From m/s to km/h, **multiply by 3.6**; from km/h to m/s, **divide by 3.6**. For example 36 km/h = 10 m/s.' }
          ] },
          { type: 'callout', kind: 'tip', text: { vi: 'Khi đổi đơn vị, con tự kiểm tra như sau. Với cùng một tốc độ, số km/h luôn **lớn hơn** số m/s (khoảng 3,6 lần). Nếu đổi từ m/s sang km/h xong mà số km/h lại nhỏ hơn thì con đã chia nhầm thay vì nhân.', en: 'Check yourself when converting: for the same speed the km/h number is always **bigger** than the m/s number (about 3.6 times). If your km/h number came out smaller, you divided instead of multiplying.' } },
          { type: 'text', text: { vi: 'Trong thí nghiệm, khi một bạn nghỉ 3 s thì tốc độ lúc nghỉ là 0, còn lúc chạy vẫn như cũ. Nhưng **tốc độ trung bình** của cả chặng thì nhỏ đi. Tốc độ trung bình bằng tổng quãng đường chia cho tổng thời gian (tính cả lúc nghỉ). Đồng hồ tốc độ trên xe máy thì khác, nó chỉ tốc độ **ở từng thời điểm**.', en: 'In the lab, while a runner rests for 3 s their speed is 0, while running it is unchanged, but the **average speed** for the whole run drops. Average speed = total distance / total time (rests included). A motorbike speedometer is different: it shows the speed **at each moment**.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Tốc độ trung bình là trung bình cộng các tốc độ."** Sai. Giả sử đi 60 m với 6 m/s (mất 10 s), rồi đi 60 m với 2 m/s (mất 30 s). Tổng cộng là 120 m trong 40 s, nên tốc độ trung bình là 3 m/s, chứ không phải (6 + 2) : 2 = 4 m/s. Lí do là con ở đoạn chậm **lâu hơn**, nên đoạn chậm "nặng ký" hơn.', en: '**"Average speed is the mean of the speeds."** Wrong. Go 60 m at 6 m/s (10 s), then 60 m at 2 m/s (30 s): 120 m in 40 s, an average speed of 3 m/s, not (6 + 2) / 2 = 4 m/s. Why: you spend **longer** on the slow part, so it counts for more.' } },
          { type: 'figure', svg: figRead,
            alt: { vi: 'Đồ thị quãng đường – thời gian gồm ba đoạn: đoạn đầu dốc (đi nhanh), đoạn giữa nằm ngang (đứng yên), đoạn cuối thoải (đi chậm).', en: 'Distance-time graph with three parts: a steep first part (fast), a flat middle part (standing still), a gentle last part (slow).' },
            caption: { vi: 'Đọc chuyển động từ hình dạng của đồ thị.', en: 'Reading the motion from the shape of the graph.' } },
          { type: 'chain', title: { vi: 'Đọc đồ thị quãng đường – thời gian', en: 'Reading a distance-time graph' }, items: [
            { vi: 'Trục ngang là thời gian, trục đứng là **quãng đường đã đi được**. Mỗi điểm trả lời câu hỏi "đến giây này, đã đi được bao nhiêu mét?"', en: 'The horizontal axis is time; the vertical axis is **distance travelled so far**. Each point answers: "by this second, how many metres have been covered?"' },
            { vi: 'Đi với tốc độ không đổi thì mỗi giây quãng đường tăng thêm đúng bấy nhiêu mét, nên các điểm nằm trên một **đường thẳng xiên**.', en: 'At a steady speed the distance grows by the same number of metres each second, so the points lie on a **straight sloping line**.' },
            { vi: 'Nhanh hơn thì mỗi giây tăng nhiều mét hơn, nên đường **dốc hơn**. Độ dốc cho biết tốc độ.', en: 'Faster means more metres each second, so the line is **steeper**. The steepness shows the speed.' },
            { vi: 'Đứng yên thì quãng đường không tăng, nên đồ thị **nằm ngang**. Đồ thị này vẽ **quãng đường đã đi**, mà mét đã đi thì không mất đi, nên đồ thị **không đi xuống**. (Nếu đề vẽ "khoảng cách tới nhà" thì đoạn đi về làm đồ thị đi xuống. Đó là một đồ thị khác, nên con nhớ đọc tên trục.)', en: 'Standing still, the distance does not grow, so the graph is **flat**. This graph shows **distance travelled**, and metres already covered are not lost, so it **does not go down**. (If a question plots "distance from home", the trip back makes it go down: that is a different graph, so read the axis label.)' }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đồ thị đi lên là xe đang lên dốc."** Sai. Đồ thị không phải bức vẽ con đường. Xe chạy trên đường bằng phẳng vẫn có đồ thị đi lên, vì quãng đường đã đi cứ tăng. Một ngộ nhận khác là **"đường nằm cao hơn thì nhanh hơn"**. Nằm cao hơn chỉ cho biết đã đi được nhiều hơn (có thể vì xuất phát sớm). Còn nhanh hơn nghĩa là **dốc hơn**.', en: '**"A rising graph means the car is going uphill."** Wrong. The graph is not a drawing of the road. A car on flat ground still has a rising graph, because its distance keeps growing. Another myth: **"the higher line is faster"**. Higher only means more distance so far (perhaps from an earlier start). Faster means **steeper**.' } },
          { type: 'check', question: { id: 'c-higher', type: 'mcq', figure: { svg: figHigher,
              alt: { vi: 'Đồ thị của hai bạn. A xuất phát lúc 0 s, đường thoải. B xuất phát lúc 20 s, đường dốc hơn. Ở giây 25, đường A nằm cao hơn đường B.', en: 'Graph of two runners: A starts at 0 s with a gentle line. B starts at 20 s with a steeper line. At second 25, line A is higher than line B.' } },
            prompt: { vi: 'Nhìn đồ thị, ở giây thứ 25 ai đang chạy nhanh hơn?', en: 'Look at the graph. At second 25, who is running faster?' },
            options: [
              { text: { vi: 'A, vì đường của A đang nằm cao hơn', en: 'A, because A\'s line is higher' }, feedback: { vi: 'A nằm cao hơn vì A đã chạy từ giây 0 nên đi được nhiều mét hơn. Nhưng mỗi giây A chỉ thêm một chút, vì đường của A thoải hơn.', en: 'A is higher because A has been running since second 0 and has covered more metres. But A climbs only a little each second: A\'s line is gentler.' } },
              { text: { vi: 'B, vì đường của B dốc hơn', en: 'B, because B\'s line is steeper' }, correct: true, feedback: { vi: 'Mỗi giây B đi thêm 5 m, còn A chỉ thêm 2 m. Đường dốc hơn là nhanh hơn, dù lúc này B còn ở phía sau.', en: 'Each second B adds 5 m and A only 2 m. The steeper line is faster, even though B is still behind right now.' } },
              { text: { vi: 'Bằng nhau, vì hai đường sau này cắt nhau', en: 'Equal, because the lines cross later' }, feedback: { vi: 'Chỗ hai đường cắt nhau là lúc hai bạn ở cùng một chỗ, không phải lúc hai bạn cùng tốc độ. Tốc độ thì nhìn ở độ dốc.', en: 'Where the lines cross the runners are at the same place, not going at the same speed. Speed is read from the steepness.' } }
            ],
            explain: { vi: 'Trên đồ thị quãng đường – thời gian, độ cao cho biết đã đi bao xa, còn độ dốc cho biết đang đi nhanh hay chậm.', en: 'On a distance-time graph, height tells how far you have gone; steepness tells how fast you are going.' } } },
          { type: 'text', text: { vi: 'Đo tốc độ là đo hai thứ, quãng đường (bằng thước, thước dây) và thời gian. **Đồng hồ bấm giây** dễ dùng nhưng tay người bấm hơi trễ. **Cổng quang điện** nối với đồng hồ hiện số thì tự bắt đầu và dừng đếm khi vật chắn tia sáng ở cổng 1 rồi cổng 2, nên chính xác hơn. Cảnh sát dùng **thiết bị bắn tốc độ**. Máy này phát sóng tới xe, nhận sóng dội lại và tính ra tốc độ ngay lúc đó.', en: 'Measuring speed means measuring two things: distance (ruler, tape) and time. A **stopwatch** is easy but human fingers press a little late. **Light gates** linked to a digital timer start and stop the count by themselves when the object blocks the beam at gate 1 then gate 2, so they are more accurate. Police use a **speed gun**: it sends waves to a vehicle, picks up the echo and works out the speed at that moment.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Trong thí nghiệm, hai bạn đổi từ đứng yên sang chạy đều và dừng lại **ngay tức khắc**. Đó là một mô hình đơn giản hoá. Người thật cần vài giây để tăng tốc và giảm tốc, nên đồ thị thật bị cong ở những chỗ đó. Các tốc độ trong thí nghiệm là số minh hoạ.', en: 'In the lab, the runners switch from standing to steady running and stop **instantly**. That is a simplified model: real people need a few seconds to speed up and slow down, so a real graph curves at those points. The speeds in the lab are illustrative numbers.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: Tốc độ ở giữa (quãng đường trong một đơn vị thời gian, v = s : t), nối tới cách so công bằng, đơn vị m/s và km/h, tốc độ trung bình, đồ thị quãng đường – thời gian và các cách đo tốc độ.', en: 'Diagram: speed in the centre (distance per unit of time, v = s / t), linked to fair comparison, units m/s and km/h, average speed, distance-time graphs and ways of measuring speed.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Muốn so nhanh chậm, phải xét cả quãng đường lẫn thời gian, tức là so trong cùng thời gian hoặc trên cùng quãng đường.', en: 'To compare how fast, look at both distance and time: compare over the same time or the same distance.' },
          { vi: 'Tốc độ là quãng đường đi được trong một đơn vị thời gian, viết là v = s : t.', en: 'Speed is the distance covered in one unit of time: v = s / t.' },
          { vi: '1 m/s = 3,6 km/h vì một giờ có 3600 giây và 3600 m = 3,6 km.', en: '1 m/s = 3.6 km/h because an hour has 3600 seconds and 3600 m = 3.6 km.' },
          { vi: 'Tốc độ trung bình = tổng quãng đường : tổng thời gian, không phải trung bình cộng các tốc độ.', en: 'Average speed = total distance / total time, not the mean of the speeds.' },
          { vi: 'Trên đồ thị quãng đường – thời gian, dốc hơn là nhanh hơn, nằm ngang là đứng yên, và đồ thị quãng đường đã đi thì không đi xuống.', en: 'Distance-time graph: steeper is faster, flat is standing still; a graph of distance travelled does not go down.' }
        ],
        links: [
          { lesson: 'p7-braking', note: { vi: 'Bài sau dùng ngay v = s : t theo chiều ngược lại. Trong 1 giây người lái chưa kịp phanh, xe vẫn đi được quãng đường s = v × t.', en: 'The next lesson uses v = s / t the other way round: in the 1 second before the driver brakes, the car still covers s = v × t.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-fair', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Muốn biết bạn Hoa đạp xe nhanh hơn hay bạn Lan đạp xe nhanh hơn, con cần biết tối thiểu những gì?', en: 'To find out whether Hoa or Lan cycles faster, what do you need to know at the very least?' },
            options: [
              { text: { vi: 'Quãng đường và thời gian của mỗi bạn', en: 'Each girl\'s distance and time' }, correct: true, feedback: { vi: 'Có cả hai thì tính được mỗi bạn đi bao nhiêu mét trong một giây, rồi so.', en: 'With both, you can work out how many metres each covers in one second, then compare.' } },
              { text: { vi: 'Chỉ cần biết bạn nào đã đạp được quãng đường xa hơn', en: 'Only which of them cycled the longer distance' }, feedback: { vi: 'Bạn đi xa hơn có thể chỉ vì đạp lâu hơn. Con nhớ An trong bài mở đầu chạy xa hơn mà vẫn chậm hơn Bình.', en: 'The one who went further may simply have cycled for longer. In the opening story An ran further yet was slower than Binh.' } },
              { text: { vi: 'Chỉ cần biết bạn nào đạp trong thời gian ngắn hơn', en: 'Only which of them cycled for the shorter time' }, feedback: { vi: 'Đạp ít thời gian hơn không có nghĩa là nhanh hơn, nếu bạn đó cũng đi được ít đường hơn.', en: 'Cycling for less time does not mean faster if she also covered less ground.' } },
              { text: { vi: 'Chỉ cần biết xe đạp của bạn nào to hơn và nặng hơn', en: 'Only whose bike is bigger and heavier' }, feedback: { vi: 'Kích thước xe không cho biết xe đi nhanh hay chậm. Tốc độ chỉ tính từ quãng đường và thời gian.', en: 'The size of a bike says nothing about how fast it went. Speed comes only from distance and time.' } }
            ],
            explain: { vi: 'Tốc độ cần đủ hai thông tin: quãng đường và thời gian. Thiếu một trong hai thì chưa so được.', en: 'Speed needs two pieces of information: distance and time. Missing either one, you cannot compare.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh nói: "Hôm qua xe máy của chú tớ đi 90 km, còn tớ đạp xe đi 15 km. Vậy xe máy nhanh gấp 6 lần xe đạp." Lập luận này sai ở đâu?', en: 'Minh says: "Yesterday my uncle\'s motorbike went 90 km and I cycled 15 km. So the motorbike is 6 times faster than the bike." What is wrong with this reasoning?' },
            options: [
              { text: { vi: 'Minh chưa biết hai xe đi trong bao lâu nên chưa so được', en: 'Minh does not know how long each one travelled, so he cannot compare yet' }, correct: true, feedback: { vi: 'Nếu chú đi 90 km trong 3 giờ (30 km/h) còn Minh đi 15 km trong 1 giờ (15 km/h) thì xe máy chỉ nhanh gấp đôi. Thiếu thời gian là thiếu một nửa thông tin.', en: 'If the uncle rode 90 km in 3 hours (30 km/h) and Minh rode 15 km in 1 hour (15 km/h), the motorbike is only twice as fast. Without the times, half the information is missing.' } },
              { text: { vi: 'Không sai: 90 : 15 = 6 nên xe máy nhanh gấp 6 lần xe đạp', en: 'Nothing wrong: 90 / 15 = 6, so the motorbike is 6 times faster than the bike' }, feedback: { vi: 'Phép chia đúng, nhưng nó so quãng đường chứ không so tốc độ. Chỉ khi hai xe đi trong cùng thời gian thì tỉ số quãng đường mới bằng tỉ số tốc độ.', en: 'The division is right, but it compares distances, not speeds. Only if both travelled for the same time would the distance ratio equal the speed ratio.' } },
              { text: { vi: 'Sai vì xe máy chỉ nhanh hơn xe đạp 3 lần, không phải 6 lần', en: 'Wrong because a motorbike is only 3 times faster than a bike, not 6 times' }, feedback: { vi: 'Con số 3 lần cũng là đoán: tốc độ tuỳ từng lúc, từng con đường, và xe máy kẹt xe còn có thể chậm hơn xe đạp.', en: 'The 3 times figure is a guess too: speed depends on the moment and the road, and a motorbike stuck in traffic can even be slower than a bike.' } }
            ],
            explain: { vi: 'Quãng đường lớn hơn chưa chắc là tốc độ lớn hơn. Con luôn nhớ hỏi "trong bao lâu?".', en: 'A bigger distance does not guarantee a bigger speed. Always ask: in how long?' } },

          { id: 'p-convert', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một con báo chạy với tốc độ 15 m/s. Tốc độ này bằng bao nhiêu km/h?', en: 'A leopard runs at 15 m/s. What is this speed in km/h?' },
            answer: 54, tolerance: 0.01, unit: { vi: 'km/h', en: 'km/h' },
            commonErrors: [
              { value: 4.1667, feedback: { vi: 'Con đã chia cho 3,6. Con nhớ là một giờ dài hơn một giây rất nhiều, nên số km/h phải lớn hơn số m/s. Vì vậy phải nhân với 3,6.', en: 'You divided by 3.6. Remember: an hour is much longer than a second, so the km/h number must be bigger. Multiply by 3.6.' } },
              { value: 15, feedback: { vi: 'Đổi đơn vị thì con số phải thay đổi. 15 m/s nghĩa là mỗi giây đi 15 m, còn mỗi giờ thì đi xa hơn nhiều.', en: 'Changing the unit changes the number: 15 m/s is 15 m each second, and much further each hour.' } },
              { value: 54000, feedback: { vi: 'Đó là số mét đi được trong một giờ. Con đổi ra ki-lô-mét thì 54 000 m = 54 km.', en: 'That is the number of metres in one hour. In kilometres: 54 000 m = 54 km.' } }
            ],
            wrongFeedback: { vi: 'Mỗi giây đi 15 m, và một giờ có 3600 giây. Vậy một giờ đi được bao nhiêu mét, tức là bao nhiêu ki-lô-mét?', en: 'Each second 15 m. An hour has 3600 seconds. So how many metres in an hour, and how many kilometres is that?' },
            explain: { vi: '15 m/s × 3,6 = 54 km/h (vì 15 × 3600 = 54 000 m = 54 km mỗi giờ).', en: '15 m/s × 3.6 = 54 km/h (because 15 × 3600 = 54 000 m = 54 km each hour).' } },

          { id: 'p-average', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Bạn Tú đi bộ 600 m đầu hết 5 phút, rồi chạy 600 m tiếp theo hết 3 phút. Tốc độ trung bình trên cả 1200 m là bao nhiêu mét mỗi phút?', en: 'Tu walks the first 600 m in 5 minutes, then runs the next 600 m in 3 minutes. What is the average speed over the whole 1200 m, in metres per minute?' },
            answer: 150, tolerance: 0.01, unit: { vi: 'm/phút', en: 'm/min' },
            commonErrors: [
              { value: 160, feedback: { vi: 'Con đã lấy trung bình cộng (120 + 200) : 2 = 160. Nhưng Tú đi chậm trong 5 phút, lâu hơn đoạn nhanh 3 phút, nên phải lấy tổng quãng đường chia cho tổng thời gian.', en: 'You took the mean (120 + 200) / 2 = 160. But Tu was slow for 5 minutes, longer than the 3 fast minutes, so divide total distance by total time.' } },
              { value: 240, feedback: { vi: 'Phép chia 1200 : 5 = 240 mới dùng thời gian của đoạn đầu. Tổng thời gian là 5 + 3 = 8 phút.', en: '1200 / 5 = 240: you divided by the first part\'s time only. The total time is 5 + 3 = 8 minutes.' } }
            ],
            wrongFeedback: { vi: 'Tổng quãng đường là bao nhiêu, tổng thời gian là bao nhiêu? Tốc độ trung bình là thương của hai số đó.', en: 'What is the total distance? What is the total time? The average speed is one divided by the other.' },
            explain: { vi: '1200 m : 8 phút = 150 m/phút. Thấp hơn 160 vì Tú dành nhiều thời gian hơn cho đoạn đi chậm.', en: '1200 m / 8 min = 150 m/min. Below 160 because Tu spent more time on the slow part.' } },

          { id: 'p-late', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trên đồ thị quãng đường – thời gian, A chạy đều từ giây 0. Nếu B chạy **cùng tốc độ** với A nhưng xuất phát muộn 3 s, đường của B sẽ thế nào so với đường của A?', en: 'On a distance-time graph, A runs steadily from second 0. If B runs at **the same speed** as A but starts 3 s later, how does B\'s line compare with A\'s?' },
            options: [
              { text: { vi: 'Song song với đường A, dịch phải 3 s', en: 'Parallel to A\'s line, shifted 3 s right' }, correct: true, feedback: { vi: 'Cùng tốc độ thì cùng độ dốc. Xuất phát muộn thì đường nằm ngang ở 0 thêm 3 s rồi mới đi lên.', en: 'Same speed means same steepness; a late start means it stays flat at 0 for 3 more seconds before rising.' } },
              { text: { vi: 'Dốc hơn đường của A, vì B phải chạy nhanh lên để đuổi theo', en: 'Steeper than A\'s, because B has to speed up to catch up' }, feedback: { vi: 'Muốn đuổi kịp thì B phải chạy nhanh hơn. Nhưng đề bài nói B chạy cùng tốc độ, nên độ dốc như nhau và B không bao giờ đuổi kịp A.', en: 'To catch up B would need to run faster. But B runs at the same speed, so the steepness is the same and B never catches up.' } },
              { text: { vi: 'Thoải hơn đường của A, vì B xuất phát muộn nên đi chậm hơn', en: 'Gentler than A\'s, because B started late and so moves slower' }, feedback: { vi: 'Xuất phát muộn không làm chậm đi. Khi đã chạy, B đi bao nhiêu mét mỗi giây thì độ dốc như vậy, giống hệt A.', en: 'Starting late does not make you slower. Once running, B covers the same metres each second as A, so the steepness is the same.' } }
            ],
            explain: { vi: 'Độ dốc chỉ phụ thuộc tốc độ. Lúc xuất phát chỉ làm đường dịch sang trái hay sang phải.', en: 'Steepness depends only on speed. The start time only shifts the line left or right.' } },

          { id: 'p-shape', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi đoạn đồ thị quãng đường – thời gian (hoặc tình huống) dưới đây cho biết vật đang làm gì? Con coi các đoạn đồ thị đều vẽ trên cùng một hệ trục, cùng thang đo.', en: 'What does each piece of distance-time graph (or situation) tell you about the motion? The graph pieces are drawn on the same axes with the same scale.' },
            buckets: [
              { id: 'fast', label: { vi: 'Đang đi nhanh', en: 'Moving fast' } },
              { id: 'slow', label: { vi: 'Đang đi chậm', en: 'Moving slowly' } },
              { id: 'still', label: { vi: 'Đứng yên', en: 'Standing still' } },
              { id: 'never', label: { vi: 'Không thể có (với quãng đường đã đi)', en: 'Impossible (for distance travelled)' } }
            ],
            items: [
              { text: { vi: 'Đoạn thẳng rất dốc', en: 'A very steep straight piece' }, bucket: 'fast', feedback: { vi: 'Đoạn rất dốc thì mỗi giây quãng đường tăng nhiều.', en: 'Very steep: the distance grows a lot each second.' } },
              { text: { vi: 'Đoạn thẳng thoai thoải', en: 'A gently sloping straight piece' }, bucket: 'slow', feedback: { vi: 'Đoạn thoải thì mỗi giây quãng đường chỉ tăng một chút.', en: 'Gentle: the distance grows only a little each second.' } },
              { text: { vi: 'Đoạn nằm ngang', en: 'A flat piece' }, bucket: 'still', feedback: { vi: 'Đoạn nằm ngang là lúc thời gian trôi mà quãng đường không tăng.', en: 'Flat: time passes but the distance does not grow.' } },
              { text: { vi: 'Đoạn đi xuống', en: 'A piece going down' }, bucket: 'never', feedback: { vi: 'Đi xuống nghĩa là quãng đường đã đi bị giảm, mà mét đã đi rồi thì không mất đi. (Đồ thị "khoảng cách tới nhà" thì khác, vì đi về làm nó đi xuống.)', en: 'Going down would mean the distance travelled shrinks, but metres already covered are not lost. (A graph of "distance from home" is different: walking back makes it go down.)' } },
              { text: { vi: 'Xe dừng chờ đèn đỏ', en: 'A car waiting at a red light' }, bucket: 'still', feedback: { vi: 'Lúc chờ đèn, xe không đi thêm mét nào, nên đồ thị nằm ngang.', en: 'While waiting, the car covers no extra metres: the graph is flat.' } },
              { text: { vi: 'Đoạn thẳng đứng (thời gian không đổi mà quãng đường tăng)', en: 'A vertical piece (distance grows with no time passing)' }, bucket: 'never', feedback: { vi: 'Đi được một quãng mà không mất chút thời gian nào thì tốc độ lớn vô hạn. Không vật nào làm được.', en: 'Covering distance in no time at all would need infinite speed. Nothing can do that.' } }
            ],
            explain: { vi: 'Dốc nhiều là nhanh, dốc ít là chậm, nằm ngang là đứng yên. Với quãng đường đã đi, đi xuống hay thẳng đứng đều không thể có.', en: 'Steep: fast. Gentle: slow. Flat: still. For distance travelled, going down or vertical is impossible.' } },

          { id: 'p-gate', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khi đo thời gian một viên bi lăn qua đoạn 50 cm, vì sao dùng cổng quang điện thường chính xác hơn bấm đồng hồ bằng tay?', en: 'When timing a marble rolling across 50 cm, why are light gates usually more accurate than a hand stopwatch?' },
            options: [
              { text: { vi: 'Cổng tự đếm đúng lúc bi chắn tia sáng, không chờ tay người bấm', en: 'The gate counts exactly when the marble blocks the beam, with no wait for a finger' }, correct: true, feedback: { vi: 'Tay người bấm trễ khoảng một phần mười giây hoặc hơn, và mỗi lần trễ một khác. Với thời gian ngắn, sai lệch đó rất đáng kể.', en: 'Human fingers press a tenth of a second late or more, differently each time. For short times that error matters a lot.' } },
              { text: { vi: 'Cổng quang điện làm viên bi lăn đều hơn nên số đo ổn định hơn', en: 'Light gates make the marble roll more steadily, so the reading is steadier' }, feedback: { vi: 'Cổng chỉ "nhìn" viên bi đi qua, không đẩy hay giữ nó. Chuyển động của viên bi không đổi.', en: 'The gates only "see" the marble pass; they do not push or hold it. The motion is unchanged.' } },
              { text: { vi: 'Cổng quang điện đo quãng đường bằng tia sáng, còn đồng hồ tay mới đo thời gian', en: 'Light gates measure the distance with a light beam, while only the hand stopwatch measures time' }, feedback: { vi: 'Ngược lại, quãng đường là khoảng cách giữa hai cổng, do con đặt và đo bằng thước. Còn cổng cùng đồng hồ hiện số mới đo thời gian.', en: 'The other way round: the distance is the gap between the gates, set and measured with a ruler; the gates and digital timer measure the time.' } }
            ],
            explain: { vi: 'Đo tốc độ luôn cần quãng đường và thời gian. Dụng cụ càng ít phụ thuộc phản xạ của người thì kết quả càng tin cậy.', en: 'Measuring speed always needs distance and time. The less a tool relies on human reflexes, the more reliable the result.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Tốc độ có mặt khắp nơi ngoài đường, như biển báo, đồng hồ trên xe, hay ứng dụng bản đồ báo "còn 12 phút". Con hãy dùng những gì vừa hiểu để trả lời các câu sau.', en: 'Speed is everywhere on the road: signs, the dial on a vehicle, a map app saying "12 minutes left". Use what you have just understood.' },
        figure: { svg: figTrip,
          alt: { vi: 'Đồ thị quãng đường – thời gian của một bạn đi học: đoạn P đi lên trong 6 phút đầu, đoạn Q nằm ngang từ phút 6 đến phút 9, đoạn R đi lên dốc hơn từ phút 9 đến phút 13.', en: 'Distance-time graph of a trip to school: part P rises during the first 6 minutes, part Q is flat from minute 6 to 9, part R rises more steeply from minute 9 to 13.' },
          caption: { vi: 'Đồ thị chuyến đi học của bạn Vy (số minh hoạ).', en: 'Graph of Vy\'s trip to school (illustrative numbers).' } },
        questions: [
          { id: 'a-trip', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Nhìn đồ thị chuyến đi học của Vy, câu chuyện nào đúng với chuyến đi?', en: 'Look at the graph of Vy\'s trip. Which story fits it?' },
            options: [
              { text: { vi: 'Vy đi bộ, dừng 3 phút, rồi đi nhanh hơn', en: 'Vy walks, stops for 3 minutes, then moves faster' }, correct: true, feedback: { vi: 'Đoạn P đi lên, tức là Vy đang đi. Đoạn Q nằm ngang 3 phút, tức là Vy đứng yên. Đoạn R dốc hơn P, tức là Vy đi nhanh hơn (720 m trong 4 phút, còn P là 480 m trong 6 phút).', en: 'P rises: moving. Q is flat for 3 minutes: standing still. R is steeper than P: faster (720 m in 4 minutes against 480 m in 6 minutes).' } },
              { text: { vi: 'Vy đi lên dốc, đi trên đoạn bằng phẳng, rồi leo một con dốc cao hơn', en: 'Vy walks uphill, then along a flat stretch, then up a steeper hill' }, feedback: { vi: 'Đây là đọc đồ thị như bức vẽ con đường. Đoạn nằm ngang không phải đường bằng, mà là lúc quãng đường không tăng, tức là Vy đứng yên.', en: 'This reads the graph as a picture of the road. The flat part is not flat ground; it is when the distance stops growing: Vy is standing still.' } },
              { text: { vi: 'Vy đi nhanh lúc đầu, rồi đi chậm dần đến trường', en: 'Vy goes fast at first and gradually slows down on the way' }, feedback: { vi: 'Đoạn cuối R còn dốc hơn đoạn đầu P, nên lúc cuối Vy đi nhanh hơn chứ không chậm hơn.', en: 'The last part R is steeper than the first part P, so Vy was faster at the end, not slower.' } }
            ],
            explain: { vi: 'Con đọc đồ thị theo từng đoạn. Đi lên là đang đi, dốc hơn là nhanh hơn, nằm ngang là đứng yên.', en: 'Read the graph piece by piece: rising is moving, steeper is faster, flat is standing still.' } },

          { id: 'a-read-speed', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Con nhìn lại đồ thị chuyến đi học của Vy. Ở đoạn R (từ phút 9 đến phút 13, quãng đường từ 480 m lên 1200 m), Vy đi với tốc độ bao nhiêu mét mỗi phút?', en: 'Look at Vy\'s graph again. On part R (minute 9 to minute 13, distance from 480 m up to 1200 m), how many metres per minute does Vy go?' },
            answer: 180, tolerance: 0, unit: { vi: 'm/phút', en: 'm/min' },
            commonErrors: [
              { value: 80, feedback: { vi: '80 m/phút là tốc độ ở đoạn P (480 m trong 6 phút). Câu hỏi hỏi về đoạn R.', en: '80 m/min is the speed on part P (480 m in 6 minutes). The question is about part R.' } },
              { value: 720, feedback: { vi: '720 m là quãng đường đi được ở đoạn R. Muốn có tốc độ, con phải chia cho thời gian đi đoạn đó.', en: '720 m is the distance covered on part R. Speed means dividing by the time that part took.' } },
              { value: 300, feedback: { vi: 'Phép chia 1200 : 4 lấy cả quãng đường từ nhà. Con chỉ nên lấy phần tăng thêm trên đoạn R, tức là 1200 trừ 480.', en: '1200 / 4 uses the whole distance from home. Use only the increase over part R: 1200 minus 480.' } }
            ],
            wrongFeedback: { vi: 'Lấy phần quãng đường tăng thêm ở đoạn R, chia cho thời gian của đoạn R.', en: 'Take the extra distance gained on part R and divide by the time of part R.' },
            explain: { vi: 'Ở đoạn R, quãng đường tăng 1200 − 480 = 720 m trong 13 − 9 = 4 phút, nên tốc độ là 720 : 4 = 180 m/phút (= 10,8 km/h). Đọc độ dốc chính là lấy phần quãng đường tăng thêm chia cho phần thời gian đã trôi (Δs : Δt).', en: 'On part R the distance grows 1200 − 480 = 720 m in 13 − 9 = 4 minutes, so the speed is 720 / 4 = 180 m/min (= 10.8 km/h). Reading the slope means computing change in distance over change in time.' } },

          { id: 'a-sign', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một đoạn đường có biển giới hạn tốc độ 50 km/h. Thiết bị bắn tốc độ đo được một xe máy đang đi 15 m/s. Xe máy có vượt quá tốc độ cho phép không?', en: 'A road has a 50 km/h speed limit sign. A speed gun measures a motorbike at 15 m/s. Is the motorbike over the limit?' },
            options: [
              { text: { vi: 'Có, vì 15 m/s = 54 km/h, hơn 50', en: 'Yes, because 15 m/s = 54 km/h, over 50' }, correct: true, feedback: { vi: 'Phải đổi về cùng một đơn vị rồi mới so được. 15 × 3,6 = 54 km/h.', en: 'Convert to the same unit before comparing: 15 × 3.6 = 54 km/h.' } },
              { text: { vi: 'Không, vì 15 nhỏ hơn 50 rất nhiều nên xe còn chạy chậm', en: 'No, because 15 is much smaller than 50, so the bike is going slowly' }, feedback: { vi: 'So 15 với 50 là so hai số khác đơn vị, giống như so 15 mét với 50 xăng-ti-mét. Con đổi 15 m/s ra km/h trước đã.', en: 'Comparing 15 with 50 mixes units, like comparing 15 metres with 50 centimetres. Convert 15 m/s to km/h first.' } },
              { text: { vi: 'Không, vì 15 m/s đổi ra chỉ khoảng 4 km/h, rất chậm', en: 'No, because 15 m/s converts to only about 4 km/h, very slow' }, feedback: { vi: 'Đó là chia cho 3,6 thay vì nhân. 15 m/s nghĩa là mỗi giây đi 15 m, nhanh hơn người đi bộ (khoảng 1 – 2 m/s) rất nhiều, nên không thể chỉ 4 km/h.', en: 'That divides by 3.6 instead of multiplying. 15 m/s is 15 m each second, far faster than walking (about 1-2 m/s), so it cannot be just 4 km/h.' } }
            ],
            explain: { vi: 'Hai tốc độ chỉ so được khi cùng đơn vị. Muốn đổi m/s sang km/h thì nhân với 3,6.', en: 'Two speeds can only be compared in the same unit. From m/s to km/h: multiply by 3.6.' } },

          { id: 'a-speedo', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Bố chở con đi 6 km hết 15 phút. Trên đường, có lúc đồng hồ tốc độ chỉ 40 km/h. Vì sao tốc độ trung bình của cả chuyến chỉ khoảng 24 km/h?', en: 'Dad drives you 6 km in 15 minutes. At times the speedometer shows 40 km/h. Why is the average speed of the trip only about 24 km/h?' },
            options: [
              { text: { vi: 'Vì có lúc xe chậm hoặc dừng (đèn đỏ, đông xe), mà lúc đó vẫn tính thời gian', en: 'Because at times the car went slowly or stopped (red lights, traffic), and that time still counts' }, correct: true, feedback: { vi: '6 km trong 15 phút (một phần tư giờ) là 24 km/h. Những lúc dừng vẫn tính vào thời gian, nên kéo trung bình xuống.', en: '6 km in 15 minutes (a quarter of an hour) is 24 km/h. The stops still count as time, so they pull the average down.' } },
              { text: { vi: 'Vì đồng hồ tốc độ chỉ đúng khi xe chạy nhanh, còn lúc xe chạy chậm thì nó đo sai', en: 'Because the speedometer is right only when the car goes fast and reads wrong when it goes slowly' }, feedback: { vi: 'Đồng hồ không đo sai lúc chậm. Nó chỉ tốc độ ở từng lúc, còn tốc độ trung bình thì gộp cả lúc nhanh, lúc chậm, lúc dừng.', en: 'The dial is not wrong at low speed. The speedometer shows the speed at each moment; the average mixes the fast, slow and stopped moments.' } },
              { text: { vi: 'Vì tốc độ trung bình luôn bằng đúng một nửa tốc độ lớn nhất trong chuyến đi', en: 'Because the average speed is always exactly half of the top speed of the trip' }, feedback: { vi: 'Không có quy tắc đó. Nếu xe chạy đều 40 km/h suốt đường thì trung bình cũng là 40 km/h.', en: 'There is no such rule. If the car went at a steady 40 km/h the whole way, the average would be 40 km/h too.' } }
            ],
            explain: { vi: 'Đồng hồ tốc độ cho biết tốc độ ở từng thời điểm. Còn tốc độ trung bình bằng tổng quãng đường chia cho tổng thời gian.', en: 'A speedometer gives the speed at each moment. Average speed = total distance / total time.' } }
        ],
        mission: { vi: 'Con hãy đo tốc độ đi bộ của mình. Ở sân nhà hoặc sân trường, nhờ người lớn đo một đoạn thẳng 20 m bằng thước dây. Con đi bình thường qua đoạn đó và nhờ người khác bấm giờ. Tính ra m/s rồi đổi sang km/h. Sau đó thử lại khi đi thật nhanh (đừng chạy trên nền trơn). Tốc độ thay đổi bao nhiêu?', en: 'Measure your walking speed. In a yard or schoolyard, ask an adult to mark a straight 20 m with a tape measure. Walk normally along it while someone times you. Work out m/s, then km/h. Try again walking as fast as you can (do not run on slippery ground). How much does your speed change?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what', front: { vi: 'Tốc độ là gì? Tính bằng cách nào?', en: 'What is speed? How do you work it out?' },
            back: { vi: 'Là quãng đường đi được trong một đơn vị thời gian. Ta lấy quãng đường chia cho thời gian, viết là v = s : t.', en: 'The distance covered in one unit of time. Divide distance by time: v = s / t.' } },
          { id: 'fair', front: { vi: 'An chạy xa hơn Bình. Đã đủ để nói An nhanh hơn chưa? Vì sao?', en: 'An ran further than Binh. Is that enough to say An is faster? Why?' },
            back: { vi: 'Chưa. Phải biết cả thời gian, vì An có thể chạy lâu hơn. So trong cùng thời gian (hoặc cùng quãng đường) mới công bằng.', en: 'No. You also need the times: An may have run for longer. Compare over the same time (or the same distance) to be fair.' } },
          { id: 'units', front: { vi: 'Vì sao 1 m/s = 3,6 km/h?', en: 'Why is 1 m/s = 3.6 km/h?' },
            back: { vi: 'Một giờ có 3600 giây. Mỗi giây đi 1 m thì một giờ đi 3600 m, tức là 3,6 km.', en: 'An hour has 3600 seconds. 1 m each second means 3600 m in an hour, which is 3.6 km.' } },
          { id: 'average', front: { vi: 'Câu "Đi nửa đường với 6 m/s, nửa còn lại với 2 m/s thì tốc độ trung bình là 4 m/s" đúng hay sai?', en: 'True or false: "Half the way at 6 m/s and the other half at 2 m/s gives an average of 4 m/s."' },
            back: { vi: 'Sai. Đoạn chậm tốn nhiều thời gian hơn. Tốc độ trung bình bằng tổng quãng đường chia cho tổng thời gian (ở đây là 3 m/s).', en: 'False. The slow half takes more time. Average speed = total distance / total time (here 3 m/s).' } },
          { id: 'steep', front: { vi: 'Trên đồ thị quãng đường – thời gian, làm sao biết ai nhanh hơn?', en: 'On a distance-time graph, how do you tell who is faster?' },
            back: { vi: 'Xem đường nào dốc hơn, chứ không phải đường nào nằm cao hơn. Dốc hơn nghĩa là mỗi giây đi được nhiều mét hơn.', en: 'Look for the steeper line, not the higher one. Steeper means more metres each second.' },
            figure: { svg: figHigher, alt: { vi: 'Hai đường: A thoải nhưng nằm cao hơn lúc đầu, B dốc hơn.', en: 'Two lines: A is gentle but higher at first, B is steeper.' } } },
          { id: 'flat', front: { vi: 'Một đoạn đồ thị quãng đường – thời gian nằm ngang nghĩa là gì? Có đoạn nào đi xuống được không?', en: 'What does a flat piece of a distance-time graph mean? Can a piece go down?' },
            back: { vi: 'Nằm ngang nghĩa là đứng yên, quãng đường không tăng. Với đồ thị quãng đường đã đi thì không đi xuống được, vì mét đã đi không mất đi. (Đồ thị "khoảng cách tới nhà" thì có thể đi xuống.)', en: 'Flat: standing still, the distance is not growing. A graph of distance travelled cannot go down, because metres covered are not lost. (A "distance from home" graph can go down.)' } },
          { id: 'not-road', front: { vi: 'Câu "Đồ thị quãng đường – thời gian đi lên nghĩa là xe đang leo dốc" đúng hay sai?', en: 'True or false: "A rising distance-time graph means the car is climbing a hill."' },
            back: { vi: 'Sai. Đồ thị không phải hình con đường. Đi lên chỉ có nghĩa là quãng đường đã đi đang tăng, dù đường bằng phẳng.', en: 'False. The graph is not a picture of the road. Rising just means the distance travelled is growing, even on flat ground.' } },
          { id: 'measure', front: { vi: 'Kể hai cách đo tốc độ. Cách nào chính xác hơn với thời gian ngắn?', en: 'Name two ways to measure speed. Which is more accurate for short times?' },
            back: { vi: 'Một cách là thước + đồng hồ bấm giây, cách kia là cổng quang điện + đồng hồ hiện số. Cổng quang điện chính xác hơn vì không phụ thuộc tay người bấm.', en: 'Tape measure + stopwatch; light gates + digital timer. Light gates are more accurate because they do not rely on a human finger.' } },
          { id: 'to-braking', front: { vi: 'Xe đi 20 m/s. Người lái mất 1 s mới đạp phanh. Trong 1 s đó xe đi được bao xa?', en: 'A car goes at 20 m/s. The driver takes 1 s to press the brake. How far does the car go in that 1 s?' },
            back: { vi: '20 m (s = v × t), lúc xe còn chưa hề phanh. Đây chính là "quãng đường phản ứng" của bài Tốc độ và an toàn giao thông.', en: '20 m (s = v × t), before braking even starts. This is the "thinking distance" of the Speed and road safety lesson.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

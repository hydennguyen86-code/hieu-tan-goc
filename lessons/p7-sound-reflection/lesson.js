/* [rewrite-r1] p7-sound-reflection - Phản xạ âm, chống ô nhiễm tiếng ồn / Sound reflection and noise control
 * (KHTN 7 KNTT Bài 14). Builds on p7-sound (sound is a vibration that needs a medium; about 340 m/s in air,
 * about 1,500 m/s in water) and p7-speed (s = v x t). All words and figures are original.
 * Numbers: 2d/v with v = 340 m/s (air) and 1,500 m/s (sea water), rounded. Echo marks 1/15 s (the mark used by the
 * Vietnamese textbook) and 0.1 s (common elsewhere) are presented as rough marks, not laws.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', RED = '#dc2626';

  function b(vi, en) { return { vi: vi, en: en }; }
  function ok(text, feedback) { return { text: text, correct: true, feedback: feedback }; }
  function no(text, feedback) { return { text: text, feedback: feedback }; }
  function mcq(id, kind, prompt, options, explain, extra) {
    var q = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
    if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }
  function search(lang, title, query) {
    return { kind: 'search', lang: lang, source: 'YouTube', title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query) };
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function marker(id, color) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker>';
  }
  function line(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function person(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + x + ',' + (y + 12) + ' L' + x + ',' + (y + 48) + ' M' + x + ',' + (y + 48) + ' L' + (x - 10) + ',' + (y + 76) + ' M' + x + ',' + (y + 48) + ' L' + (x + 10) + ',' + (y + 76) +
      ' M' + x + ',' + (y + 22) + ' L' + (x + 18) + ',' + (y + 16) + ' M' + x + ',' + (y + 22) + ' L' + (x + 18) + ',' + (y + 28) + '" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }

  /* Hook: a clap in front of a school building vs a clap in a small bedroom */
  var figHook = '<svg viewBox="0 0 700 260" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('srh-b', BLUE) + marker('srh-o', ORANGE) + '</defs>' +
    '<rect width="700" height="260" fill="#f8fafc"/>' +
    box(10, 10, 420, 240, '#ffffff', '#cbd5e1') + box(445, 10, 245, 240, '#ffffff', '#cbd5e1') +
    T(220, 36, 'Sân trường, dãy lớp cách 30 m', 'Schoolyard: classrooms about 30 m away', { size: 15, weight: 800, fill: INK }) +
    person(50, 120) + '<rect x="372" y="60" width="44" height="150" fill="#fcd34d" stroke="' + INK + '" stroke-width="2.5"/>' +
    [80, 115, 150].map(function (y) { return '<rect x="382" y="' + y + '" width="24" height="18" fill="#bfdbfe" stroke="' + INK + '" stroke-width="2"/>'; }).join('') +
    line(80, 132, 362, 132, BLUE, 4, ' marker-end="url(#srh-b)"') + line(362, 152, 80, 152, ORANGE, 4, ' stroke-dasharray="9 6" marker-end="url(#srh-o)"') +
    T(200, 196, '"Bốp!" ... "bốp"', '"Clap!" ... "clap"', { size: 17, weight: 800, fill: ORANGE }) +
    T(200, 230, 'nghe hai tiếng tách nhau', 'two separate sounds', { size: 14, fill: INK }) +
    T(567, 36, 'Phòng ngủ, tường cách 2 m', 'Bedroom: wall 2 m away', { size: 15, weight: 800, fill: INK }) +
    person(480, 120) + '<rect x="640" y="60" width="18" height="150" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' +
    T(560, 196, '"Bốp!"', '"Clap!"', { size: 17, weight: 800, fill: BLUE }) +
    T(560, 230, 'chỉ nghe một tiếng', 'only one sound', { size: 14, fill: INK }) +
    '</svg>';

  /* Why 1: the two arrivals on a time ruler, small room vs big wall (to scale: 0 to 150 ms) */
  function ruler(y, delayMs, label, en, verdict, verdictEn, color) {
    var x0 = 150, k = 3.4, ex = x0 + delayMs * k;
    return T(72, y - 18, label, en, { size: 15, weight: 800, fill: INK }) +
      line(x0, y, x0 + 150 * k, y, MUTED, 2.5) +
      '<rect x="' + x0 + '" y="' + (y - 46) + '" width="8" height="46" fill="' + BLUE + '"/>' +
      '<rect x="' + ex + '" y="' + (y - 34) + '" width="8" height="34" fill="' + ORANGE + '"/>' +
      T(ex + 4, y + 22, delayMs + ' ms', delayMs + ' ms', { size: 14, weight: 800, fill: ORANGE }) +
      T(x0 + 150 * k - 4, y - 52, verdict, verdictEn, { size: 14, weight: 800, fill: color, anchor: 'end' });
  }
  var figRuler = '<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="680" height="300" fill="#f8fafc"/>' +
    T(340, 26, 'Âm trực tiếp (xanh) tới ngay; âm phản xạ (cam) tới trễ 2d : 340 m/s', 'Direct sound (blue) arrives at once; the reflection (orange) is 2d / 340 m/s later', { size: 14, weight: 800, fill: INK }) +
    '<rect x="150" y="50" width="' + (1000 / 15 * 3.4).toFixed(1) + '" height="210" fill="#e2e8f0" opacity="0.6"/>' +
    T(150 + 1000 / 15 * 1.7, 270, 'dưới 1/15 s', 'under 1/15 s', { size: 13, fill: MUTED }) +
    ruler(120, 18, 'd = 3 m', 'd = 3 m', 'hoà thành một tiếng', 'blends into one', MUTED) +
    ruler(220, 118, 'd = 20 m', 'd = 20 m', 'có tiếng vang', 'separate: an echo', GREEN) +
    '</svg>';

  /* Why 2: noise path and where to act */
  var figNoise = (function () {
    function col(x, items) {
      return items.map(function (it, k) { return T(x, 196 + k * 38, it[0], it[1], { size: 13, fill: INK }); }).join('');
    }
    return '<svg viewBox="0 0 720 412" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('srn-a', '#94a3b8') + '</defs>' +
      '<rect width="720" height="412" fill="#f8fafc"/>' +
      box(14, 16, 210, 92, '#fee2e2', RED) + T(119, 44, '1. Nguồn âm', '1. The source', { size: 17, weight: 800, fill: '#7f1d1d' }) + T(119, 86, 'loa karaoke, còi xe', 'karaoke speaker, horns', { size: 13, fill: INK }) +
      box(255, 16, 210, 92, '#fef3c7', '#b45309') + T(360, 44, '2. Đường truyền', '2. The path', { size: 17, weight: 800, fill: '#78350f' }) + T(360, 86, 'không khí, cửa, tường', 'air, doors, walls', { size: 13, fill: INK }) +
      box(496, 16, 210, 92, '#dcfce7', GREEN) + T(601, 44, '3. Người nghe', '3. The listener', { size: 17, weight: 800, fill: '#14532d' }) + T(601, 86, 'tai của con', 'your ears', { size: 13, fill: INK }) +
      line(226, 62, 250, 62, '#94a3b8', 4, ' marker-end="url(#srn-a)"') + line(467, 62, 491, 62, '#94a3b8', 4, ' marker-end="url(#srn-a)"') +
      box(14, 124, 210, 232, '#ffffff', MUTED) + box(255, 124, 210, 232, '#ffffff', MUTED) + box(496, 124, 210, 232, '#ffffff', MUTED) +
      T(119, 152, 'Giảm độ to', 'Make it quieter', { size: 15, weight: 800, fill: INK }) +
      col(119, [['vặn nhỏ loa', 'turn the speaker down'], ['bớt bóp còi', 'fewer horns'], ['đệm cao su chân máy', 'rubber pads on machines'], ['hát đúng giờ', 'sing at sensible hours']]) +
      T(360, 152, 'Chặn, hút, hắt đi', 'Block, absorb, deflect', { size: 15, weight: 800, fill: INK }) +
      col(360, [['cửa kín, kính dày', 'tight doors, thick glass'], ['rèm, thảm hút âm', 'curtains, rugs absorb'], ['tường chắn hắt âm đi', 'barriers deflect it'], ['dải cây xanh dày', 'a thick belt of trees']]) +
      T(601, 152, 'Bảo vệ tai', 'Protect the ears', { size: 15, weight: 800, fill: INK }) +
      col(601, [['ở xa nguồn ồn', 'stay far from the source'], ['nút bịt tai khi cần', 'earplugs when needed'], ['cho tai nghỉ', 'give ears a rest']]) +
      T(360, 384, 'Cắt khâu nào cũng giảm ồn, khâu 1 có lợi cho mọi người', 'Cutting any link helps; link 1 helps everyone', { size: 13, weight: 700, fill: MUTED }) +
      '</svg>';
  })();

  /* Summary: the whole lesson in one picture */
  var figMap = (function () {
    function lines(x, arr) {
      return arr.map(function (it, k) { return T(x, 214 + k * 32, it[0], it[1], { size: it[2] || 13, weight: it[2] ? 800 : null, fill: it[3] || INK }); }).join('');
    }
    return '<svg viewBox="0 0 760 596" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="760" height="596" fill="#f8fafc"/>' +
      box(220, 14, 320, 104, '#dbeafe', BLUE) +
      T(380, 44, 'ÂM GẶP MẶT CHẮN', 'SOUND MEETS A SURFACE', { size: 19, weight: 800, fill: '#1e3a8a' }) +
      T(380, 88, 'một phần dội lại, một phần bị hút', 'some reflects, some is absorbed', { size: 13, fill: INK }) +
      '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,118 L380,130 L130,130 L130,144"/><path d="M380,130 L380,144"/><path d="M380,130 L630,130 L630,144"/><path d="M380,338 L380,356"/></g>' +
      box(14, 144, 232, 194, '#ffffff', MUTED) +
      T(130, 172, 'Phản xạ tốt / kém', 'Good / poor reflectors', { size: 15, weight: 800, fill: INK }) +
      lines(130, [['cứng, nhẵn thì dội tốt', 'hard, smooth: reflect well'], ['(gạch men, kính, bê tông)', '(tiles, glass, concrete)', 0, MUTED], ['mềm, xốp, gồ ghề thì dội kém', 'soft, porous, rough: poorly'], ['(rèm nhung, mút, thảm)', '(velvet, foam, rugs)', 0, MUTED]]) +
      box(264, 144, 232, 194, '#ffffff', MUTED) +
      T(380, 172, 'Tiếng vang', 'Echo', { size: 15, weight: 800, fill: INK }) +
      lines(380, [['âm dội trễ t = 2d : v', 'delay t = 2d / v'], ['trễ khoảng 1/15 s trở lên', 'about 1/15 s or more'], ['thì nghe tách ra', 'and it is heard apart'], ['trễ ít thì hoà vào âm gốc', 'less: it blends in', 0, MUTED]]) +
      box(514, 144, 232, 194, '#ffffff', MUTED) +
      T(630, 172, 'Đo khoảng cách', 'Measuring distance', { size: 15, weight: 800, fill: INK }) +
      lines(630, [['d = v × t : 2', 'd = v × t / 2', 15], ['sonar đo độ sâu biển', 'sonar: depth of the sea'], ['(nước biển ~1 500 m/s)', '(sea water ~1,500 m/s)', 0, MUTED], ['dơi định vị bằng tiếng vang', 'bats locate by echoes']]) +
      box(40, 356, 680, 180, '#fff7ed', ORANGE) +
      T(380, 384, 'CHỐNG Ô NHIỄM TIẾNG ỒN: cắt chuỗi nguồn → đường truyền → tai', 'NOISE CONTROL: cut the chain source → path → ear', { size: 15, weight: 800, fill: '#7c2d12' }) +
      T(160, 432, 'Tại nguồn', 'At the source', { size: 14, weight: 800, fill: INK }) + T(160, 474, 'vặn nhỏ loa,', 'turn it down,', { size: 13, fill: INK }) + T(160, 506, 'bớt còi', 'fewer horns', { size: 13, fill: INK }) +
      T(380, 432, 'Trên đường truyền', 'On the path', { size: 14, weight: 800, fill: INK }) + T(380, 474, 'cửa kín, tường dày, cây,', 'tight doors, thick walls, trees,', { size: 13, fill: INK }) + T(380, 506, 'rèm hút âm, tường chắn', 'absorbers, barriers', { size: 13, fill: INK }) +
      T(600, 432, 'Ở người nghe', 'At the listener', { size: 14, weight: 800, fill: INK }) + T(600, 474, 'ở xa nguồn,', 'stay far away,', { size: 13, fill: INK }) + T(600, 506, 'nút bịt tai', 'earplugs', { size: 13, fill: INK }) +
      T(380, 566, 'Tiêu âm (giảm dội trong phòng) khác cách âm (chặn âm đi qua)', 'Absorbing echoes indoors is not the same as blocking sound', { size: 13, weight: 700, fill: RED }) +
      '</svg>';
  })();

  KL.registerLesson({
    id: 'p7-sound-reflection',
    version: 2,
    minutes: 35,
    summary: b('Vỗ tay trước dãy lớp học thì nghe "bốp... bốp", còn trong phòng ngủ chỉ nghe một tiếng. Vậy trong phòng, âm có dội lại không? Và làm sao để chặn tiếng karaoke?',
      'Clap in front of the school building and you hear "clap... clap"; in a bedroom only once. Does sound reflect indoors? And how do you stop karaoke noise?'),

    terms: [
      b('âm phản xạ', 'reflected sound'),
      { vi: 'âm trực tiếp', en: 'direct sound', note: b('âm đi thẳng từ nguồn tới tai, không dội vào đâu', 'sound that goes straight from the source to the ear') },
      b('mặt chắn (vật cản)', 'reflecting surface (obstacle)'),
      { vi: 'tiếng vang', en: 'echo', note: b('âm phản xạ nghe được tách riêng khỏi âm trực tiếp', 'a reflection heard separately from the direct sound') },
      b('vật phản xạ âm tốt', 'good sound reflector'),
      { vi: 'vật phản xạ âm kém (hấp thụ âm tốt)', en: 'poor reflector (good sound absorber)' },
      b('hấp thụ âm (tiêu âm)', 'sound absorption'),
      { vi: 'cách âm', en: 'sound insulation (soundproofing)', note: b('ngăn âm đi xuyên qua tường, cửa', 'stopping sound passing through walls and doors') },
      { vi: 'sonar (máy dò bằng sóng âm)', en: 'sonar', note: b('phát sóng âm (thường là siêu âm) rồi đo thời gian tiếng dội về', 'sends out sound (often ultrasound) and times the echo') },
      b('ô nhiễm tiếng ồn', 'noise pollution')
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Phản xạ âm và chống tiếng ồn', en: 'Sound reflection and noise control' },
        url: 'https://www.youtube.com/watch?v=zt3AjAK6QJI' },
      { kind: 'video', lang: 'en', source: 'SciShow Kids', verified: '2026-11-30',
        title: { vi: 'Dơi định vị bằng tiếng vang', en: 'How bats echolocate' },
        url: 'https://www.youtube.com/watch?v=fSIFU8OTwrg' },
      search('en', b('Tiếng vang là gì và đo khoảng cách bằng tiếng vang (tiếng Anh)', 'What is an echo, and measuring distance with echoes'),
        'echo measuring distance speed of sound experiment')
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: b('Giờ ra chơi, con đứng giữa sân trường, cách dãy lớp học khoảng 30 m, vỗ tay thật mạnh một cái, "Bốp!"... rồi một tiếng "bốp" nhỏ hơn vọng lại. Về nhà, con vào phòng ngủ nhỏ, đứng cách tường 2 m, vỗ tay y như thế, nhưng chỉ nghe một tiếng.',
          'At break time you stand in the schoolyard about 30 m from the classroom building and clap hard once: "Clap!"... then a softer "clap" comes back. At home you go into your small bedroom, stand 2 m from the wall and clap the same way: you hear only one sound.'),
        figure: { svg: figHook, alt: b('Bên trái, con vỗ tay trước dãy lớp cách khoảng 30 m, âm đi tới và dội về nên nghe hai tiếng. Bên phải, con vỗ tay trong phòng ngủ, tường cách 2 m, chỉ nghe một tiếng.',
          'Left: you clap about 30 m from the classroom building; the sound goes there and comes back, and you hear two sounds. Right: you clap in a bedroom 2 m from the wall and hear only one sound.') },
        prompt: b('Trong phòng ngủ, tiếng vỗ tay có dội lại từ tường không?', 'In the bedroom, does the clap reflect off the wall?'),
        options: [
          { text: b('Không. Tường gần quá nên âm không kịp dội; chỉ chỗ rộng như sân, hang, núi mới có âm dội.', 'No. The wall is too close for sound to bounce; only big places like yards, caves and mountains reflect sound.') },
          { text: b('Có dội, nhưng về sớm quá nên hoà luôn vào tiếng vỗ gốc.', 'Yes, but it comes back so soon that it merges with the original clap.') },
          { text: b('Không. Tường sơn trong nhà hút hết âm nên không còn gì dội về.', 'No. A painted indoor wall soaks up all the sound, so nothing comes back.') }
        ],
        answer: 1,
        reveal: b('Có dội. Tường phòng cứng và nhẵn nên dội âm tốt. Nhưng tường chỉ cách 2 m, nên âm dội chỉ đi thêm 4 m và về trễ khoảng 0,012 s. Khoảng trễ ấy quá ngắn để tai tách thành hai tiếng, nên con nghe như một tiếng (thường to và "đầy" hơn ngoài trời). Ở sân trường, âm dội đi thêm khoảng 60 m, trễ gần 0,2 s, đủ để nghe thành tiếng vang.',
          'Yes. A room wall is hard and smooth, so it reflects sound well. But with the wall 2 m away the reflection travels only 4 m extra and is about 0.012 s late: too soon for the ear to split it into two sounds, so you hear one (often louder and fuller than outdoors). In the schoolyard the reflection travels about 60 m extra, nearly 0.2 s late: enough to be heard as an echo.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: b('Con đứng ngay cạnh chỗ vỗ tay. Phía trước có một bức vách. Con **kéo vách** (hoặc thanh trượt) từ 1 m tới 60 m và **đổi bề mặt** của vách. Thước thời gian bên dưới cho biết âm phản xạ tới tai trễ bao nhiêu so với âm trực tiếp, và mạnh hay yếu. Nếu máy có loa, bật **Âm thật** để nghe đúng độ trễ đó. Độ mạnh và các vùng màu chỉ là mô hình minh hoạ.',
          'You stand right next to the clap. In front of you is a wall: **drag the wall** (or the slider) from 1 m to 60 m and **change its surface**. The time ruler below shows how much later the reflection reaches your ear than the direct sound, and how strong it is. If your device has a speaker, turn on **Real sound** to hear that exact delay. The strength and the coloured bands are an illustrative model.'),
        widget: 'p7-sound-reflection/echo-lab',
        tasks: [
          { id: 'near', auto: true, text: b('Đặt vách thật gần (dưới 5 m) rồi bấm "Vỗ tay". Âm phản xạ về sau bao nhiêu mili giây? Hai vạch trên thước gần hay xa nhau?', 'Put the wall very close (under 5 m) and press "Clap". How many milliseconds later does the reflection come back? Are the two spikes close together or far apart?') },
          { id: 'threshold', auto: true, text: b('Kéo vách ra xa dần cho tới khi vạch cam đi qua cả ba vùng màu. Từ khoảng bao nhiêu mét thì âm phản xạ bắt đầu tách thành tiếng vang? Ghi lại hai mốc con thấy.', 'Drag the wall slowly away until the orange spike has crossed all three coloured bands. From about how many metres does the reflection start to be heard as an echo? Note the two marks you find.') },
          { id: 'double', auto: true, text: b('Đặt vách ở một chỗ (ví dụ 15 m) rồi ở chỗ xa gấp đôi (30 m). Thời gian trễ tăng mấy lần? Vì sao?', 'Put the wall at one place (say 15 m), then twice as far (30 m). How many times longer is the delay? Why?') },
          { id: 'surface', auto: true, text: b('Đặt vách xa (từ 17 m trở lên). Đổi tường gạch men sang rèm nhung hoặc mút xốp. Điều gì thay đổi, thời gian trễ hay độ mạnh của âm dội?', 'Put the wall far away (17 m or more). Switch from tiles to the velvet curtain or the foam. What changes: the delay or the strength of the reflection?') },
          { id: 'listen', auto: true, text: b('Bật "Âm thật", vỗ tay khi vách ở 3 m rồi khi vách ở 30 m. Con nghe một tiếng hay hai tiếng? (Máy không phát được âm thì con tự đánh dấu sau khi xem thước thời gian.)', 'Turn on "Real sound" and clap with the wall at 3 m, then at 30 m. Do you hear one sound or two? (If your device cannot play sound, tick this yourself after studying the time ruler.)') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: b('Khi sóng âm gặp một mặt chắn (tường, vách núi, mặt nước, đáy biển), một phần bị **dội ngược lại**, gọi là **âm phản xạ**. Phần còn lại bị mặt chắn **hấp thụ** hoặc đi xuyên qua. Trong thí nghiệm, âm luôn dội về, kể cả khi vách chỉ cách 1 m. Chỉ **lúc** nó về tới tai là đổi theo khoảng cách.',
            'When a sound wave meets a surface (a wall, a cliff, water, the sea floor), part of it **bounces back**: that is **reflected sound**. The rest is **absorbed** by the surface or passes through it. In the lab, the sound always came back, even with the wall only 1 m away. What changed with distance was **when** it reached your ear.') },
          { type: 'chain', title: b('Vì sao lúc nghe tiếng vang, lúc không?', 'Why do you sometimes hear an echo and sometimes not?'), items: [
            b('Từ tay con, âm tới tai theo hai đường: đi thẳng (**âm trực tiếp**, gần như tới ngay) và đi tới vách rồi dội về (**âm phản xạ**).', 'From your hands, sound reaches your ear by two routes: straight (**direct sound**, almost at once) and to the wall and back (**reflected sound**).'),
            b('Con đứng cạnh nguồn, cách vách d mét, nên âm phản xạ phải đi **d mét tới vách và d mét quay về**, tổng cộng là 2d.', 'You stand next to the source, d metres from the wall, so the reflection must travel **d metres to the wall and d metres back**: 2d in total.'),
            b('Cả hai cùng đi trong không khí với tốc độ khoảng 340 m/s (bài Sóng âm). Theo s = v × t (bài Tốc độ), âm phản xạ về **trễ t = 2d : 340** giây. Vách xa gấp đôi thì trễ gấp đôi, như con thấy ở nhiệm vụ 3.', 'Both travel in air at about 340 m/s (Sound Waves lesson). From s = v × t (Speed lesson), the reflection is **t = 2d / 340** seconds late. A wall twice as far gives twice the delay, as you saw in task 3.'),
            b('Tai và não cần một khoảng nghỉ mới tách được hai tiếng. Trễ quá ít thì hai tiếng **hoà làm một**, chỉ nghe to và kéo dài hơn. SGK lấy mốc khoảng **1/15 giây**, và trễ từ mức đó trở lên thì con nghe được **tiếng vang**.', 'The ear and brain need a short gap to tell two sounds apart. If the delay is too small the two **merge into one**, just louder and longer. The Vietnamese textbook uses a mark of about **1/15 s**; at or above that delay we hear an **echo**.'),
            b('Vậy vách phải cách ít nhất d = 340 × (1/15) : 2 ≈ **11 m**. Phòng ngủ rộng 2–3 m chỉ trễ khoảng 0,01–0,02 s, nên không có tiếng vang dù âm vẫn dội.', 'So the wall must be at least d = 340 × (1/15) / 2 ≈ **11 m** away. A 2–3 m bedroom gives a delay of only about 0.01–0.02 s, so no echo, even though the sound still reflects.')
          ] },
          { type: 'figure', svg: figRuler,
            alt: b('Hai thước thời gian vẽ cùng tỉ lệ. Với vách 3 m, âm phản xạ tới sau 18 ms, nằm trong vùng xám dưới 1/15 s nên hoà thành một tiếng. Với vách 20 m, âm phản xạ tới sau 118 ms, tách ra thành tiếng vang.',
              'Two time rulers on the same scale. Wall at 3 m: the reflection arrives after 18 ms, inside the grey zone under 1/15 s, and blends into one sound. Wall at 20 m: the reflection arrives after 118 ms and is heard separately as an echo.'),
            caption: b('Cùng một tiếng vỗ, chỉ khác khoảng cách tới vách.', 'The same clap; only the distance to the wall differs.') },
          { type: 'callout', kind: 'model', text: b('Mô hình này đơn giản hoá. Hình chỉ vẽ một đường dội thẳng góc và làm tròn tốc độ âm thành 340 m/s (thực tế đổi chút ít theo nhiệt độ). Mốc 1/15 s không phải luật tuyệt đối. Nhiều tài liệu nước ngoài dùng khoảng 0,1 s (vách cách khoảng 17 m). Tai mỗi người, loại âm (tiếng vỗ ngắn dễ tách hơn tiếng nói kéo dài) và độ to của âm dội đều làm mốc này xê dịch. Số phần trăm dội và độ mạnh trong thí nghiệm chỉ để minh hoạ.',
            'Simplified model: one straight-back bounce is drawn; the speed of sound is rounded to 340 m/s (it shifts a little with temperature). The 1/15 s mark is not an exact law: many sources abroad use about 0.1 s (a wall about 17 m away), and the listener, the kind of sound (a short clap splits more easily than drawn-out speech) and how loud the reflection is all move the mark. The percentages and strengths in the lab are illustrative.') },
          { type: 'callout', kind: 'myth', text: b('**"Không nghe tiếng vang tức là âm không bị phản xạ."** Sai. Trong phòng tắm lát gạch, âm dội rất mạnh nhưng về quá sớm nên hoà vào giọng con, làm giọng nghe to và "ấm" hơn. Đó cũng là âm phản xạ. **"Tiếng vang chỉ có ở hang động, núi non."** Cũng sai, vì dãy nhà, bức tường lớn, sân vận động đều cho tiếng vang nếu con đứng đủ xa.',
            '**"No echo means no reflection."** Wrong. In a tiled bathroom the sound reflects strongly but comes back so soon that it merges with your voice, making it sound louder and richer: that is reflected sound too. **"Echoes only happen in caves and mountains."** Also wrong: a row of buildings, a big wall or a stadium all give echoes if you stand far enough away.') },
          { type: 'check', question: mcq('c-delay', 'compute', b('Con đứng cách một vách núi 34 m và hét một tiếng. Sau bao lâu con nghe tiếng vang? (Âm trong không khí khoảng 340 m/s.)', 'You stand 34 m from a cliff and shout. How long until you hear the echo? (Sound in air: about 340 m/s.)'), [
            ok(b('0,2 s', '0.2 s'), b('Âm đi 34 m tới vách rồi 34 m quay về: 68 m. 68 : 340 = 0,2 s.', 'The sound goes 34 m to the cliff and 34 m back: 68 m. 68 / 340 = 0.2 s.')),
            no(b('0,1 s, vì 34 : 340', '0.1 s, because 34 / 340'), b('34 : 340 chỉ là thời gian âm đi tới vách. Tiếng vang còn phải quay về tai con, thêm 34 m nữa.', '34 / 340 is only the time to REACH the cliff. The echo still has to come back to your ear, another 34 m.')),
            no(b('10 s, vì 340 : 34', '10 s, because 340 / 34'), b('Phép chia bị đảo. Thời gian = quãng đường : tốc độ, nên số mét phải nằm trên. Âm đi 340 m mỗi giây thì 68 m chỉ mất một phần nhỏ của giây.', 'The division is upside down. Time = distance / speed, so the metres go on top. At 340 m every second, 68 m takes only a small part of a second.'))
          ], b('Thời gian tiếng vang = (2 × khoảng cách) : tốc độ âm. Luôn nhớ đường đi và đường về.', 'Echo time = (2 × distance) / speed of sound. Always count the way there and the way back.')) },
          { type: 'text', text: b('Vì sao đổi bề mặt chỉ làm âm dội **yếu đi** mà không làm nó về **muộn hơn**? Lúc về do quãng đường và tốc độ quyết định, còn độ mạnh do mặt chắn quyết định. Mặt **cứng, nhẵn** (gạch men, kính, bê tông) dội lại gần hết. Mặt **mềm, xốp** (mút, rèm, thảm) có vô số lỗ nhỏ. Âm lọt vào, làm sợi và không khí trong lỗ dao động, cọ xát, nên năng lượng âm chuyển dần thành nhiệt. Mặt **gồ ghề** thì hắt âm tán ra nhiều hướng.',
            'Why does changing the surface only make the reflection **weaker**, not **later**? Arrival time is set by distance and speed. Strength is set by the surface: **hard, smooth** ones (tiles, glass, concrete, stone) send back almost everything. **Soft, porous** ones (foam, velvet, rugs, quilts) are full of tiny holes: sound gets in, makes the fibres and the air in the holes vibrate and rub, and its energy slowly turns into heat. **Rough** surfaces scatter sound in many directions.') },
          { type: 'callout', kind: 'myth', text: b('**"Âm bị hấp thụ là biến mất."** Không có gì biến mất. Năng lượng âm chuyển thành nhiệt, nhưng nhiệt ấy quá nhỏ để con thấy rèm ấm lên. **"Dán mút tiêu âm là cách âm."** Cũng sai. Mút làm phòng **bớt dội**, nhưng âm vẫn xuyên qua tường mỏng và khe cửa. Muốn **chặn** âm đi qua thì cần vật nặng, dày, kín khít, như tường gạch dày, cửa kín, kính hai lớp.',
            '**"Absorbed sound just disappears."** Nothing disappears: the sound energy becomes heat, but so little that you could never feel the curtain warm up. **"Sticking up acoustic foam soundproofs a room."** Also wrong: foam makes a room **echo less**, but sound still goes through thin walls and gaps round the door. To **block** sound you need heavy, thick, airtight barriers: thick brick walls, tight doors, double glazing.') },
          { type: 'callout', kind: 'real', text: b('**Đo khoảng cách bằng tiếng vang.** Tàu có máy **sonar** phát sóng âm (thường là siêu âm) xuống đáy biển, đo thời gian t cho tới khi nhận được âm dội. Âm trong nước biển đi khoảng **1 500 m/s**, nên độ sâu **h = 1 500 × t : 2**. Tàu cá còn dùng nó để dò đàn cá. **Dơi** phát siêu âm và nghe tiếng dội để biết vật cản và con mồi ở đâu. Cá heo cũng vậy. Máy siêu âm ở bệnh viện cũng dựa vào âm dội trong cơ thể.',
            '**Measuring distance with echoes.** A ship\'s **sonar** sends sound (often ultrasound) down to the sea floor and times how long until the echo returns. Sound in sea water travels about **1,500 m/s**, so the depth is **h = 1,500 × t / 2**. Fishing boats also use this to find shoals of fish. **Bats** send out ultrasound and listen to the echoes to tell where obstacles and prey are and how far; dolphins do too. Hospital ultrasound scanners also rely on echoes inside the body.') },
          { type: 'widget', widget: 'p7-sound-reflection/sonar' },
          { type: 'check', question: mcq('c-sonar', 'compute', b('Máy sonar của một tàu nhận được âm dội từ đáy biển sau 2 giây. Biển ở đó sâu khoảng bao nhiêu? (Âm trong nước biển khoảng 1 500 m/s.)', 'A ship\'s sonar receives the echo from the sea floor after 2 seconds. About how deep is the sea there? (Sound in sea water: about 1,500 m/s.)'), [
            ok(b('Khoảng 1 500 m', 'About 1,500 m'), b('Trong 2 s âm đi 3 000 m, gồm đường xuống và đường lên, nên đáy biển cách tàu một nửa: 1 500 m.', 'In 2 s the sound covers 3,000 m, down and back up, so the floor is half that: 1,500 m.')),
            no(b('Khoảng 3 000 m', 'About 3,000 m'), b('3 000 m là cả quãng đi xuống lẫn quay lên. Đáy biển chỉ cách tàu một nửa quãng đó.', '3,000 m is the whole trip down and back up. The floor is only half that distance from the ship.')),
            no(b('Khoảng 340 m', 'About 340 m'), b('340 m/s là tốc độ âm trong không khí. Sóng sonar đi trong nước, mà trong nước âm đi nhanh hơn nhiều (bài Sóng âm).', '340 m/s is the speed of sound in air. The sonar pulse travels in water, where sound is much faster (Sound Waves lesson).'))
          ], b('Độ sâu = tốc độ âm trong nước × thời gian : 2. Chọn đúng tốc độ của môi trường và nhớ chia đôi.', 'Depth = speed of sound in water × time / 2. Use the speed for the right medium and remember to halve.')) },
          { type: 'chain', title: b('Chống ô nhiễm tiếng ồn thì cắt ở khâu nào?', 'Fighting noise pollution: where to cut?'), items: [
            b('Tiếng ồn gây **ô nhiễm** khi nó to và kéo dài, làm hại sức khoẻ (mệt, mất ngủ, lâu ngày giảm thính lực) và cản trở việc học, việc làm. Ví dụ như loa kéo hát karaoke tới khuya, còi xe giờ tan tầm, công trường cạnh trường.', 'Noise becomes **pollution** when it is loud and goes on and on, harming health (tiredness, lost sleep, hearing damage over time) and getting in the way of study and work. Examples: a karaoke speaker late at night, horns at rush hour, a building site next to a school.'),
            b('Mọi tiếng ồn đi theo một chuỗi gồm **nguồn âm → đường truyền → tai người nghe**. Cắt được khâu nào thì tai bớt ồn nhờ khâu đó.', 'Every noise follows a chain: **source → path → listener\'s ear**. Cutting any link means less noise at the ear.'),
            b('**Tại nguồn** thì giảm độ to ngay từ chỗ phát ra (vặn nhỏ loa, không bóp còi inh ỏi, đệm cao su cho máy). Cách này có lợi cho cả xóm, không riêng một người.', '**At the source**: make it quieter where it starts (turn the speaker down, no needless horns, rubber pads under machines). This helps the whole street, not just one person.'),
            b('**Trên đường truyền** thì chặn âm (cửa kín, tường dày, kính hai lớp), hút bớt âm (rèm, thảm), hắt âm sang hướng khác (tường chắn ven đường cao tốc) hoặc làm âm tán ra (dải cây xanh dày, nhiều lá).', '**On the path**: block it (tight doors, thick walls, double glazing), absorb it (curtains, rugs), deflect it elsewhere (barriers along motorways), scatter it (a thick, leafy belt of trees).'),
            b('**Ở người nghe** thì đứng xa nguồn (âm toả rộng nên yếu dần theo khoảng cách, bài Sóng âm) và dùng nút bịt tai khi phải ở chỗ rất ồn.', '**At the listener**: move away from the source (sound spreads out and weakens with distance, Sound Waves lesson), wear earplugs in very noisy places.')
          ] },
          { type: 'figure', svg: figNoise,
            alt: b('Chuỗi ba khâu: nguồn âm, đường truyền, người nghe. Dưới mỗi khâu có các cách giảm ồn. Ở nguồn thì giảm độ to; trên đường truyền thì chặn, hút, hắt âm và trồng cây; ở người nghe thì đứng xa và bịt tai.',
              'A chain of three links: source, path, listener. Under each link are ways to cut noise: make it quieter at the source; block, absorb, deflect and plant trees on the path; stay far away and use earplugs at the listener.'),
            caption: b('Cắt chuỗi ở bất kì khâu nào cũng giảm ồn.', 'Cutting the chain at any link reduces noise.') },
          { type: 'check', question: mcq('c-noise', 'explain', b('Nhà con sát đường lớn. Bố lắp cửa kính hai lớp, đóng kín. Việc này giảm tiếng xe theo cách nào?', 'Your home is right by a main road. Dad fits double-glazed windows and keeps them shut. How does this reduce the traffic noise?'), [
            ok(b('Chặn phần lớn tiếng xe trên đường truyền vào nhà', 'It blocks most of the traffic noise on its path into the home'), b('Kính dày, kín khít nằm giữa xe và tai con, cản phần lớn âm đi qua. Xe ngoài đường vẫn ồn như cũ.', 'Thick, airtight glass sits between the traffic and your ear and stops most of the sound getting through. The traffic outside is just as loud.')),
            no(b('Giảm tại nguồn: xe chạy qua nhỏ tiếng đi', 'At the source: passing vehicles become quieter'), b('Cửa nhà con không chạm tới xe, nên xe vẫn phát ra tiếng như trước. Người đi bộ ngoài đường vẫn nghe ồn như cũ.', 'Your windows do not touch the vehicles, so they make the same noise as before. People on the pavement still hear it just as loudly.')),
            no(b('Làm âm trong phòng dội ít hơn nên nghe nhỏ', 'It makes the room echo less, so it sounds quieter'), b('Kính cứng, nhẵn nên dội âm tốt chứ không hút âm. Giảm tiếng dội trong phòng là việc của rèm, thảm, mút, chứ không phải việc giữ tiếng xe ở ngoài.', 'Glass is hard and smooth, so it reflects sound rather than absorbing it. Cutting echoes indoors is the job of curtains, rugs and foam; that is not what keeps traffic noise out.'))
          ], b('Hãy xem biện pháp tác động ở khâu nào trong ba khâu nguồn, đường truyền, người nghe. Cách âm (chặn âm đi qua) khác tiêu âm (giảm dội trong phòng).', 'Ask which link a measure acts on: source, path or listener. Blocking sound from passing through is not the same as absorbing echoes indoors.')) }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: b('Sơ đồ cho thấy âm gặp mặt chắn thì một phần dội lại, một phần bị hút. Có ba nhánh. Nhánh một là vật phản xạ tốt (cứng, nhẵn) và kém (mềm, xốp, gồ ghề). Nhánh hai là tiếng vang, khi âm dội trễ t = 2d : v đủ lâu, khoảng 1/15 s trở lên. Nhánh ba là đo khoảng cách d = v × t : 2 bằng sonar và dơi. Dưới cùng là chống ô nhiễm tiếng ồn bằng cách cắt chuỗi nguồn, đường truyền, người nghe; tiêu âm khác cách âm.',
            'Diagram: sound meets a surface; some reflects, some is absorbed. Three branches: good reflectors (hard, smooth) and poor ones (soft, porous, rough); an echo when the reflection is late enough, t = 2d / v, about 1/15 s or more; measuring distance d = v × t / 2 with sonar and bats. Bottom: noise control by cutting the chain source, path, listener; absorbing echoes is not blocking sound.'),
          caption: b('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          b('Âm gặp mặt chắn thì một phần bị phản xạ. Vật cứng, nhẵn phản xạ âm tốt; vật mềm, xốp, gồ ghề phản xạ âm kém (hấp thụ âm tốt).', 'When sound meets a surface, part of it reflects. Hard, smooth objects reflect sound well; soft, porous, rough ones reflect poorly (absorb well).'),
          b('Đứng cạnh nguồn, cách mặt chắn d, âm phản xạ về trễ t = 2d : v vì phải đi tới và quay về.', 'Standing by the source, d from the surface, the reflection is t = 2d / v late because it goes there and back.'),
          b('Tiếng vang là âm phản xạ nghe tách khỏi âm trực tiếp. Muốn vậy, âm dội phải trễ đủ lâu (SGK lấy khoảng 1/15 s, tức vách cách khoảng 11 m trở lên). Trễ ít hơn thì âm dội hoà vào âm gốc, không mất đi.', 'An echo is a reflection heard apart from the direct sound: it needs enough delay (the textbook uses about 1/15 s, so a wall about 11 m away or more). With less delay it blends in; it does not vanish.'),
          b('Đo khoảng cách bằng tiếng vang theo công thức d = v × t : 2 (không khí khoảng 340 m/s, nước biển khoảng 1 500 m/s). Sonar đo độ sâu biển, còn dơi định vị bằng siêu âm.', 'Distance from an echo: d = v × t / 2 (air about 340 m/s, sea water about 1,500 m/s). Sonar measures sea depth; bats locate things with ultrasound.'),
          b('Chống ô nhiễm tiếng ồn có ba cách. Tại nguồn thì giảm độ to. Trên đường truyền thì chặn, hút, hắt âm đi hướng khác hoặc trồng cây. Với người nghe thì đứng xa nguồn hoặc bịt tai.', 'Noise control: quieten the source; block, absorb, deflect it or plant trees along the path; stay far away or protect the ears at the listener.')
        ],
        links: [
          { lesson: 'p7-sound', note: b('Âm là dao động cần môi trường để truyền, đi khoảng 340 m/s trong không khí và khoảng 1 500 m/s trong nước. Nhờ các tốc độ đó, ta tính được khoảng cách từ thời gian của tiếng vang. Chân không không truyền âm nên ở đó cũng không có tiếng vang.', 'Sound is a vibration that needs a medium, travelling about 340 m/s in air and about 1,500 m/s in water. Those speeds let us turn an echo time into a distance; and since a vacuum carries no sound, there are no echoes there either.') },
          { lesson: 'p7-speed', note: b('t = 2d : v thực ra là công thức s = v × t, trong đó quãng đường gồm đường đi cộng đường về.', 't = 2d / v is just s = v × t, with the distance being the way there plus the way back.') },
          { lesson: 'p7-reflection', note: b('Ánh sáng cũng phản xạ khi gặp mặt chắn. Mặt nhẵn phản xạ gọn về một hướng, mặt gồ ghề tán ra nhiều hướng, giống như âm.', 'Light also reflects off surfaces: smooth ones send it back neatly in one direction, rough ones scatter it, just like sound.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          mcq('p-close', 'find-error', b('An nói: "Phòng tắm nhà mình nhỏ, nói gì cũng không nghe tiếng vang. Vậy trong phòng tắm âm không bị phản xạ." An sai ở đâu?', 'An says: "Our bathroom is small and I never hear an echo in it. So sound does not reflect in the bathroom." Where is An wrong?'), [
            ok(b('Âm vẫn dội, nhưng về quá sớm nên hoà vào tiếng gốc', 'Sound still reflects, but returns too soon and blends in'), b('Tường cách khoảng 1–2 m nên âm dội trễ chỉ khoảng 0,01 s, tai không tách được. Âm dội vẫn có đó, vì giọng con trong phòng tắm nghe to và vang hơn ngoài sân.', 'With walls about 1–2 m away the reflection is only about 0.01 s late, too soon for the ear to split. It is still there: your voice sounds louder and fuller in the bathroom than outdoors.')),
            no(b('An đúng: vách phải cách trên 11 m thì âm mới dội lại', 'An is right: a wall must be over 11 m away to reflect'), b('Mốc 11 m chỉ để nghe tách thành tiếng vang, không phải điều kiện để âm dội. Trong thí nghiệm, vách 1 m vẫn có vạch âm phản xạ, chỉ là sát vạch âm trực tiếp.', 'The 11 m mark is for HEARING a separate echo, not for reflection itself. In the lab, a wall 1 m away still gave a reflected spike, just very close to the direct one.')),
            no(b('An đúng: gạch men nhẵn bóng hút gần hết âm', 'An is right: shiny smooth tiles soak up most sound'), b('Ngược lại, gạch men cứng và nhẵn nên phản xạ âm rất tốt. Vật hút âm tốt là vật mềm, xốp như rèm, thảm, mút.', 'The opposite: tiles are hard and smooth, so they reflect sound very well. Good absorbers are soft and porous, like curtains, rugs and foam.'))
          ], b('Có âm phản xạ chưa chắc có tiếng vang. Tiếng vang cần âm dội tới trễ đủ lâu sau âm trực tiếp.', 'Reflection does not always mean an echo. An echo needs the reflection to arrive late enough after the direct sound.')),

          mcq('p-surface', 'predict', b('Hội trường của trường con nói bằng micro nghe ù ù, lùng bùng. Thầy cho treo rèm nhung dày và dán mút xốp lên tường cuối phòng, giữ nguyên loa và chỗ ngồi. Dự đoán điều gì xảy ra với âm dội từ các mảng tường đó?', 'In the school hall the microphone sounds boomy and muddy. The teacher hangs thick velvet curtains and fixes foam on the back wall, keeping the speakers and seats as they were. Predict what happens to the sound reflected from those walls.'), [
            ok(b('Yếu đi, nên tiếng nói nghe rõ hơn', 'It gets weaker, so speech sounds clearer'), b('Rèm và mút mềm, xốp, hút bớt năng lượng âm tới. Âm dội yếu thì ít chồng lên tiếng nói gốc, nên nghe rõ hơn. Trong thí nghiệm, đổi sang mút làm vạch cam thấp xuống.', 'Curtains and foam are soft and porous and absorb some of the incoming sound. Weaker reflections pile up less on the speech, so it is clearer. In the lab, switching to foam made the orange spike shorter.')),
            no(b('Về muộn hơn nên tách thành tiếng vang rõ', 'It comes back later, so it becomes a clear echo'), b('Thời điểm âm dội về do khoảng cách và tốc độ âm quyết định; tường vẫn ở chỗ cũ. Trong thí nghiệm, đổi bề mặt không làm vạch cam dịch sang phải.', 'When a reflection returns is set by distance and the speed of sound; the wall has not moved. In the lab, changing the surface did not shift the orange spike to the right.')),
            no(b('Mạnh hơn, vì rèm và mút rất dày', 'It gets stronger, because curtains and foam are thick'), b('"Dày" không có nghĩa là dội âm tốt. Vật dội tốt là vật cứng, nhẵn; rèm và mút mềm, xốp nên giữ lại phần lớn âm thay vì hắt về.', '"Thick" does not mean reflective. Good reflectors are hard and smooth; curtains and foam are soft and porous, so they keep most of the sound instead of sending it back.'))
          ], b('Bề mặt quyết định âm dội mạnh hay yếu; khoảng cách quyết định âm dội về sớm hay muộn.', 'The surface decides how strong a reflection is; the distance decides how late it comes.')),

          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: b('Xếp mỗi bề mặt trong nhà vào nhóm phản xạ âm tốt hay phản xạ âm kém.', 'Sort each surface at home into good or poor sound reflectors.'),
            buckets: [ { id: 'good', label: b('Phản xạ âm tốt', 'Reflects sound well') }, { id: 'poor', label: b('Phản xạ âm kém (hấp thụ tốt)', 'Reflects poorly (absorbs well)') } ],
            items: [
              { text: b('Tường phòng tắm lát gạch men', 'Tiled bathroom wall'), bucket: 'good', feedback: b('Gạch men cứng, nhẵn nên âm dội lại gần hết, phòng tắm vì vậy nghe vang.', 'Tiles are hard and smooth: almost all the sound bounces back, so bathrooms sound boomy.') },
              { text: b('Cửa kính', 'Glass window'), bucket: 'good', feedback: b('Kính cứng và rất nhẵn nên phản xạ âm tốt.', 'Glass is hard and very smooth, so it reflects sound well.') },
              { text: b('Mặt bàn đá hoa', 'Marble table top'), bucket: 'good', feedback: b('Đá cứng, mặt nhẵn nên dội âm tốt.', 'Stone is hard with a smooth face: it reflects well.') },
              { text: b('Rèm nhung dày', 'Thick velvet curtain'), bucket: 'poor', feedback: b('Vải dày, mềm, nhiều sợi nên âm lọt vào, mất năng lượng và ít dội lại.', 'Thick, soft, fibrous cloth: sound gets in and loses energy, little comes back.') },
              { text: b('Ghế sofa đệm mút', 'Foam-cushioned sofa'), bucket: 'poor', feedback: b('Mút xốp đầy lỗ nhỏ, hút âm tốt.', 'Foam is full of tiny holes and absorbs sound well.') },
              { text: b('Thảm len trải sàn', 'Woollen rug'), bucket: 'poor', feedback: b('Len mềm, xốp nên hút bớt âm, vì vậy phòng có thảm bớt vang.', 'Wool is soft and porous: it absorbs sound, so a carpeted room echoes less.') },
              { text: b('Chăn bông', 'Cotton quilt'), bucket: 'poor', feedback: b('Bông mềm, xốp như mút nên phản xạ âm kém.', 'Cotton wadding is soft and porous like foam: a poor reflector.') }
            ],
            explain: b('Cứng và nhẵn thì dội âm tốt; mềm, xốp, gồ ghề thì dội kém vì hút hoặc tán âm đi.', 'Hard and smooth reflects well; soft, porous or rough reflects poorly because it absorbs or scatters the sound.') },

          mcq('p-farther', 'what-if', b('Con đứng trước vách núi ở Ninh Bình, cách 20 m, hét và nghe tiếng vang. Nếu con lùi ra xa gấp đôi (40 m) thì thời gian chờ tiếng vang so với trước sẽ thế nào?', 'You stand 20 m from a cliff in Ninh Binh, shout and hear the echo. If you step back to twice the distance (40 m), how long does the echo take compared with before?'), [
            ok(b('Lâu gấp đôi, vì quãng đường gấp đôi', 'Twice as long, because the path is twice as long'), b('Đường đi và đường về đều dài gấp đôi, tốc độ âm như cũ, nên thời gian cũng gấp đôi, từ khoảng 0,12 s lên khoảng 0,24 s. Đúng như nhiệm vụ 3 của thí nghiệm.', 'The way there and the way back are both twice as long and the speed is unchanged, so the time doubles: from about 0.12 s to about 0.24 s. Just as in task 3 of the lab.')),
            no(b('Lâu gấp bốn, vì đi cả đi lẫn về', 'Four times as long, because it goes there and back'), b('Đi và về làm quãng đường thành 2d, chứ không làm nó tăng theo d × d. Khi d gấp đôi thì 2d cũng chỉ gấp đôi. (Gấp bốn là chuyện của quãng đường phanh, một quy luật khác.)', 'There-and-back makes the path 2d; it does not make it grow like d × d. When d doubles, 2d only doubles. (Four times belongs to braking distance, a different rule.)')),
            no(b('Như cũ, vì tốc độ âm không đổi', 'The same, because the speed of sound has not changed'), b('Tốc độ không đổi thật, nhưng quãng đường dài hơn thì cần nhiều thời gian hơn (t = s : v). Trong thí nghiệm, kéo vách ra xa làm vạch cam dịch sang phải.', 'The speed is indeed the same, but a longer path takes more time (t = s / v). In the lab, moving the wall away pushed the orange spike to the right.'))
          ], b('Thời gian tiếng vang tỉ lệ thuận với khoảng cách tới mặt chắn: t = 2d : v.', 'Echo time is proportional to the distance to the surface: t = 2d / v.')),

          { id: 'p-well', type: 'numeric', kind: 'compute',
            prompt: b('Con hét về phía một vách đá và nghe tiếng vang sau 0,6 giây. Vách đá cách con khoảng bao nhiêu mét? (Âm trong không khí khoảng 340 m/s.)', 'You shout towards a rock face and hear the echo 0.6 seconds later. About how many metres away is the rock face? (Sound in air: about 340 m/s.)'),
            answer: 102, tolerance: 2, unit: b('m', 'm'),
            commonErrors: [
              { value: 204, feedback: b('204 m là quãng âm đi cả tới vách lẫn quay về. Vách chỉ cách con một nửa quãng đó.', '204 m is the whole trip to the rock and back. The rock is only half that distance away.') },
              { value: 566.7, feedback: b('Con đã lấy 340 : 0,6. Quãng đường = tốc độ × thời gian, nên phải nhân rồi chia đôi.', 'You worked out 340 / 0.6. Distance = speed × time, so multiply, then halve.') },
              { value: 450, feedback: b('Con đã dùng tốc độ âm trong nước biển (1 500 m/s), nhưng tiếng hét tới vách đá đi trong không khí, khoảng 340 m/s.', 'You used the speed of sound in sea water (1,500 m/s), but your shout reaches the rock face through air, about 340 m/s.') }
            ],
            wrongFeedback: b('Trong 0,6 s âm đi được 340 × 0,6 mét, gồm đường tới vách và đường quay về. Vách cách con bao nhiêu?', 'In 0.6 s sound covers 340 × 0.6 metres, there and back. How far away is the rock?'),
            explain: b('340 × 0,6 = 204 m (đi và về), 204 : 2 = 102 m. Công thức: d = v × t : 2.', '340 × 0.6 = 204 m (there and back), 204 / 2 = 102 m. Rule: d = v × t / 2.') },

          mcq('p-connect', 'connect', b('Hai tàu vũ trụ đứng cách nhau 1 km ngoài không gian. Phi hành gia trong tàu A gõ mạnh vào vỏ tàu, định đo tiếng vang dội từ tàu B để biết khoảng cách. Cách này có dùng được không?', 'Two spaceships are 1 km apart in space. An astronaut in ship A bangs hard on the hull, hoping to time an echo from ship B to find the distance. Will this work?'), [
            ok(b('Không được, vì giữa hai tàu là chân không, không truyền âm', 'No, because between the ships is a vacuum, which carries no sound'), b('Âm là dao động phải được các hạt của môi trường chuyền đi (bài Sóng âm). Giữa hai tàu không có hạt nào, nên âm không tới được tàu B, cũng không có gì dội về.', 'Sound is a vibration passed on by the particles of a medium (Sound Waves lesson). There are no particles between the ships, so the sound never reaches ship B and nothing comes back.')),
            no(b('Được, nhưng phải chờ rất lâu vì không gian rộng', 'Yes, but the echo takes very long because space is huge'), b('Khoảng cách chỉ 1 km; trong không khí âm đi quãng đó mất chưa tới 3 giây. Vấn đề không phải là xa, mà là không có môi trường để âm đi.', 'The gap is only 1 km; in air sound would cover it in under 3 seconds. The problem is not distance but having no medium to travel through.')),
            no(b('Được, vì vỏ kim loại của tàu B phản xạ âm rất tốt', 'Yes, because ship B\'s metal hull reflects sound very well'), b('Vỏ kim loại cứng, nhẵn thì dội âm tốt thật, nhưng chỉ khi âm tới được nó. Ngoài không gian, âm từ tàu A không đi ra khỏi vỏ tàu A.', 'A hard, smooth metal hull would reflect well, but only if sound could reach it. In space, the sound from ship A never leaves ship A\'s hull.'))
          ], b('Muốn có tiếng vang phải có môi trường truyền âm cả lúc đi lẫn lúc về. Tàu vũ trụ dùng sóng vô tuyến hoặc ánh sáng (đi được trong chân không) để đo khoảng cách.', 'An echo needs a medium both ways. Spacecraft use radio waves or light (which cross a vacuum) to measure distance.')),

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: b('Sắp xếp các bước đo độ sâu biển bằng sonar, từ bước đầu tiên đến bước cuối cùng.', 'Put the steps of measuring sea depth with sonar in order, from FIRST to LAST:'),
            items: [
              { text: b('Máy ở đáy tàu phát sóng âm xuống', 'The device under the hull sends sound down') },
              { text: b('Sóng âm truyền trong nước tới đáy biển', 'The sound travels through the water to the sea floor') },
              { text: b('Đáy biển phản xạ sóng âm ngược lên', 'The sea floor reflects the sound back up') },
              { text: b('Máy thu nhận âm dội và đo thời gian t', 'The receiver picks up the echo and measures the time t') },
              { text: b('Tính độ sâu h = 1 500 × t : 2', 'Work out the depth h = 1,500 × t / 2') }
            ],
            wrongFeedback: b('Hãy dõi theo đường đi của âm. Âm được phát ra, đi xuống, gặp đáy thì dội lên, rồi mới tới máy thu. Chỉ khi có t mới tính được độ sâu.', 'Follow the sound: sent out, goes down, reflects off the floor, then reaches the receiver. Only once you have t can you work out the depth.'),
            explain: b('Thời gian t gồm cả lượt xuống và lượt lên, nên độ sâu bằng một nửa quãng đường âm đi.', 'The time t covers the trip down and the trip up, so the depth is half the distance the sound travelled.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: b('Tiếng ồn và tiếng vang có ở quanh con mỗi ngày, từ karaoke nhà bên, lớp học sát đường, quán cà phê đông khách đến chiếc tàu cá ngoài biển. Con hãy dùng chuỗi "nguồn → đường truyền → tai" và công thức tiếng vang để giải quyết.',
          'Noise and echoes are around you every day: karaoke next door, a classroom by a busy road, a crowded cafe, a fishing boat at sea. Use the chain "source → path → ear" and the echo rule to deal with them.'),
        questions: [
          mcq('a-karaoke', 'real-world', b('Nhà hàng xóm hát karaoke bằng loa kéo tới 11 giờ đêm, con không ngủ được. Cách nào giảm tiếng ồn ngay tại nguồn?', 'The neighbours sing karaoke on a big speaker until 11 at night and you cannot sleep. Which way reduces the noise right AT THE SOURCE?'), [
            ok(b('Nhà bên vặn nhỏ loa và hát sớm hơn', 'The neighbours turn it down and finish earlier'), b('Loa phát ra ít năng lượng âm hơn ngay từ đầu, nên mọi nhà trong xóm đều bớt ồn, không riêng nhà con. Người lớn nhà con có thể sang nói chuyện nhẹ nhàng.', 'The speaker sends out less sound energy in the first place, so every house nearby is quieter, not just yours. A grown-up from your family can go and ask politely.')),
            no(b('Nhà mình đóng kín cửa sổ và kéo rèm thật dày', 'Your family shuts the windows and draws thick curtains'), b('Cửa kín và rèm dày giúp thật, nhưng chúng nằm trên đường truyền vào nhà con. Loa bên kia vẫn phát to như cũ và các nhà khác vẫn bị ồn.', 'Shut windows and thick curtains do help, but they act on the path into your home. The speaker next door is still just as loud, and other homes still suffer.')),
            no(b('Con nhét nút bịt tai cho dễ ngủ khi đi nằm', 'You put in earplugs so you can sleep'), b('Nút bịt tai tác động ở tai người nghe, khâu cuối của chuỗi. Tiếng karaoke vẫn được phát ra to như trước.', 'Earplugs act at the listener\'s ear, the last link of the chain. The karaoke is still being produced just as loudly.'))
          ], b('Giảm tại nguồn có lợi cho tất cả mọi người; chặn đường truyền và bịt tai chỉ bảo vệ một chỗ, một người.', 'Cutting noise at the source helps everyone; blocking the path or the ears protects only one place or one person.')),

          mcq('a-classroom', 'real-world', b('Lớp học của con sát một đường lớn, xe tải và còi xe làm cả lớp khó nghe cô giảng. Nhà trường nên làm gì để giảm tiếng xe lọt vào lớp?', 'Your classroom is right by a busy road; lorries and horns make it hard to hear the teacher. What should the school do to cut the traffic noise getting in?'), [
            ok(b('Lắp cửa kính kín khít và trồng dải cây dày ven đường', 'Fit tight glass windows and plant a thick belt of trees by the road'), b('Cả hai đều cắt ở đường truyền. Kính kín chặn âm đi qua, còn dải cây nhiều lá làm âm tán ra và yếu bớt trước khi tới lớp.', 'Both act on the path: tight glass blocks sound from passing, and a leafy belt of trees scatters and weakens it before it reaches the room.')),
            no(b('Dán mút tiêu âm lên trần để chặn tiếng ngoài đường', 'Stick acoustic foam on the ceiling to keep street noise out'), b('Mút làm âm trong lớp bớt dội, nhưng không chặn âm từ cửa sổ, khe cửa đi vào. Tiêu âm không phải là cách âm.', 'Foam makes the classroom echo less, but it does not stop sound coming in through windows and gaps. Absorbing is not blocking.')),
            no(b('Sơn tường lớp bằng sơn bóng để hắt tiếng ồn ngược ra đường', 'Paint the classroom walls glossy so the noise bounces back out to the road'), b('Tiếng xe lọt vào qua cửa sổ, cửa ra vào. Tường bóng bên trong lớp chỉ làm mọi âm đã vào lớp dội qua dội lại nhiều hơn, lớp còn ồn hơn.', 'Traffic noise comes in through the windows and door. Glossy walls inside only make every sound already in the room bounce around more, so the room gets noisier.'))
          ], b('Muốn giữ tiếng ồn ở ngoài thì chặn đường truyền bằng vật dày, kín và cây xanh. Muốn trong phòng bớt vang thì dùng vật mềm, xốp.', 'To keep noise out, block the path with thick, airtight barriers and trees. To make a room echo less, use soft, porous materials.')),

          mcq('a-cafe', 'explain', b('Một quán cà phê lát gạch men, trần bê tông, bàn ghế inox. Khi đông khách thì quán ồn ào, ai cũng phải nói to. Giải thích nào đúng nhất?', 'A cafe has tiled floors, a concrete ceiling and steel furniture. When it is busy it gets loud and everyone has to shout. Which explanation is best?'), [
            ok(b('Mặt cứng, nhẵn dội âm nhiều lần nên tiếng ồn dồn lại', 'Hard, smooth surfaces bounce sound many times, so noise builds up'), b('Mỗi câu nói dội qua lại giữa sàn, trần, bàn ghế trước khi tắt, chồng lên các câu nói khác. Thêm rèm, nệm ghế, tranh vải, tấm trần hút âm sẽ làm quán dịu hẳn.', 'Each voice bounces between floor, ceiling and furniture before dying away, piling onto other voices. Adding curtains, seat cushions, fabric panels or absorbing ceiling tiles would calm it a lot.')),
            no(b('Chỉ do khách đông nói to; tường, bàn ghế không ảnh hưởng gì', 'It is only the crowd talking; the walls and furniture make no difference'), b('Khách đông là nguồn ồn thật, nhưng cùng số khách đó trong một quán có rèm, đệm, thảm thì nghe dịu hơn hẳn. Bề mặt quyết định âm dội mạnh hay yếu.', 'The crowd is a real source, but the same crowd in a cafe with curtains, cushions and rugs sounds much calmer. Surfaces decide how strong the reflections are.')),
            no(b('Gạch men hút tiếng nói nên khách phải nói to', 'Tiles swallow voices, so people must shout'), b('Gạch men cứng, nhẵn nên dội âm tốt chứ không hút âm. Khách phải nói to vì tiếng dội của cả quán lấn át, không phải vì tiếng bị hút mất.', 'Tiles are hard and smooth, so they reflect sound; they do not absorb it. People shout because the whole room\'s reflections drown them out, not because their voices are swallowed.'))
          ], b('Phòng nhiều mặt cứng, nhẵn thì âm dội nhiều lần và kéo dài; thêm vật mềm, xốp để hút bớt.', 'A room full of hard, smooth surfaces makes sound bounce many times and linger; add soft, porous things to absorb it.')),

          { id: 'a-depth', type: 'numeric', kind: 'compute',
            prompt: b('Một tàu cá ngoài biển Đông bật máy dò sonar. Âm dội từ đáy biển về sau 0,8 giây. Biển ở đó sâu khoảng bao nhiêu mét? (Âm trong nước biển khoảng 1 500 m/s.)', 'A fishing boat in the East Sea turns on its sonar. The echo from the sea floor comes back after 0.8 seconds. About how many metres deep is the sea there? (Sound in sea water: about 1,500 m/s.)'),
            answer: 600, tolerance: 5, unit: b('m', 'm'),
            commonErrors: [
              { value: 1200, feedback: b('1 200 m là cả lượt xuống và lượt lên. Đáy biển chỉ cách tàu một nửa.', '1,200 m is the trip down and back up. The floor is only half that far from the boat.') },
              { value: 136, feedback: b('Con đã dùng 340 m/s của không khí. Sóng sonar đi trong nước, khoảng 1 500 m/s.', 'You used 340 m/s, the speed in air. The sonar pulse travels in water, about 1,500 m/s.') },
              { value: 272, feedback: b('Con đã dùng tốc độ âm trong không khí và quên chia đôi. Sóng sonar đi trong nước biển, khoảng 1 500 m/s.', 'You used the speed in air and forgot to halve. The sonar pulse travels in sea water, about 1,500 m/s.') }
            ],
            wrongFeedback: b('Trong 0,8 s âm đi 1 500 × 0,8 mét trong nước, gồm lượt xuống và lượt lên. Độ sâu là bao nhiêu?', 'In 0.8 s sound covers 1,500 × 0.8 metres in water, down and back up. What is the depth?'),
            explain: b('1 500 × 0,8 = 1 200 m (xuống và lên), 1 200 : 2 = 600 m.', '1,500 × 0.8 = 1,200 m (down and up), 1,200 / 2 = 600 m.') }
        ],
        mission: b('Đi cùng người lớn tới một bãi đất rộng hoặc sân trường, đứng trước một bức tường lớn hay dãy nhà, xa đường xe chạy. (1) Đứng cách khoảng 40 bước, vỗ tay mạnh một cái. Con có nghe tiếng vang không? (2) Mỗi lần tiến lại 5 bước rồi vỗ tiếp. Tới khoảng bao nhiêu bước thì con không còn tách được hai tiếng? Một bước của con khoảng 0,5 m, nên hãy đổi ra mét và so với mốc 11–17 m của bài. (3) Ở nhà, con nói một câu trong phòng tắm lát gạch, rồi nói lại trong phòng có nhiều chăn gối. Giọng con nghe khác nhau thế nào?',
          'Go with an adult to an open space or the schoolyard and stand in front of a big wall or building, away from traffic. (1) Stand about 40 steps away and clap hard once: is there an echo? (2) Walk 5 steps closer each time and clap again. At about how many steps can you no longer hear two sounds? One of your steps is about 0.5 m: convert to metres and compare with the 11–17 m marks in the lesson. (3) At home: say a sentence in a tiled bathroom, then in a room full of quilts and pillows. How does your voice sound different?')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'r-two-legs', front: b('Vì sao khi tính tiếng vang phải dùng 2d chứ không phải d?', 'Why does echo maths use 2d, not d?'),
            back: b('Vì âm phải đi từ nguồn tới mặt chắn rồi quay về tai: d đi và d về.', 'Because sound goes from the source to the surface and then back to the ear: d there and d back.') },
          { id: 'r-blend', front: b('Phòng ngủ nhỏ không có tiếng vang. Như vậy âm có bị phản xạ không?', 'A small bedroom has no echo. Does sound reflect there?'),
            back: b('Có. Âm dội về quá sớm nên hoà vào âm trực tiếp, chỉ làm tiếng nghe to và "đầy" hơn.', 'Yes. The reflection comes back too soon and blends with the direct sound, just making it louder and fuller.'),
            figure: { svg: figRuler, alt: b('Thước thời gian: vách 3 m, âm phản xạ sau 18 ms, hoà vào; vách 20 m, sau 118 ms, tách ra.', 'Time ruler: wall at 3 m, reflection after 18 ms, blends in; wall at 20 m, after 118 ms, heard apart.') } },
          { id: 'r-threshold', front: b('Vì sao phải đứng cách vách khoảng 11 m trở lên mới dễ nghe tiếng vang?', 'Why do you need to be about 11 m or more from a wall to hear an echo easily?'),
            back: b('Tai cần âm dội trễ khoảng 1/15 s mới tách được. Trong 1/15 s âm đi khoảng 23 m, tức 11 m đi và 11 m về. Đây là mốc gần đúng, mỗi người mỗi khác.', 'The ear needs the reflection about 1/15 s late to split it. In 1/15 s sound covers about 23 m: 11 m there and 11 m back. It is a rough mark that varies.') },
          { id: 'r-materials', front: b('Cho hai ví dụ vật phản xạ âm tốt và hai ví dụ vật phản xạ âm kém. Chúng khác nhau ở đâu?', 'Give two good and two poor sound reflectors. How do they differ?'),
            back: b('Tốt là gạch men, kính (cứng, nhẵn). Kém là rèm nhung, mút xốp (mềm, xốp, hút âm).', 'Good: tiles, glass (hard, smooth). Poor: velvet curtains, foam (soft, porous, absorbing).') },
          { id: 'r-absorb', front: b('Câu sau đúng hay sai? "Dán mút tiêu âm khắp phòng thì hàng xóm không nghe thấy tiếng con tập trống." Hãy giải thích.', 'True or false: "Cover the room in acoustic foam and the neighbours will not hear your drum practice." Explain.'),
            back: b('Sai. Mút chỉ làm phòng bớt dội. Muốn chặn âm đi ra cần tường dày, cửa kín, vật nặng.', 'False. Foam only makes the room echo less. To stop sound getting out you need thick walls, tight doors and heavy barriers.') },
          { id: 'r-sonar', front: b('Sonar đo độ sâu biển thế nào? Vì sao phải chia đôi?', 'How does sonar measure sea depth? Why halve?'),
            back: b('Phát âm xuống rồi đo thời gian t cho tới khi âm dội về, sau đó tính h = 1 500 × t : 2. Chia đôi vì t gồm cả lượt xuống và lượt lên.', 'Send sound down and time the echo: h = 1,500 × t / 2. Halve because t covers the trip down and back up.') },
          { id: 'r-bat', front: b('Dơi bay trong đêm tối mà không va vào cành cây. Chúng làm thế nào?', 'Bats fly in the dark without hitting branches. How?'),
            back: b('Dơi phát siêu âm rồi nghe âm dội. Âm dội về càng sớm thì vật càng gần.', 'They send out ultrasound and listen for echoes: the sooner an echo returns, the closer the object.') },
          { id: 'r-noise', front: b('Nêu ba khâu có thể tác động để chống ô nhiễm tiếng ồn, mỗi khâu một ví dụ.', 'Name the three links where you can fight noise pollution, with one example each.'),
            back: b('Ở nguồn thì vặn nhỏ loa. Ở đường truyền thì đóng cửa kín, trồng cây. Ở người nghe thì đứng xa nguồn, đeo nút bịt tai.', 'Source: turn the speaker down. Path: shut the door tight, plant trees. Listener: stay far away, earplugs.'),
            figure: { svg: figNoise, alt: b('Chuỗi nguồn, đường truyền, người nghe và các cách giảm ồn ở mỗi khâu.', 'The chain source, path, listener, with ways to cut noise at each link.') } },
          { id: 'r-light', front: b('Âm và ánh sáng giống và khác nhau thế nào khi gặp mặt chắn?', 'How are sound and light alike and different when they meet a surface?'),
            back: b('Giống nhau ở chỗ cả hai đều phản xạ, mặt nhẵn dội gọn, mặt gồ ghề tán ra. Khác nhau ở chỗ ánh sáng đi qua được chân không còn âm thì không.', 'Alike: both reflect; smooth surfaces send them back neatly, rough ones scatter. Different: light crosses a vacuum, sound cannot.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

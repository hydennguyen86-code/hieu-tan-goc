/* [Sonnet-C] s3-day-night - lesson for grade 3 (Nature & Society): why do we have day and night?
 * Short sentences, few words, many pictures. All text and drawings are original.
 * Scope guard: day/night = the Earth spinning on its axis. The year (orbit) is only named, to keep the two apart. No seasons.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', GREEN = '#15803d', ME = '#dc2626', FR = '#2563eb', AMBER = '#f59e0b', MUTED = '#64748b';

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>';
  }
  function arrow(x1, y1, x2, y2, color, id, sw) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>' +
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (sw || 6) + '" stroke-linecap="round" marker-end="url(#' + id + ')"/>';
  }
  function sun(cx, cy, r) {
    var rays = '';
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; rays += '<line x1="' + (cx + Math.cos(a) * (r + 8)).toFixed(1) + '" y1="' + (cy + Math.sin(a) * (r + 8)).toFixed(1) + '" x2="' + (cx + Math.cos(a) * (r + 22)).toFixed(1) + '" y2="' + (cy + Math.sin(a) * (r + 22)).toFixed(1) + '" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>'; }
    return rays + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="4"/>';
  }
  /** Earth seen from above the North Pole, lit half on the left (Sun on the left). */
  function earth(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#93c5fd"/>' +
      '<path d="M' + (cx + r * 0.2) + ',' + (cy - r * 0.1) + ' C' + (cx + r * 0.5) + ',' + (cy - r * 0.25) + ' ' + (cx + r * 0.78) + ',' + (cy - r * 0.1) + ' ' + (cx + r * 0.72) + ',' + (cy + r * 0.17) + ' C' + (cx + r * 0.66) + ',' + (cy + r * 0.4) + ' ' + (cx + r * 0.4) + ',' + (cy + r * 0.6) + ' ' + (cx + r * 0.22) + ',' + (cy + r * 0.42) + ' Z" fill="#86efac" stroke="#16a34a" stroke-width="3"/>' +
      '<path d="M' + (cx - r * 0.7) + ',' + (cy + r * 0.25) + ' C' + (cx - r * 0.5) + ',' + (cy + r * 0.1) + ' ' + (cx - r * 0.3) + ',' + (cy + r * 0.18) + ' ' + (cx - r * 0.26) + ',' + (cy + r * 0.4) + ' C' + (cx - r * 0.22) + ',' + (cy + r * 0.62) + ' ' + (cx - r * 0.44) + ',' + (cy + r * 0.74) + ' ' + (cx - r * 0.62) + ',' + (cy + r * 0.62) + ' Z" fill="#86efac" stroke="#16a34a" stroke-width="3"/>' +
      '<path d="M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 1 ' + cx + ',' + (cy + r) + ' Z" fill="rgba(15,23,42,0.58)"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#1e3a8a" stroke-width="4"/>';
  }
  /** A child on the rim at angle a (maths degrees). */
  function kidAt(cx, cy, r, a, color) {
    var rad = a * Math.PI / 180, x1 = cx + Math.cos(rad) * r, y1 = cy - Math.sin(rad) * r, x2 = cx + Math.cos(rad) * (r + 20), y2 = cy - Math.sin(rad) * (r + 20);
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="' + (cx + Math.cos(rad) * (r + 30)).toFixed(1) + '" cy="' + (cy - Math.sin(rad) * (r + 30)).toFixed(1) + '" r="11" fill="' + color + '" stroke="#fff" stroke-width="3"/>';
  }
  function searchUrl(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }

  /* Figure 1 (hook): you in the dark, a friend in the light */
  var figHook = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="300" fill="#f1f5f9"/>' +
    sun(86, 150, 40) + T(86, 232, 'Mặt Trời', 'Sun', { size: 17, weight: 800, fill: '#92400e' }) +
    arrow(150, 120, 260, 120, AMBER, 'fhk-a', 4) + arrow(150, 150, 260, 150, AMBER, 'fhk-b', 4) + arrow(150, 180, 260, 180, AMBER, 'fhk-c', 4) +
    earth(400, 150, 95) + kidAt(400, 150, 95, 180, FR) + kidAt(400, 150, 95, 0, ME) +
    T(258, 56, 'Bạn: ban ngày', 'Friend: day', { size: 17, weight: 800, fill: FR }) +
    T(560, 56, 'Con: ban đêm', 'You: night', { size: 17, weight: 800, fill: ME }) +
    T(400, 278, 'Nhìn từ phía trên cực Bắc (hình không đúng tỉ lệ)', 'Seen from above the North Pole (not to scale)', { size: 14, fill: MUTED }) +
    '</svg>';

  /* Figure 2 (why): torch and ball */
  var figBall = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="300" fill="#f1f5f9"/>' +
    '<rect x="40" y="128" width="96" height="44" rx="10" fill="#475569" stroke="#1e293b" stroke-width="3"/><path d="M136,118 L176,100 L176,200 L136,182 Z" fill="#fde047" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>' +
    arrow(190, 130, 290, 130, AMBER, 'fb-a', 5) + arrow(190, 150, 290, 150, AMBER, 'fb-b', 5) + arrow(190, 170, 290, 170, AMBER, 'fb-c', 5) +
    '<circle cx="420" cy="150" r="90" fill="#fde68a" stroke="#1e293b" stroke-width="4"/>' +
    '<path d="M420,60 A90,90 0 0 1 420,240 Z" fill="rgba(15,23,42,0.62)"/>' +
    '<circle cx="420" cy="150" r="90" fill="none" stroke="#1e293b" stroke-width="4"/>' +
    T(360, 154, 'NGÀY', 'DAY', { size: 20, weight: 800, fill: '#78350f' }) + T(484, 154, 'ĐÊM', 'NIGHT', { size: 20, weight: 800, fill: '#f8fafc' }) +
    T(88, 232, 'Đèn pin = Mặt Trời', 'Torch = Sun', { size: 16, weight: 800, fill: INK }) +
    T(420, 270, 'Quả bóng = Trái Đất', 'Ball = Earth', { size: 16, weight: 800, fill: INK }) +
    '</svg>';

  /* Figure 3 (why): why the Sun seems to rise in the east */
  var figSpin = '<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="340" fill="#f1f5f9"/>' +
    sun(70, 175, 36) + arrow(130, 135, 240, 135, AMBER, 'fs-a', 4) + arrow(130, 175, 240, 175, AMBER, 'fs-b', 4) + arrow(130, 215, 240, 215, AMBER, 'fs-c', 4) +
    earth(380, 175, 95) +
    '<path d="' + KL.svg.arcPath(380, 175, 128, -48, 48) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" marker-end="url(#fsr)"/>' +
    '<defs><marker id="fsr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + GREEN + '"/></marker></defs>' +
    kidAt(380, 175, 95, 90, ME) + kidAt(380, 175, 95, 270, '#7c3aed') +
    T(590, 160, 'Trái Đất quay', 'Earth turns', { size: 16, weight: 800, fill: GREEN }) +
    T(590, 202, 'tây sang đông', 'west to east', { size: 16, weight: 800, fill: GREEN }) +
    T(420, 56, 'Bình minh', 'Sunrise', { size: 17, weight: 800, fill: ME, anchor: 'start' }) +
    T(420, 306, 'Hoàng hôn', 'Sunset', { size: 17, weight: 800, fill: '#6d28d9', anchor: 'start' }) +
    '</svg>';

  /* Figure 4 (summary): one-picture map */
  var figMap = '<svg viewBox="0 0 760 470" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="760" height="470" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,235 L130,100"/><path d="M380,235 L380,100"/><path d="M380,235 L630,100"/><path d="M380,235 L190,370"/><path d="M380,235 L570,370"/></g>' +
    box(290, 175, 180, 120, '#dbeafe', '#1d4ed8') +
    '<g transform="translate(380 258) scale(0.28)">' + earth(0, 0, 95) + '</g>' +
    T(380, 205, 'NGÀY VÀ ĐÊM', 'DAY AND NIGHT', { size: 20, weight: 800, fill: '#1e3a8a' }) +
    box(20, 30, 220, 110, '#fef9c3', '#a16207') + T(130, 60, 'Mặt Trời', 'The Sun', { size: 19, weight: 800, fill: '#713f12' }) +
    T(130, 98, 'chiếu sáng một nửa Trái Đất', 'lights half of the Earth', { size: 14, fill: INK }) +
    box(270, 30, 220, 110, '#ffffff', MUTED) + T(380, 60, 'Trái Đất tự quay', 'The Earth spins', { size: 19, weight: 800, fill: INK }) +
    T(380, 98, 'một vòng khoảng 24 giờ', 'once in about 24 hours', { size: 14, fill: INK }) +
    box(520, 30, 220, 110, '#dcfce7', GREEN) + T(630, 60, 'Một nơi: ngày rồi đêm', 'One place: day, then night', { size: 17, weight: 800, fill: '#14532d' }) +
    T(630, 98, 'lần lượt vào nửa sáng, nửa tối', 'goes into the lit, then dark half', { size: 14, fill: INK }) +
    box(80, 370, 220, 90, '#fee2e2', ME) + T(190, 400, 'Mọc phía đông, lặn phía tây', 'Rises towards east, sets towards west', { size: 15, weight: 800, fill: '#7f1d1d' }) +
    T(190, 436, 'vì Trái Đất quay', 'because the Earth turns', { size: 14, fill: INK }) +
    box(460, 370, 220, 90, '#e0e7ff', '#4338ca') + T(570, 400, 'Chỗ này ngày, chỗ kia đêm', 'Day here, night there', { size: 17, weight: 800, fill: '#312e81' }) +
    T(570, 436, 'ở hai phía đối diện', 'on opposite sides', { size: 14, fill: INK }) +
    '</svg>';

  /* Figure 5 (apply): torch and ball with a sticker */
  var figSticker = '<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="280" fill="#f1f5f9"/>' +
    '<rect x="40" y="108" width="96" height="44" rx="10" fill="#475569" stroke="#1e293b" stroke-width="3"/><path d="M136,98 L176,80 L176,180 L136,162 Z" fill="#fde047" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>' +
    arrow(190, 110, 290, 110, AMBER, 'fst-a', 5) + arrow(190, 130, 290, 130, AMBER, 'fst-b', 5) + arrow(190, 150, 290, 150, AMBER, 'fst-c', 5) +
    '<circle cx="420" cy="130" r="86" fill="#93c5fd" stroke="#1e293b" stroke-width="4"/>' +
    '<path d="M420,44 A86,86 0 0 1 420,216 Z" fill="rgba(15,23,42,0.62)"/>' +
    '<circle cx="420" cy="130" r="86" fill="none" stroke="#1e293b" stroke-width="4"/>' +
    '<circle cx="482" cy="86" r="11" fill="' + ME + '" stroke="#fff" stroke-width="3"/>' +
    T(560, 90, 'Nhãn dán', 'Sticker', { size: 16, weight: 800, fill: ME }) +
    '<path d="M456,200 C486,186 506,168 516,146" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" marker-end="url(#fst-r)"/>' +
    '<defs><marker id="fst-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + GREEN + '"/></marker></defs>' +
    T(420, 258, 'Đèn pin đứng yên. Chỉ quay quả bóng.', 'The torch stays still. Only turn the ball.', { size: 16, weight: 800, fill: INK }) +
    '</svg>';

  KL.registerLesson({
    id: 's3-day-night',
    version: 1,
    minutes: 18,
    summary: { vi: 'Vì sao nơi này là ngày thì nơi kia là đêm? Vì Trái Đất tròn và đang tự quay.', en: 'Why is it day in one place and night in another? Because the Earth is round and spinning.' },

    terms: [
      { vi: 'ngày', en: 'day' },
      { vi: 'đêm', en: 'night' },
      { vi: 'Trái Đất', en: 'Earth' },
      { vi: 'Mặt Trời', en: 'Sun' },
      { vi: 'trục', en: 'axis', note: { vi: 'đường thẳng tưởng tượng xuyên qua Trái Đất, từ cực Bắc đến cực Nam', en: 'an imaginary line through the Earth, from the North Pole to the South Pole' } },
      { vi: 'quay', en: 'spin' },
      { vi: 'phía đông', en: 'east' },
      { vi: 'phía tây', en: 'west' },
      { vi: 'bình minh', en: 'sunrise' },
      { vi: 'hoàng hôn', en: 'sunset' },
      { vi: 'cực Bắc', en: 'North Pole' }
    ],

    videos: [
      { kind: 'video', lang: 'en', source: 'Crash Course Kids', verified: '2026-11-28',
        title: { vi: 'Trái Đất quay và quay quanh Mặt Trời (có cả phần về một năm, xem cùng bố mẹ)', en: 'Earth\'s Rotation & Revolution (also covers the year, watch with a grown-up)' },
        url: 'https://www.youtube.com/watch?v=l64YwNl1wr0' },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Vì sao có ngày và đêm? (video tiếng Việt cho bé)', en: 'Why do we have day and night? (Vietnamese videos for kids)' },
        url: searchUrl('vì sao có ngày và đêm Trái Đất tự quay quanh trục cho bé') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ngày và đêm cho trẻ em (tiếng Anh dễ hiểu)', en: 'Day and night for kids (easy English)' },
        url: searchUrl('why do we have day and night for kids Earth spinning') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Buổi tối con gọi video cho một bạn ở nước rất xa, bên kia Trái Đất. Con đang ăn cơm tối. Nhưng bạn đang mặc đồng phục đi học, ngoài cửa sổ trời sáng!', en: 'In the evening you video call a friend in a country far away, on the other side of the Earth. You are having dinner. But your friend is in school uniform and the sky outside is bright!' },
        figure: { svg: figHook,
          alt: { vi: 'Mặt Trời ở bên trái chiếu sáng nửa Trái Đất bên trái. Bạn đứng ở nửa sáng, con đứng ở nửa tối, hai bạn ở hai phía đối diện.', en: 'The Sun on the left lights the left half of the Earth. Your friend stands in the lit half and you stand in the dark half, on opposite sides.' } },
        prompt: { vi: 'Vì sao chỗ con là đêm mà chỗ bạn là ngày?', en: 'Why is it night for you but day for your friend?' },
        options: [
          { text: { vi: 'Mặt Trời đi ngủ sau núi ở chỗ con, còn chỗ bạn thì chưa.', en: 'The Sun goes to sleep behind a mountain for you, but not for your friend.' } },
          { text: { vi: 'Trái Đất tròn và đang quay. Mặt Trời chỉ chiếu sáng một nửa.', en: 'The Earth is round and spinning. The Sun lights only half of it.' } },
          { text: { vi: 'Mây che Mặt Trời ở chỗ con.', en: 'Clouds cover the Sun where you are.' } }
        ],
        answer: 1,
        reveal: { vi: 'Mặt Trời lúc nào cũng chỉ chiếu sáng được một nửa Trái Đất. Nửa sáng là ban ngày, nửa tối là ban đêm. Trái Đất lại đang tự quay, nên nơi này sáng thì nơi đối diện tối.', en: 'The Sun can only light one half of the Earth at any time. The lit half has day and the dark half has night. The Earth is also spinning, so when one place is bright the opposite place is dark.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là Trái Đất nhìn từ phía trên cực Bắc. Mặt Trời ở bên trái. Chấm **đỏ** là con ở Việt Nam. Chấm **xanh** là bạn ở phía đối diện. Hãy quay Trái Đất: kéo thanh trượt, hoặc bấm nút "Quay". Nhìn hai ô bầu trời bên dưới nhé!', en: 'This is the Earth seen from above the North Pole. The Sun is on the left. The **red** dot is you in Viet Nam. The **blue** dot is your friend on the opposite side. Turn the Earth: drag the slider or press "Spin". Watch the two skies below!' },
        widget: 's3-day-night/spin-earth',
        tasks: [
          { id: 'sunrise', auto: true, text: { vi: 'Đưa con tới lúc bình minh. Nơi con đứng đang đi vào vùng sáng hay vùng tối?', en: 'Take yourself to sunrise. Is your spot entering the light or the dark?' } },
          { id: 'midnight', auto: true, text: { vi: 'Tìm lúc nửa đêm ở chỗ con. Bạn bên kia đang là buổi nào?', en: 'Find midnight where you are. What time of day is it for your friend?' } },
          { id: 'turn', auto: true, text: { vi: 'Quay Trái Đất đủ một vòng. Một vòng là bao nhiêu giờ?', en: 'Turn the Earth one full circle. How many hours is one circle?' } },
          { id: 'both', auto: true, text: { vi: 'Quay thật nhiều chỗ. Có lúc nào cả hai bạn cùng thấy Mặt Trời không?', en: 'Try many places. Is there a moment when both children see the Sun?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Con vừa thấy: Trái Đất quay thì ngày đổi thành đêm. Và chẳng bao giờ cả hai bạn cùng thấy Mặt Trời. Vì sao vậy? Ta thử với đèn pin và quả bóng.', en: 'You just saw it: when the Earth turns, day changes into night. And the two children never see the Sun at the same time. Why? Let us try a torch and a ball.' } },
          { type: 'figure', svg: figBall,
            alt: { vi: 'Đèn pin chiếu vào quả bóng. Nửa bóng quay về đèn thì sáng, ghi NGÀY. Nửa bóng bên kia tối, ghi ĐÊM.', en: 'A torch shines on a ball. The half facing the torch is bright, marked DAY. The other half is dark, marked NIGHT.' },
            caption: { vi: 'Đèn pin làm sáng gần một nửa quả bóng.', en: 'The torch lights almost half of the ball.' } },
          { type: 'chain', title: { vi: 'Vì sao có ngày và đêm?', en: 'Why do we have day and night?' }, items: [
            { vi: 'Mặt Trời toả sáng. Trái Đất hình cầu, nên Mặt Trời chỉ chiếu sáng được một nửa Trái Đất.', en: 'The Sun gives light. The Earth is a ball, so the Sun can only light half of it.' },
            { vi: 'Nửa quay về phía Mặt Trời có ánh sáng: đó là ban ngày. Nửa còn lại tối: đó là ban đêm.', en: 'The half facing the Sun has light: that is day. The other half is dark: that is night.' },
            { vi: 'Trái Đất tự quay quanh một trục, như con quay. Một vòng hết khoảng 24 giờ.', en: 'The Earth spins on an axis, like a top. One turn takes about 24 hours.' },
            { vi: 'Khi quay, mỗi nơi lần lượt đi vào nửa sáng, rồi đi vào nửa tối. Vì thế có ngày, rồi đêm, rồi lại ngày.', en: 'As it spins, each place goes into the lit half, then into the dark half. So we get day, then night, then day again.' },
            { vi: 'Chỗ này là ngày thì chỗ ở phía đối diện là đêm. Việt Nam giữa trưa thì phía bên kia Trái Đất đang gần nửa đêm.', en: 'When it is day in one place, the opposite place has night. When it is noon in Viet Nam, it is close to midnight on the far side of the Earth.' }
          ] },
          { type: 'check', question: { id: 'c-half', type: 'mcq',
            prompt: { vi: 'Vì sao chỉ một nửa Trái Đất có ánh sáng?', en: 'Why does only half of the Earth have light?' },
            options: [
              { text: { vi: 'Vì Trái Đất hình cầu. Ánh sáng chỉ tới phía quay về Mặt Trời.', en: 'Because the Earth is a ball. Light only reaches the side facing the Sun.' }, correct: true, feedback: { vi: 'Đúng. Giống quả bóng trước đèn pin: nửa sau bóng không được chiếu tới.', en: 'Yes. Like the ball in front of the torch: the back half is not reached by the light.' } },
              { text: { vi: 'Vì nửa kia bị mây che.', en: 'Because clouds cover the other half.' }, feedback: { vi: 'Mây chỉ che từng vùng nhỏ và đôi khi. Nửa tối của Trái Đất luôn có, kể cả nơi trời quang.', en: 'Clouds cover only small areas, and only sometimes. The dark half is always there, even where the sky is clear.' } },
              { text: { vi: 'Vì Mặt Trời tắt một nửa.', en: 'Because the Sun switches off half of itself.' }, feedback: { vi: 'Mặt Trời toả sáng đều mọi phía. Chỉ là Trái Đất hình cầu nên nửa kia nằm sau, không nhận được ánh sáng.', en: 'The Sun shines in all directions. It is just that the Earth is a ball, so the far half is behind it and gets no light.' } }
            ],
            explain: { vi: 'Vật hình cầu trước một nguồn sáng chỉ được chiếu sáng một nửa.', en: 'A ball in front of a light is only lit on one half.' } } },
          { type: 'figure', svg: figSpin,
            alt: { vi: 'Trái Đất nhìn từ trên cực Bắc, quay ngược chiều kim đồng hồ. Chấm đỏ ở phía trên vừa đi vào vùng sáng: bình minh. Chấm tím ở phía dưới sắp rời vùng sáng: hoàng hôn.', en: 'The Earth seen from above the North Pole, turning anticlockwise. The red dot at the top is just entering the light: sunrise. The purple dot at the bottom is about to leave the light: sunset.' },
            caption: { vi: 'Ta đi vào vùng sáng ở một phía và rời nó ở phía kia.', en: 'We enter the light on one side and leave it on the other.' } },
          { type: 'chain', title: { vi: 'Vì sao Mặt Trời mọc về phía đông, lặn về phía tây?', en: 'Why does the Sun rise towards the east and set towards the west?' }, items: [
            { vi: 'Trái Đất quay từ tây sang đông. Nhìn từ trên cực Bắc xuống, đó là ngược chiều kim đồng hồ.', en: 'The Earth turns from west to east. Seen from above the North Pole, that is anticlockwise.' },
            { vi: 'Chỗ con đứng cũng đi về phía đông, và đi vào vùng sáng. Vùng sáng nằm ngay phía đông của con.', en: 'Your spot also moves east, into the light. The light is right there, to your east.' },
            { vi: 'Nên con thấy Mặt Trời hiện lên ở phía đông. Đó là bình minh.', en: 'So you see the Sun appear in the east. That is sunrise.' },
            { vi: 'Chỗ con đi qua vùng sáng rồi rời nó. Lúc đó vùng sáng ở phía tây của con, nên con thấy Mặt Trời lặn ở phía tây.', en: 'Your spot crosses the light and leaves it. Then the light is to your west, so you see the Sun set in the west.' },
            { vi: 'Mặt Trời không chạy quanh con. Chính Trái Đất, và con trên đó, đang quay.', en: 'The Sun does not run around you. It is the Earth, and you on it, that is turning.' }
          ] },
          { type: 'check', question: { id: 'c-east', type: 'mcq',
            prompt: { vi: 'Vì sao ta thấy Mặt Trời mọc ở phía đông?', en: 'Why do we see the Sun rise in the east?' },
            options: [
              { text: { vi: 'Mặt Trời chạy một vòng quanh Trái Đất, bắt đầu từ phía đông.', en: 'The Sun runs around the Earth, starting in the east.' }, feedback: { vi: 'Trong trò chơi, Mặt Trời đứng yên một chỗ và Trái Đất quay. Cảm giác Mặt Trời di chuyển là do ta đang quay cùng Trái Đất.', en: 'In the game the Sun stayed in one place and the Earth turned. The feeling that the Sun moves comes from us turning with the Earth.' } },
              { text: { vi: 'Trái Đất quay từ tây sang đông, nên chỗ ta đứng gặp vùng sáng ở phía đông.', en: 'The Earth turns west to east, so our spot meets the light in the east.' }, correct: true, feedback: { vi: 'Đúng. Ta đi về phía đông và vào vùng sáng, nên Mặt Trời hiện ra ở phía đông.', en: 'Yes. We move east into the light, so the Sun appears in the east.' } },
              { text: { vi: 'Vì phía đông có núi cao, Mặt Trời leo lên từ đó.', en: 'Because there are tall mountains in the east and the Sun climbs up from there.' }, feedback: { vi: 'Ở giữa biển hay đồng bằng, Mặt Trời cũng mọc ở phía đông. Không cần núi.', en: 'Out at sea or on flat land, the Sun still rises in the east. No mountains are needed.' } }
            ],
            explain: { vi: 'Mặt Trời mọc về phía đông vì Trái Đất quay về phía đông.', en: 'The Sun rises towards the east because the Earth turns towards the east.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Mặt Trời đi ngủ sau núi, hoặc chạy quanh Trái Đất."** Chưa đúng. Mặt Trời không chạy quanh ta. Trái Đất tự quay, nên ta lần lượt thấy Mặt Trời hiện ra rồi khuất đi.', en: '**"The Sun goes to sleep behind a mountain, or runs around the Earth."** Not true. The Sun does not run around us. The Earth spins, so we see the Sun appear and then disappear.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đêm là do mây hoặc Mặt Trăng che Mặt Trời."** Chưa đúng. Đêm là khi chỗ con đứng quay sang nửa không có ánh sáng Mặt Trời. Mặt Trăng và mây không làm ra đêm.', en: '**"Night comes when clouds or the Moon cover the Sun."** Not true. Night is when your spot turns to the half with no sunlight. Clouds and the Moon do not make night.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Ngày và đêm là do Trái Đất quay quanh Mặt Trời."** Chưa đúng. Trái Đất đi quanh Mặt Trời một vòng hết khoảng 365 ngày: đó là một **năm**. Ngày và đêm là do Trái Đất tự quay quanh trục, khoảng 24 giờ. Hai việc này khác nhau.', en: '**"Day and night happen because the Earth goes around the Sun."** Not true. The Earth takes about 365 days to go around the Sun: that is one **year**. Day and night come from the Earth spinning on its axis, about 24 hours. These are two different things.' } },
          { type: 'callout', kind: 'real', text: { vi: 'Mặt Trăng không chỉ có ban đêm. Có hôm con thấy Mặt Trăng nhạt nhạt trên trời lúc còn sáng. Ngày dài, đêm ngắn thay đổi theo mùa: lớp lớn con sẽ học.', en: 'The Moon is not only out at night. Some days you can see a pale Moon in the sky while it is still light. Days and nights are longer or shorter in different seasons: you will learn that in older grades.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình trong bài là mô hình. Mặt Trời thật to hơn Trái Đất rất nhiều và ở rất xa. "24 giờ" là con số gần đúng. Giờ trong trò chơi là giờ Mặt Trời theo mô hình, hơi khác đồng hồ thật.', en: 'The pictures are a model. The real Sun is much bigger than the Earth and very far away. "24 hours" is a rounded number. The hours in the game are "Sun time" in the model, a little different from real clocks.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: Ngày và đêm ở giữa. Mặt Trời chiếu sáng một nửa Trái Đất. Trái Đất tự quay một vòng khoảng 24 giờ. Mỗi nơi lần lượt có ngày rồi đêm. Mặt Trời mọc về phía đông, lặn về phía tây vì Trái Đất quay. Hai phía đối diện: một nơi ngày, một nơi đêm.', en: 'Diagram: day and night in the middle. The Sun lights half of the Earth. The Earth spins once in about 24 hours. Each place has day, then night. The Sun rises in the east and sets in the west because the Earth turns. Opposite sides: day in one, night in the other.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Mặt Trời chỉ chiếu sáng được một nửa Trái Đất. Nửa sáng là ngày, nửa tối là đêm.', en: 'The Sun lights only half of the Earth. The lit half has day, the dark half has night.' },
          { vi: 'Trái Đất tự quay quanh trục. Một vòng hết khoảng 24 giờ.', en: 'The Earth spins on its axis. One turn takes about 24 hours.' },
          { vi: 'Khi quay, mỗi nơi lần lượt có ngày rồi đêm.', en: 'As it spins, each place has day, then night.' },
          { vi: 'Trái Đất quay từ tây sang đông, nên ta thấy Mặt Trời mọc về phía đông, lặn về phía tây.', en: 'The Earth turns west to east, so we see the Sun rise towards the east and set towards the west.' },
          { vi: 'Ngày đêm do Trái Đất tự quay. Một năm là Trái Đất đi quanh Mặt Trời.', en: 'Day and night come from the Earth spinning. A year is the Earth going around the Sun.' }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-cause', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Điều gì làm cho có ngày và đêm?', en: 'What makes day and night?' },
            options: [
              { text: { vi: 'Trái Đất tự quay quanh trục của nó.', en: 'The Earth spins on its own axis.' }, correct: true, feedback: { vi: 'Đúng. Quay làm mỗi nơi lần lượt vào nửa sáng rồi nửa tối.', en: 'Yes. Spinning takes each place into the lit half, then the dark half.' } },
              { text: { vi: 'Trái Đất đi một vòng quanh Mặt Trời mỗi ngày.', en: 'The Earth goes once around the Sun every day.' }, feedback: { vi: 'Đi quanh Mặt Trời một vòng hết khoảng 365 ngày, tức một năm. Không phải một ngày.', en: 'Going around the Sun once takes about 365 days, which is a year, not one day.' } },
              { text: { vi: 'Mặt Trời chạy quanh Trái Đất.', en: 'The Sun runs around the Earth.' }, feedback: { vi: 'Mặt Trời không chạy quanh ta. Trong mô hình, Mặt Trời đứng yên còn Trái Đất quay.', en: 'The Sun does not run around us. In the model the Sun stays still and the Earth spins.' } }
            ],
            explain: { vi: 'Tự quay là ngày đêm. Đi quanh Mặt Trời là năm.', en: 'Spinning gives day and night. Going around the Sun gives the year.' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Xếp một ngày ở chỗ con theo thứ tự thời gian. Bắt đầu từ lúc trời vừa sáng.', en: 'Put a day where you live in time order. Start when it just gets light.' },
            items: [
              { text: { vi: 'Bình minh: Mặt Trời hiện ở phía đông', en: 'Sunrise: the Sun appears in the east' } },
              { text: { vi: 'Trưa: Mặt Trời ở trên cao', en: 'Noon: the Sun is high up' } },
              { text: { vi: 'Hoàng hôn: Mặt Trời lặn ở phía tây', en: 'Sunset: the Sun sets in the west' } },
              { text: { vi: 'Nửa đêm: trời tối, nơi con đứng quay lưng với Mặt Trời', en: 'Midnight: it is dark, your spot faces away from the Sun' } }
            ],
            wrongFeedback: { vi: 'Hãy nhớ trò chơi: nơi con đứng đi vào vùng sáng ở phía đông trước, rồi tới giữa vùng sáng, rồi rời đi.', en: 'Remember the game: your spot enters the light in the east first, then reaches the middle of the light, then leaves.' },
            explain: { vi: 'Bình minh, trưa, hoàng hôn, nửa đêm. Rồi lại bình minh.', en: 'Sunrise, noon, sunset, midnight. Then sunrise again.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Mai nói: "Ban đêm là do Mặt Trăng che mất Mặt Trời." Mai sai ở đâu?', en: 'Mai says: "Night happens because the Moon covers the Sun." What is wrong?' },
            options: [
              { text: { vi: 'Đêm là khi chỗ ta đứng quay sang nửa không có ánh sáng Mặt Trời.', en: 'Night is when our spot turns to the half with no sunlight.' }, correct: true, feedback: { vi: 'Đúng. Mặt Trăng không làm ra đêm. Đêm đến vì Trái Đất quay.', en: 'Yes. The Moon does not make night. Night comes because the Earth turns.' } },
              { text: { vi: 'Mai đúng. Mặt Trăng che Mặt Trời mỗi tối.', en: 'Mai is right. The Moon covers the Sun each evening.' }, feedback: { vi: 'Nếu vậy thì Mặt Trăng phải che Mặt Trời khắp nơi, mỗi đêm. Nhưng ban đêm Mặt Trời nằm ở phía bên kia Trái Đất, xa chỗ ta.', en: 'Then the Moon would have to hide the Sun everywhere, every night. But at night the Sun is on the far side of the Earth, away from us.' } },
              { text: { vi: 'Đêm là do mây đen kéo tới.', en: 'Night comes when dark clouds arrive.' }, feedback: { vi: 'Đêm trời quang vẫn tối. Mây chỉ làm trời tối thêm, không tạo ra đêm.', en: 'A clear night is still dark. Clouds only make it darker; they do not make night.' } }
            ],
            explain: { vi: 'Đêm là do Trái Đất quay, không phải do vật nào che Mặt Trời.', en: 'Night comes from the Earth turning, not from something covering the Sun.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Tưởng tượng Trái Đất ngừng tự quay. Chỗ con đứng sẽ thế nào?', en: 'Imagine the Earth stops spinning. What happens where you stand?' },
            options: [
              { text: { vi: 'Sáng hoặc tối kéo dài rất, rất lâu. Không đổi mỗi 24 giờ nữa.', en: 'Light or dark would last a very, very long time. No change every 24 hours.' }, correct: true, feedback: { vi: 'Đúng. Chính việc quay làm ngày đổi sang đêm. Hết quay thì chỗ con ở rất, rất lâu trong vùng sáng hoặc vùng tối (mô hình giữ hướng nắng đứng yên).', en: 'Yes. Spinning is what turns day into night. Without it your spot would stay in the light or the dark for a very long time (the model keeps the sunlight direction fixed).' } },
              { text: { vi: 'Vẫn có ngày và đêm như cũ, vì Mặt Trời chạy quanh.', en: 'Still day and night as before, because the Sun runs around.' }, feedback: { vi: 'Mặt Trời không chạy quanh ta. Nếu Trái Đất không quay thì ngày đêm không đổi nhanh nữa.', en: 'The Sun does not run around us. If the Earth did not spin, day and night would not change quickly any more.' } },
              { text: { vi: 'Lúc nào cũng là đêm ở khắp nơi.', en: 'It is night everywhere, all the time.' }, feedback: { vi: 'Mặt Trời vẫn chiếu sáng một nửa Trái Đất. Nơi nào quay về phía Mặt Trời vẫn là ngày.', en: 'The Sun still lights half of the Earth. Places facing the Sun would still have day.' } }
            ],
            explain: { vi: 'Ngày đêm đổi nhau đều đặn nhờ Trái Đất quay đều.', en: 'Day and night take turns regularly because the Earth spins steadily.' } },

          { id: 'p-noon', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở Việt Nam đang giữa trưa. Phía bên kia Trái Đất đang là lúc nào?', en: 'It is noon in Viet Nam. What time of day is it on the far side of the Earth?' },
            options: [
              { text: { vi: 'Gần nửa đêm.', en: 'Close to midnight.' }, correct: true, feedback: { vi: 'Đúng. Hai phía đối diện cách nhau khoảng nửa vòng, tức khoảng 12 giờ.', en: 'Yes. Opposite sides are about half a turn apart, which is about 12 hours.' } },
              { text: { vi: 'Cũng giữa trưa.', en: 'Also noon.' }, feedback: { vi: 'Phía bên kia quay lưng với Mặt Trời, nên không thể cũng là trưa.', en: 'The far side faces away from the Sun, so it cannot be noon there too.' } },
              { text: { vi: 'Bình minh.', en: 'Sunrise.' }, feedback: { vi: 'Trong mô hình ngày 12 giờ này, bình minh ở nơi cách chỗ con khoảng một phần tư vòng, không phải nửa vòng.', en: 'In this 12-hour-day model, sunrise is about a quarter turn away from you, not half a turn.' } }
            ],
            explain: { vi: 'Nửa vòng quay là khoảng 12 giờ. Trưa ở đây thì đêm ở phía đối diện.', en: 'Half a turn is about 12 hours. Noon here means night on the opposite side.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Việc này do Trái Đất tự quay hay do Trái Đất đi quanh Mặt Trời?', en: 'Is this because of the Earth spinning, or the Earth going around the Sun?' },
            buckets: [ { id: 'spin', label: { vi: 'Trái Đất tự quay (một ngày đêm)', en: 'Earth spinning (one day)' } }, { id: 'orbit', label: { vi: 'Đi quanh Mặt Trời (một năm)', en: 'Going around the Sun (one year)' } } ],
            items: [
              { text: { vi: 'Mặt Trời mọc ở phía đông', en: 'The Sun rises in the east' }, bucket: 'spin', feedback: { vi: 'Do Trái Đất quay về phía đông, nên nơi ta đứng gặp vùng sáng ở phía đông.', en: 'The Earth turns towards the east, so our spot meets the light in the east.' } },
              { text: { vi: 'Có ban ngày rồi đến ban đêm', en: 'Day is followed by night' }, bucket: 'spin', feedback: { vi: 'Tự quay làm mỗi nơi lần lượt sáng rồi tối.', en: 'Spinning makes each place bright, then dark.' } },
              { text: { vi: 'Một vòng hết khoảng 24 giờ', en: 'One turn takes about 24 hours' }, bucket: 'spin', feedback: { vi: 'Một vòng tự quay là một ngày đêm.', en: 'One turn of spinning is one day and night.' } },
              { text: { vi: 'Một vòng hết khoảng 365 ngày', en: 'One round takes about 365 days' }, bucket: 'orbit', feedback: { vi: 'Đi quanh Mặt Trời một vòng mất khoảng một năm.', en: 'Going around the Sun once takes about a year.' } },
              { text: { vi: 'Một vòng như vậy gọi là một năm', en: 'One such round is called a year' }, bucket: 'orbit', feedback: { vi: 'Năm là thời gian Trái Đất đi hết một vòng quanh Mặt Trời.', en: 'A year is the time the Earth takes to go once around the Sun.' } },
              { text: { vi: 'Con ở Việt Nam là đêm, bạn bên kia là ngày', en: 'It is night in Viet Nam and day on the far side' }, bucket: 'spin', feedback: { vi: 'Hai phía đối diện, một phía hướng về Mặt Trời, một phía quay lưng.', en: 'Two opposite sides: one faces the Sun, the other faces away.' } }
            ],
            explain: { vi: 'Tự quay: khoảng 24 giờ, cho ngày đêm. Đi quanh Mặt Trời: khoảng 365 ngày, cho một năm.', en: 'Spinning: about 24 hours, for day and night. Going around the Sun: about 365 days, for a year.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Con làm mô hình ở nhà bằng đèn pin và một quả bóng. Đèn pin là Mặt Trời. Quả bóng là Trái Đất.', en: 'Make a model at home with a torch and a ball. The torch is the Sun. The ball is the Earth.' },
        figure: { svg: figSticker,
          alt: { vi: 'Đèn pin chiếu quả bóng. Một nhãn dán đỏ nằm ở nửa tối. Mũi tên xanh chỉ chiều quay quả bóng để nhãn dán đi sang nửa sáng.', en: 'A torch shines on a ball. A red sticker is on the dark half. A green arrow shows the way to turn the ball so the sticker moves into the light.' } },
        questions: [
          { id: 'a-ball', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Đèn pin đứng yên. Nhãn dán ở nửa tối của quả bóng. Con làm gì để nhãn dán sang nửa sáng?', en: 'The torch stays still. The sticker is on the dark half of the ball. What do you do to bring it into the light?' },
            options: [
              { text: { vi: 'Xoay quả bóng tại chỗ.', en: 'Turn the ball on the spot.' }, correct: true, feedback: { vi: 'Đúng. Giống Trái Đất tự quay: Mặt Trời đứng yên, chỗ con đứng đi vào vùng sáng.', en: 'Yes. Like the Earth spinning: the Sun stays still and your spot moves into the light.' } },
              { text: { vi: 'Cho đèn pin chạy một vòng quanh quả bóng.', en: 'Run the torch all the way around the ball.' }, feedback: { vi: 'Làm vậy nhãn dán cũng sáng, nhưng đó là Mặt Trời chạy quanh Trái Đất. Thật ra Trái Đất mới là vật quay.', en: 'The sticker would light up, but that is the Sun running around the Earth. In truth the Earth is what turns.' } },
              { text: { vi: 'Tắt đèn rồi bật lại.', en: 'Switch the torch off and on again.' }, feedback: { vi: 'Đèn tắt thì cả quả bóng tối. Mặt Trời thật không tắt đi bật lại. Ta phải quay quả bóng.', en: 'With the torch off the whole ball is dark. The real Sun does not switch off and on. We have to turn the ball.' } }
            ],
            explain: { vi: 'Muốn đổi từ đêm sang ngày, hãy quay chỗ đứng, không phải di Mặt Trời.', en: 'To go from night to day, turn the place you stand on, not the Sun.' } },

          { id: 'a-call', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con gọi video cho bạn ở nước có đồng hồ chậm hơn Việt Nam 12 giờ, ví dụ Peru. Bên con đang 8 giờ tối. Bên bạn khoảng mấy giờ?', en: 'You call a friend in a country whose clocks are 12 hours behind Viet Nam, for example Peru. It is 8 in the evening for you. About what time is it for your friend?' },
            options: [
              { text: { vi: '8 giờ sáng', en: '8 in the morning' }, correct: true, feedback: { vi: 'Đúng. 8 giờ tối trừ 12 giờ là 8 giờ sáng. Lệch 12 giờ là nửa ngày đêm: tối thành sáng.', en: 'Yes. 8 in the evening minus 12 hours is 8 in the morning. A 12-hour gap is half a day: evening becomes morning.' } },
              { text: { vi: '8 giờ tối', en: '8 in the evening' }, feedback: { vi: 'Cùng giờ nghĩa là đồng hồ hai nơi không lệch. Đề cho biết đồng hồ bên bạn chậm 12 giờ.', en: 'The same time would mean the two clocks do not differ. The question says your friend\'s clock is 12 hours behind.' } },
              { text: { vi: '12 giờ trưa', en: '12 noon' }, feedback: { vi: '12 giờ trưa chỉ cách 8 giờ tối 4 giờ, không phải 12 giờ. Con đếm lại số giờ lệch xem.', en: 'Noon is only 4 hours from 8 in the evening, not 12. Count the gap again.' } }
            ],
            explain: { vi: 'Lệch 12 giờ là nửa ngày đêm: tối thành sáng. Muốn tìm giờ bên bạn, lấy giờ bên con trừ đi số giờ đồng hồ bạn chậm.', en: 'A 12-hour gap is half a day: evening becomes morning. To find your friend\'s time, subtract the hours their clock is behind.' } },

          { id: 'a-moon', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Em nói: "Mặt Trăng chỉ có ban đêm." Hôm nay con thấy Mặt Trăng nhạt trên trời lúc 4 giờ chiều. Con nói sao?', en: 'Your cousin says: "The Moon only comes out at night." Today you see a pale Moon at 4 in the afternoon. What do you say?' },
            options: [
              { text: { vi: 'Mặt Trăng cũng ở trên trời ban ngày. Có hôm ta nhìn thấy nó.', en: 'The Moon is in the sky in the daytime too. Some days we can see it.' }, correct: true, feedback: { vi: 'Đúng. Mặt Trăng không bị ban ngày làm biến mất. Có hôm nó mọc khi trời còn sáng.', en: 'Yes. Daytime does not make the Moon vanish. Some days it is up while the sky is still bright.' } },
              { text: { vi: 'Con nhìn nhầm, đó là đám mây.', en: 'You must be mistaken, it is a cloud.' }, feedback: { vi: 'Mặt Trăng ban ngày là thật, thường nhạt vì trời sáng. Hãy quan sát kỹ hình tròn hay khuyết.', en: 'A daytime Moon is real; it often looks pale because the sky is bright. Look closely at its round or crescent shape.' } },
              { text: { vi: 'Mặt Trời biến thành Mặt Trăng lúc chiều.', en: 'The Sun turns into the Moon in the afternoon.' }, feedback: { vi: 'Mặt Trời và Mặt Trăng là hai vật khác nhau. Mặt Trời không biến thành Mặt Trăng.', en: 'The Sun and the Moon are two different things. The Sun never turns into the Moon.' } }
            ],
            explain: { vi: 'Đêm là do Trái Đất quay, không phải do Mặt Trăng. Mặt Trăng có thể thấy cả ngày lẫn đêm.', en: 'Night comes from the Earth turning, not from the Moon. The Moon can be seen in the day or at night.' } }
        ],
        mission: { vi: '**Làm cùng bố mẹ:** Trong phòng tối, bật đèn pin chiếu vào một quả bóng, để đèn đứng yên. Dán một miếng giấy nhỏ lên bóng. Chậm rãi xoay bóng và xem miếng giấy đi vào vùng sáng rồi ra vùng tối. Dán miếng thứ hai ở phía đối diện: khi miếng này sáng thì miếng kia thế nào?', en: '**Do it with a grown-up:** In a dark room, shine a torch on a ball and keep the torch still. Stick a small paper on the ball. Turn the ball slowly and watch the paper go into the light and out into the dark. Stick a second paper on the opposite side: when this one is lit, what about the other?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'half', front: { vi: 'Vì sao chỉ một nửa Trái Đất là ban ngày?', en: 'Why is only half of the Earth in daytime?' },
            back: { vi: 'Trái Đất hình cầu nên Mặt Trời chỉ chiếu sáng được nửa quay về phía nó. Nửa kia là đêm.', en: 'The Earth is a ball, so the Sun can only light the half facing it. The other half has night.' },
            figure: { svg: figBall, alt: { vi: 'Đèn pin chiếu sáng một nửa quả bóng.', en: 'A torch lights half of a ball.' } } },
          { id: 'spin', front: { vi: 'Trái Đất làm gì để có ngày và đêm? Mất bao lâu?', en: 'What does the Earth do to give day and night? How long does it take?' },
            back: { vi: 'Trái Đất tự quay quanh trục của nó. Một vòng hết khoảng 24 giờ.', en: 'The Earth spins on its own axis. One turn takes about 24 hours.' } },
          { id: 'direction', front: { vi: 'Trái Đất quay theo hướng nào? Vì sao Mặt Trời mọc ở đông?', en: 'Which way does the Earth turn? Why does the Sun rise in the east?' },
            back: { vi: 'Từ tây sang đông. Nơi ta đứng đi về phía đông, vào vùng sáng, nên Mặt Trời hiện ở phía đông.', en: 'West to east. Our spot moves east into the light, so the Sun appears in the east.' } },
          { id: 'not-sun', front: { vi: 'Mặt Trời có chạy quanh Trái Đất không?', en: 'Does the Sun run around the Earth?' },
            back: { vi: 'Không. Trái Đất quay, nên ta thấy Mặt Trời như đang di chuyển trên trời.', en: 'No. The Earth spins, so the Sun only seems to move across the sky.' } },
          { id: 'opposite', front: { vi: 'Việt Nam giữa trưa. Bên kia Trái Đất là lúc nào? Vì sao?', en: 'It is noon in Viet Nam. What is it on the far side? Why?' },
            back: { vi: 'Gần nửa đêm. Hai phía đối diện: một phía hướng về Mặt Trời, một phía quay lưng.', en: 'Close to midnight. On opposite sides one faces the Sun and the other faces away.' } },
          { id: 'night-cause', front: { vi: 'Đêm là do mây hay Mặt Trăng che Mặt Trời. Đúng hay sai?', en: 'Night is clouds or the Moon covering the Sun. True or false?' },
            back: { vi: 'Sai. Đêm là khi chỗ ta đứng quay sang nửa không có ánh sáng Mặt Trời.', en: 'False. Night is when our spot turns to the half with no sunlight.' } },
          { id: 'day-vs-year', front: { vi: 'Phân biệt: ngày đêm và một năm khác nhau thế nào?', en: 'What is the difference between day and night, and a year?' },
            back: { vi: 'Ngày đêm: Trái Đất tự quay, khoảng 24 giờ. Năm: Trái Đất đi quanh Mặt Trời, khoảng 365 ngày.', en: 'Day and night: the Earth spins, about 24 hours. Year: the Earth goes around the Sun, about 365 days.' },
            figure: { svg: figMap, alt: { vi: 'Sơ đồ ngày và đêm.', en: 'Diagram of day and night.' } } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

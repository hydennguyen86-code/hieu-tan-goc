/* b8-nerves-senses - Nervous system and sense organs (Science 8, Chapter VII, Lesson 37, SGK KHTN 8 KNTT pp. 152-156).
 * Covers nervous system structure/function, stimulus-signal-response pathway, vision (eye & refractive errors),
 * hearing (ear & sound path), and protecting the nervous system & senses.
 * Sources (reviewer read them 24/12/2026): long loud sound harms the hair cells of the cochlea, a blast can tear the eardrum
 * https://www.nidcd.nih.gov/health/noise-induced-hearing-loss ; more time outdoors, less myopia
 * https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/nearsightedness-myopia ; nicotine and the growing brain
 * https://www.cdc.gov/tobacco/e-cigarettes/youth.html
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-nerves-senses/signal-lab'].model, D = M.draw, C = M.colors;
  var INK = C.ink, MUTED = C.muted, BRAIN = C.brain, BRAIN_SOFT = C.brainSoft, SENS = C.sens, MOT = C.mot, EFFECT = C.effect, STIM = C.stim, EAR = C.ear;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 260;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK, anchor: anchor || 'middle' }); }

  /* Hook: bike bell sound -> mystery CNS silhouette -> stepping aside foot (no box-only diagram, >=23px) */
  var picHook = pic(
    /* Bicycle bell on left */
    '<path d="M40,124 Q42,84 68,84 Q94,84 96,124 Z" fill="#fef3c7" stroke="' + EAR + '" stroke-width="3"/>' +
    '<circle cx="68" cy="128" r="6" fill="' + EAR + '"/>' +
    '<path d="M104,92 Q114,104 104,116" fill="none" stroke="' + EAR + '" stroke-width="3" stroke-linecap="round"/>' +
    lab(82, 174, 'Tiếng chuông', 'Bell', EAR, 23) +
    arrow(118, 106, 152, 106, SENS, 4) +
    /* Mystery head silhouette in middle */
    '<circle cx="200" cy="106" r="38" fill="' + BRAIN_SOFT + '" stroke="' + BRAIN + '" stroke-width="3"/>' +
    lab(200, 114, '???', '???', BRAIN, 28) +
    arrow(248, 106, 282, 106, MOT, 4) +
    /* Stepping foot on right */
    '<path d="M300,126 L342,126 C356,126 360,114 346,108 L322,102 L316,78 L296,82 Z" fill="#dcfce7" stroke="' + EFFECT + '" stroke-width="3"/>' +
    lab(314, 174, 'Né sang bên', 'Step aside', EFFECT, 23) +
    lab(200, 226, 'Bộ phận nào xử lí?', 'Which part processes?', INK, 23), 266);

  /* Anatomical CNS (brain + spinal cord) vs PNS (branching nerves + ganglia) */
  var picNsParts = pic(
    /* Human head & torso outline in center */
    '<circle cx="200" cy="54" r="34" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5"/>' +
    '<path d="M150,104 Q200,88 250,104 L264,206 L136,206 Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5"/>' +
    /* Brain + spinal cord (CNS, purple) */
    '<ellipse cx="200" cy="50" rx="22" ry="18" fill="' + BRAIN_SOFT + '" stroke="' + BRAIN + '" stroke-width="3"/>' +
    '<line x1="200" y1="68" x2="200" y2="196" stroke="' + BRAIN + '" stroke-width="8" stroke-linecap="round"/>' +
    /* Branching nerves & ganglia (PNS, blue) */
    '<path d="M200,110 L146,130 M200,136 L142,162 M200,164 L150,192 M200,110 L254,130 M200,136 L258,162 M200,164 L250,192" fill="none" stroke="' + SENS + '" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="174" cy="120" r="4.5" fill="' + SENS + '"/><circle cx="226" cy="120" r="4.5" fill="' + SENS + '"/>' +
    '<circle cx="172" cy="148" r="4.5" fill="' + SENS + '"/><circle cx="228" cy="148" r="4.5" fill="' + SENS + '"/>' +
    /* Labels on left & right */
    lab(74, 72, 'Trung ương', 'Central NS', BRAIN, 23) +
    lab(74, 134, 'Não, tuỷ', 'Brain, spine', INK, 23) +
    lab(326, 72, 'Ngoại biên', 'Peripheral', SENS, 23) +
    lab(326, 134, 'Dây, hạch', 'Nerves', INK, 23) +
    lab(200, 236, 'Hai bộ phận hệ thần kinh', 'Two nervous system parts', INK, 23), 274);

  var picArc = pic(D.signalSvg({ stim: 'hot' }), 312);
  var picSignal = pic(D.signalSvg({ stim: 'bell' }), 312);
  var picEyeNormal = pic(D.eyeSvg('normal'), 256);
  var picEyeMyopia = pic(D.eyeSvg('myopia'), 256);
  var picEyeFix = pic(D.eyeSvg('myopia_fix'), 256);
  var picEar = pic(D.earSvg(), 256);
  /* a-sound-link: the same ear, with "?" on the three parts the question asks about */
  var picEarAsk = pic(D.earSvg(null, true), 256);

  /* Protection: crossed-out bottle/cigarette + bright desk lamp & resting eye */
  var picProtect = pic(
    /* Left: no-sign over cigarette/bottle */
    '<circle cx="100" cy="96" r="46" fill="#fee2e2" stroke="' + STIM + '" stroke-width="4"/>' +
    '<rect x="72" y="88" width="56" height="14" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="112" y="88" width="16" height="14" rx="2" fill="#f59e0b"/>' +
    '<line x1="68" y1="64" x2="132" y2="128" stroke="' + STIM + '" stroke-width="5" stroke-linecap="round"/>' +
    lab(100, 178, 'Chất nghiện', 'Addictive drugs', STIM, 23) +
    /* Divider */
    '<line x1="200" y1="24" x2="200" y2="210" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    /* Right: bright desk lamp */
    '<path d="M286,126 L332,126 M309,126 L309,94 L292,72" fill="none" stroke="' + EFFECT + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M276,78 L306,62 L314,82 Z" fill="#fef08a" stroke="' + EFFECT + '" stroke-width="2.5"/>' +
    '<path d="M280,92 L274,104 M294,94 L292,108" stroke="#eab308" stroke-width="2.5" stroke-linecap="round"/>' +
    lab(300, 178, 'Đủ sáng, bớt ồn', 'Bright, quieter', EFFECT, 23) +
    lab(200, 232, 'Bảo vệ thần kinh, giác quan', 'Protect nerves, senses', INK, 23), 270);

  /* Summary visual map (real mini-icons, >=23px) */
  var mapPic = pic(
    /* Mini brain */
    '<ellipse cx="52" cy="56" rx="24" ry="18" fill="' + BRAIN_SOFT + '" stroke="' + BRAIN + '" stroke-width="2.5"/>' +
    '<line x1="52" y1="74" x2="52" y2="94" stroke="' + BRAIN + '" stroke-width="5" stroke-linecap="round"/>' +
    lab(236, 56, 'Trung ương, ngoại biên', 'Central, peripheral NS', BRAIN, 23) +
    /* Mini eye */
    '<circle cx="52" cy="144" r="20" fill="#fff" stroke="' + SENS + '" stroke-width="2.5"/>' +
    '<circle cx="46" cy="144" r="7" fill="' + SENS + '"/>' +
    lab(236, 142, 'Mắt: ảnh trên màng lưới', 'Eye: focus on retina', SENS, 23) +
    /* Mini ear */
    '<circle cx="52" cy="224" r="20" fill="#fef3c7" stroke="' + EAR + '" stroke-width="2.5"/>' +
    '<path d="M52,224 m-8,0 a8,8 0 1,1 14,4" fill="none" stroke="' + EAR + '" stroke-width="2.5"/>' +
    lab(236, 224, 'Tai: ốc tai phát xung', 'Ear: cochlea signals', EAR, 23), 278);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6 "Cells and Systems", CC BY-NC 4.0; words and pictures our own) */
  /* eyes closed, a hand in a closed cloth bag; a marble and a comb only as faint guesses. Nothing names the organ. */
  var picBag = (function () {
    var SKIN = '#fcd5b4', SKIN_EDGE = '#d6a77a', PURPLE = '#7c3aed';
    var comb = '<rect x="328" y="50" width="44" height="9" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>';
    for (var k = 0; k < 7; k++) comb += '<line x1="' + (332 + k * 6) + '" y1="59" x2="' + (332 + k * 6) + '" y2="72" stroke="#64748b" stroke-width="2"/>';
    return pic(
      '<path class="arm" d="M92,36 L182,112" stroke="' + SKIN_EDGE + '" stroke-width="24" stroke-linecap="round"/><path d="M92,36 L182,112" stroke="' + SKIN + '" stroke-width="19" stroke-linecap="round"/>' +
      '<path class="bag" d="M150,104 Q200,92 250,104 L270,192 Q200,208 130,192 Z" fill="#e7d3b0" stroke="#a16207" stroke-width="2.5"/>' +
      '<path d="M150,106 Q200,118 250,106" stroke="#78350f" stroke-width="3" fill="none" stroke-dasharray="5 4"/>' +
      '<g class="guess" opacity="0.6"><circle cx="290" cy="62" r="26" fill="#fff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/><circle class="marble" cx="290" cy="62" r="11" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
      '<circle cx="350" cy="62" r="28" fill="#fff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>' + comb + '</g>' +
      lab(320, 128, '?', '?', PURPLE, 30) +
      '<g class="closed-eyes"><path d="M46,144 q10,8 20,0 M76,144 q10,8 20,0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
      lab(200, 166, 'Túi vải', 'Cloth bag', '#78350f', 23) + lab(70, 184, 'Nhắm mắt', 'Eyes closed', INK, 23) +
      lab(200, 234, 'Cơ quan nào?', 'Which organ?', PURPLE, 23), 274);
  })();
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-nerves-senses',
    version: 5,
    minutes: 35,
    summary: q('Cơ thể tiếp nhận kích thích, truyền tín hiệu và xử lí phản ứng ra sao? Mắt và tai thu nhận ánh sáng, âm thanh thế nào?',
      'How does your body sense stimuli, send signals and respond? How do eyes and ears receive light and sound?'),

    terms: [
      { vi: 'hệ thần kinh', en: 'nervous system', note: q('điều khiển, điều hoà và phối hợp hoạt động các cơ quan', 'controls, regulates and coordinates all organs') },
      { vi: 'bộ phận trung ương', en: 'central nervous system', note: q('gồm não và tuỷ sống, đóng vai trò chủ đạo', 'brain and spinal cord, plays the leading role') },
      { vi: 'bộ phận ngoại biên', en: 'peripheral nervous system', note: q('gồm dây thần kinh và hạch thần kinh', 'nerves and ganglia carrying signals to and from CNS') },
      { vi: 'màng lưới (võng mạc)', en: 'retina', note: q('nơi chứa tế bào thụ cảm thị giác trong cầu mắt', 'layer in the eye with light-sensitive receptor cells') },
      { vi: 'thể thuỷ tinh', en: 'crystalline lens', note: q('khúc xạ ánh sáng để tạo ảnh trên màng lưới (võng mạc)', 'refracts light to focus an image on the retina') },
      { vi: 'màng nhĩ', en: 'eardrum', note: q('rung động khi sóng âm truyền vào tai giữa', 'vibrates when sound waves enter the middle ear') },
      { vi: 'ốc tai', en: 'cochlea', note: q('chứa cơ quan thụ cảm âm thanh ở tai trong', 'inner-ear organ holding sound receptors') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cấu tạo mắt và cách phòng bệnh, tật khúc xạ', en: 'Eye structure and preventing vision disorders' },
        url: 'https://www.youtube.com/watch?v=-piOGPlwQz0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Hệ thần kinh và tác hại của chất gây nghiện', en: 'Nervous system and effects of addictive substances' },
        url: 'https://www.youtube.com/watch?v=VvB_3ZF6lPY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cấu tạo tai, cơ chế nghe và bệnh về thính giác', en: 'Ear structure, hearing mechanism, and ear diseases' },
        url: 'https://www.youtube.com/watch?v=vTpNil99wBo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Hệ thần kinh, mắt và tai hoạt động thế nào (tiếng Anh)', 'How the nervous system, eye and ear work'), url: search('how the nervous system eye and ear work animation') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Đang đi bộ trên lề đường, con chợt nghe tiếng chuông xe đạp reng lên ngay sau lưng và lập tức bước né sang bên.',
          'Walking along the footpath, you hear a bicycle bell ring right behind you and immediately step aside.'),
        figure: { svg: picHook, alt: q('Hình vẽ chuông xe đạp phát âm thanh, dấu hỏi xử lí và bàn chân bước né sang bên.', 'Drawing of a bike bell ringing, a mystery processing silhouette, and a foot stepping aside.') },
        prompt: q('Bộ phận nào nhận tín hiệu từ tai rồi điều khiển cơ chân bước tránh sang một bên?', 'Which part receives the signal from the ears and directs the leg muscles to step aside?'),
        options: [
          { text: q('Bộ phận trung ương của hệ thần kinh (não và tuỷ sống)', 'The central nervous system (brain and spinal cord)') },
          { text: q('Tai, vì tai nghe thấy tiếng chuông trước tiên', 'The ears, because they hear the bell first') },
          { text: q('Cơ chân tự nhận ra tiếng chuông rồi co lại', 'The leg muscles notice the bell and tighten by themselves') },
          { text: q('Tim, vì tim đập nhanh hơn khi giật mình', 'The heart, because it beats faster when startled') }
        ],
        answer: 0,
        reveal: q('Tai nhận sóng âm và truyền xung thần kinh về não xử lí; não phát lệnh theo dây thần kinh vận động xuống cơ chân giúp con chủ động bước né.',
          'Your ears detect sound and send nerve impulses to your brain; the brain then sends motor commands down to your leg muscles so you step aside.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con làm đủ ba phần của phòng thí nghiệm: dự đoán rồi theo dõi 5 chặng tín hiệu của hai tình huống, quan sát điểm hội tụ ở mắt và bấm các bộ phận tai (đã xáo trộn thứ tự).',
          'Complete all three lab views: predict and trace the 5 signal stages of two cases, inspect focus points in the eye, and explore the shuffled ear parts.'),
        widget: 'b8-nerves-senses/signal-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Đường tín hiệu**, con chọn một dự đoán trước khi bấm chạy.', 'In **1. Signal path**, pick a prediction before stepping through.') },
          { id: 'signal', auto: true, text: q('Chạy đủ 5 chặng của tình huống chạm nóng, bấm **Đổi tình huống**, rồi chạy đủ 5 chặng khi nghe chuông.', 'Run all 5 stages for the hot cup, press **Switch case**, then run all 5 stages for the bell.') },
          { id: 'eye', auto: true, text: q('Ở phần **2. Ánh sáng ở mắt**, con chọn **Cận thị** rồi chọn **Cận thị + thấu kính lõm** để quan sát điểm đỏ.', 'In **2. Eye focus**, select **Myopia** and then **Myopia + concave lens** to watch the red dot.') },
          { id: 'ear', auto: true, text: q('Ở phần **3. Âm thanh ở tai**, con bấm xem đủ cả 4 bộ phận của tai.', 'In **3. Ear path**, tap all 4 ear parts to inspect each stage.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Hệ thần kinh giúp cơ thể tiếp nhận thông tin từ môi trường và phối hợp các cơ quan hoạt động nhịp nhàng.',
            'The nervous system receives information from the surroundings and coordinates every organ smoothly.') },
          { type: 'chain', title: q('Cấu tạo hệ thần kinh và đường truyền tín hiệu', 'Nervous system parts and signal pathway'), items: [
            { svg: picNsParts, alt: q('Hình vẽ cơ thể người chỉ rõ trung ương gồm não và tuỷ sống, ngoại biên gồm dây và hạch thần kinh.', 'Body diagram showing central nervous system (brain, spinal cord) and peripheral nerves and ganglia.'),
              text: q('Hệ thần kinh gồm **trung ương** (não, tuỷ sống) và **ngoại biên** (dây và hạch thần kinh).', 'The nervous system has a **central part** (brain, spinal cord) and a **peripheral part** (nerves, ganglia).') },
            { svg: picArc, alt: q('Ngón tay chạm cốc nóng: dây cảm giác vào tuỷ sống ở phía lưng, dây vận động ra ở phía đối diện tới cơ.', 'A finger on a hot cup: the sensory nerve enters the spinal cord at the back side, the motor nerve leaves on the opposite side to the muscle.'),
              text: q('Phản xạ rụt tay nóng do **tuỷ sống** lệnh ngay; hành động có ý thức do **não** xử lí trước.', 'Hot-touch withdrawal is a fast **spinal cord** reflex; voluntary actions are processed by the **brain** first.') }
          ] },
          { type: 'check', question: { id: 'c-parts', type: 'mcq', kind: 'explain',
            prompt: q('Con va khuỷu tay vào cạnh bàn, dây thần kinh sát dưới da bị ép nên tê rần xuống ngón út. Phần vừa bị ép thuộc bộ phận nào của hệ thần kinh?', 'You bump your elbow on a table. A nerve just under the skin is squeezed and your little finger tingles. Which part of the nervous system was squeezed?'),
            options: [
              { text: q('Ngoại biên, vì đó là một dây thần kinh', 'The peripheral part, because it is a nerve'), correct: true, feedback: q('Dây thần kinh nằm ngoài não và tuỷ sống nên thuộc bộ phận ngoại biên.', 'A nerve lies outside the brain and spinal cord, so it belongs to the peripheral part.') },
              { text: q('Trung ương, vì mọi cảm giác đều ở đó', 'The central part, as all feeling is there'), feedback: q('Não cho con biết là tê, nhưng chỗ bị ép là dây thần kinh ở khuỷu tay.', 'The brain lets you feel the tingle, but the squeezed spot is a nerve at the elbow.') },
              { text: q('Không phần nào, chỉ có da bị ép', 'Neither part, only skin was squeezed'), feedback: q('Chỉ ép da thì ngón út ở xa không tê. Dây thần kinh nối khuỷu tay với ngón út.', 'Squeezing skin alone would not make a far-off little finger tingle. A nerve links the elbow to it.') }
            ],
            explain: q('Trung ương là não và tuỷ sống. Dây thần kinh toả đi khắp nơi, có chỗ nằm ngay dưới da, là ngoại biên.', 'The central part is the brain and spinal cord. Nerves that spread everywhere, some just under the skin, are peripheral.')} },
          { type: 'chain', title: q('Thị giác: đường đi của ánh sáng và tật khúc xạ', 'Vision: path of light and refractive errors'), items: [
            { svg: picEyeNormal, alt: q('Mặt cắt cầu mắt bình thường với tia sáng hội tụ đúng trên màng lưới (võng mạc).', 'Normal eye cross-section with light rays focusing right on the retina.'),
              text: q('Ánh sáng qua **giác mạc** và **thể thuỷ tinh** tới **màng lưới (võng mạc)**, gửi xung theo dây thị giác lên não.', 'Light passes through **cornea** and **lens** onto the **retina**, sending impulses via the optic nerve to the brain.') },
            { svg: picEyeMyopia, alt: q('Mặt cắt mắt cận thị cho thấy điểm hội tụ nằm phía trước màng lưới (võng mạc).', 'Myopic eye cross-section showing focus point in front of the retina.'),
              text: q('**Cận thị**: ảnh rơi **trước** màng lưới (nhìn xa mờ). **Viễn thị**: ảnh rơi **sau** màng lưới (nhìn gần khó hơn nhìn xa).', '**Myopia**: image falls **before** retina (far is blurry). **Hyperopia**: image falls **behind** retina (near is harder than far).') },
            { svg: picEyeFix, alt: q('Thấu kính phân kì giúp đẩy điểm hội tụ lùi về đúng màng lưới (võng mạc).', 'A diverging lens shifts the focus point back onto the retina.'),
              text: q('Cận thị đeo **kính phân kì** (giữa mỏng, mép dày). Viễn thị đeo **kính hội tụ** (giữa dày, mép mỏng).', 'Myopia needs a **diverging lens** (thin middle, thick edge). Hyperopia needs a **converging lens** (thick middle, thin edge).') }
          ] },
          { type: 'check', question: { id: 'c-eye-path', type: 'mcq', kind: 'explain',
            prompt: q('Trong máy ảnh, thấu kính tạo ảnh rõ trên một tấm cảm biến, và cảm biến đổi ánh sáng thành tín hiệu điện. Phần nào của mắt giống tấm cảm biến?', 'In a camera, the lens makes a sharp image on a sensor, which turns light into electrical signals. Which part of the eye is like the sensor?'),
            options: [
              { text: q('Màng lưới ở phía sau', 'The retina at the back'), correct: true, feedback: q('Ảnh rơi trên màng lưới, và tế bào ở đó đổi ánh sáng thành xung thần kinh.', 'The image falls on the retina, and its cells turn light into nerve impulses.') },
              { text: q('Thể thuỷ tinh trong suốt', 'The clear lens inside'), feedback: q('Thể thuỷ tinh cho ánh sáng đi qua và hội tụ, giống thấu kính của máy ảnh.', 'The eye\'s lens lets light through and focuses it, like the camera lens.') },
              { text: q('Giác mạc ở phía trước', 'The cornea at the front'), feedback: q('Giác mạc trong suốt, góp phần hội tụ ánh sáng, không phát ra xung thần kinh.', 'The cornea is clear and helps focus light. It does not send nerve impulses.') }
            ],
            explain: q('Giác mạc và thể thuỷ tinh hội tụ ánh sáng, màng lưới nhận ảnh rồi gửi xung về não. Ảnh trên màng lưới ngược chiều với vật, nhờ não ta vẫn thấy vật xuôi chiều.', 'The cornea and lens focus light; the retina receives the image and sends impulses to the brain. The image on the retina is upside down, yet the brain lets us see things the right way up.')} },
          { type: 'chain', title: q('Thính giác và bảo vệ hệ thần kinh, giác quan', 'Hearing and protecting nerves and senses'), items: [
            { svg: picEar, alt: q('Mặt cắt tai người có ghi tên vành tai, màng nhĩ, ốc tai và não.', 'Ear cross-section with the pinna, eardrum, cochlea and brain labelled.'),
              text: q('Tai đổi rung động của âm thanh thành **xung thần kinh** ở **ốc tai**; màng nhĩ và xương tai giúp truyền rung động.', 'The ear turns sound vibrations into **nerve impulses** in the **cochlea**; the eardrum and ossicles pass the vibrations on.') },
            { svg: picProtect, alt: q('Tránh thuốc lá, rượu bia, ma tuý; học đủ sáng và tránh tiếng ồn lớn kéo dài.', 'Avoid tobacco, alcohol, drugs; study in good light and avoid prolonged loud noise.'),
              text: q('**Nicotine**, **rượu bia**, **ma tuý** gây nghiện. Ngủ đủ, học nơi đủ sáng, nghe âm lượng vừa phải.', '**Nicotine**, **alcohol** and **drugs** are addictive. Get enough sleep and good light, and keep the volume moderate.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Mắt tự nhìn, tai tự nghe."** Không đúng. Mắt và tai chỉ chuyển ánh sáng, âm thanh thành xung thần kinh; **não** mới xử lí để ta nhìn và nghe.',
            '**"Eyes see and ears hear alone."** Not true. They turn light and sound into impulses; the **brain** processes them so we see and hear.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Bản đồ minh hoạ hệ thần kinh, mắt hội tụ trên màng lưới và đường truyền âm thanh ở tai.', 'Summary map of the nervous system, eye focus on retina, and ear sound pathway.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picNsParts, alt: q('Bộ phận trung ương và ngoại biên.', 'Central and peripheral parts.'),
            text: q('Trung ương: não, tuỷ sống; ngoại biên: dây, hạch thần kinh.', 'CNS: brain, spinal cord; PNS: nerves, ganglia.') },
          { svg: picArc, alt: q('Đường tín hiệu qua tuỷ sống khi chạm nóng.', 'Signal path through the spinal cord after a hot touch.'),
            text: q('Phản xạ nóng qua tuỷ sống; hành động chủ động qua não.', 'Hot reflexes use spinal cord; voluntary actions use brain.') },
          { svg: picEyeFix, alt: q('Kính phân kì sửa cận thị.', 'Diverging lens corrects myopia.'),
            text: q('Cận thị: ảnh trước màng lưới, đeo kính phân kì.', 'Myopia: focus before retina; wear diverging lens.') },
          { svg: picEar, alt: q('Đường truyền âm thanh ở tai.', 'Sound path through the ear.'),
            text: q('Ốc tai đổi rung động thành xung thần kinh gửi về não.', 'The cochlea turns vibrations into nerve impulses for the brain.') }
        ],
        links: [
          { lesson: 'b7-responses', note: q('Ở lớp 7 con học cảm ứng ở sinh vật. Ở người, hệ thần kinh và các giác quan giúp cảm ứng diễn ra nhanh và chính xác.', 'In grade 7 you studied responses in living things. In humans, nerves and senses make responses fast and accurate.') },
          { lesson: 'p7-sound', note: q('Sóng âm (Vật lí 7) truyền vào tai làm rung màng nhĩ, rồi ốc tai đổi rung động thành xung thần kinh.', 'Sound waves (Physics 7) vibrate the eardrum; the cochlea then turns the vibration into nerve impulses.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order-signal', type: 'order', kind: 'explain',
            prompt: q('Khi sờ thấy vỏ bình giữ nhiệt ấm hơn bình thường nên con chủ động đặt bình xuống bàn, xếp đúng thứ tự 5 chặng tín hiệu của hành động có ý thức này.',
              'When you feel a thermos is warmer than usual and decide to set it down, order the 5 signal stages of this voluntary action.'),
            items: [
              { text: q('Cơ quan thụ cảm ở da tay nhận độ ấm', 'Receptors in hand skin sense warmth') },
              { text: q('Dây thần kinh cảm giác dẫn xung về trung ương', 'Sensory nerve carries impulses inward') },
              { text: q('Não bộ xử lí thông tin và quyết định đặt bình', 'Brain processes signal and decides to set it down') },
              { text: q('Dây thần kinh vận động truyền lệnh xuống tay', 'Motor nerve carries command to the arm') },
              { text: q('Cơ cánh tay co duỗi hạ bình xuống bàn', 'Arm muscles lower the thermos onto the table') }
            ],
            wrongFeedback: q('Với hành động có ý thức, xung đi từ thụ cảm ở da tay theo dây cảm giác lên não xử lí trước, rồi mới theo dây vận động ra cơ tay.', 'In a voluntary action, impulses travel from skin receptors along sensory nerves to the brain first, then along motor nerves to arm muscles.'),
            explain: q('Hành động có ý thức đi theo trình tự: thụ cảm da → dây cảm giác → não xử lí quyết định → dây vận động → cơ tay hạ bình (khác với phản xạ rụt tay nóng do tuỷ sống lệnh ngay).', 'Voluntary actions follow receptor → sensory nerve → brain decision → motor nerve → muscle (unlike hot-object withdrawal, which is a fast spinal cord reflex).') },

          { id: 'p-sort-ns', type: 'classify', kind: 'explain',
            prompt: q('Phân loại bốn thành phần sau của hệ thần kinh vào đúng nhóm trung ương hay ngoại biên.', 'Classify these four nervous system components into central or peripheral.'),
            buckets: [
              { id: 'cns', label: q('Trung ương', 'Central NS') },
              { id: 'pns', label: q('Ngoại biên', 'Peripheral NS') }
            ],
            items: [
              { text: q('Não bộ nằm trong hộp sọ', 'Brain protected inside the skull'), bucket: 'cns', feedback: q('Não bộ thuộc bộ phận trung ương, giữ vai trò điều khiển và xử lí thông tin.', 'The brain belongs to the CNS, processing signals and directing actions.') },
              { text: q('Tuỷ sống nằm trong ống cột sống', 'Spinal cord inside the vertebral canal'), bucket: 'cns', feedback: q('Tuỷ sống cùng với não tạo nên bộ phận trung ương của hệ thần kinh.', 'The spinal cord and brain together form the central nervous system.') },
              { text: q('Các dây thần kinh nối tới cơ tay chân', 'Nerves connecting to arm and leg muscles'), bucket: 'pns', feedback: q('Dây thần kinh thuộc bộ phận ngoại biên, dẫn truyền xung đi và về.', 'Nerves belong to the peripheral nervous system carrying impulses.') },
              { text: q('Các hạch thần kinh nằm ngoài trung ương', 'Nerve ganglia outside the CNS'), bucket: 'pns', feedback: q('Hạch thần kinh cùng dây thần kinh tạo thành bộ phận ngoại biên.', 'Ganglia together with nerves form the peripheral nervous system.') }
            ],
            explain: q('Trung ương gồm não và tuỷ sống; ngoại biên gồm các dây thần kinh và hạch thần kinh.', 'The CNS is the brain and spinal cord; the PNS is the nerves and ganglia.') },

          { id: 'p-myopia', type: 'mcq', kind: 'explain',
            prompt: q('Nam cận thị để lẫn kính với kính viễn của ông. Một chiếc giữa mỏng hơn mép, chiếc kia giữa dày hơn mép. Kính của Nam là chiếc nào?', 'Nam is short-sighted. His glasses got mixed up with Grandpa\'s long-sight pair. One lens is thinner in the middle, the other thicker. Which is Nam\'s?'),
            options: [
              { text: q('Chiếc giữa mỏng: đưa điểm hội tụ lùi về màng lưới', 'The thin-middle one: it moves the focus back to the retina'), correct: true, feedback: q('Giữa mỏng, mép dày là kính phân kì. Tia sáng loe nhẹ trước khi vào mắt nên hội tụ xa hơn, đúng màng lưới.', 'Thin middle, thick edge means a diverging lens. Rays spread a little before the eye, so they meet farther back, on the retina.') },
              { text: q('Chiếc giữa dày: đưa điểm hội tụ ra trước màng lưới', 'The thick-middle one: it moves the focus ahead of the retina'), feedback: q('Mắt cận vốn đã hội tụ trước màng lưới. Kính giữa dày làm điểm đó ra trước thêm, càng mờ.', 'A short-sighted eye already focuses in front of the retina. A thick-middle lens pulls it further forward and blurs more.') },
              { text: q('Chiếc nào cũng được, vì kính chỉ phóng to chữ', 'Either will do, because glasses only make letters bigger'), feedback: q('Kính không chỉ phóng to. Mỗi loại dời điểm hội tụ theo một chiều.', 'Glasses do more than enlarge. Each type moves the focus in its own direction.') }
            ],
            explain: q('Không đeo thử kính của người khác lâu, dễ mỏi mắt và nhức đầu. Kính giúp nhìn rõ, còn số kính do người đo mắt xác định.', 'Do not wear someone else\'s glasses for long: your eyes tire and your head aches. Glasses give clear sight; an eye test decides the strength.')},

          { id: 'p-ear-order', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp đúng chiều truyền của sóng âm và xung thần kinh từ không khí ngoài tai tới vùng thính giác ở não.', 'Order the path of sound waves and nerve impulses from outside air to the brain’s hearing area.'),
            items: [
              { text: q('Vành tai và ống tai', 'Pinna and ear canal') },
              { text: q('Màng nhĩ và chuỗi xương tai', 'Eardrum and ossicles') },
              { text: q('Ốc tai (tai trong)', 'Cochlea (inner ear)') },
              { text: q('Dây thần kinh thính giác tới não', 'Auditory nerve to the brain') }
            ],
            wrongFeedback: q('Âm thanh đi từ tai ngoài (vành tai, ống tai) → tai giữa (màng nhĩ, xương tai) → tai trong (ốc tai) → dây thính giác lên não.', 'Sound goes outer ear (pinna, canal) → middle ear (eardrum, ossicles) → inner ear (cochlea) → auditory nerve to brain.'),
            explain: q('Sóng âm đi lần lượt qua tai ngoài, tai giữa vào ốc tai ở tai trong, rồi chuyển thành xung thần kinh lên não.', 'Sound travels from outer to middle to inner ear (cochlea), then as nerve impulses to the brain.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Một người không thấy gì bằng mắt trái. Giác mạc, thể thuỷ tinh và màng lưới của mắt đó đều tốt. Bác sĩ nên kiểm tra tiếp phần nào?', 'A person sees nothing with the left eye. Its cornea, lens and retina are all healthy. Which part should the doctor check next?'),
            options: [
              { text: q('Dây thần kinh thị giác của mắt trái', 'The optic nerve of the left eye'), correct: true, feedback: q('Ánh sáng tới được màng lưới mà không thấy gì, nên nghi ngờ đường dẫn xung từ mắt về não.', 'Light reaches the retina but nothing is seen, so the path carrying impulses to the brain is suspected.') },
              { text: q('Mí mắt và hàng lông mi của mắt trái', 'The eyelid and lashes of the left eye'), feedback: q('Mí mắt che chở cho mắt. Bác sĩ soi được màng lưới, tức là ánh sáng vẫn vào mắt.', 'The eyelid protects the eye. The doctor could see the retina, so light does get in.') },
              { text: q('Màng nhĩ của cái tai ở cùng phía bên trái', 'The eardrum of the ear on the left'), feedback: q('Màng nhĩ thuộc về tai, không dẫn tín hiệu hình ảnh.', 'The eardrum belongs to the ear and carries no picture signals.') }
            ],
            explain: q('Muốn nhìn thấy cần đủ ba khâu: mắt nhận ánh sáng, dây thần kinh dẫn xung, não xử lí. Đột nhiên nhìn mờ hoặc không thấy thì báo người lớn ngay.', 'Seeing needs three links: the eye takes in light, the nerve carries impulses, the brain processes them. If sight suddenly blurs or goes, tell an adult at once.')},

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-ns-whatif-blind-bag', 'what-if', q('Trong trò chơi, con nhắm mắt thò tay vào túi vải sờ viên bi nhựa và chiếc lược nhựa. Không dùng thị giác, con phân biệt chúng chủ yếu nhờ cơ quan nào?', 'In a game, you close your eyes and reach into a cloth bag to feel a plastic marble and a plastic comb. Without sight, which organ mainly tells them apart?'),
            { svg: picBag, alt: q('Minh hoạ bàn tay thò vào túi vải kín trong trò chơi nhắm mắt đoán viên bi và chiếc lược với dấu hỏi cơ quan nào.', 'Illustration of a hand reaching into a cloth bag during an eyes-closed game with a marble and comb, asking which organ is used.') }, [
              [q('Da bàn tay cảm nhận hình dạng, độ nhẵn rồi báo về não', 'Hand skin senses shape and smoothness, then signals the brain'), q('Đúng. Da bàn tay tiếp nhận kích thích chạm về hình dạng tròn hay có răng lược và độ nhẵn, rồi truyền xung thần kinh về não xử lí để gọi tên vật.', 'Right. Skin on the hand senses roundness, comb teeth, and smoothness, sending nerve impulses to the brain to identify each object.')],
              [q('Tai, nhờ nghe tiếng hai vật nhựa va vào nhau trong túi', 'The ears, by hearing the two plastic objects bump in the bag'), q('Tiếng va chạm nhẹ của hai đồ nhựa không đủ cho biết vật nào tròn nhẵn hay có răng; con phân biệt chủ yếu nhờ da bàn tay sờ trực tiếp.', 'Faint plastic clicks do not show which object is round or toothed; you mainly tell them apart by feeling them directly with hand skin.')],
              [q('Đầu ngón tay tự biết tên vật, không cần báo về não', 'Fingertips know the objects by themselves, without using the brain'), q('Da bàn tay chỉ tiếp nhận kích thích chạm; xung thần kinh vẫn phải truyền lên não xử lí thì con mới phân biệt được viên bi hay chiếc lược.', 'Hand skin only receives touch stimuli; nerve impulses must reach the brain for processing before you recognise the marble or comb.')]
            ], q('Khi tạm không dùng thị giác, da bàn tay tiếp nhận hình dạng và độ nhẵn của vật rồi truyền tín hiệu thần kinh về não xử lí.', 'Without sight, hand skin senses shape and smoothness and sends nerve signals to the brain to identify each object.')),

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Hùng nói: “Khói thuốc lá điện tử chỉ vào phổi, nên không ảnh hưởng tới não.” Hùng bỏ sót điều gì?', 'Hung says: "Vape only goes into the lungs, so it cannot affect the brain." What has Hung missed?'),
            options: [
              { text: q('Nicotine từ phổi vào máu rồi theo máu lên não', 'Nicotine passes from the lungs into blood and on to the brain'), correct: true, feedback: q('Phổi có rất nhiều mao mạch, nên chất hít vào nhanh chóng vào máu và đi khắp cơ thể.', 'The lungs are full of capillaries, so what is breathed in soon enters the blood and travels all over the body.') },
              { text: q('Nicotine chỉ ở lại miệng, không xuống tới phổi', 'Nicotine stays in the mouth and never gets down to the lungs'), feedback: q('Hơi thuốc được hít sâu vào phổi, và nicotine vào máu ở đó.', 'The vapour is breathed deep into the lungs, where nicotine enters the blood.') },
              { text: q('Hộp sọ cứng chặn nicotine lại ở bên ngoài não', 'The hard skull blocks nicotine and keeps it out of the brain'), feedback: q('Hộp sọ chống va đập. Chất trong máu vẫn theo mạch máu vào não.', 'The skull protects against knocks. Substances in blood still reach the brain through vessels.') }
            ],
            explain: q('Nicotine tác động lên não và gây nghiện, não tuổi học sinh còn đang phát triển nên càng nhạy. Cách tốt nhất là không thử. Ai đã lỡ dùng thì nói với người lớn tin cậy để được giúp.', 'Nicotine acts on the brain and is addictive, and a student\'s brain is still developing, so it is more sensitive. The best choice is not to try. Anyone who has used it can tell a trusted adult and get help.')}
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con vận dụng kiến thức về hệ thần kinh, mắt và tai vào các tình huống đời sống.',
          'Apply what you learned about the nervous system, eyes and ears to everyday life.'),
        figure: { svg: picSignal, alt: q('Sơ đồ đường truyền tín hiệu thần kinh.', 'Diagram of the nerve signal pathway.') },
        questions: [
          { id: 'a-hot-pan', type: 'mcq', kind: 'real-world',
            prompt: q('Đang đạp xe trong khu phố, con thấy quả bóng lăn ngang trước bánh xe nên bóp phanh dừng lại. Bộ phận nào đảm nhiệm khâu tiếp nhận kích thích ban đầu?',
              'While cycling on a quiet lane, you spot a ball rolling across your path and brake to a stop. Which part performs the first step of receiving the stimulus?'),
            options: [
              { text: q('Mắt với các tế bào thụ cảm ánh sáng ở màng lưới (võng mạc)', 'The eyes with light-receptor cells in the retina'), correct: true, feedback: q('Đúng rồi. Mắt nhận hình ảnh quả bóng đang lăn và truyền tín hiệu về não để ra lệnh bóp phanh.', 'Right. Your eyes detect the rolling ball and send signals to the brain to command braking.') },
              { text: q('Các cơ ngón tay đang siết chặt lấy cần phanh trên ghi-đông xe', 'The finger muscles squeezing the brake lever on the bars'), feedback: q('Cơ ngón tay là cơ quan thực hiện động tác dừng xe, không phải nơi tiếp nhận kích thích ban đầu.', 'Finger muscles are the effector carrying out braking, not the initial receptor.')  },
              { text: q('Dây thần kinh vận động dẫn lệnh từ não xuống bàn tay', 'Motor nerves carrying commands down to the hand'), feedback: q('Dây vận động chỉ truyền lệnh từ não ra cơ sau khi mắt đã nhận kích thích.', 'Motor nerves only carry the command after the eyes sense the ball.')  }
            ],
            explain: q('Ở tình huống đạp xe tránh bóng, mắt là cơ quan thụ cảm nhận ánh sáng đầu tiên, sau đó não xử lí và lệnh cho cơ tay bóp phanh.', 'While cycling, the eyes act as the receptor detecting the ball first, before the brain commands the hand muscles to brake.') },

          { id: 'a-sound-link', type: 'mcq', kind: 'connect',
            figure: { svg: picEarAsk, alt: q('Mặt cắt tai: vành tai, màng nhĩ, ốc tai và não; dấu hỏi ở ba phần sau.', 'Ear section: pinna, eardrum, cochlea and brain, with question marks at the last three.') },
            prompt: q('Nghe tai nghe quá to trong nhiều tháng có thể làm nghe kém, và phần hỏng không mọc lại được. Phần dễ hỏng nhất là gì?', 'Months of listening to earphones too loudly can cause hearing loss, and the damaged part does not grow back. Which part is most easily harmed?'),
            options: [
              { text: q('Tế bào thụ cảm âm thanh ở ốc tai', 'Sound-receptor cells in the cochlea'), correct: true, feedback: q('Các tế bào này rất nhỏ và dễ hỏng vì rung mạnh kéo dài. Ở người, chúng không mọc lại.', 'These tiny cells are easily damaged by strong, long-lasting vibration. In people they do not grow back.') },
              { text: q('Màng nhĩ ở cuối ống tai ngoài', 'The eardrum at the end of the canal'), feedback: q('Màng nhĩ có thể rách vì tiếng nổ rất lớn, nhưng nghe nhạc to lâu ngày chủ yếu hại ốc tai.', 'A very loud blast can tear the eardrum, but months of loud music mainly harm the cochlea.') },
              { text: q('Vùng thính giác nằm trong não', 'The hearing area inside the brain'), feedback: q('Vùng này nhận xung từ tai. Tiếng to làm hỏng nơi tạo ra xung trước, đó là ốc tai.', 'This area receives impulses from the ear. Loud sound first harms the place that makes them: the cochlea.') }
            ],
            explain: q('Giữ âm lượng vừa phải, cho tai nghỉ thường xuyên và không nhét vật gì vào tai. Thấy ù tai hoặc nghe kém thì nói với bố mẹ.', 'Keep the volume moderate, give your ears regular breaks and never push anything into them. If your ears ring or you hear less well, tell a parent.')},

          { id: 'a-eye-care', type: 'mcq', kind: 'real-world',
            prompt: q('Mỗi chiều Vy có một giờ nghỉ sau khi học bài. Cách nghỉ nào tốt cho mắt nhất?', 'Each afternoon Vy has a one-hour break after homework. Which break is best for her eyes?'),
            options: [
              { text: q('Ra sân chơi ngoài trời với bạn', 'Play outside in the yard with friends'), correct: true, feedback: q('Mắt được nhìn xa. Nghiên cứu cho thấy trẻ ở ngoài trời nhiều hơn thì ít bị cận thị hơn.', 'Her eyes get to look far away. Studies find that children who spend more time outdoors are less often short-sighted.') },
              { text: q('Nằm trên giường đọc truyện tranh', 'Lie on the bed reading comic books'), feedback: q('Đọc truyện vẫn là nhìn gần, nên mắt chưa được nghỉ.', 'Reading comics is still close work, so the eyes get no rest.') },
              { text: q('Đổi từ vở sang xem điện thoại', 'Switch from books to a phone screen'), feedback: q('Điện thoại còn để gần mắt hơn vở, nên mắt vẫn phải nhìn gần.', 'A phone is held even closer than a book, so it is still close work.') }
            ],
            explain: q('Khi học, con ngồi đủ sáng và thỉnh thoảng nhìn ra xa. Ngoài trời không bao giờ nhìn thẳng vào Mặt Trời.', 'While studying, sit in good light and look into the distance now and then. Outdoors, never look straight at the Sun.')},

          { id: 'a-addict', type: 'mcq', kind: 'real-world',
            prompt: q('Nếu có người lạ hoặc bạn xấu rủ thử một chất gây nghiện và bảo "thử một lần không sao đâu", cách xử lí an toàn nhất là gì?',
              'If someone urges you to try an addictive substance saying "just once is harmless", what is the safest response?'),
            options: [
              { text: q('Từ chối dứt khoát, rời đi và báo ngay cho người lớn tin cậy', 'Refuse firmly, leave the spot and tell a trusted adult right away'), correct: true, feedback: q('Đúng rồi. Tuyệt đối không thử dù chỉ một lần; hãy từ chối rõ ràng, rời khỏi nơi đó và báo ngay cho cha mẹ hoặc thầy cô.', 'Right. Never try even once; refuse firmly, leave the situation and tell a parent or teacher right away.') },
              { text: q('Nhận lấy rồi uống thật nhiều nước để thải nó ra ngoài', 'Take it, then drink plenty of water to flush it all out'), feedback: q('Uống nước không thể ngăn chất gây nghiện làm hại hệ thần kinh; tuyệt đối không thử.', 'Drinking water cannot stop addictive substances from harming the nervous system; never try them.')  },
              { text: q('Nhận cho bạn vui rồi vứt đi, không cần kể với ai', 'Accept it to be polite, throw it away and tell nobody'), feedback: q('Đừng nhận dù chỉ để vứt đi. Từ chối, rời khỏi đó và kể với người lớn để được giúp.', 'Do not take it, even to throw it away. Say no, leave and tell an adult who can help.') }
            ],
            explain: q('Chất gây nghiện làm hại nặng hệ thần kinh và gây phụ thuộc; cách an toàn nhất là từ chối dứt khoát, rời khỏi tình huống và báo cha mẹ hoặc thầy cô.', 'Addictive substances severely harm the nervous system; always refuse firmly, leave the situation and inform a trusted adult.') }
        ],
        mission: q('Con tự kiểm tra góc học tập ở nhà: đèn chiếu có đủ sáng không, khoảng cách từ mắt tới vở có khoảng 25–30 cm không, và nhớ cho mắt nghỉ nhìn ra xa sau mỗi 20 phút học.',
          'Check your study desk at home: is the light bright enough, are your eyes about 25–30 cm from the page, and remember to look into the distance every 20 minutes.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'ns-parts', front: q('Hệ thần kinh người gồm hai bộ phận nào?', 'What are the two main parts of the human nervous system?'),
            back: q('Bộ phận trung ương (não, tuỷ sống) và bộ phận ngoại biên (dây thần kinh, hạch thần kinh).', 'Central nervous system (brain, spinal cord) and peripheral nervous system (nerves, ganglia).'),
            figure: { svg: picNsParts, alt: q('Trung ương và ngoại biên.', 'Central and peripheral NS.') } },
          { id: 'signal-path', front: q('Phản xạ rụt tay nóng khác hành động có ý thức ở điểm nào?', 'How does a hot-object withdrawal reflex differ from a voluntary action?'),
            back: q('Phản xạ rụt tay do tuỷ sống ra lệnh ngay (não biết nóng sau); hành động có ý thức do não xử lí và quyết định trước.', 'Hot withdrawal is commanded immediately by the spinal cord (brain feels heat after); voluntary actions are decided by the brain first.'),
            figure: { svg: picArc, alt: q('Đường tín hiệu qua tuỷ sống khi chạm nóng.', 'Signal path through the spinal cord after a hot touch.') } },
          { id: 'eye-path', front: q('Ánh sáng đi qua những đâu trong mắt để tạo cảm nhận hình ảnh?', 'What path does light follow in the eye so we see an image?'),
            back: q('Ánh sáng → giác mạc → thể thuỷ tinh → màng lưới (võng mạc) → dây thần kinh thị giác → vùng thị giác ở não.', 'Light → cornea → lens → retina → optic nerve → visual area of the brain.') },
          { id: 'myopia-hyperopia', front: q('Phân biệt cận thị và viễn thị về vị trí ảnh và loại kính khắc phục.', 'Compare myopia and hyperopia by image position and corrective lens.'),
            back: q('Cận thị: ảnh trước màng lưới, đeo kính phân kì. Viễn thị (nhìn gần khó hơn nhìn xa): ảnh sau màng lưới, đeo kính hội tụ.', 'Myopia: image before retina, diverging lens. Hyperopia (near harder than far): image behind retina, converging lens.'),
            figure: { svg: picEyeFix, alt: q('Kính phân kì sửa cận thị.', 'Diverging lens corrects myopia.') } },
          { id: 'ear-path', front: q('Nêu đường truyền âm thanh ở tai người.', 'Trace the path of sound in the human ear.'),
            back: q('Vành tai → ống tai → màng nhĩ → chuỗi xương tai → ốc tai → dây thần kinh thính giác → não.', 'Pinna → ear canal → eardrum → ossicles → cochlea → auditory nerve → brain.'),
            figure: { svg: picEar, alt: q('Đường truyền âm thanh ở tai.', 'Sound path in the ear.') } },
          { id: 'addiction', front: q('Khi bị rủ thử chất gây nghiện (thuốc lá, rượu bia, ma tuý) cần làm gì?', 'What should you do if urged to try addictive substances (tobacco, alcohol, drugs)?'),
            back: q('Từ chối dứt khoát, rời khỏi nơi đó và báo ngay cho cha mẹ hoặc thầy cô vì các chất này gây nghiện và hại hệ thần kinh.', 'Refuse firmly, leave the spot and tell a parent or teacher right away, as they cause addiction and nerve harm.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-nerves-senses", [
 {
  "q": "p-myopia",
  "img": "student-reading-close",
  "h": 225,
  "alt": {
   "vi": "Một nam sinh ngồi ở bàn học, cầm quyển sách mở sát mắt.",
   "en": "A schoolboy at a desk holds an open book close to his eyes."
  }
 },
 {
  "q": "a-hot-pan",
  "img": "cyclist-rolling-ball",
  "h": 225,
  "alt": {
   "vi": "Một học sinh đi xe đạp; phía trước có một quả bóng đá trên mặt đường.",
   "en": "A student rides a bicycle; a football is on the ground ahead."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

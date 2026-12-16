/* b8-nerves-senses - Nervous system and sense organs (Science 8, Chapter VII, Lesson 37, SGK KHTN 8 KNTT pp. 152-156).
 * Covers nervous system structure/function, stimulus-signal-response pathway, vision (eye & refractive errors),
 * hearing (ear & sound path), and protecting the nervous system & senses.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-nerves-senses/signal-lab'].model, D = M.draw, C = M.colors;
  var INK = C.ink, MUTED = C.muted, BRAIN = C.brain, BRAIN_SOFT = C.brainSoft, SENS = C.sens, MOT = C.mot, EFFECT = C.effect, STIM = C.stim, EAR = C.ear;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 230;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }

  var picHook = pic(
    box(18, 36, 114, 120, STIM, '#fee2e2') + lab(75, 86, 'Cốc nóng', 'Hot cup', STIM, 18) + lab(75, 122, 'Kích thích', 'Stimulus', MUTED, 18) +
    arrow(134, 96, 154, 96, SENS, 4) +
    box(156, 36, 92, 120, BRAIN, BRAIN_SOFT) + lab(202, 86, '???', '???', BRAIN, 22) + lab(202, 122, 'Xử lí', 'Process', MUTED, 18) +
    arrow(250, 96, 270, 96, MOT, 4) +
    box(272, 36, 110, 120, EFFECT, '#dcfce7') + lab(327, 86, 'Rụt tay', 'Pull back', EFFECT, 18) + lab(327, 122, 'Phản ứng', 'Response', MUTED, 18) +
    lab(200, 206, 'Điều gì nối từ chạm nóng tới rụt tay?', 'What links touch to pulling back?', INK, 18), 230);

  var picNsParts = pic(
    box(16, 24, 174, 154, BRAIN, BRAIN_SOFT) + lab(103, 66, 'Trung ương', 'Central NS', BRAIN, 20) + lab(103, 108, 'Não', 'Brain', INK, 18) + lab(103, 142, 'Tuỷ sống', 'Spinal cord', INK, 18) +
    box(210, 24, 174, 154, SENS, '#e0f2fe') + lab(297, 66, 'Ngoại biên', 'Peripheral NS', SENS, 20) + lab(297, 108, 'Dây thần kinh', 'Nerves', INK, 18) + lab(297, 142, 'Hạch thần kinh', 'Ganglia', INK, 18) +
    lab(200, 210, 'Hai bộ phận của hệ thần kinh', 'Two parts of the nervous system', INK, 18), 232);

  var picSignal = pic(D.signalSvg({ step: 2, stim: 'hot' }), 260);
  var picEyeNormal = pic(D.eyeSvg('normal'), 240);
  var picEyeMyopia = pic(D.eyeSvg('myopia'), 240);
  var picEyeFix = pic(D.eyeSvg('myopia_fix'), 240);
  var picEar = pic(D.earSvg(3), 230);

  var picSoundLink = pic(
    box(12, 22, 114, 128, EAR, '#fef3c7') + lab(69, 64, 'Sóng âm', 'Sound wave', EAR, 18) + lab(69, 104, 'Vật lí 7', 'Physics 7', MUTED, 18) +
    arrow(130, 86, 152, 86, EAR, 4) +
    box(156, 22, 114, 128, SENS, '#e0f2fe') + lab(213, 64, 'Màng nhĩ', 'Eardrum', SENS, 18) + lab(213, 104, '→ Ốc tai', '→ Cochlea', INK, 18) +
    arrow(274, 86, 296, 86, BRAIN, 4) +
    box(300, 22, 88, 128, BRAIN, BRAIN_SOFT) + lab(344, 64, 'Não', 'Brain', BRAIN, 18) + lab(344, 104, 'nghe âm', 'hears', INK, 18) +
    lab(200, 196, 'Âm quá to làm rung mạnh, hại màng nhĩ và ốc tai', 'Loud sound over-vibrates eardrum and cochlea', STIM, 18), 220);

  var picProtect = pic(
    box(16, 24, 174, 150, STIM, '#fee2e2') + lab(103, 76, 'Tránh chất gây nghiện', 'No addictive drugs', STIM, 18) + lab(103, 120, 'Nicotine, rượu, ma tuý', 'Nicotine, alcohol, drugs', MUTED, 18) +
    box(210, 24, 174, 150, EFFECT, '#dcfce7') + lab(297, 76, 'Bảo vệ mắt, tai', 'Protect eyes & ears', EFFECT, 18) + lab(297, 120, 'Đủ sáng, tránh ồn', 'Good light, low noise', MUTED, 18) +
    lab(200, 208, 'Giữ hệ thần kinh và giác quan khoẻ', 'Keep nerves and senses healthy', EFFECT, 18), 230);

  var mapPic = pic(
    box(16, 14, 368, 54, BRAIN, BRAIN_SOFT) + lab(200, 48, 'HỆ THẦN KINH VÀ GIÁC QUAN', 'NERVOUS SYSTEM & SENSES', BRAIN, 20) +
    box(16, 82, 176, 110, SENS, '#e0f2fe') + lab(104, 118, 'Trung ương + ngoại biên', 'Central + peripheral', SENS, 18) + lab(104, 156, 'Thụ cảm -> não -> cơ', 'Receptor -> CNS -> muscle', INK, 18) +
    box(208, 82, 176, 110, EAR, '#fef3c7') + lab(296, 118, 'Thị giác & thính giác', 'Vision & hearing', EAR, 18) + lab(296, 156, 'Mắt nhận sáng, tai nhận âm', 'Eyes: light, ears: sound', INK, 18) +
    box(16, 206, 368, 88, EFFECT, '#dcfce7') + lab(200, 242, 'Ngủ đủ, ngồi học đủ sáng, tránh tiếng ồn', 'Sleep well, good light, avoid loud noise', EFFECT, 18) + lab(200, 274, 'Nói không với thuốc lá, rượu bia, ma tuý', 'Say no to tobacco, alcohol and drugs', STIM, 18), 312);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6 "Cells and Systems", CC BY-NC 4.0; words and pictures our own) */
  /* eyes closed, a hand in a closed cloth bag; a marble and a comb only as faint guesses. Nothing names the organ. */
  var picBag = (function () {
    var SKIN = '#fcd5b4', SKIN_EDGE = '#d6a77a', PURPLE = '#7c3aed';
    var comb = '<rect x="328" y="50" width="44" height="9" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>';
    for (var k = 0; k < 7; k++) comb += '<line x1="' + (332 + k * 6) + '" y1="59" x2="' + (332 + k * 6) + '" y2="72" stroke="#64748b" stroke-width="2"/>';
    return pic(
      '<path class="arm" d="M92,36 L182,112" stroke="' + SKIN_EDGE + '" stroke-width="24" stroke-linecap="round"/><path d="M92,36 L182,112" stroke="' + SKIN + '" stroke-width="19" stroke-linecap="round"/>' +
      '<path class="bag" d="M150,104 Q200,92 250,104 L270,190 Q200,206 130,190 Z" fill="#e7d3b0" stroke="#a16207" stroke-width="2.5"/>' +
      '<path d="M150,106 Q200,118 250,106" stroke="#78350f" stroke-width="3" fill="none" stroke-dasharray="5 4"/>' +
      '<g class="guess" opacity="0.6"><circle cx="290" cy="62" r="26" fill="#fff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/><circle class="marble" cx="290" cy="62" r="11" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
      '<circle cx="350" cy="62" r="28" fill="#fff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>' + comb + '</g>' +
      lab(320, 120, '?', '?', PURPLE, 30) +
      '<g class="closed-eyes"><path d="M46,150 q10,8 20,0 M76,150 q10,8 20,0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
      lab(200, 166, 'Túi vải', 'Cloth bag', '#78350f', 18) + lab(71, 186, 'Nhắm mắt', 'Eyes closed', INK, 18) +
      lab(200, 230, 'Cơ quan nào?', 'Which organ?', PURPLE, 18), 254);
  })();
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-nerves-senses',
    version: 4,
    minutes: 35,
    summary: q('Cơ thể tiếp nhận kích thích, truyền tín hiệu và xử lí phản ứng ra sao? Mắt và tai thu nhận ánh sáng, âm thanh thế nào?',
      'How does your body sense stimuli, send signals and respond? How do eyes and ears receive light and sound?'),

    terms: [
      { vi: 'hệ thần kinh', en: 'nervous system', note: q('điều khiển, điều hoà và phối hợp hoạt động các cơ quan', 'controls, regulates and coordinates all organs') },
      { vi: 'bộ phận trung ương', en: 'central nervous system', note: q('gồm não và tuỷ sống, đóng vai trò chủ đạo', 'brain and spinal cord, plays the leading role') },
      { vi: 'bộ phận ngoại biên', en: 'peripheral nervous system', note: q('gồm dây thần kinh và hạch thần kinh', 'nerves and ganglia carrying signals to and from CNS') },
      { vi: 'màng lưới (võng mạc)', en: 'retina', note: q('nơi chứa tế bào thụ cảm thị giác trong cầu mắt', 'layer in the eye with light-sensitive receptor cells') },
      { vi: 'thể thuỷ tinh', en: 'crystalline lens', note: q('khúc xạ ánh sáng để tạo ảnh trên màng lưới', 'refracts light to focus an image on the retina') },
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
        scenario: q('Vừa chạm ngón tay vào thành nồi nóng, tay con đã rụt ngay lại chỉ trong chớp mắt, gần như cùng lúc con kịp thấy rát.',
          'The instant your finger touches a hot pot, your hand jerks back in a blink, almost at the same moment you feel the heat.'),
        figure: { svg: picHook, alt: q('Sơ đồ từ kích thích cốc nóng qua dấu hỏi xử lí tới phản ứng rụt tay.', 'Diagram from hot cup stimulus through a mystery processing box to pulling the hand back.') },
        prompt: q('Bộ phận nào nhận tín hiệu từ da tay rồi ra lệnh cho cơ cánh tay rụt lại?', 'Which part receives the signal from the hand and commands the arm muscles to pull back?'),
        options: [
          { text: q('Bộ phận trung ương của hệ thần kinh (tuỷ sống và não)', 'The central nervous system (spinal cord and brain)') },
          { text: q('Chỉ có da ở đầu ngón tay tự co kéo xương cánh tay', 'Only the skin on the fingertip pulling the arm bones directly') },
          { text: q('Hai quả thận lọc tín hiệu nóng rồi đẩy qua mạch máu', 'The two kidneys filtering the heat signal through blood vessels') },
          { text: q('Dạ dày co bóp đẩy tín hiệu lên vai để kéo tay ra', 'The stomach squeezing a signal up to the shoulder') }
        ],
        answer: 0,
        reveal: q('Tế bào thụ cảm ở da nhận kích thích nóng, truyền xung thần kinh theo dây thần kinh về tuỷ sống và não xử lí, rồi lệnh truyền theo dây thần kinh vận động tới cơ tay để rụt lại.',
          'Receptors in the skin sense heat and send impulses along nerves to the spinal cord and brain, which send a command back along motor nerves to pull the hand away.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con làm đủ ba phần của phòng thí nghiệm: dự đoán rồi bấm chạy 5 chặng đường tín hiệu thần kinh, thử các tật khúc xạ ở mắt và theo dõi đường sóng âm trong tai.',
          'Work through all three lab views: predict and step through the 5 signal stages, test eye focus and glasses, and trace sound through the ear.'),
        widget: 'b8-nerves-senses/signal-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Đường tín hiệu**, con chọn dự đoán trước khi bấm chạy.', 'In **1. Signal path**, pick your prediction before stepping through.') },
          { id: 'signal', auto: true, text: q('Bấm **Chạy chặng tiếp theo** cho đủ cả 5 chặng từ cơ quan thụ cảm tới cơ phản ứng.', 'Press **Next signal step** through all 5 stages from receptor to muscle.') },
          { id: 'eye', auto: true, text: q('Ở phần **2. Ánh sáng ở mắt**, con xem **Cận thị** rồi bấm **Cận thị + kính phân kì** để thấy ảnh lùi về màng lưới.', 'In **2. Eye focus**, view **Myopia** and then **Myopia + diverging lens** to see focus return to the retina.') },
          { id: 'ear', auto: true, text: q('Ở phần **3. Âm thanh ở tai**, con bấm đủ 4 chặng từ vành tai tới não.', 'In **3. Ear path**, tap all 4 stages from pinna to brain.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Hệ thần kinh giúp con cảm nhận thế giới quanh mình và điều khiển mọi cơ quan phối hợp nhịp nhàng như một thể thống nhất.',
            'The nervous system lets you sense the world around you and coordinates all your organs as one working whole.') },
          { type: 'chain', title: q('Cấu tạo hệ thần kinh và đường truyền tín hiệu', 'Nervous system parts and signal pathway'), items: [
            { svg: picNsParts, alt: q('Hệ thần kinh gồm bộ phận trung ương là não, tuỷ sống và bộ phận ngoại biên là dây thần kinh, hạch thần kinh.', 'Nervous system: central part is brain and spinal cord; peripheral part is nerves and ganglia.'),
              text: q('Hệ thần kinh gồm **trung ương** (não, tuỷ sống — chủ đạo) và **ngoại biên** (dây và hạch thần kinh).', 'The nervous system has a **central part** (brain, spinal cord) and a **peripheral part** (nerves and ganglia).') },
            { svg: picSignal, alt: q('Đường tín hiệu: da tay thụ cảm -> dây thần kinh cảm giác -> não/tuỷ sống -> dây thần kinh vận động -> cơ rụt tay.', 'Signal path: skin receptor -> sensory nerve -> brain/spinal cord -> motor nerve -> muscle pulls hand back.'),
              text: q('Phản ứng gồm ba khâu: **tiếp nhận kích thích** → **xử lí ở trung ương** → **truyền lệnh phản ứng**.', 'Every response has three stages: **receive stimulus** → **process in CNS** → **send response command**.') }
          ] },
          { type: 'check', question: { id: 'c-parts', type: 'mcq', kind: 'explain',
            prompt: q('Bộ phận trung ương của hệ thần kinh người gồm những cơ quan nào?', 'Which organs make up the central nervous system in humans?'),
            options: [
              { text: q('Não và tuỷ sống', 'The brain and spinal cord'), correct: true, feedback: q('Đúng rồi. Não và tuỷ sống là bộ phận trung ương; dây thần kinh và hạch thần kinh thuộc bộ phận ngoại biên.', 'Right. The brain and spinal cord form the CNS; nerves and ganglia form the peripheral part.') },
              { text: q('Các dây thần kinh và hạch thần kinh khắp cơ thể', 'All the nerves and ganglia throughout the whole body'), feedback: q('Dây thần kinh và hạch thần kinh là bộ phận ngoại biên, làm nhiệm vụ dẫn truyền tín hiệu.', 'Nerves and ganglia are the peripheral nervous system; they carry signals to and from the CNS.') },
              { text: q('Cầu mắt, màng nhĩ và các cơ quan thụ cảm ở ngoài da', 'The eyeball, eardrum and sensory receptors in the skin'), feedback: q('Đó là các cơ quan thuộc giác quan giúp tiếp nhận kích thích, không phải bộ phận trung ương.', 'Those belong to sense organs that receive stimuli, not the central nervous system.') }
            ],
            explain: q('Bộ phận trung ương gồm não và tuỷ sống, đóng vai trò chủ đạo xử lí thông tin và ra lệnh.', 'The central nervous system consists of the brain and spinal cord, which process signals and issue commands.') } },
          { type: 'chain', title: q('Thị giác: đường đi của ánh sáng và các tật về mắt', 'Vision: path of light and eye defects'), items: [
            { svg: picEyeNormal, alt: q('Ánh sáng đi qua giác mạc và thể thuỷ tinh hội tụ đúng trên màng lưới của mắt bình thường.', 'Light passes through cornea and lens to focus right on the retina of a normal eye.'),
              text: q('Ánh sáng từ vật qua **giác mạc** và **thể thuỷ tinh** tới **màng lưới**, tạo xung thần kinh theo dây thị giác về não.', 'Light from an object passes through the **cornea** and **lens** onto the **retina**, sending impulses via the optic nerve to the brain.') },
            { svg: picEyeMyopia, alt: q('Ở mắt cận thị, tia sáng hội tụ ở phía trước màng lưới nên ảnh bị mờ.', 'In a short-sighted eye, light focuses in front of the retina, blurring far objects.'),
              text: q('**Cận thị**: ảnh rơi **trước** màng lưới (chỉ nhìn rõ vật gần). **Viễn thị**: ảnh rơi **sau** màng lưới (chỉ nhìn rõ vật xa).', '**Myopia**: image falls **in front of** the retina (sees near clearly). **Hyperopia**: image falls **behind** the retina (sees far clearly).') },
            { svg: picEyeFix, alt: q('Kính cận là kính phân kì giúp đẩy ảnh lùi về đúng màng lưới.', 'A diverging lens shifts the image back onto the retina.'),
              text: q('Khắc phục cận thị bằng **kính phân kì** (kính cận); khắc phục viễn thị bằng **kính hội tụ** (kính lão).', 'Myopia is corrected with a **diverging lens**; hyperopia is corrected with a **converging lens**.') }
          ] },
          { type: 'check', question: { id: 'c-eye-path', type: 'mcq', kind: 'explain',
            prompt: q('Ánh sáng từ quyển sách đi vào mắt người bình thường sẽ hội tụ tại bộ phận nào để tạo tín hiệu về não?', 'Where does light from a book focus inside a normal eye to trigger signals to the brain?'),
            options: [
              { text: q('Màng lưới (võng mạc)', 'The retina'), correct: true, feedback: q('Đúng rồi. Màng lưới chứa tế bào thụ cảm thị giác, từ đó phát xung thần kinh theo dây thần kinh thị giác về não.', 'Right. The retina holds light receptors that send nerve impulses along the optic nerve to the brain.') },
              { text: q('Màng cứng bao phía ngoài cùng của cầu mắt', 'The tough outer sclera covering the eyeball'), feedback: q('Màng cứng chỉ bảo vệ cầu mắt, không chứa tế bào thụ cảm ánh sáng.', 'The sclera protects the eyeball and has no light-receptor cells.') },
              { text: q('Vành tai ngoài rồi truyền thẳng sang dây thần kinh thị giác', 'The outer pinna before passing straight to the optic nerve'), feedback: q('Vành tai là bộ phận của tai giúp hứng sóng âm, không thuộc cơ quan thị giác.', 'The pinna belongs to the ear for catching sound, not to vision.') }
            ],
            explain: q('Ánh sáng khúc xạ qua giác mạc và thể thuỷ tinh tới màng lưới; tế bào thụ cảm ở màng lưới truyền xung về não.', 'Light refracts through the cornea and lens onto the retina; retina receptors send impulses to the brain.') } },
          { type: 'chain', title: q('Thính giác và bảo vệ hệ thần kinh, giác quan', 'Hearing and protecting nerves and senses'), items: [
            { svg: picEar, alt: q('Sóng âm đi qua vành tai, ống tai, làm rung màng nhĩ, xương tai, ốc tai rồi theo dây thần kinh lên não.', 'Sound passes through pinna and canal, vibrates eardrum and ossicles, reaches cochlea and travels to brain.'),
              text: q('Sóng âm qua **vành tai → ống tai → màng nhĩ → xương tai → ốc tai** rồi theo dây thính giác lên não.', 'Sound goes **pinna → canal → eardrum → ossicles → cochlea**, then along the auditory nerve to the brain.') },
            { svg: picProtect, alt: q('Tránh chất gây nghiện như nicotine, rượu, ma tuý; học đủ sáng, tránh tiếng ồn lớn.', 'Avoid addictive substances like nicotine, alcohol, drugs; study in good light and avoid loud noise.'),
              text: q('**Nicotine**, **ethanol** (rượu) và **ma tuý** gây nghiện, hại nặng hệ thần kinh. Ngủ đủ, học đủ sáng, tránh tiếng ồn lớn.', '**Nicotine**, **ethanol** (alcohol) and **drugs** cause addiction and harm nerves. Sleep well, use good light and avoid loud noise.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Mắt tự nhìn, tai tự nghe."** Không đúng. Mắt và tai chỉ chuyển ánh sáng, âm thanh thành xung thần kinh; **não** mới xử lí để ta thật sự nhìn và nghe.',
            '**"Eyes see and ears hear on its own."** Not true. They turn light and sound into nerve impulses; the **brain** processes them so we truly see and hear.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Bản đồ tóm tắt hệ thần kinh, thị giác, thính giác và cách bảo vệ.', 'Summary map of the nervous system, vision, hearing and protection.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picNsParts, alt: q('Bộ phận trung ương và ngoại biên.', 'Central and peripheral parts.'),
            text: q('Trung ương: não, tuỷ sống; ngoại biên: dây, hạch thần kinh.', 'CNS: brain, spinal cord; PNS: nerves, ganglia.') },
          { svg: picSignal, alt: q('Đường truyền tín hiệu thần kinh.', 'Nerve signal path.'),
            text: q('Thụ cảm → dây cảm giác → trung ương → vận động → cơ.', 'Receptor → sensory nerve → CNS → motor nerve → muscle.') },
          { svg: picEyeFix, alt: q('Kính phân kì sửa cận thị.', 'Diverging lens corrects myopia.'),
            text: q('Cận thị: ảnh trước màng lưới, đeo kính phân kì.', 'Myopia: focus before retina; wear diverging lens.') },
          { svg: picEar, alt: q('Đường truyền âm thanh ở tai.', 'Sound path through the ear.'),
            text: q('Âm làm rung màng nhĩ, xương tai, ốc tai rồi về não.', 'Sound vibrates eardrum, ossicles, cochlea, then brain.') }
        ],
        links: [
          { lesson: 'b7-responses', note: q('Ở lớp 7 con học cảm ứng ở sinh vật. Ở người, hệ thần kinh và các giác quan giúp cảm ứng diễn ra rất nhanh và chính xác.', 'In grade 7 you studied responses in living things. In humans, the nervous system and senses make responses fast and accurate.') },
          { lesson: 'p7-sound', note: q('Sóng âm (Vật lí 7) truyền vào tai làm rung màng nhĩ và kích thích tế bào thụ cảm trong ốc tai.', 'Sound waves (Physics 7) vibrate the eardrum and stimulate receptor cells in the cochlea.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order-signal', type: 'order', kind: 'explain',
            prompt: q('Xếp đúng thứ tự đường truyền tín hiệu khi tay chạm vật nóng rồi rụt lại.', 'Order the signal path when your hand touches something hot and pulls back.'),
            items: [
              { text: q('Cơ quan thụ cảm ở da tay', 'Receptors in hand skin') },
              { text: q('Dây thần kinh cảm giác', 'Sensory nerve') },
              { text: q('Tuỷ sống / Não xử lí', 'Spinal cord / Brain processes') },
              { text: q('Dây thần kinh vận động', 'Motor nerve') },
              { text: q('Cơ cánh tay co rụt tay lại', 'Arm muscle pulls hand back') }
            ],
            wrongFeedback: q('Tín hiệu luôn đi từ nơi nhận kích thích (da tay) theo dây cảm giác về trung ương xử lí, rồi mới theo dây vận động ra cơ.', 'Signals always travel from the receptor along sensory nerves to the CNS first, then along motor nerves to the muscle.'),
            explain: q('Đường truyền tín hiệu: thụ cảm → dây cảm giác → trung ương (tuỷ sống/não) → dây vận động → cơ phản ứng.', 'Signal path: receptor → sensory nerve → CNS → motor nerve → effector muscle.') },

          { id: 'p-sort-ns', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi bộ phận vào đúng nhóm: bộ phận trung ương hay bộ phận ngoại biên của hệ thần kinh.', 'Sort each part into the central or peripheral nervous system.'),
            buckets: [
              { id: 'cns', label: q('Trung ương', 'Central NS') },
              { id: 'pns', label: q('Ngoại biên', 'Peripheral NS') }
            ],
            items: [
              { text: q('Não nằm trong hộp sọ', 'Brain inside the skull'), bucket: 'cns', feedback: q('Não thuộc bộ phận trung ương, xử lí thông tin và điều khiển cơ thể.', 'The brain is part of the CNS, processing signals and controlling the body.') },
              { text: q('Tuỷ sống nằm trong cột sống', 'Spinal cord inside the backbone'), bucket: 'cns', feedback: q('Tuỷ sống cùng với não tạo thành bộ phận trung ương.', 'The spinal cord and brain together make up the CNS.') },
              { text: q('Các dây thần kinh đi tới tay chân', 'Nerves running to arms and legs'), bucket: 'pns', feedback: q('Dây thần kinh thuộc bộ phận ngoại biên, dẫn truyền xung thần kinh.', 'Nerves belong to the peripheral nervous system and carry impulses.') },
              { text: q('Các hạch thần kinh', 'Nerve ganglia'), bucket: 'pns', feedback: q('Hạch thần kinh cùng các dây thần kinh thuộc bộ phận ngoại biên.', 'Ganglia and nerves make up the peripheral nervous system.') }
            ],
            explain: q('Trung ương gồm não và tuỷ sống; ngoại biên gồm các dây thần kinh và hạch thần kinh.', 'The CNS is the brain and spinal cord; the PNS is the nerves and ganglia.') },

          { id: 'p-myopia', type: 'mcq', kind: 'explain',
            prompt: q('Bạn Nam bị cận thị: chỉ nhìn rõ sách ở gần, nhìn bảng ở xa bị mờ. Ảnh của vật ở xa rơi ở đâu và Nam cần đeo kính gì?', 'Nam has myopia: he reads close up clearly but the board looks blurry. Where does the far image fall and what lens does he need?'),
            options: [
              { text: q('Ảnh rơi trước màng lưới; đeo kính phân kì', 'In front of the retina; wear a diverging lens'), correct: true, feedback: q('Đúng rồi. Cầu mắt dài hoặc thể thuỷ tinh phồng quá khiến ảnh rơi trước màng lưới; kính phân kì đẩy ảnh lùi về đúng màng lưới.', 'Right. The image falls in front of the retina, and a diverging lens shifts it back onto the retina.') },
              { text: q('Ảnh rơi phía sau màng lưới; cần đeo kính hội tụ dày', 'Behind the retina; wear a thick converging lens'), feedback: q('Ảnh sau màng lưới và kính hội tụ là của tật viễn thị, không phải cận thị.', 'Focus behind the retina and a converging lens apply to hyperopia, not myopia.') },
              { text: q('Ảnh rơi đúng trên màng lưới nhưng dây thần kinh thính giác bị yếu', 'Right on the retina, while the auditory nerve is weak'), feedback: q('Nếu ảnh rơi đúng màng lưới thì mắt nhìn rõ; hơn nữa dây thính giác là của tai, không phải của mắt.', 'Focus on the retina gives a clear image, and the auditory nerve belongs to the ear, not the eye.') }
            ],
            explain: q('Cận thị: ảnh vật ở xa rơi trước màng lưới → đeo kính cận (kính phân kì) để kéo ảnh về đúng màng lưới.', 'Myopia focuses far objects in front of the retina, so a diverging lens moves the image back onto the retina.') },

          { id: 'p-ear-order', type: 'order', kind: 'explain',
            prompt: q('Xếp đúng thứ tự đường truyền âm thanh từ ngoài vào não ở tai người.', 'Order the path of sound from outside the ear to the brain.'),
            items: [
              { text: q('Vành tai và ống tai', 'Pinna and ear canal') },
              { text: q('Màng nhĩ và chuỗi xương tai', 'Eardrum and ossicles') },
              { text: q('Ốc tai (tai trong)', 'Cochlea (inner ear)') },
              { text: q('Dây thần kinh thính giác tới não', 'Auditory nerve to the brain') }
            ],
            wrongFeedback: q('Âm thanh đi từ tai ngoài (vành tai, ống tai) → tai giữa (màng nhĩ, chuỗi xương tai) → tai trong (ốc tai) → dây thần kinh lên não.', 'Sound goes outer ear (pinna, canal) → middle ear (eardrum, ossicles) → inner ear (cochlea) → auditory nerve to brain.'),
            explain: q('Sóng âm đi lần lượt từ tai ngoài qua tai giữa vào ốc tai ở tai trong, rồi chuyển thành xung thần kinh lên não.', 'Sound travels from outer to middle to inner ear (cochlea), then as nerve impulses to the brain.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu dây thần kinh thị giác nối từ mắt lên não bị đứt hoàn toàn dù cầu mắt vẫn nguyên vẹn, người đó có nhìn thấy không?', 'If the optic nerve from an eye to the brain is completely severed while the eyeball stays intact, can that eye see?'),
            options: [
              { text: q('Không, vì xung thần kinh không truyền được về não xử lí', 'No, because nerve impulses cannot reach the brain'), correct: true, feedback: q('Đúng rồi. Cầu mắt chỉ thu nhận ánh sáng và phát xung; phải truyền được về vùng thị giác ở não mới cảm nhận được hình ảnh.', 'Right. The eyeball only detects light and makes impulses; they must reach the brain\'s visual area to see.') },
              { text: q('Vẫn nhìn rõ như bình thường vì màng lưới đã tự xử lí toàn bộ hình ảnh', 'Yes, clearly as normal because the retina processes images alone'), feedback: q('Màng lưới không tự tạo cảm nhận hình ảnh; não mới là nơi xử lí tín hiệu từ mắt gửi về.', 'The retina does not form conscious sight on its own; the brain must process the signals.') },
              { text: q('Vẫn nhìn thấy nhưng chỉ nhìn được màu đen trắng qua dây thính giác', 'Yes, in black and white through the auditory nerve instead'), feedback: q('Dây thần kinh thính giác nối với ốc tai, không nhận tín hiệu từ màng lưới của mắt.', 'The auditory nerve connects to the cochlea, not the retina.') }
            ],
            explain: q('Thị giác gồm cả 3 phần: mắt, dây thần kinh thị giác và vùng thị giác ở não. Thiếu khâu truyền về não thì không nhìn thấy.', 'Vision requires eye, optic nerve and brain visual area; without the nerve link, no sight occurs.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-ns-whatif-blind-bag', 'what-if', q('Trong trò chơi, con nhắm mắt thò tay vào túi vải sờ viên bi nhựa và chiếc lược nhựa. Không dùng thị giác, con phân biệt chúng chủ yếu nhờ cơ quan nào?', 'In a game, you close your eyes and reach into a cloth bag to feel a plastic marble and a plastic comb. Without sight, which organ mainly tells them apart?'),
            { svg: picBag, alt: q('Minh hoạ bàn tay thò vào túi vải kín trong trò chơi nhắm mắt đoán viên bi và chiếc lược với dấu hỏi cơ quan nào.', 'Illustration of a hand reaching into a cloth bag during an eyes-closed game with a marble and comb, asking which organ is used.') }, [
              [q('Da bàn tay cảm nhận hình dạng, độ nhẵn rồi báo về não', 'Hand skin senses shape and smoothness, then signals the brain'), q('Đúng. Da bàn tay tiếp nhận kích thích chạm về hình dạng tròn hay có răng lược và độ nhẵn, rồi truyền xung thần kinh về não xử lí để gọi tên vật.', 'Right. Skin on the hand senses roundness, comb teeth, and smoothness, sending nerve impulses to the brain to identify each object.')],
              [q('Tai, nhờ nghe tiếng vật va vào nhau', 'Ears, by hearing the objects bump into each other'), q('Tiếng va chạm nhẹ của hai đồ nhựa không đủ cho biết vật nào tròn nhẵn hay có răng; con phân biệt chủ yếu nhờ da bàn tay sờ trực tiếp.', 'Faint plastic clicks do not show which object is round or toothed; you mainly tell them apart by feeling them directly with hand skin.')],
              [q('Đầu ngón tay tự nhớ tên đồ vật, không cần gửi tin lên não', 'Fingertips remember object names by themselves without signalling the brain'), q('Da bàn tay chỉ tiếp nhận kích thích chạm; xung thần kinh vẫn phải truyền lên não xử lí thì con mới phân biệt được viên bi hay chiếc lược.', 'Hand skin only receives touch stimuli; nerve impulses must reach the brain for processing before you recognise the marble or comb.')]
            ], q('Khi tạm không dùng thị giác, da bàn tay tiếp nhận hình dạng và độ nhẵn của vật rồi truyền tín hiệu thần kinh về não xử lí.', 'Without sight, hand skin senses shape and smoothness and sends nerve signals to the brain to identify each object.')),

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Hùng nói: "Hút thuốc lá điện tử hay uống rượu chỉ ảnh hưởng phổi và dạ dày, không hại hệ thần kinh." Hùng sai ở đâu?', 'Hung says: "Vaping or drinking alcohol only affects the lungs and stomach, not the nervous system." Where is Hung wrong?'),
            options: [
              { text: q('Nicotine và ethanol kích thích, gây nghiện và làm hại hệ thần kinh', 'Nicotine and ethanol cause addiction and harm the nervous system'), correct: true, feedback: q('Đúng rồi. Nicotine trong thuốc lá và ethanol trong rượu đều là chất gây nghiện, tác động trực tiếp làm rối loạn chức năng thần kinh.', 'Right. Nicotine and ethanol are addictive substances that directly disrupt nervous system function.') },
              { text: q('Chỉ có đường ngọt trong nước trái cây mới ảnh hưởng tới não bộ', 'Only natural fruit sugar affects the brain and nerves'), feedback: q('Đường trong trái cây là nguồn năng lượng tự nhiên, không phải chất gây nghiện phá hoại hệ thần kinh.', 'Fruit sugar is normal energy, not an addictive toxin harming the nervous system.') },
              { text: q('Hùng đúng, vì hộp sọ chắn kín nên chất trong máu không vào được não', 'Hung is right because the skull blocks substances in blood'), feedback: q('Hộp sọ chỉ chắn va đập cơ học; nicotine, ethanol và ma tuý đi theo máu tác động trực tiếp lên tế bào thần kinh.', 'The skull only blocks physical hits; nicotine, alcohol and drugs travel in blood right to nerve cells.') }
            ],
            explain: q('Nicotine, ethanol và ma tuý đều là chất gây nghiện đối với hệ thần kinh, làm rối loạn chức năng và gây phụ thuộc nguy hiểm.', 'Nicotine, ethanol and drugs are addictive to the nervous system, disrupting function and causing dangerous dependence.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con vận dụng kiến thức về hệ thần kinh, mắt và tai vào các tình huống đời sống.',
          'Apply what you learned about the nervous system, eyes and ears to everyday life.'),
        figure: { svg: picSignal, alt: q('Sơ đồ đường truyền tín hiệu thần kinh.', 'Diagram of the nerve signal pathway.') },
        questions: [
          { id: 'a-hot-pan', type: 'mcq', kind: 'real-world',
            prompt: q('Khi đang đi xe đạp bỗng thấy quả bóng lăn ngang trước bánh xe, con bóp phanh ngay. Bộ phận nào làm nhiệm vụ tiếp nhận kích thích trong tình huống này?', 'While cycling, you see a ball roll across your path and squeeze the brakes. Which part receives the stimulus here?'),
            options: [
              { text: q('Mắt (tế bào thụ cảm ánh sáng ở màng lưới)', 'The eyes (light receptors in the retina)'), correct: true, feedback: q('Đúng rồi. Mắt tiếp nhận ánh sáng từ quả bóng, gửi xung về não xử lí rồi não truyền lệnh xuống cơ tay bóp phanh.', 'Right. The eyes detect light from the ball and send impulses to the brain, which commands the hand muscles to brake.') },
              { text: q('Các cơ ở ngón tay bóp chặt vào tay phanh xe đạp', 'The finger muscles squeezing the bicycle brake lever'), feedback: q('Cơ ngón tay là cơ quan thực hiện phản ứng, không phải bộ phận tiếp nhận kích thích ban đầu.', 'The finger muscles are the effector carrying out the response, not the receptor.') },
              { text: q('Dây thần kinh vận động chạy dọc từ tuỷ sống xuống cánh tay', 'The motor nerves running from the spinal cord to the arm'), feedback: q('Dây vận động chỉ truyền lệnh từ trung ương ra cơ sau khi mắt đã nhận kích thích và não đã xử lí.', 'Motor nerves only carry the command after the eyes sense the ball and the brain decides.') }
            ],
            explain: q('Mắt tiếp nhận kích thích → dây thị giác → não xử lí → dây vận động → cơ tay bóp phanh.', 'Eyes sense stimulus → optic nerve → brain → motor nerve → hand muscles brake.') },

          { id: 'a-sound-link', type: 'mcq', kind: 'connect',
            figure: { svg: picSoundLink, alt: q('Sơ đồ nối Vật lí 7 và Sinh 8: sóng âm truyền vào làm rung màng nhĩ, truyền qua ốc tai lên não; âm quá to gây hại màng nhĩ và ốc tai.', 'Bridge diagram linking Physics 7 and Biology 8: sound waves vibrate the eardrum and cochlea to the brain; overly loud sound damages them.') },
            prompt: q('Nhìn sơ đồ nối sóng âm (Vật lí 7) với tai người. Khi nghe nhạc quá to bằng tai nghe lâu dài, bộ phận nào dễ bị tổn thương dẫn tới nghe kém?', 'Look at the diagram linking sound waves (Physics 7) to the ear. When listening to very loud music through earphones for long periods, which parts risk damage?'),
            options: [
              { text: q('Màng nhĩ và cơ quan thụ cảm âm thanh trong ốc tai', 'The eardrum and sound receptors inside the cochlea'), correct: true, feedback: q('Đúng rồi. Sóng âm cường độ quá lớn làm rung quá mạnh màng nhĩ và hỏng tế bào thụ cảm trong ốc tai.', 'Right. Very loud sound waves over-vibrate the eardrum and damage receptors inside the cochlea.') },
              { text: q('Thể thuỷ tinh và màng lưới nằm ở phía sau cầu mắt', 'The crystalline lens and retina at the back of the eye'), feedback: q('Thể thuỷ tinh và màng lưới là bộ phận của mắt, không phải của tai.', 'The lens and retina belong to the eye, not the ear.') },
              { text: q('Chỉ có lớp da bên ngoài vành tai bị sưng đỏ nhẹ', 'Only the outer skin of the pinna turning slightly red'), feedback: q('Tổn thương gây điếc do tiếng ồn xảy ra sâu bên trong ở màng nhĩ và đặc biệt là tế bào thụ cảm ốc tai.', 'Noise-induced hearing loss happens inside at the eardrum and especially the cochlea receptors.') }
            ],
            explain: q('Âm thanh quá lớn làm hại màng nhĩ và tế bào thụ cảm ở ốc tai; nên giữ âm lượng vừa phải và hạn chế tiếng ồn kéo dài.', 'Loud sound harms the eardrum and cochlea receptors; keep volume moderate and limit loud noise.') },

          { id: 'a-eye-care', type: 'mcq', kind: 'real-world',
            prompt: q('Cách học bài nào sau đây giúp phòng tránh tật cận thị học đường tốt nhất?', 'Which study habit best helps prevent school-age short-sightedness (myopia)?'),
            options: [
              { text: q('Ngồi thẳng đủ sáng, giữ đúng khoảng cách và cho mắt nghỉ định kì', 'Sit upright in good light, keep proper distance and rest eyes regularly'), correct: true, feedback: q('Đúng rồi. Đủ sáng, đúng tư thế và nghỉ mắt giúp thể thuỷ tinh không phải phồng căng kéo dài.', 'Right. Good light, distance and eye breaks keep the lens from staying strained too long.') },
              { text: q('Nằm sát gối đọc truyện trong phòng tắt đèn để đỡ chói mắt', 'Lie close to the pillow reading in a dark room to avoid glare'), feedback: q('Đọc quá gần và thiếu sáng bắt thể thuỷ tinh phồng căng liên tục, rất dễ gây cận thị.', 'Reading too close in dim light strains the lens constantly and promotes myopia.') },
              { text: q('Nhìn liên tục màn hình điện thoại nhiều giờ liền không chớp mắt', 'Stare at a phone screen for hours on end without breaks'), feedback: q('Nhìn gần màn hình kéo dài làm mỏi điều tiết và khô mắt, tăng mạnh nguy cơ cận thị.', 'Long close screen use strains focusing and dries eyes, raising myopia risk.') }
            ],
            explain: q('Phòng cận thị bằng cách học nơi đủ sáng, giữ khoảng cách hợp lí, hạn chế nhìn gần kéo dài và cho mắt nghỉ ngơi.', 'Prevent myopia with good lighting, proper reading distance, limited close screen time and regular breaks.') },

          { id: 'a-addict', type: 'mcq', kind: 'real-world',
            prompt: q('Nếu có người rủ thử một chất gây nghiện và nói "thử một lần cho biết, không sao đâu", cách xử lí đúng nhất là gì?', 'If someone offers an addictive drug saying "just try it once, it is harmless", what is the right response?'),
            options: [
              { text: q('Từ chối dứt khoát và báo ngay cho cha mẹ hoặc thầy cô', 'Refuse firmly and tell a parent or teacher right away'), correct: true, feedback: q('Đúng rồi. Ma tuý có thể gây nghiện rất nhanh, rất khó cai và gây tổn thương nặng cho hệ thần kinh; tuyệt đối không thử dù chỉ một lần.', 'Right. Drugs can addict quickly, are very hard to quit and severely harm the nervous system; never try even once.') },
              { text: q('Thử một ít rồi uống thật nhiều nước lọc để rửa sạch ngay', 'Try a little bit and drink plenty of water to flush it out'), feedback: q('Uống nước không thể ngăn chất gây nghiện tác động lên não; không bao giờ được thử.', 'Drinking water cannot stop addictive drugs from affecting the brain; never try them.') },
              { text: q('Nhận lấy cất vào cặp để giữ lịch sự với người mời đó', 'Accept it and hide it in your bag just to stay polite'), feedback: q('Tuyệt đối không nhận hay giữ chất gây nghiện; hãy từ chối thẳng và báo người lớn.', 'Never accept or keep addictive substances; refuse firmly and inform a trusted adult.') }
            ],
            explain: q('Chất gây nghiện như ma tuý gây phụ thuộc rất nhanh và tàn phá hệ thần kinh; luôn nói không và báo người lớn tin cậy.', 'Addictive drugs cause rapid dependence and damage the nervous system; always say no and tell a trusted adult.') }
        ],
        mission: q('Con tự kiểm tra góc học tập ở nhà: đèn chiếu có đủ sáng không, khoảng cách từ mắt tới vở có khoảng 25–30 cm không, và đặt nhắc cho mắt nghỉ nhìn ra xa 20 giây sau mỗi 20 phút học.',
          'Check your study desk at home: is the light bright enough, are your eyes about 25–30 cm from the page, and set a reminder to look far away for 20 seconds every 20 minutes.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'ns-parts', front: q('Hệ thần kinh người gồm hai bộ phận nào?', 'What are the two main parts of the human nervous system?'),
            back: q('Bộ phận trung ương (não, tuỷ sống) và bộ phận ngoại biên (dây thần kinh, hạch thần kinh).', 'Central nervous system (brain, spinal cord) and peripheral nervous system (nerves, ganglia).'),
            figure: { svg: picNsParts, alt: q('Trung ương và ngoại biên.', 'Central and peripheral NS.') } },
          { id: 'signal-path', front: q('Nêu 3 khâu chính từ khi cơ thể nhận kích thích đến khi phản ứng.', 'What are the 3 main stages from stimulus to response?'),
            back: q('Tiếp nhận kích thích (thụ cảm) → truyền về trung ương xử lí (não/tuỷ sống) → truyền lệnh ra cơ quan phản ứng.', 'Receive stimulus (receptor) → send to CNS to process → send command to effector.') },
          { id: 'eye-path', front: q('Ánh sáng đi qua những đâu trong mắt để tạo cảm nhận hình ảnh?', 'What path does light follow in the eye so we see an image?'),
            back: q('Ánh sáng → giác mạc → thể thuỷ tinh → màng lưới → dây thần kinh thị giác → vùng thị giác ở não.', 'Light → cornea → lens → retina → optic nerve → visual area of the brain.') },
          { id: 'myopia-hyperopia', front: q('Phân biệt cận thị và viễn thị về vị trí ảnh và loại kính khắc phục.', 'Compare myopia and hyperopia by image position and corrective lens.'),
            back: q('Cận thị: ảnh trước màng lưới, đeo kính phân kì. Viễn thị: ảnh sau màng lưới, đeo kính hội tụ.', 'Myopia: image before retina, diverging lens. Hyperopia: image behind retina, converging lens.'),
            figure: { svg: picEyeFix, alt: q('Kính phân kì sửa cận thị.', 'Diverging lens corrects myopia.') } },
          { id: 'ear-path', front: q('Nêu đường truyền âm thanh ở tai người.', 'Trace the path of sound in the human ear.'),
            back: q('Vành tai → ống tai → màng nhĩ → chuỗi xương tai → ốc tai → dây thần kinh thính giác → não.', 'Pinna → ear canal → eardrum → ossicles → cochlea → auditory nerve → brain.'),
            figure: { svg: picEar, alt: q('Đường truyền âm thanh ở tai.', 'Sound path in the ear.') } },
          { id: 'addiction', front: q('Vì sao cần nói không với nicotine, rượu bia và ma tuý?', 'Why must we say no to nicotine, alcohol and drugs?'),
            back: q('Chúng là chất gây nghiện đối với hệ thần kinh, làm rối loạn chức năng, gây phụ thuộc và tổn hại sức khoẻ.', 'They are addictive to the nervous system, disrupting normal function, causing dependence and harming health.') }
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
   "vi": "Một nam sinh THCS Việt Nam ngồi tại bàn học cầm quyển sách mở sát gần mắt, phía xa trước mặt là chiếc bảng xanh lớp học.",
   "en": "A Vietnamese middle school boy at a classroom desk holding an open book close to his eyes with a green chalkboard far ahead."
  }
 },
 {
  "q": "a-hot-pan",
  "img": "cyclist-rolling-ball",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam đang đạp xe trên con đường khu phố yên tĩnh thì có một quả bóng đá lăn ngang ngay trước bánh xe.",
   "en": "A Vietnamese middle school student riding a bicycle on a quiet neighborhood lane as a soccer ball rolls across the road ahead."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

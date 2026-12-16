/* b8-movement - Human musculoskeletal system (Science 8, Chapter VII, Lesson 31, SGK KHTN 8 KNTT pp. 125-127).
 * Original text, SVG diagrams and questions; reuses drawing helpers from lessons/b8-movement/widgets.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-movement/lever-lab'].model, D = M.draw, C = M.colors;
  var pic = D.pic, lab = D.lab, box = D.box;
  var INK = C.ink, MUTED = C.muted, BLUE = C.blue, RED = C.red, GREEN = C.green, ORANGE = C.orange, PURPLE = C.purple, BONE = C.bone, BONE_EDGE = C.boneEdge;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  var picHook = pic(D.armSvg('flex').replace(/^<svg[^>]*>|<\/svg>$/g, ''), 224);
  var picParts = D.partsSvg('trunk');
  var picArmFlex = D.armSvg('flex');
  var picArmExtend = D.armSvg('extend');
  var picHealthGood = D.healthSvg('good', 'normal');
  var picHealthRisk = D.healthSvg('slouch', 'osteoporosis');

  var picBoneComp = pic(
    box(14, 24, 178, 174, BLUE, '#eff6ff') +
    lab(103, 62, 'Chất khoáng', 'Mineral salts', BLUE, 19) +
    lab(103, 102, 'calcium, phosphorus', 'calcium, phosphorus', INK, 18) +
    lab(103, 148, '→ Xương bền chắc', '→ Hard & strong', BLUE, 18) +
    box(208, 24, 178, 174, ORANGE, '#fffbeb') +
    lab(297, 62, 'Chất hữu cơ', 'Organic matter', ORANGE, 19) +
    lab(297, 102, 'sợi dẻo dai', 'flexible fibres', INK, 18) +
    lab(297, 148, '→ Xương mềm dẻo', '→ Flexible', ORANGE, 18) +
    lab(200, 224, 'Kết hợp hai thành phần giúp xương chịu tải tốt', 'Both together help bones bear heavy loads', INK, 18), 246);

  var picLeverArmLink = pic(
    box(20, 12, 360, 104, PURPLE, '#f5f3ff') +
    lab(200, 38, 'Thần kinh', 'Nerves', PURPLE, 22) +
    lab(200, 86, 'Gửi tín hiệu', 'Send a signal', INK, 22) +
    arrow(200, 117, 200, 136, PURPLE, 3) +
    box(20, 138, 360, 104, RED, '#fef2f2') +
    lab(200, 164, 'Cơ', 'Muscle', RED, 22) +
    lab(200, 212, 'Co và kéo xương', 'Contracts and pulls bone', INK, 22) +
    arrow(200, 243, 200, 262, RED, 3) +
    box(20, 264, 360, 104, BLUE, '#eff6ff') +
    lab(200, 290, 'Khớp', 'Joint', BLUE, 22) +
    lab(200, 338, 'Xương quay quanh khớp', 'Bone turns at the joint', INK, 22), 379);

  var mapPic = pic(
    '<rect x="74" y="10" width="252" height="46" rx="18" fill="#fef3c7" stroke="' + BONE_EDGE + '" stroke-width="3.5"/>' +
    T(200, 40, 'HỆ VẬN ĐỘNG', 'MUSCULOSKELETAL', { size: 20, weight: 800, fill: '#92400e' }) +
    box(12, 74, 182, 112, BONE_EDGE, '#fffbeb') +
    lab(103, 106, 'Bộ xương (~206)', 'Skeleton (~206)', BONE_EDGE, 18) +
    lab(103, 138, 'đầu · thân · chi', 'skull · trunk · limbs', INK, 18) +
    lab(103, 168, 'khớp, dây chằng', 'joints, ligaments', MUTED, 18) +
    box(206, 74, 182, 112, RED, '#fef2f2') +
    lab(297, 106, 'Hệ cơ (~600)', 'Muscles (~600)', RED, 18) +
    lab(297, 138, 'bám xương qua gân', 'attached via tendons', INK, 18) +
    lab(297, 168, 'co kéo kiểu đòn bẩy', 'pull like a lever', MUTED, 18) +
    box(12, 202, 376, 98, GREEN, '#f0fdf4') +
    lab(200, 236, 'Bảo vệ hệ vận động', 'Protect bones & muscles', GREEN, 19) +
    lab(200, 272, 'ngồi đúng · đủ calcium · thể dục đều', 'good posture · calcium · regular exercise', INK, 18), 316);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6 "Cells and Systems", CC BY-NC 4.0; words and pictures our own) */
  /* an arm held at a right angle in a clean white cast over the elbow; fingers stay free. Upper arm vertical, forearm horizontal. */
  var CAST_ELBOW = { x: 130, y: 140 }, CAST_SHOULDER = { x: 130, y: 30 }, CAST_WRIST = { x: 286, y: 140 };
  var picCast = (function () {
    var e = CAST_ELBOW, sh = CAST_SHOULDER, w = CAST_WRIST, SKIN = '#fcd5b4', SKIN_EDGE = '#d6a77a';
    var lock = '<g class="lock"><path d="M172,98 v-8 a8,8 0 0 1 16,0 v8" stroke="' + BLUE + '" stroke-width="3.5" fill="none"/>' +
      '<rect x="167" y="97" width="26" height="20" rx="4" fill="' + BLUE + '"/></g>';
    return pic(
      '<path class="arm" d="M' + sh.x + ',' + sh.y + ' L' + e.x + ',' + e.y + ' L' + w.x + ',' + w.y + '" stroke="' + SKIN_EDGE + '" stroke-width="28" fill="none" stroke-linejoin="round"/>' +
      '<path d="M' + sh.x + ',' + sh.y + ' L' + e.x + ',' + e.y + ' L' + w.x + ',' + w.y + '" stroke="' + SKIN + '" stroke-width="23" fill="none" stroke-linejoin="round"/>' +
      '<path class="cast" d="M' + e.x + ',' + (e.y - 64) + ' L' + e.x + ',' + e.y + ' L' + (e.x + 84) + ',' + e.y + '" stroke="#cbd5e1" stroke-width="40" fill="none" stroke-linejoin="round"/>' +
      '<path d="M' + e.x + ',' + (e.y - 64) + ' L' + e.x + ',' + e.y + ' L' + (e.x + 84) + ',' + e.y + '" stroke="#fff" stroke-width="35" fill="none" stroke-linejoin="round"/>' +
      '<g class="hand"><ellipse cx="' + (w.x + 12) + '" cy="' + w.y + '" rx="16" ry="13" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="2"/>' +
      [-8, -2, 4, 10].map(function (dy) { return '<path d="M' + (w.x + 24) + ',' + (w.y + dy) + ' l14,0" stroke="' + SKIN_EDGE + '" stroke-width="5" stroke-linecap="round"/>'; }).join('') + '</g>' +
      lock +
      lab(62, 116, 'Bó bột', 'Cast', MUTED, 18) + lab(204, 92, 'Khớp cố định', 'Joint held still', BLUE, 18, 'start') +
      lab(200, 204, 'Gập duỗi?', 'Bend or straighten?', PURPLE, 18), 232);
  })();
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-movement',
    version: 3,
    minutes: 30,
    summary: q('Xương cứng không tự nhúc nhích được, còn cơ chỉ có thể kéo chứ không đẩy. Nhờ đâu cánh tay vẫn co lên và duỗi ra dễ dàng?',
      'Rigid bones cannot move on their own, and muscles can only pull, never push. How does your arm still bend and straighten smoothly?'),

    terms: [
      { vi: 'hệ vận động', en: 'musculoskeletal system', note: q('gồm bộ xương và hệ cơ giúp cơ thể nâng đỡ và di chuyển', 'skeleton and muscles that support and move the body') },
      { vi: 'khớp xương', en: 'joint', note: q('nơi tiếp giáp giữa các đầu xương', 'where two or more bones meet') },
      { vi: 'gân', en: 'tendon', note: q('mô liên kết gắn cơ vào xương', 'connective tissue attaching muscle to bone') },
      { vi: 'dây chằng', en: 'ligament', note: q('mô liên kết giữ chặt các đầu xương ở khớp', 'connective tissue holding bones together at a joint') },
      { vi: 'cong vẹo cột sống', en: 'spinal curvature (scoliosis)' },
      { vi: 'loãng xương', en: 'osteoporosis', note: q('mật độ chất khoáng trong xương giảm, làm xương giòn dễ gãy', 'loss of bone minerals making bones porous and brittle') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'TRUNG TÂM KIỂM SOÁT BỆNH TẬT THÀNH PHỐ HỒ CHÍ MINH', verified: '2026-12-16',
        title: { vi: 'Phòng ngừa cong vẹo cột sống ở tuổi học đường', en: 'Preventing scoliosis in school-age students' },
        url: 'https://www.youtube.com/watch?v=8Hf8iyTTIDc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cấu tạo, bệnh hệ vận động và lợi ích thể thao', en: 'Movement system structure, diseases, and exercise' },
        url: 'https://www.youtube.com/watch?v=6I2lXLYtXhA' },
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Quan sát xương và cách cơ xương khớp cử động', en: 'Observing bones and how muscles and joints move' },
        url: 'https://www.youtube.com/watch?v=AGjKGEHMBU4' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xương, khớp và cơ hoạt động như đòn bẩy', 'How muscles and bones work as levers'), url: search('how muscles and bones work as levers biology') }
    ],

    steps: {
      hook: {
        scenario: q('Con cầm một quyển sách dày rồi gập khuỷu tay nhấc sách lên. Cánh tay chuyển động quanh khớp khuỷu như một chiếc đòn bẩy.',
          'You hold a thick book and bend your elbow to lift it. Your forearm turns around the elbow joint like a lever.'),
        figure: { svg: picHook, alt: q('Cánh tay co lên quanh điểm tựa khớp khuỷu khi cơ trước cánh tay co kéo xương cẳng tay.', 'An arm bending around the elbow fulcrum as the front arm muscle contracts to pull the forearm.') },
        prompt: q('Khi con co tay nhấc sách lên, điều gì trực tiếp làm xương cẳng tay quay lên?', 'When you bend your arm to lift the book, what directly makes the forearm bone swing up?'),
        options: [
          { text: q('Cơ trước cánh tay co lại, kéo xương cẳng tay', 'The front arm muscle contracts and pulls the forearm') },
          { text: q('Xương cẳng tay tự uốn cong lên trên', 'The forearm bone bends upwards by itself') },
          { text: q('Cơ sau cánh tay đẩy mạnh xương cẳng tay lên', 'The back arm muscle pushes the forearm upwards') },
          { text: q('Khớp khuỷu tự xoay mà không cần cơ', 'The elbow joint turns without any muscle') }
        ],
        answer: 0,
        reveal: q('Xương không tự cử động, và cơ chỉ **co để kéo** chứ không đẩy. Khi co tay, cơ trước cánh tay (cơ nhị đầu) co lại kéo xương cẳng tay quay quanh **điểm tựa khớp khuỷu**, còn cơ sau dãn ra.',
          'Bones cannot move alone, and muscles only **contract to pull**, never push. When flexing, the front muscle (biceps) contracts to pull the forearm around the **elbow fulcrum** while the back muscle relaxes.')
      },

      explore: {
        intro: q('Trong phòng thí nghiệm, con bấm khám phá ba phần của bộ xương, thử **Co tay / Duỗi tay** để xem cặp cơ đối kháng quanh khớp khuỷu, rồi so sánh cột sống và mật độ xương.',
          'In the lab, inspect the three skeleton regions, toggle **Flex / Extend** to watch the opposing muscles around the elbow fulcrum, and compare spine posture and bone density.'),
        widget: 'b8-movement/lever-lab',
        tasks: [
          { id: 'parts', auto: true, text: q('Ở tab **Bộ xương**, bấm xem đủ ba phần: xương đầu, xương thân và xương chi.', 'In **Skeleton**, inspect skull, trunk and limbs.') },
          { id: 'flex', auto: true, text: q('Ở tab **Đòn bẩy tay**, chọn **Co tay** và xem cơ nào co, cơ nào dãn.', 'In **Arm lever**, select **Flex arm** and note which muscle contracts.') },
          { id: 'extend', auto: true, text: q('Chuyển sang **Duỗi tay**. Vì sao muốn duỗi tay lại cần cơ phía sau co?', 'Switch to **Extend arm**. Why must the back muscle contract to straighten the arm?') },
          { id: 'health', auto: true, text: q('Ở tab **Cột sống & xương**, so sánh tư thế ngồi lệch và xương bị loãng xương.', 'In **Spine & bone**, compare slouching and osteoporotic bone.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Hệ vận động gồm bộ xương và hệ cơ phối hợp nhịp nhàng. Ta xem cấu tạo bộ xương, cách cơ kéo xương kiểu đòn bẩy và cách giữ xương khớp khoẻ mạnh.',
            'The musculoskeletal system combines skeleton and muscles. Let us inspect bone structure, lever movement, and how to keep bones healthy.') },
          { type: 'chain', title: q('Bộ xương và thành phần của xương', 'The skeleton and what bones are made of'), items: [
            { svg: picParts, alt: q('Bộ xương người chia thành 3 phần: xương đầu, xương thân và xương chi.', 'Human skeleton divided into 3 parts: skull, trunk and limbs.'),
              text: q('Bộ xương người trưởng thành có khoảng **206 xương**, chia ba phần: xương đầu, xương thân và xương chi.', 'An adult skeleton has about **206 bones** in three parts: skull, trunk and limbs.') },
            { svg: picBoneComp, alt: q('Hai thành phần của xương: chất khoáng (calcium, phosphorus) giúp bền chắc và chất hữu cơ giúp mềm dẻo.', 'Two components of bone: mineral salts (calcium, phosphorus) for strength and organic matter for flexibility.'),
              text: q('Xương gồm **chất khoáng** (giúp bền chắc) và **chất hữu cơ** (giúp mềm dẻo) nên chịu tải tốt.', 'Bone contains **minerals** (strength) and **organic matter** (flexibility), helping it bear loads well.') }
          ] },
          { type: 'check', question: { id: 'b8-mv-c1', type: 'mcq', kind: 'explain',
            prompt: q('Nhờ thành phần nào mà xương vừa cứng chắc vừa có tính mềm dẻo khi vận động?', 'Which components make bones both hard and flexible during movement?'),
            options: [
              { text: q('Chất khoáng và chất hữu cơ', 'Minerals and organic matter'), correct: true, feedback: q('Chất khoáng (calcium, phosphorus) làm xương bền chắc, chất hữu cơ tạo tính mềm dẻo.', 'Minerals give strength and organic matter gives flexibility.') },
              { text: q('Chỉ có chất khoáng cứng như đá', 'Only hard rock-like mineral salts'), feedback: q('Nếu chỉ có chất khoáng mà thiếu chất hữu cơ, xương sẽ giòn và rất dễ gãy.', 'Without organic matter, pure mineral bone would be brittle and snap easily.') },
              { text: q('Chỉ có cơ bắp bọc ngoài xương', 'Only muscles wrapped outside the bone'), feedback: q('Cơ bám ngoài xương giúp cử động, còn độ bền dẻo là nhờ thành phần bên trong xương.', 'Muscles move bones; strength and flexibility come from bone composition itself.') }
            ],
            explain: q('Xương được cấu tạo từ chất khoáng (bền chắc) và chất hữu cơ (mềm dẻo).', 'Bone is built from minerals (strength) and organic matter (flexibility).') } },
          { type: 'chain', title: q('Cơ bám xương hoạt động như đòn bẩy', 'Muscles and bones act like levers'), items: [
            { svg: picArmFlex, alt: q('Khi co tay, cơ nhị đầu phía trước co ngắn lại kéo cẳng tay quay lên quanh khớp khuỷu.', 'When flexing, the biceps in front contracts to pull the forearm up around the elbow joint.'),
              text: q('Hệ cơ có khoảng **600 cơ**, bám vào xương qua **gân**. Cơ trước co làm cánh tay gập quanh khớp khuỷu.', 'About **600 muscles** attach to bones via **tendons**. The front muscle pulls to bend the elbow.') },
            { svg: picArmExtend, alt: q('Khi duỗi tay, cơ trước dãn ra còn cơ tam đầu phía sau co lại kéo xương cẳng tay duỗi thẳng.', 'When extending, the front muscle relaxes while the triceps in back contracts to straighten the arm.'),
              text: q('Cơ chỉ co kéo, không đẩy được. Muốn duỗi tay, cơ sau phải co lại trong khi cơ trước dãn ra.', 'Muscles only pull, never push. To straighten the arm, the back muscle contracts as the front relaxes.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Một cơ có thể vừa kéo tay lên vừa đẩy tay xuống."** Sai. Tế bào cơ chỉ co ngắn để kéo xương. Vì vậy các cơ ở khớp động luôn làm việc theo cặp đối kháng.',
            '**"One muscle can both pull the arm up and push it down."** False. Muscles only contract to pull, so movable joints rely on opposing muscle pairs.') },
          { type: 'check', question: { id: 'b8-mv-c2', type: 'mcq', kind: 'explain',
            prompt: q('Khi con duỗi thẳng cánh tay ra, trạng thái của cơ nhị đầu (trước) và cơ tam đầu (sau) là gì?', 'When you straighten your arm, what are the biceps (front) and triceps (back) doing?'),
            options: [
              { text: q('Cơ nhị đầu dãn, cơ tam đầu co', 'Biceps relaxes, triceps contracts'), correct: true, feedback: q('Cơ tam đầu phía sau co để kéo xương cẳng tay duỗi thẳng, còn cơ nhị đầu dãn ra.', 'The back triceps contracts to pull the forearm straight while the biceps relaxes.') },
              { text: q('Cơ nhị đầu co, cơ tam đầu dãn', 'Biceps contracts, triceps relaxes'), feedback: q('Đó là lúc co (gập) cánh tay lên, không phải lúc duỗi thẳng.', 'That bends the arm up rather than straightening it.') },
              { text: q('Cả hai cơ cùng đẩy xương ra xa', 'Both muscles push the bone away'), feedback: q('Cơ không bao giờ đẩy được, chỉ có thể co lại để kéo xương.', 'Muscles never push; they only contract to pull bones.') }
            ],
            explain: q('Cơ trước và cơ sau phối hợp đối kháng: cơ này co thì cơ kia dãn.', 'Front and back muscles work as opposing pairs: one contracts while the other relaxes.') } },
          { type: 'chain', title: q('Phòng bệnh, tật hệ vận động', 'Preventing bone and posture problems'), items: [
            { svg: picHealthGood, alt: q('Cột sống thẳng cân đối và lát cắt xương đặc chắc khi ngồi đúng và đủ calcium.', 'Aligned spine and dense bone cross-section with good posture and enough calcium.'),
              text: q('Ngồi thẳng, đeo ba lô hai quai, ăn đủ **calcium** và tập thể dục giúp xương chắc, cơ nở nang.', 'Good posture, two-strap backpacks, **calcium** and exercise keep bones dense and muscles strong.') },
            { svg: picHealthRisk, alt: q('Cột sống cong vẹo sang một bên và mô xương xốp giòn do loãng xương.', 'Curved spine and porous brittle osteoporotic bone.'),
              text: q('Ngồi lệch lâu ngày gây **cong vẹo cột sống**; thiếu calcium, phosphorus gây **loãng xương** dễ gãy.', 'Long-term slouching causes **spinal curvature**; lacking calcium and phosphorus leads to **osteoporosis**.') }
          ] }
        ]
      },

      summary: {
        figure: { svg: mapPic, alt: q('Sơ đồ hệ vận động: bộ xương ~206 xương, hệ cơ ~600 cơ kéo kiểu đòn bẩy, và cách bảo vệ xương khớp.', 'Summary map of the musculoskeletal system: ~206 bones, ~600 muscles pulling like levers, and bone care.'),
          caption: q('Cả bài Hệ vận động trong một hình.', 'The whole musculoskeletal lesson in one map.') },
        keyPoints: [
          { svg: picParts, alt: q('Bộ xương chia 3 phần: đầu, thân, chi.', 'Skeleton in 3 parts: skull, trunk, limbs.'),
            text: q('Bộ xương (~206 xương) gồm xương đầu, thân, chi; nối nhau qua khớp.', 'The skeleton (~206 bones) has skull, trunk and limbs joined at joints.') },
          { svg: picBoneComp, alt: q('Chất khoáng giúp bền chắc, chất hữu cơ giúp mềm dẻo.', 'Minerals give strength, organic matter gives flexibility.'),
            text: q('Chất khoáng giúp xương bền chắc, chất hữu cơ giúp mềm dẻo.', 'Minerals make bones hard; organic matter makes them flexible.') },
          { svg: picArmFlex, alt: q('Cánh tay co quanh điểm tựa khớp khuỷu.', 'Arm flexing around the elbow fulcrum.'),
            text: q('Cơ bám xương qua gân, làm việc theo cặp đối kháng kiểu đòn bẩy.', 'Muscles attach via tendons and pull in opposing pairs like levers.') },
          { svg: picHealthGood, alt: q('Cột sống thẳng và mô xương đặc chắc.', 'Aligned spine and dense bone.'),
            text: q('Ngồi thẳng, ăn đủ calcium, tập đều giúp xương khớp khoẻ.', 'Sit upright, eat calcium and exercise to protect bones.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Khớp xương đóng vai trò điểm tựa, cơ tạo lực kéo và xương là thanh đòn bẩy giúp nâng tải hiệu quả.', 'Joints act as fulcrums, muscles supply pulling force, and bones act as levers to lift loads.') },
          { lesson: 'b8-nerves-senses', note: q('Cơ chỉ co khi nhận xung thần kinh từ não hoặc tuỷ sống truyền qua dây thần kinh vận động.', 'Muscles contract only when nerve signals arrive from the brain or spinal cord.') },
          { lesson: 'b8-digestion', note: q('Thức ăn cung cấp protein cho cơ bắp cùng calcium và phosphorus để kiến tạo mô xương.', 'Food supplies protein for muscles and calcium and phosphorus to build bone tissue.') }
        ]
      },

      practice: {
        questions: [
          { id: 'b8-mv-p1', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi xương sau vào đúng phần của bộ xương.', 'Sort each bone into the right part of the skeleton.'),
            buckets: [
              { id: 'head', label: q('Xương đầu', 'Skull') },
              { id: 'trunk', label: q('Xương thân', 'Trunk') },
              { id: 'limbs', label: q('Xương chi', 'Limbs') }
            ],
            items: [
              { text: q('Xương sọ não', 'Cranium'), bucket: 'head', feedback: q('Xương sọ não thuộc xương đầu, bảo vệ não.', 'The cranium belongs to the skull and protects the brain.') },
              { text: q('Xương sống', 'Spine'), bucket: 'trunk', feedback: q('Xương sống là trục nâng đỡ thuộc xương thân.', 'The spine is the central axis of the trunk.') },
              { text: q('Xương sườn', 'Ribs'), bucket: 'trunk', feedback: q('Xương sườn và xương ức tạo lồng ngực thuộc xương thân.', 'Ribs and sternum form the ribcage in the trunk.') },
              { text: q('Xương cẳng tay', 'Forearm bone'), bucket: 'limbs', feedback: q('Xương tay và xương chân thuộc phần xương chi.', 'Arm and leg bones belong to the limbs.') },
              { text: q('Xương đùi', 'Femur'), bucket: 'limbs', feedback: q('Xương đùi là xương dài thuộc xương chi dưới.', 'The femur is a long bone of the lower limb.') }
            ],
            explain: q('Bộ xương chia ba phần rõ ràng: xương đầu, xương thân (cột sống, lồng ngực) và xương chi (tay, chân).', 'The skeleton has three parts: skull, trunk (spine, ribcage) and limbs (arms, legs).') },

          { id: 'b8-mv-p2', type: 'mcq', kind: 'explain',
            prompt: q('Bộ phận nào nối cơ với xương để khi cơ co sẽ kéo xương chuyển động?', 'Which structure attaches muscle to bone so muscle contraction pulls the bone?'),
            options: [
              { text: q('Gân', 'Tendon'), correct: true, feedback: q('Gân là mô liên kết chắc chắn gắn đầu cơ vào xương.', 'Tendons are tough connective tissues anchoring muscle to bone.') },
              { text: q('Tủy xương', 'Bone marrow'), feedback: q('Tuỷ xương nằm bên trong xương, không nối cơ với xương.', 'Bone marrow sits inside bones rather than joining muscle to bone.') },
              { text: q('Mạch máu', 'Blood vessel'), feedback: q('Mạch máu nuôi dưỡng cơ và xương chứ không làm dây kéo cơ học.', 'Blood vessels nourish tissues rather than acting as mechanical anchors.') }
            ],
            explain: q('Cơ bám vào xương nhờ gân, còn các đầu xương ở khớp được giữ chặt nhờ dây chằng.', 'Muscles attach to bones via tendons; bones at joints are held by ligaments.') },

          { id: 'b8-mv-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu một chiếc xương bị ngâm trong dung dịch acid làm tan hết chất khoáng, xương sẽ thay đổi thế nào?', 'If a bone is soaked in acid so all its minerals dissolve, how does it change?'),
            options: [
              { text: q('Xương trở nên mềm, uốn cong được', 'The bone turns soft and bendable'), correct: true, feedback: q('Mất chất khoáng, xương chỉ còn chất hữu cơ nên mất độ cứng và uốn dẻo được.', 'Without minerals, only flexible organic matter remains, so the bone bends.') },
              { text: q('Xương cứng và nặng hơn gấp đôi', 'The bone gets twice as hard and heavy'), feedback: q('Chất khoáng mới tạo độ cứng; mất chất khoáng xương không thể cứng hơn.', 'Minerals provide hardness; losing them makes bone softer, not harder.') },
              { text: q('Xương vỡ vụn ngay thành tro trắng', 'The bone crumbles into white ash at once'), feedback: q('Xương cháy thành tro là khi mất chất hữu cơ (đốt nóng), không phải khi mất chất khoáng.', 'Crumbling into ash happens when organic matter burns away, leaving only brittle minerals.') }
            ],
            explain: q('Mất chất khoáng → xương mềm dẻo; mất chất hữu cơ → xương giòn vỡ. Xương sống cần cả hai.', 'Lose minerals → soft; lose organic matter → brittle. Living bone needs both.') },

          { id: 'b8-mv-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nói: "Khớp khuỷu là chỗ xương tự sinh lực đẩy tay gập lên." Minh nhầm ở điểm nào?', 'Minh says: "The elbow joint creates the force that pushes the forearm up." What is wrong?'),
            options: [
              { text: q('Khớp chỉ là điểm tựa, lực kéo do cơ co tạo ra', 'The joint is only a fulcrum; muscle contraction pulls'), correct: true, feedback: q('Khớp giúp xương xoay trơn tru quanh điểm tựa, còn lực kéo đến từ cơ bám vào xương.', 'Joints act as fulcrums for smooth turning; muscles generate the pulling force.') },
              { text: q('Khớp khuỷu là khớp bất động nên tay không gập được', 'The elbow is a fixed joint so the arm cannot bend'), feedback: q('Khớp khuỷu là khớp động giúp cẳng tay gập duỗi dễ dàng.', 'The elbow is a movable hinge joint that bends and straightens easily.') },
              { text: q('Minh nói đúng vì xương chứa nhiều chất khoáng', 'Minh is right because bones hold many minerals'), feedback: q('Chất khoáng giúp xương cứng chắc chịu tải chứ không tự sinh lực co kéo.', 'Minerals give strength, not pulling force.') }
            ],
            explain: q('Trong đòn bẩy cơ thể: khớp là điểm tựa, xương là đòn bẩy, cơ co tạo lực kéo.', 'In body levers: the joint is the fulcrum, bone is the lever arm, and muscle contraction supplies the force.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-mv-whatif-cast-joint', 'what-if', q('Một bạn bó bột cố định khớp khuỷu ở góc vuông để xương mau liền. Cử động gập duỗi tại khớp khuỷu lúc này sẽ thế nào?', 'When a cast holds the elbow joint fixed at a right angle so a bone heals, what happens to bending and straightening at that elbow?'),
            { svg: picCast, alt: q('Minh hoạ cánh tay bó bột màu trắng sạch giữ cố định khớp khuỷu ở góc vuông, các ngón tay để hở.', 'Friendly diagram of an arm in a clean white cast holding the elbow fixed at a right angle with fingers free.') }, [
              [q('Không thể gập duỗi tại khớp khuỷu vì điểm tựa khớp đã bị khoá cứng', 'Cannot bend or straighten at the elbow because the joint pivot is locked'), q('Đúng. Xương phải xoay quanh khớp khuỷu mới gập duỗi được; khi bó bột khoá khớp, cử động dừng lại tạm thời, sau khi tháo bột sẽ tập cử động lại được.', 'Right. Bones must pivot at the elbow to bend; a cast pauses motion temporarily, and once removed you can train it to move again.')],
              [q('Cẳng tay vẫn gập duỗi bình thường vì cơ cánh tay vẫn còn nguyên vẹn', 'The forearm bends normally because the upper-arm muscles are still intact'), q('Dù cơ vẫn nguyên vẹn, cử động cần cả cơ co lẫn khớp chuyển động tự do; khớp bị cố định thì cẳng tay không gập duỗi được.', 'Even with intact muscles, movement needs a free joint; locking the joint prevents forearm bending.')],
              [q('Vẫn gập được, chỉ chậm hơn vì cơ yếu đi', 'Can still bend, just more slowly because the muscle is weaker'), q('Cẳng tay không thể gập được dù chậm, vì bó bột đã khoá cứng điểm tựa khớp khuỷu; đây chỉ là tạm thời, tháo bột thì tập lại được.', 'The forearm cannot bend even slowly because the cast locks the elbow pivot; this is temporary and movement returns with exercise after removal.')]
            ], q('Hệ vận động hoạt động nhờ cơ kéo xương xoay quanh khớp; bó bột khoá khớp khuỷu làm cử động dừng tạm thời, khi tháo bột thì tập lại được.', 'Movement relies on muscles pulling bones around joints; casting locks the elbow temporarily, and movement can be retrained once the cast comes off.')),

          { id: 'b8-mv-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp đúng thứ tự các bước xảy ra khi con gập tay nhấc một quyển sách.', 'Put the steps of bending your arm to lift a book in order.'),
            items: [
              { text: q('Tín hiệu thần kinh truyền tới cơ cánh tay', 'Nerve signal reaches arm muscle') },
              { text: q('Cơ nhị đầu co ngắn lại, cơ tam đầu dãn', 'Biceps contracts, triceps relaxes') },
              { text: q('Gân truyền lực kéo tới xương cẳng tay', 'Tendon pulls on forearm bone') },
              { text: q('Xương cẳng tay quay quanh khớp khuỷu nhấc sách lên', 'Forearm pivots at elbow to lift book') }
            ],
            wrongFeedback: q('Con lần từ lệnh thần kinh → cơ co → gân kéo xương → xương quay quanh khớp.', 'Trace from nerve signal → muscle contraction → tendon pull → bone pivoting at the joint.'),
            explain: q('Vận động là chuỗi phối hợp: thần kinh điều khiển → cơ co → gân kéo → xương xoay quanh khớp.', 'Movement flows in order: nerve command → muscle contraction → tendon pull → joint pivot.') },

          { id: 'b8-mv-p6', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao người mắc bệnh loãng xương dễ bị gãy xương hơn người bình thường khi ngã nhẹ?', 'Why do people with osteoporosis break bones more easily from a minor fall?'),
            options: [
              { text: q('Mật độ chất khoáng thấp làm xương xốp, giòn', 'Low mineral density makes bones porous and brittle'), correct: true, feedback: q('Thiếu calcium và phosphorus làm mô xương thưa lỗ rỗng nên chịu lực kém, dễ gãy.', 'Lacking calcium and phosphorus leaves porous bone that snaps easily under impact.') },
              { text: q('Số lượng xương trong cơ thể giảm đi một nửa', 'Half of the bones in their body disappear'), feedback: q('Số xương vẫn giữ nguyên, chỉ là mật độ chất khoáng bên trong mô xương giảm đi.', 'The bone count stays the same; internal mineral density drops.') },
              { text: q('Các khớp xương không còn dây chằng giữ', 'Their joints lose all their ligaments'), feedback: q('Loãng xương là bệnh giảm mật độ chất khoáng trong xương, không phải mất dây chằng.', 'Osteoporosis affects internal bone mineral density, not missing ligaments.') }
            ],
            explain: q('Thiếu calcium và phosphorus làm mật độ chất khoáng trong xương thưa dần, gây loãng xương.', 'Low calcium and phosphorus reduce bone mineral density, causing osteoporosis.') }
        ]
      },

      apply: {
        intro: q('Kiến thức hệ vận động giúp con chọn tư thế học đúng, tập thể thao an toàn và biết xử trí ban đầu khi có người bị chấn thương xương.',
          'Knowing how bones and muscles work helps you sit properly, exercise safely, and respond wisely to bone injuries.'),
        questions: [
          { id: 'b8-mv-a1', type: 'multi', kind: 'real-world',
            prompt: q('Những thói quen nào giúp phòng tật cong vẹo cột sống ở tuổi học sinh?', 'Which habits help students prevent spinal curvature?'),
            options: [
              { text: q('Ngồi học lưng thẳng, bàn ghế vừa chiều cao', 'Sit upright at a desk and chair of the right height'), correct: true, feedback: q('Tư thế thẳng giữ cột sống đúng đường cong sinh lí.', 'Upright posture keeps the spine properly aligned.') },
              { text: q('Đeo ba lô hai quai cân hai bên vai', 'Wear a backpack evenly on both shoulders'), correct: true, feedback: q('Chia đều sức nặng hai vai tránh kéo lệch cột sống.', 'Even weight distribution prevents tilting the spine.') },
              { text: q('Tập thể dục đều, ăn đủ calcium và vitamin D', 'Exercise regularly and get enough calcium and vitamin D'), correct: true, feedback: q('Vận động và dinh dưỡng giúp xương cột sống chắc khoẻ.', 'Exercise and nutrition keep vertebral bones strong.') },
              { text: q('Đeo cặp thật nặng lệch hẳn sang một vai', 'Carry a heavy bag on just one shoulder'), feedback: q('Đeo nặng một bên kéo cột sống vẹo dần sang bên đó.', 'Heavy one-sided loads pull the spine sideways over time.') }
            ],
            explain: q('Phòng cong vẹo cột sống cần tư thế ngồi đúng, mang vác cân đối, dinh dưỡng đủ chất và vận động đều.', 'Preventing scoliosis requires good posture, balanced loads, good nutrition and regular exercise.') },

          { id: 'b8-mv-a2', type: 'mcq', kind: 'connect',
            figure: { svg: picLeverArmLink, alt: q('Sơ đồ nối ba kiến thức: hệ thần kinh phát lệnh → cơ co tạo lực kéo F → xương quay quanh điểm tựa khớp khuỷu kiểu đòn bẩy.', 'Bridge diagram: nervous system sends signal → muscle contracts for pulling force F → bone pivots at elbow fulcrum like a lever.') },
            prompt: q('Nhìn sơ đồ nối vật lí đòn bẩy, hệ thần kinh và hệ vận động. Khi tay cầm vật nặng nâng lên, khớp khuỷu đóng vai trò gì?', 'Look at the bridge diagram linking levers, nerves and movement. When lifting a weight, what role does the elbow joint play?'),
            options: [
              { text: q('Điểm tựa cho xương cẳng tay quay', 'The fulcrum for the forearm'), correct: true, feedback: q('Giống bài Đòn bẩy (p8-lever), khớp khuỷu là điểm tựa, cơ tạo lực kéo theo lệnh thần kinh.', 'Just like in the Lever lesson, the elbow is the fulcrum and the muscle pulls on nerve command.') },
              { text: q('Nguồn phát tín hiệu điện trực tiếp làm cơ co', 'The source of electrical signals making muscles contract'), feedback: q('Tín hiệu điều khiển cơ đến từ hệ thần kinh (não, tuỷ sống), không phải từ khớp.', 'Control signals come from the nervous system, not the joint.') },
              { text: q('Nơi tạo thêm năng lượng thay cho hệ tiêu hoá', 'A place that makes extra energy instead of digestion'), feedback: q('Năng lượng cho cơ co đến từ hô hấp tế bào dùng glucose và oxygen.', 'Energy for muscle contraction comes from cellular respiration using glucose and oxygen.') }
            ],
            explain: q('Hệ vận động kết hợp chặt với hệ thần kinh (phát lệnh) và nguyên lí đòn bẩy (khớp làm điểm tựa).', 'Movement combines nervous control with lever mechanics where the joint acts as the fulcrum.') },

          { id: 'b8-mv-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Khi một bạn bị ngã nghi gãy xương cẳng tay, bước sơ cứu đúng trước khi đưa đi bệnh viện là gì?', 'If a friend falls with a suspected forearm fracture, what is the right first-aid step before going to hospital?'),
            options: [
              { text: q('Cố định tạm bằng nẹp và gọi người lớn', 'Splint gently and call an adult'), correct: true, feedback: q('Cố định giúp đầu xương gãy không di lệch làm tổn thương mạch máu, dây thần kinh.', 'Immobilising prevents broken bone ends from shifting and injuring vessels or nerves.') },
              { text: q('Kéo mạnh và nắn lại xương ngay tại chỗ', 'Pull hard to snap the bone back into place on the spot'), feedback: q('Tuyệt đối không tự ý kéo nắn xương gãy vì dễ gây tổn thương nặng hơn.', 'Never pull or try to realign a broken bone yourself; it can worsen internal damage.') },
              { text: q('Bảo bạn cử động tay mạnh cho đỡ đau', 'Tell them to swing the arm hard to ease the pain'), feedback: q('Cử động xương gãy rất nguy hiểm và làm đau tăng mạnh.', 'Moving a fractured limb is dangerous and increases pain and injury.') }
            ],
            explain: q('Nguyên tắc sơ cứu gãy xương là giữ yên, cố định bằng nẹp phù hợp và chuyển sớm tới cơ sở y tế.', 'First aid for fractures is to immobilise safely with a splint and get medical care promptly.') },

          { id: 'b8-mv-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao tập thể dục thể thao đều đặn lại đặc biệt quan trọng ở tuổi thiếu niên?', 'Why is regular exercise especially important during adolescence?'),
            options: [
              { text: q('Kích thích xương dài chắc, cơ nở nang và dẻo dai', 'Stimulates bone growth and strength, and builds resilient muscles'), correct: true, feedback: q('Vận động hợp lí giúp tăng chiều dài, chu vi xương và sức bền cơ bắp.', 'Regular exercise boosts bone length, thickness and muscle endurance.') },
              { text: q('Giúp tăng thêm số lượng xương mới trong cơ thể', 'Adds dozens of extra new bones to the skeleton'), feedback: q('Tập thể dục làm xương chắc và phát triển tốt hơn, không tạo thêm số lượng xương mới.', 'Exercise strengthens existing bones rather than creating extra ones.') },
              { text: q('Thay thế hoàn toàn nhu cầu ăn uống đủ chất', 'Completely replaces the need for nutritious food'), feedback: q('Cơ thể vẫn cần ăn đủ protein, calcium và vitamin D kết hợp với vận động.', 'You still need protein, calcium and vitamin D alongside exercise.') }
            ],
            explain: q('Tập thể dục đều kết hợp dinh dưỡng hợp lí giúp hệ vận động phát triển toàn diện và bền bỉ.', 'Regular exercise paired with balanced nutrition develops a strong, resilient musculoskeletal system.') }
        ],
        mission: q('Con thử tự kiểm tra góc học tập ở nhà: khi ngồi viết, lưng có thẳng, hai chân có chạm sàn và khoảng cách từ mắt tới vở có khoảng 25–30 cm chưa? Nếu chưa, con chỉnh lại cùng bố mẹ nhé.',
          'Check your study desk at home: when writing, is your back straight, are both feet flat, and are your eyes 25–30 cm from the notebook? Adjust with a parent if needed.')
      },

      review: {
        cards: [
          { id: 'mv-parts', front: q('Bộ xương người có khoảng bao nhiêu xương và chia mấy phần?', 'About how many bones are in the human skeleton and what are its parts?'),
            back: q('Khoảng 206 xương, chia 3 phần: xương đầu, xương thân và xương chi.', 'About 206 bones in 3 parts: skull, trunk and limbs.'),
            figure: { svg: picParts, alt: q('Bộ xương chia ba phần: đầu, thân, chi.', 'Skeleton in three parts.') } },
          { id: 'mv-comp', front: q('Xương có hai thành phần hoá học chính nào và vai trò từng loại?', 'What are the two main components of bone and their roles?'),
            back: q('Chất khoáng (calcium, phosphorus) giúp xương bền chắc; chất hữu cơ giúp xương mềm dẻo.', 'Minerals (calcium, phosphorus) make bone strong; organic matter makes it flexible.') },
          { id: 'mv-lever', front: q('Cơ và xương phối hợp kiểu đòn bẩy như thế nào khi co duỗi tay?', 'How do muscles and bones work as a lever when bending and extending the arm?'),
            back: q('Khớp khuỷu là điểm tựa. Cơ bám xương qua gân chỉ kéo theo cặp đối kháng: co tay thì cơ trước co, cơ sau dãn; duỗi tay thì ngược lại.', 'The elbow is the fulcrum. Muscles pull in opposing pairs via tendons: front contracts to flex, back contracts to extend.') },
          { id: 'mv-diseases', front: q('Nguyên nhân chính của tật cong vẹo cột sống và bệnh loãng xương là gì?', 'What are the main causes of spinal curvature and osteoporosis?'),
            back: q('Cong vẹo cột sống do ngồi sai tư thế, mang vác nặng lệch vai lâu ngày; loãng xương do thiếu calcium và phosphorus làm mật độ xương giảm.', 'Spinal curvature comes from poor posture or uneven heavy loads; osteoporosis comes from lacking calcium and phosphorus.') },
          { id: 'mv-firstaid', front: q('Nguyên tắc sơ cứu ban đầu khi nghi ngờ gãy xương là gì?', 'What is the basic first-aid rule for a suspected bone fracture?'),
            back: q('Không tự kéo nắn xương; giữ yên, cố định tạm bằng nẹp sạch và băng treo, rồi đưa sớm tới cơ sở y tế.', 'Never pull or realign the bone; keep it still, splint gently, and get medical care promptly.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-movement", [
 {
  "q": "b8-mv-p5",
  "img": "student-lifting-book",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam ngồi tại bàn gỗ trong lớp học sáng, đang đưa tay nhấc một quyển sách bìa cứng đóng kín lên.",
   "en": "A Vietnamese middle school student at a wooden desk reaching with one hand to lift a closed hardcover book in a classroom."
  }
 },
 {
  "q": "b8-mv-a4",
  "img": "teens-playing-sports",
  "h": 225,
  "alt": {
   "vi": "Ba học sinh THCS Việt Nam đang vui vẻ chơi cầu lông cùng nhau trên sân trường đầy nắng có cây xanh xung quanh.",
   "en": "Three smiling Vietnamese middle school students playing badminton together on a sunny outdoor school courtyard."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

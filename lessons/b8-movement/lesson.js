/* b8-movement - Human musculoskeletal system (Science 8, Chapter VII, Lesson 31, SGK KHTN 8 KNTT pp. 125-127).
 * Original text, SVG diagrams and questions; reuses drawing helpers from lessons/b8-movement/widgets.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var M = KL.widgets['b8-movement/lever-lab'].model, D = M.draw, C = M.colors;
  var pic = D.pic, box = D.box;
  var GREEN = C.green, ORANGE = C.orange, PURPLE = C.purple, BONE = C.bone, BONE_EDGE = C.boneEdge;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  var t23 = D.t23, line = D.line, path = D.path;
  function card(inner, h) { return pic(inner, h); }
  /* hook: bones, both muscles at rest and the book; the figure only asks */
  var picHook = card('<rect x="222" y="52" width="82" height="40" rx="5" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/>' + line([230, 82], [296, 82], '#fff', 5) + D.armParts('flex', 110, false) +
    path('M196,206 Q266,196 270,150', 'none', PURPLE, 4, 'stroke-dasharray="7 7"') + T(300, 178, '?', '?', { size: 40, weight: 800, fill: PURPLE }) +
    t23(200, 232, 'Cái gì kéo cẳng tay lên?', 'What pulls the forearm up?', PURPLE) + t23(300, 24, 'Quyển sách', 'A book', '#92400e'), 272);
  var picParts = D.partsSvg('');
  var picArmFlex = D.armSvg('flex');
  var picArmExtend = D.armSvg('extend');
  var picHealthGood = D.healthSvg('good', 'normal');
  var picHealthRisk = D.healthSvg('curved', 'osteoporosis');

  /* bone = a hard mineral part + springy organic fibres */
  var picBoneComp = card(box(8, 10, 188, 204, '#0369a1', '#eff6ff') + '<ellipse cx="102" cy="62" rx="52" ry="32" fill="' + BONE + '" stroke="' + BONE_EDGE + '" stroke-width="12"/>' +
    t23(102, 128, 'Chất khoáng', 'Minerals', '#0369a1') + t23(102, 178, 'cứng', 'hard') +
    box(204, 10, 188, 204, ORANGE, '#fffbeb') + [40, 62, 84].map(function (y) { return path('M244,' + y + ' Q270,' + (y - 18) + ' 298,' + y + ' T352,' + y, 'none', '#ea580c', 6); }).join('') +
    t23(298, 128, 'Chất hữu cơ', 'Organic matter', ORANGE) + t23(298, 178, 'đàn hồi', 'springy'), 224);

  /* a2: one real arm; the nerve and the joint carry a question mark, no order of events is printed */
  var picNerve = card(D.armParts('flex', 100, false) + path('M76,34 C70,66 136,60 124,98', 'none', '#eab308', 5, 'class="nerve"') + line([115, 67], [206, 44], '#a16207', 2) + t23(212, 40, 'Thần kinh ?', 'Nerve ?', '#a16207', 'start') +
    line([113, 164], [206, 194], '#0369a1', 2) + t23(212, 200, 'Khớp khuỷu ?', 'Elbow joint ?', '#0369a1', 'start') + t23(200, 256, 'Phần nào tạm ngừng?', 'Which part has stopped?', PURPLE), 292);

  /* p6: two pieces of the same outer size; only holes and walls differ */
  var picPorous = card([['A', 104, []], ['B', 296, [[-46, -44, 24], [8, -46, 26], [50, -14, 20], [-50, 8, 22], [-6, 10, 27], [46, 38, 25], [-38, 52, 21], [8, 58, 17]]]].map(function (p) {
    var holes = p[2].slice(), i, k;
    if (!holes.length) for (i = -2; i <= 2; i++) for (k = -2; k <= 2; k++) holes.push([i * 28, k * 28, 8]);
    return '<g class="piece-' + p[0] + '"><rect x="' + (p[1] - 76) + '" y="14" width="152" height="152" rx="18" fill="' + BONE_EDGE + '"/>' +
      holes.map(function (h) { return '<circle class="hole" cx="' + (p[1] + h[0]) + '" cy="' + (90 + h[1]) + '" r="' + h[2] + '" fill="#fffbeb"/>'; }).join('') +
      T(p[1], 200, p[0], p[0], { size: 28, weight: 800, fill: '#0f172a' }) + '</g>';
  }).join('') + t23(200, 232, 'Phóng to, cùng cỡ', 'Magnified, same size', '#334155'), 268);

  var mapPic = card(box(8, 8, 384, 60, BONE_EDGE, '#fef3c7') + t23(200, 34, 'Hệ vận động', 'Movement system', '#92400e') +
    box(8, 78, 188, 122, BONE_EDGE, '#fffbeb') + t23(102, 108, 'Bộ xương', 'Skeleton', '#92400e') + t23(102, 162, 'khoảng 206', 'about 206') +
    box(204, 78, 188, 122, '#b91c1c', '#fef2f2') + t23(298, 108, 'Hệ cơ', 'Muscles', '#b91c1c') + t23(298, 162, 'khoảng 600', 'about 600') +
    box(8, 210, 384, 120, GREEN, '#f0fdf4') + t23(200, 240, 'Giữ xương khớp khoẻ', 'Keep bones and joints healthy', GREEN) + t23(200, 294, 'Ăn đủ chất, tập đều', 'Eat well, stay active'), 338);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6 "Cells and Systems", CC BY-NC 4.0; words and pictures our own) */
  /* a right-angled arm in a clean white cast over the elbow, fingers free; the figure only asks */
  var picCast = card(path('M96,30 L96,150 L286,150', 'none', '#d6a77a', 46, 'class="arm"') + path('M96,30 L96,150 L286,150', 'none', '#fde8d0', 41) +
    path('M96,72 V150 H220', 'none', '#94a3b8', 62, 'class="cast"') + path('M96,72 V150 H220', 'none', '#ffffff', 57) +
    [96, 122].map(function (y) { return line([70, y], [122, y + 6], '#cbd5e1', 2); }).join('') + [150, 178, 204].map(function (x) { return line([x, 124], [x + 6, 176], '#cbd5e1', 2); }).join('') +
    '<g class="hand">' + D.dot(300, 150, 22, '#fde8d0', '#d6a77a', 2) + [134, 145, 156, 167].map(function (y) { return line([316, y], [340, y], '#d6a77a', 8); }).join('') + '</g>' +
    t23(196, 66, 'Bó bột', 'Cast', '#334155', 'start') + t23(200, 222, 'Gập duỗi khuỷu được không?', 'Can this elbow bend?', PURPLE), 258);

  KL.registerLesson({
    id: 'b8-movement',
    version: 4,
    minutes: 30,
    summary: q('Xương cứng không tự nhúc nhích được, còn cơ chỉ có thể kéo chứ không đẩy. Nhờ đâu cánh tay vẫn co lên và duỗi ra dễ dàng?',
      'Rigid bones cannot move on their own, and muscles can only pull, never push. How does your arm still bend and straighten smoothly?'),

    terms: [
      { vi: 'hệ vận động', en: 'musculoskeletal system', note: q('gồm bộ xương và hệ cơ giúp cơ thể nâng đỡ và di chuyển', 'skeleton and muscles that support and move the body') },
      { vi: 'khớp xương', en: 'joint', note: q('nơi tiếp giáp giữa các đầu xương', 'where two or more bones meet') },
      { vi: 'gân', en: 'tendon', note: q('mô liên kết gắn cơ vào xương', 'connective tissue attaching muscle to bone') },
      { vi: 'dây chằng', en: 'ligament', note: q('mô liên kết giữ chặt các đầu xương ở khớp', 'connective tissue holding bones together at a joint') },
      { vi: 'cong vẹo cột sống', en: 'spinal curvature (scoliosis)', note: q('cột sống cong sang một bên; có nhiều nguyên nhân, thường chưa rõ', 'the spine curves to one side; it has many causes, often unknown') },
      { vi: 'loãng xương', en: 'osteoporosis', note: q('khối lượng xương giảm, xương dễ gãy hơn', 'there is less bone, so it breaks more easily') }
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
        figure: { svg: picHook, alt: q('Cánh tay gập ở khuỷu, bàn tay cầm một quyển sách; bên trong có xương, khớp khuỷu và hai cơ ở hai bên.', 'An arm bent at the elbow, the hand holding a book; inside are the bones, the elbow joint and a muscle on each side.') },
        prompt: q('Khi con co tay nhấc sách lên, điều gì trực tiếp làm xương cẳng tay quay lên?', 'When you bend your arm to lift the book, what directly makes the forearm bone swing up?'),
        options: [
          { text: q('Cơ trước cánh tay co lại, kéo xương cẳng tay', 'The front arm muscle contracts and pulls the forearm') },
          { text: q('Xương cẳng tay tự uốn cong lên phía trên', 'The forearm bone bends upwards all by itself') },
          { text: q('Cơ sau cánh tay đẩy mạnh xương cẳng tay lên', 'The back arm muscle pushes the forearm bone upwards') },
          { text: q('Khớp khuỷu tự xoay lên mà không cần cơ', 'The elbow joint turns upwards without any muscle') }
        ],
        answer: 0,
        reveal: q('Xương không tự cử động, và cơ chỉ **co để kéo** chứ không đẩy. Khi co tay, cơ trước cánh tay (cơ nhị đầu) co lại kéo xương cẳng tay quay quanh **điểm tựa khớp khuỷu**, còn cơ sau dãn ra.',
          'Bones cannot move alone, and muscles only **contract to pull**, never push. When flexing, the front muscle (biceps) contracts to pull the forearm around the **elbow fulcrum** while the back muscle relaxes.')
      },

      explore: {
        intro: q('Con tìm ba phần của bộ xương, thử **Co tay** và **Duỗi tay** để xem hai cơ quanh khớp khuỷu, rồi so tư thế ngồi và hai mẩu xương.',
          'Find the three parts of the skeleton, try **Bend** and **Straighten** to watch the two muscles around the elbow, then compare sitting postures and two pieces of bone.'),
        widget: 'b8-movement/lever-lab',
        tasks: [
          { id: 'parts', auto: true, text: q('Ở thẻ **Bộ xương**, bấm đủ ba phần: xương đầu, xương thân, xương chi.', 'In **Skeleton**, press all three parts: skull, trunk and limbs.') },
          { id: 'flex', auto: true, text: q('Ở thẻ **Đòn bẩy tay**, bấm **Co tay**. Mũi tên lực kéo bắt đầu từ đâu?', 'In **Arm lever**, press **Bend**. Where does the pull arrow start?') },
          { id: 'extend', auto: true, text: q('Bấm **Duỗi tay**, rồi so hai cơ với lúc co tay.', 'Press **Straighten**, then compare the two muscles with the bent arm.') },
          { id: 'health', auto: true, text: q('Ở thẻ **Lưng & xương**, bấm cả **Ngồi lệch** và **Loãng xương**.', 'In **Back & bone**, press both **Sitting crooked** and **Osteoporosis**.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Hệ vận động gồm bộ xương và hệ cơ phối hợp nhịp nhàng. Ta xem cấu tạo bộ xương, cách cơ kéo xương kiểu đòn bẩy và cách bảo vệ xương khớp.',
            'The musculoskeletal system combines skeleton and muscles. Let us inspect bone structure, lever movement, and how to care for bones and joints.') },
          { type: 'chain', title: q('Bộ xương và thành phần của xương', 'The skeleton and what bones are made of'), items: [
            { svg: picParts, alt: q('Bộ xương người nhìn từ phía trước, có hộp sọ, cột sống, xương sườn, khung chậu, xương tay và xương chân.', 'A human skeleton from the front with skull, spine, ribs, pelvis, arm bones and leg bones.'),
              text: q('Bộ xương người trưởng thành có khoảng **206 xương**, chia ba phần: xương đầu, xương thân và xương chi.', 'An adult skeleton has about **206 bones** in three parts: skull, trunk and limbs.') },
            { svg: picBoneComp, alt: q('Hai thành phần của xương: chất khoáng thì cứng, chất hữu cơ thì đàn hồi.', 'The two parts of bone: minerals are hard, organic matter is springy.'),
              text: q('Xương gồm **chất khoáng** giúp xương cứng và **chất hữu cơ** giúp xương đàn hồi.', 'Bone is made of **minerals**, which make it hard, and **organic matter**, which makes it springy.') }
          ] },
          { type: 'check', question: { id: 'b8-mv-c1', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử một đoạn xương còn đủ chất khoáng nhưng không còn chất hữu cơ. Khi bị va đập, đoạn xương đó thế nào?', 'Suppose a piece of bone keeps all its minerals but has no organic matter left. What happens when it is hit?'),
            options: [
              { text: q('Giòn, dễ nứt gãy hơn', 'It is brittle and cracks more easily'), correct: true, feedback: q('Xương vẫn cứng nhưng hết đàn hồi, nên va đập là dễ nứt.', 'The bone is still hard but no longer springy, so a knock cracks it easily.') },
              { text: q('Mềm ra, dễ uốn cong hơn', 'It is softer and bends more easily'), feedback: q('Chất khoáng vẫn còn đủ nên xương vẫn cứng.', 'All the minerals are still there, so the bone is still hard.') },
              { text: q('Vẫn bền như xương thường', 'It is just as tough as normal bone'), feedback: q('Cứng chưa phải là bền. Xương còn cần chất hữu cơ để chịu va đập.', 'Hard is not the same as tough. Bone also needs organic matter to survive a knock.') }
            ],
            explain: q('Xương thật vừa cứng vừa hơi đàn hồi nhờ có cả hai thành phần. Mất một thành phần thì xương kém bền.', 'Real bone is both hard and slightly springy because it has both parts. Losing either makes it weaker.') } },
          { type: 'chain', title: q('Cơ bám xương hoạt động như đòn bẩy', 'Muscles and bones act like levers'), items: [
            { svg: picArmFlex, alt: q('Tay gập: cơ trước co ngắn, mũi tên lực đi từ chỗ cơ bám vào xương cẳng tay lên phía vai.', 'Bent arm: the front muscle is short; the pull arrow runs from where it joins the forearm bone up towards the shoulder.'),
              text: q('Người trưởng thành có khoảng **600 cơ** gắn chắc vào xương. Cơ trước co kéo cánh tay gập quanh khớp khuỷu.', 'Adults have about **600 muscles** anchored to bones. The front muscle pulls to bend the elbow.') },
            { svg: picArmExtend, alt: q('Tay duỗi: cơ sau co ngắn, mũi tên lực đi từ mỏm xương phía sau khuỷu lên phía vai.', 'Straight arm: the back muscle is short; the pull arrow runs from the bony tip behind the elbow up towards the shoulder.'),
              text: q('Cơ chỉ co kéo, không đẩy được. Muốn duỗi tay, cơ sau phải co lại trong khi cơ trước dãn ra.', 'Muscles only pull, never push. To straighten the arm, the back muscle contracts as the front relaxes.') }
          ] },
          { type: 'check', question: { id: 'b8-mv-c2', type: 'mcq', kind: 'explain',
            prompt: q('Khi đá bóng, đầu gối đang gập thì duỗi thẳng ra, cẳng chân bật về phía trước. Cơ nào làm việc đó, bằng cách nào?', 'As you kick a ball, a bent knee straightens and the lower leg swings forward. Which muscle does this, and how?'),
            options: [
              { text: q('Cơ mặt trước đùi, kéo cẳng chân ra trước', 'The front thigh muscle pulls the lower leg forward'), correct: true, feedback: q('Cơ trước đùi bám xuống phần trên của xương cẳng chân. Nó co lại thì cẳng chân bị kéo ra trước.', 'The front thigh muscle is attached to the top of the shin bone. When it contracts, the lower leg is pulled forward.') },
              { text: q('Cơ mặt sau đùi, đẩy cẳng chân ra trước', 'The back thigh muscle pushes the lower leg forward'), feedback: q('Cơ không đẩy được xương. Cơ sau đùi mà co thì kéo cẳng chân về sau, gối gập lại.', 'A muscle cannot push a bone. If the back thigh muscle contracts, it pulls the lower leg back and the knee bends.') },
              { text: q('Cả hai cơ cùng co mạnh để đẩy cẳng chân', 'Both muscles contract hard to push the lower leg'), feedback: q('Hai cơ kéo về hai phía ngược nhau. Cùng co mạnh thì gối bị giữ chặt, không duỗi ra.', 'The two muscles pull opposite ways. If both contract hard, the knee is held stiff.') }
            ],
            explain: q('Đầu gối giống khuỷu tay: hai bên khớp đều có cơ, một bên kéo cho gập, một bên kéo cho duỗi.', 'The knee works like the elbow: there are muscles on both sides of the joint, one side pulls to bend it, the other to straighten it.') } },
          { type: 'callout', kind: 'myth', text: q('**"Một cơ có thể vừa kéo tay lên vừa đẩy tay xuống."** Sai. Tế bào cơ chỉ co ngắn để kéo xương. Vì vậy các khớp động luôn cần cặp cơ đối kháng.',
            '**"One muscle can both pull the arm up and push it down."** False. Muscles only contract to pull, so movable joints rely on opposing muscle pairs.') },
          { type: 'chain', title: q('Giữ xương và lưng khoẻ', 'Keeping bones and back healthy'), items: [
            { svg: picHealthGood, alt: q('Một tấm lưng thẳng nhìn từ phía sau, thấy từng đốt sống, và một mẩu xương khoẻ phóng to.', 'A straight back seen from behind, showing each vertebra, and a magnified piece of healthy bone.'),
              text: q('Ngồi vừa tầm, mang nhẹ, ăn đủ **calcium** và vận động đều giúp xương và lưng khoẻ.', 'A desk that fits, light loads, enough **calcium** and regular movement keep bones and back healthy.') },
            { svg: picHealthRisk, alt: q('Một cột sống cong sang bên nhìn từ phía sau và một mẩu xương loãng phóng to.', 'A spine that curves sideways, seen from behind, and a magnified piece of bone with osteoporosis.'),
              text: q('**Loãng xương** là khi khối lượng xương giảm. **Vẹo cột sống** có nhiều nguyên nhân, thường chưa rõ.', '**Osteoporosis** means there is less bone. A **curved spine** has many causes, often unknown.') }
          ] }
        ]
      },

      summary: {
        figure: { svg: mapPic, alt: q('Sơ đồ hệ vận động: bộ xương khoảng 206 xương, hệ cơ khoảng 600 cơ, ăn đủ chất và tập đều để giữ xương khớp khoẻ.', 'Map of the movement system: about 206 bones, about 600 muscles, eating well and staying active for healthy bones and joints.'),
          caption: q('Cả bài Hệ vận động trong một hình.', 'The whole musculoskeletal lesson in one map.') },
        keyPoints: [
          { svg: picParts, alt: q('Bộ xương chia 3 phần: đầu, thân, chi.', 'Skeleton in 3 parts: skull, trunk, limbs.'),
            text: q('Người trưởng thành có khoảng 206 xương: đầu, thân, chi.', 'Adults have about 206 bones: skull, trunk, and limbs.') },
          { svg: picBoneComp, alt: q('Chất khoáng cứng, chất hữu cơ đàn hồi.', 'Minerals are hard, organic matter is springy.'),
            text: q('Chất khoáng giúp xương cứng, chất hữu cơ giúp xương đàn hồi.', 'Minerals make bones hard; organic matter makes them springy.') },
          { svg: picArmFlex, alt: q('Cánh tay co quanh điểm tựa khớp khuỷu.', 'Arm flexing around the elbow fulcrum.'),
            text: q('Cơ kéo xương theo cặp đối kháng kiểu đòn bẩy quanh khớp.', 'Muscles pull bones in opposing pairs like levers around joints.') },
          { svg: picHealthGood, alt: q('Lưng thẳng nhìn từ sau và một mẩu xương khoẻ.', 'A straight back from behind and a piece of healthy bone.'),
            text: q('Vận động đều, ăn đủ chất, mang nhẹ để giữ xương và lưng.', 'Move often, eat well and carry light loads for bones and back.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Khớp xương đóng vai trò điểm tựa, cơ tạo lực kéo và xương là thanh đòn bẩy giúp nâng tải hiệu quả.', 'Joints act as fulcrums, muscles supply pulling force, and bones act as levers to lift loads.') },
          { lesson: 'b8-nerves-senses', note: q('Xem tín hiệu đi từ não tới cơ như thế nào.', 'See how a signal travels from the brain to a muscle.') },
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
            prompt: q('Một cầu thủ bị đứt phần nối bắp chân với xương gót. Bắp chân vẫn co, nhưng cầu thủ không nhón gót lên được. Phần bị đứt là gì?', 'A player tears the part that joins the calf muscle to the heel bone. The calf still contracts, but the player cannot rise onto their toes. What is torn?'),
            options: [
              { text: q('Gân gót chân', 'The heel tendon'), correct: true, feedback: q('Gân truyền lực kéo của cơ sang xương. Gân đứt thì cơ co mà xương gót không được kéo lên.', 'A tendon passes the muscle\'s pull to the bone. With it torn, the calf contracts but the heel bone is not pulled up.') },
              { text: q('Tuỷ xương gót', 'The bone marrow'), feedback: q('Tuỷ xương nằm bên trong xương, không nối cơ với xương.', 'Bone marrow lies inside the bone. It does not join muscle to bone.') },
              { text: q('Dây chằng', 'A ligament'), feedback: q('Dây chằng nối xương với xương ở khớp, không nối cơ với xương.', 'A ligament joins bone to bone at a joint, not muscle to bone.') }
            ],
            explain: q('Gân nối cơ với xương, dây chằng nối xương với xương. Ai chơi thể thao mà đau nhói ở chân thì dừng lại và báo ngay người lớn.', 'Tendons join muscle to bone; ligaments join bone to bone. Anyone who feels a sharp pain in the leg during sport should stop and tell an adult at once.') },

          { id: 'b8-mv-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Trong thí nghiệm của thầy cô, một mẫu xương động vật được ngâm trong dung dịch acid loãng để hoà tan hết chất khoáng. Mẫu xương sẽ biến đổi thế nào?', 'In a teacher-led lab demo, an animal bone is soaked in dilute acid until all its minerals dissolve. How does the bone change?'),
            options: [
              { text: q('Trở nên mềm và có thể uốn cong được', 'Turns soft and can be bent gently'), correct: true, feedback: q('Mất chất khoáng, mẫu xương chỉ còn chất hữu cơ nên mất độ cứng và uốn dẻo được.', 'Without minerals, only flexible organic matter remains, so the bone bends.') },
              { text: q('Cứng hơn và nặng thêm do hút acid vào', 'Gets harder and heavier from the acid'), feedback: q('Chất khoáng mới tạo độ cứng; hoà tan hết chất khoáng làm xương mềm đi.', 'Minerals give hardness; dissolving them makes bone softer, not harder.') },
              { text: q('Khô giòn và gãy vụn ngay khi nhấc lên', 'Dries brittle and snaps when lifted'), feedback: q('Xương giòn gãy là khi mất chất hữu cơ, không phải khi mất chất khoáng.', 'Brittleness occurs when organic matter is lost, not when minerals dissolve.') }
            ],
            explain: q('Trong thí nghiệm của thầy cô: ngâm xương động vật trong acid làm mất chất khoáng nên xương mềm dẻo; xương sống cần đủ cả chất khoáng lẫn chất hữu cơ.', 'In the lab demo, acid dissolves bone minerals so the bone bends; living bone needs both minerals and organic matter.') },

          { id: 'b8-mv-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nói: "Khớp khuỷu là chỗ xương tự sinh lực đẩy tay gập lên." Minh nhầm ở điểm nào?', 'Minh says: "The elbow joint creates the force that pushes the forearm up." What is wrong?'),
            options: [
              { text: q('Lực là do cơ kéo, khớp chỉ là điểm tựa', 'Muscles supply the force; the joint is the pivot'), correct: true, feedback: q('Khớp giúp xương xoay trơn tru quanh điểm tựa, còn lực kéo đến từ cơ bám vào xương.', 'Joints act as fulcrums for smooth turning; muscles generate the pulling force.') },
              { text: q('Khớp khuỷu bất động nên không gập được', 'The elbow is a fixed joint, so it cannot bend'), feedback: q('Khớp khuỷu là khớp động giúp cẳng tay gập duỗi dễ dàng.', 'The elbow is a movable hinge joint that bends and straightens easily.') },
              { text: q('Lực là do xương tự uốn cong mà có', 'The force comes from the bone bending itself'), feedback: q('Xương cứng, không tự uốn cong. Cơ bám vào xương mới tạo lực kéo.', 'Bone is rigid and does not bend itself. The muscles attached to it supply the pull.') }
            ],
            explain: q('Trong đòn bẩy cơ thể: khớp là điểm tựa, xương là thanh đòn bẩy, cơ co tạo lực kéo.', 'In body levers: the joint is the fulcrum, bone is the lever arm, and muscle contraction supplies the force.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          { id: 'b8-mv-whatif-cast-joint', type: 'mcq', kind: 'what-if',
            figure: { svg: picCast, alt: q('Cánh tay bó bột trắng từ cánh tay qua khuỷu tới cẳng tay, khuỷu gập vuông góc, các ngón tay để hở.', 'An arm in a white cast from the upper arm over the elbow to the forearm, bent at a right angle, with the fingers free.') },
            prompt: q('Một bạn bó bột từ cánh tay qua khuỷu xuống cẳng tay. Các cơ của tay không bị thương. Bạn ấy gập duỗi khuỷu tay được không?', 'A student has a cast from the upper arm, over the elbow, to the forearm. The arm muscles are not injured. Can the student bend and straighten that elbow?'),
            options: [
              { text: q('Tạm thời không gập duỗi được', 'No, not for now'), correct: true, feedback: q('Cơ vẫn co được, nhưng bột giữ yên khớp khuỷu nên xương không quay được.', 'The muscles can still contract, but the cast holds the elbow still, so the bones cannot turn.') },
              { text: q('Vẫn gập duỗi được', 'Yes, just as well as usual'), feedback: q('Cơ khoẻ chưa đủ. Xương còn phải quay được quanh khớp khuỷu.', 'Healthy muscles are not enough. The bones must also be free to turn at the elbow.') },
              { text: q('Gập duỗi được, nhưng chậm hơn', 'Yes, only more slowly'), feedback: q('Bột cứng không cho khớp quay chút nào, nhanh hay chậm cũng vậy.', 'A hard cast does not let the joint turn at all, fast or slowly.') }
            ],
            explain: q('Muốn cử động cần cả cơ kéo lẫn khớp quay được. Đây chỉ là tạm thời: khi bác sĩ tháo bột thì tập lại được.', 'Movement needs both a pulling muscle and a joint that can turn. This is only for a while: once the doctor removes the cast, the movement can be trained again.') },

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
            figure: { svg: picPorous, alt: q('Hai mẩu xương phóng to cùng cỡ: A có nhiều lỗ nhỏ, B có ít lỗ nhưng lỗ rất to.', 'Two magnified bone pieces of the same size: A has many small holes, B has fewer but very large holes.') },
            prompt: q('Hình vẽ phóng to bên trong hai mẩu xương cùng cỡ, A và B. Khi bị ngã như nhau, mẩu nào dễ gãy hơn?', 'The picture shows the inside of two bone pieces of the same size, A and B. In the same fall, which breaks more easily?'),
            options: [
              { text: q('B, vì ít vách xương để đỡ lực', 'B, as fewer bone walls take the force'), correct: true, feedback: q('Các lỗ của B to, vách mỏng và thưa nên mỗi vách phải chịu nhiều lực hơn.', 'B has big holes and thin, sparse walls, so each wall has to take more force.') },
              { text: q('A, vì xương càng đặc thì càng giòn', 'A, as denser bone is more brittle'), feedback: q('Xương giòn là khi thiếu chất hữu cơ. A có nhiều vách xương hơn nên đỡ lực tốt hơn.', 'Bone turns brittle when it lacks organic matter. A has more bone walls, so it takes force better.') },
              { text: q('Như nhau, vì cùng cỡ', 'The same, as both are the same size'), feedback: q('Cùng cỡ bên ngoài nhưng lượng xương bên trong khác nhau.', 'They are the same size outside, but hold different amounts of bone inside.') }
            ],
            explain: q('B giống xương của người bị loãng xương: khối lượng xương giảm, vách mỏng dần. Người bị loãng xương dễ gãy xương dù chỉ ngã nhẹ.', 'B is like bone with osteoporosis: there is less bone and the walls get thinner. People with osteoporosis can break a bone even in a small fall.') }
        ]
      },

      apply: {
        intro: q('Kiến thức hệ vận động giúp con giữ lưng đỡ mỏi, tập thể thao an toàn và biết gọi trợ giúp đúng cách khi có người chấn thương xương.',
          'Knowing how bones and muscles work helps you keep your back comfortable, exercise safely, and respond wisely to bone injuries.'),
        questions: [
          { id: 'b8-mv-a1', type: 'multi', kind: 'real-world',
            prompt: q('Bạn nào đang làm một việc tốt cho lưng và cột sống? Chọn mọi ý đúng.', 'Who is doing something good for their back and spine? Choose every correct answer.'),
            options: [
              { text: q('An kê bục để hai chân không bị treo khi ngồi học', 'An uses a footrest so their feet do not dangle at the desk'), correct: true, feedback: q('Bàn ghế vừa tầm và chân có chỗ tựa giúp ngồi thẳng mà không mỏi.', 'A desk that fits and feet that rest on something make it easy to sit up without getting tired.') },
              { text: q('Bình lấy bớt sách chưa dùng ra khỏi ba lô hai quai', 'Binh takes unused books out of a two-strap backpack'), correct: true, feedback: q('Ba lô nhẹ hơn, chia đều hai vai thì lưng đỡ mỏi.', 'A lighter load shared by both shoulders tires the back less.') },
              { text: q('Chi đứng dậy đi lại vài phút sau mỗi tiết học', 'Chi gets up and walks for a few minutes after each lesson'), correct: true, feedback: q('Đổi tư thế và vận động giúp cơ lưng đỡ mỏi.', 'Changing position and moving keep the back muscles from tiring.') },
              { text: q('Dũng đeo cặp nặng một bên để vai kia được nghỉ', 'Dung hangs a heavy bag on one side to rest the other'), feedback: q('Đeo nặng một bên làm người nghiêng đi, lưng và vai dễ đau mỏi.', 'A heavy load on one side makes the body lean, so the back and shoulders ache more easily.') }
            ],
            explain: q('Ngồi vừa tầm, mang nhẹ và vận động đều giúp lưng khoẻ. Vẹo cột sống có nhiều nguyên nhân, không phải lỗi của ai. Thấy vai lệch hay đau lưng kéo dài thì nói với bố mẹ để đi khám.', 'A desk that fits, light loads and regular movement keep the back healthy. A curved spine has many causes and is nobody\'s fault. If your shoulders look uneven or your back keeps hurting, tell a parent so you can see a doctor.') },

          { id: 'b8-mv-a2', type: 'mcq', kind: 'connect',
            figure: { svg: picNerve, alt: q('Cánh tay với dây thần kinh, cơ, xương và khớp khuỷu; dấu hỏi ở dây thần kinh và ở khớp.', 'An arm with nerve, muscles, bones and elbow joint; question marks at the nerve and at the joint.') },
            prompt: q('Một người được gây tê cánh tay để mổ bàn tay. Vài giờ liền, người đó không tự gập khuỷu được, nhưng y tá gập giúp được. Phần nào tạm ngừng?', 'A patient\'s arm is numbed for hand surgery. For a few hours the patient cannot bend the elbow, but a nurse can bend it for them. What has stopped for now?'),
            options: [
              { text: q('Lệnh từ thần kinh tới cơ', 'Nerve signals to the muscle'), correct: true, feedback: q('Y tá gập được nghĩa là khớp vẫn quay. Cơ không nhận được lệnh nên không co.', 'The nurse can bend it, so the joint still turns. The muscle gets no signal, so it does not contract.') },
              { text: q('Điểm tựa ở khớp khuỷu', 'The pivot at the elbow joint'), feedback: q('Nếu khớp bị giữ cứng thì y tá cũng không gập giúp được.', 'If the joint were locked, the nurse could not bend it either.') },
              { text: q('Thanh xương cẳng tay', 'The forearm bone as a lever'), feedback: q('Thuốc tê tác dụng lên dây thần kinh, không làm xương đổi khác.', 'The medicine acts on the nerves. It does not change the bone.') }
            ],
            explain: q('Tay là một đòn bẩy sống: xương là thanh, khớp là điểm tựa, cơ tạo lực kéo, và cơ chỉ co khi có lệnh thần kinh. Hết thuốc tê, tay lại cử động được.', 'The arm is a living lever: the bone is the bar, the joint is the pivot, the muscle supplies the pull, and it contracts only on a nerve signal. When the numbing wears off, the arm moves again.') },

          { id: 'b8-mv-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Khi một bạn bị ngã nghi gãy xương cẳng tay ở sân trường, con cần làm gì đầu tiên?', 'If a friend falls with a suspected forearm fracture at school, what should you do first?'),
            options: [
              { text: q('Giữ yên, không nắn kéo; gọi người lớn hoặc gọi 115', 'Keep still, do not pull; call an adult or 115'), correct: true, feedback: q('Không tự nắn kéo hay cho bạn cử động; gọi người lớn hoặc 115 để người có chuyên môn đặt nẹp cố định.', 'Never pull or move the limb; call an adult or 115 so trained people can splint it safely.') },
              { text: q('Kéo thẳng rồi nắn lại chỗ xương lệch ngay tại sân', 'Pull straight and realign the bone right away'), feedback: q('Tuyệt đối không tự kéo nắn xương gãy vì dễ làm tổn thương mạch máu và dây thần kinh.', 'Never pull or try to realign a broken bone; it can injure vessels and nerves.') },
              { text: q('Bảo bạn xoay mạnh cổ tay vài vòng cho đỡ đau nhức', 'Tell them to rotate the wrist hard to ease pain'), feedback: q('Cử động vùng nghi gãy xương rất nguy hiểm và làm tổn thương nặng thêm.', 'Moving a suspected fracture is dangerous and worsens the injury.') }
            ],
            explain: q('Khi nghi gãy xương: không nắn, không kéo, không cho bạn cử động; gọi ngay người lớn hoặc 115 — người lớn hoặc người đã học sơ cứu mới đặt nẹp.', 'For suspected fractures: do not pull, realign, or move the limb; call an adult or 115 — only adults or trained helpers should apply a splint.') },

          { id: 'b8-mv-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao tập thể dục thể thao đều đặn và vừa sức lại có lợi cho hệ vận động ở tuổi thiếu niên?', 'Why is regular, well-paced exercise helpful for the adolescent musculoskeletal system?'),
            options: [
              { text: q('Giúp cả xương và cơ khoẻ hơn', 'It helps both bones and muscles'), correct: true, feedback: q('Vận động vừa sức góp phần tăng độ chắc của xương, sức bền của cơ và sự linh hoạt của khớp.', 'Well-paced exercise helps support bone strength, muscle endurance, and joint flexibility.') },
              { text: q('Chỉ giúp cơ, không ích gì cho xương', 'It helps muscles but not bones'), feedback: q('Xương là mô sống. Chạy, nhảy vừa sức góp phần giúp xương chắc hơn.', 'Bone is living tissue. Running and jumping at a comfortable level help bones get stronger.') },
              { text: q('Thay được việc ăn uống đủ chất', 'It can replace eating well'), feedback: q('Cơ thể vẫn cần ăn đủ đạm, calcium và vitamin D kết hợp với vận động đều.', 'You still need protein, calcium, and vitamin D alongside regular exercise.') }
            ],
            explain: q('Tập thể dục vừa sức kết hợp dinh dưỡng hợp lí góp phần giúp hệ vận động phát triển khoẻ mạnh và dẻo dai.', 'Regular exercise paired with balanced nutrition helps support a strong, resilient musculoskeletal system.') }
        ],
        mission: q('Con thử tự kiểm tra góc học tập ở nhà: khi ngồi viết, lưng có thẳng, hai chân có chạm sàn và khoảng cách từ mắt tới vở có khoảng 25–30 cm chưa? Nếu chưa, con chỉnh lại cùng bố mẹ nhé.',
          'Check your study desk at home: when writing, is your back straight, are both feet flat, and are your eyes 25–30 cm from the notebook? Adjust with a parent if needed.')
      },

      review: {
        cards: [
          { id: 'mv-parts', front: q('Bộ xương người trưởng thành có khoảng bao nhiêu xương và chia mấy phần?', 'About how many bones are in an adult skeleton and what are its parts?'),
            back: q('Khoảng 206 xương, chia 3 phần: xương đầu, xương thân và xương chi.', 'About 206 bones in 3 parts: skull, trunk and limbs.'),
            figure: { svg: picParts, alt: q('Bộ xương chia ba phần: đầu, thân, chi.', 'Skeleton in three parts.') } },
          { id: 'mv-comp', front: q('Xương có hai thành phần hoá học chính nào và vai trò từng loại?', 'What are the two main components of bone and their roles?'),
            back: q('Chất khoáng (calcium, phosphorus) giúp xương cứng; chất hữu cơ giúp xương đàn hồi.', 'Minerals (calcium, phosphorus) make bone hard; organic matter makes it springy.') },
          { id: 'mv-lever', front: q('Cơ và xương phối hợp kiểu đòn bẩy như thế nào khi co duỗi tay?', 'How do muscles and bones work as a lever when bending and extending the arm?'),
            back: q('Khớp khuỷu là điểm tựa. Cơ bám xương qua gân chỉ kéo theo cặp đối kháng: co tay thì cơ trước co, cơ sau dãn; duỗi tay thì ngược lại.', 'The elbow is the fulcrum. Muscles pull in opposing pairs via tendons: front contracts to flex, back contracts to extend.') },
          { id: 'mv-diseases', front: q('Loãng xương là gì? Làm gì để giữ xương và lưng khoẻ?', 'What is osteoporosis? How do you keep bones and back healthy?'),
            back: q('Loãng xương: khối lượng xương giảm, xương dễ gãy. Ăn đủ calcium và vitamin D, vận động đều, ngồi vừa tầm, mang nhẹ.', 'Osteoporosis: less bone, so it breaks more easily. Get enough calcium and vitamin D, move often, sit at a desk that fits, carry light loads.') },
          { id: 'mv-firstaid', front: q('Nguyên tắc sơ cứu ban đầu khi nghi ngờ gãy xương là gì?', 'What is the basic first-aid rule for a suspected bone fracture?'),
            back: q('Không nắn, không kéo, không cho cử động; gọi người lớn hoặc 115 để người đã học sơ cứu đặt nẹp và đưa đi y tế.', 'Do not pull, realign, or move the limb; call an adult or 115 so trained helpers can splint and seek medical care.') }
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
   "vi": "Một bạn học sinh ngồi ở bàn, một tay cầm quyển sách bìa xanh nhấc khỏi mặt bàn, trước mặt là một quyển sách khác đang mở.",
   "en": "A student at a desk holding a blue book up off the table in one hand, with another book open in front of them."
  }
 },
 {
  "q": "b8-mv-a4",
  "img": "teens-playing-sports",
  "h": 225,
  "alt": {
   "vi": "Ba bạn học sinh mặc áo thun, quần soóc, mỗi bạn cầm một cây vợt cầu lông; hai bên có cây xanh.",
   "en": "Three students in T-shirts and shorts, each holding a badminton racket, with green trees on both sides."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

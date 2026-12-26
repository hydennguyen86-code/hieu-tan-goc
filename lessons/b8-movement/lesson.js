/* b8-movement - Human musculoskeletal system (Science 8, Chapter VII, Lesson 31).
 * Original text, SVG diagrams and questions; reuses drawing helpers from lessons/b8-movement/widgets.js.
 * Sources opened on 2026-12-26 (words and pictures are our own):
 * - 206 bones; bones that tie a limb to the trunk (collar bone) are grouped with the limbs; joints that hardly move (skull) and that turn (elbow); minerals = hardness,
 *   collagen = flexibility; how a break heals; tendons; finger muscles in the forearm; hip, shin and upper-arm muscles: OpenStax, Anatomy and Physiology 2e, sections
 *   7.1, 8.1, 9.1, 6.3, 6.5, 11.1, 11.5, 11.6, https://openstax.org/books/anatomy-and-physiology-2e/pages/7-1-divisions-of-the-skeletal-system (and the pages of the other sections).
 * - The buttock muscle straightens the hip and is attached to the back of the thigh bone: TeachMeAnatomy, https://teachmeanatomy.info/lower-limb/muscles/gluteal-region/ .
 * - Muscles pull and cannot push; tendons, ligaments; three kinds of joints: Nemours KidsHealth, https://www.nemours.org/kidshealth/parents/articles/bones-muscles-joints.html .
 * - "About 600 muscles" is the rounded number of the school book; other counts are "more than 600" or "more than 650".
 * - Leg cramps, twitches, osteoarthritis, osteoporosis (no symptoms at first, getting shorter): NHS, https://www.nhs.uk/conditions/leg-cramps/ , https://www.nhs.uk/symptoms/twitching-eyes-and-muscles/ ,
 *   https://www.nhs.uk/conditions/osteoarthritis/ , https://www.nhs.uk/conditions/osteoporosis/ .
 * - A pulled finger joint pops when a gas cavity forms: Kawchuk G.N. et al., PLoS ONE 10 (2015) e0119470, https://doi.org/10.1371/journal.pone.0119470 (abstract, PubMed 25875374).
 * Version 5: guess-first games, one idea per line in the "why" step.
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
    t23(200, 232, 'Nhờ đâu cẳng tay đi lên?', 'What lifts the forearm?', PURPLE) + t23(300, 24, 'Quyển sách', 'A book', '#92400e'), 272);
  var picParts = D.partsSvg('');
  var picBack = D.backSvg(['good']), picSpine = D.backSvg(['good', 'curved']), picThin = D.boneSvg();
  /* the muscle, its tendon and the joint it turns the bone around */
  var picTendon = card(D.armParts('flex', 90, true) + t23(178, 44, 'Cơ trước co', 'Front contracts', '#b91c1c', 'start') + line([90, 172], [84, 232], '#0369a1', 2) + t23(84, 254, 'Khớp khuỷu', 'Elbow joint', '#0369a1') +
    line([121, 147], [192, 196], '#475569', 2) + t23(202, 212, 'Gân', 'Tendon', '#475569', 'start'), 296);
  /* two pictures of one arm: each time the pull is on the side the bone turns to */
  var picPair = card(D.armParts('flex', 52, true) + D.armParts('extend', 268, true) + t23(104, 312, 'Gập', 'Bends') + t23(296, 312, 'Duỗi', 'Straightens'), 346);
  /* minerals: a bone bar on two blocks carries a load and stays straight; organic matter: the bar gives a little and goes back */
  function bar(d, extra) { return path(d, 'none', BONE_EDGE, 30, extra) + path(d, 'none', BONE, 24); }
  var picMineral = card('<rect x="52" y="140" width="40" height="52" rx="6" fill="#cbd5e1"/><rect x="308" y="140" width="40" height="52" rx="6" fill="#cbd5e1"/>' + bar('M56,124 H344', 'class="bar"') +
    '<rect x="158" y="38" width="84" height="70" rx="8" fill="#64748b" stroke="#334155" stroke-width="3"/>' + t23(200, 230, 'Chất khoáng: cứng', 'Minerals: hard', '#0369a1'), 264);
  var picOrganic = card('<rect x="52" y="122" width="40" height="70" rx="6" fill="#cbd5e1"/><rect x="308" y="122" width="40" height="70" rx="6" fill="#cbd5e1"/>' + bar('M56,106 Q200,140 344,106', 'class="bar"') +
    [-6, 0, 6].map(function (k) { return path('M70,' + (109 + k) + ' Q200,' + (140 + k) + ' 330,' + (109 + k), 'none', '#ea580c', 2.5); }).join('') +
    path('M64,72 H336', 'none', '#94a3b8', 3, 'stroke-dasharray="8 8"') + KL.svg.arrow(200, 176, 200, 146, GREEN, 5) + t23(200, 230, 'Chất hữu cơ: đàn hồi', 'Organic matter: springy', ORANGE), 264);
  /* a joint that turns and joints that hardly move (the wavy seams of a skull seen from the side) */
  var picJoints = card(box(8, 10, 188, 236, '#0369a1', '#f0f9ff') + line([66, 34], [66, 112], BONE_EDGE, 22) + line([66, 34], [66, 112], BONE, 16) + line([66, 124], [140, 142], BONE_EDGE, 20) + line([66, 124], [140, 142], BONE, 14) +
      D.dot(66, 120, 10, '#0369a1', '#fff', 2.5) + path('M152,126 Q158,92 134,64', 'none', PURPLE, 4, 'stroke-dasharray="7 7"') + KL.svg.arrow(134, 64, 122, 54, PURPLE, 4) +
      t23(102, 186, 'Quay được', 'Can turn', '#0369a1') +
    box(204, 10, 188, 236, BONE_EDGE, '#fffbeb') + path('M236,96 C232,40 354,24 362,88 C364,112 350,118 344,124 L338,148 H296 L290,132 C262,136 238,126 236,96 Z', BONE, BONE_EDGE, 3, 'class="skull"') + D.dot(338, 98, 11, '#92400e') +
      [['M306,46', 11], ['M258,66', 9]].map(function (s) { return path(s[0] + Array(s[1] + 1).join('l3,2.500 l-4,2.500 '), 'none', '#92400e', 2, 'class="seam"'); }).join('') +
      t23(298, 186, 'Gần như yên', 'Hardly move', '#92400e'), 256);

  /* bone = a hard mineral part + springy organic fibres */
  var picBoneComp = card(box(8, 10, 188, 204, '#0369a1', '#eff6ff') + '<ellipse cx="102" cy="62" rx="52" ry="32" fill="' + BONE + '" stroke="' + BONE_EDGE + '" stroke-width="12"/>' +
    t23(102, 128, 'Chất khoáng', 'Minerals', '#0369a1') + t23(102, 178, 'cứng', 'hard') +
    box(204, 10, 188, 204, ORANGE, '#fffbeb') + [40, 62, 84].map(function (y) { return path('M244,' + y + ' Q271,' + (y - 18) + ' 298,' + y + ' Q325,' + (y + 18) + ' 352,' + y, 'none', '#ea580c', 6); }).join('') +
    t23(298, 128, 'Chất hữu cơ', 'Organic matter', ORANGE) + t23(298, 178, 'đàn hồi', 'springy'), 224);

  /* a2: one real arm; the nerve and the joint carry a question mark, no order of events is printed */
  var picNerve = card(D.armParts('flex', 100, false) + path('M76,34 C70,66 136,60 124,98', 'none', '#eab308', 5, 'class="nerve"') + line([115, 67], [206, 44], '#a16207', 2) + t23(212, 40, 'Thần kinh ?', 'Nerve ?', '#a16207', 'start') +
    line([113, 164], [200, 190], '#0369a1', 2) + t23(212, 200, 'Khớp khuỷu ?', 'Elbow joint ?', '#0369a1', 'start') + t23(200, 256, 'Phần nào tạm ngừng?', 'Which part has stopped?', PURPLE), 292);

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
    version: 5,
    minutes: 30,
    summary: q('Xương cứng, không tự nhúc nhích được. Nhờ đâu cánh tay vẫn co lên rồi duỗi ra dễ dàng?',
      'Bones are rigid and cannot move on their own. So how does your arm bend and straighten so easily?'),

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
        scenario: q('Con cầm một quyển sách dày rồi gập khuỷu nhấc lên. Đặt bàn tay kia lên cánh tay đang nhấc, con thấy có chỗ phồng và cứng lên.',
          'You hold a thick book and bend your elbow to lift it. Put your other hand on the arm that is lifting: somewhere it bulges and goes hard.'),
        figure: { svg: picHook, alt: q('Cánh tay gập ở khuỷu, bàn tay cầm một quyển sách; bên trong có xương, khớp khuỷu và hai cơ ở hai bên.', 'An arm bent at the elbow, the hand holding a book; inside are the bones, the elbow joint and a muscle on each side.') },
        prompt: q('Theo con, nhờ đâu cẳng tay được nhấc lên?', 'What do you think lifts the forearm?'),
        options: [
          { text: q('Cơ trước cánh tay co lại, kéo xương cẳng tay', 'The front arm muscle contracts and pulls the forearm') },
          { text: q('Xương cẳng tay tự uốn cong lên phía trên', 'The forearm bone bends upwards all by itself') },
          { text: q('Cơ sau cánh tay đẩy mạnh xương cẳng tay lên', 'The back arm muscle pushes the forearm bone upwards') },
          { text: q('Khớp khuỷu tự xoay lên mà không cần cơ', 'The elbow joint turns upwards without any muscle') }
        ],
        answer: 0,
        reveal: q('Chỗ phồng ấy là cơ trước cánh tay (cơ nhị đầu). Nó **co ngắn lại và kéo** xương cẳng tay quay lên quanh khớp khuỷu. Xương không tự cử động, còn cơ thì không đẩy được.',
          'The bulge is the front arm muscle (the biceps). It **gets shorter and pulls** the forearm bone up around the elbow joint. Bones do not move on their own, and muscles cannot push.')
      },

      explore: {
        intro: q('Có ba trò. Ở mỗi câu con đoán trước, rồi mới thấy kết quả. Câu nào sai thì để đó, đoán đúng một câu mới là được thử lại.',
          'There are three games. Guess first, then see the result. If you miss a case, get a new one right and you can try it again.'),
        widget: 'b8-movement/lever-lab',
        tasks: [
          { id: 'parts', auto: true, text: q('Ở trò **Thuộc phần nào?**, con đoán đúng ngay lần đầu 4 câu.', 'In **Which part?**, get 4 cases right on the first guess.') },
          { id: 'flex', auto: true, text: q('Ở trò **Cơ nào kéo?**, con đoán đúng ngay lần đầu 4 câu.', 'In **Which muscle pulls?**, get 4 cases right on the first guess.') },
          { id: 'extend', auto: true, text: q('Vẫn ở trò **Cơ nào kéo?**, con đúng ít nhất 2 câu có khớp gập lại và 2 câu có khớp duỗi ra.', 'Still in **Which muscle pulls?**, get at least 2 bending and 2 straightening cases right.') },
          { id: 'health', auto: true, text: q('Ở trò **Xương, khớp hay cơ?**, con đoán đúng ngay lần đầu 4 câu.', 'In **Bone, joint or muscle?**, get 4 cases right on the first guess.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Bộ xương vừa cứng vừa đàn hồi', 'A skeleton both hard and springy'), items: [
            { svg: picParts, alt: q('Bộ xương người nhìn từ phía trước, có hộp sọ, cột sống, xương sườn, khung chậu, xương tay và xương chân.', 'A human skeleton from the front with skull, spine, ribs, pelvis, arm bones and leg bones.'),
              text: q('Người lớn có khoảng **206 xương**: xương đầu, xương thân, xương chi. Chúng dựng nên khung người, che chở não, tim và phổi.', 'Adults have about **206 bones**: skull, trunk and limbs. They form the frame of the body and shelter the brain, heart and lungs.') },
            { svg: picMineral, alt: q('Một thanh xương gác trên hai khối, đỡ một vật nặng mà vẫn thẳng.', 'A bar of bone resting on two blocks holds up a heavy load and stays straight.'),
              text: q('**Chất khoáng** làm xương cứng. Nhờ vậy xương chân đỡ được cả người con khi con đứng.', '**Minerals** make bone hard, so your leg bones can hold up your whole body when you stand.') },
            { svg: picOrganic, alt: q('Một thanh xương có nhiều sợi bên trong, võng xuống một chút; mũi tên chỉ nó sẽ trở lên như cũ.', 'A bar of bone with fibres inside sags a little; an arrow shows it going back up.'),
              text: q('**Chất hữu cơ** làm xương đàn hồi một chút. Con nhảy xuống đất, xương hơi võng rồi trở lại như cũ.', '**Organic matter** makes bone slightly springy. When you land from a jump, bone gives a tiny bit and goes back.') }
          ] },
          { type: 'check', question: { id: 'b8-mv-c1', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử một đoạn xương còn đủ chất khoáng nhưng không còn chất hữu cơ. Khi bị va đập, đoạn xương đó thế nào?', 'Suppose a piece of bone keeps all its minerals but has no organic matter left. What happens when it is hit?'),
            options: [
              { text: q('Giòn, dễ nứt gãy hơn', 'It is brittle and cracks more easily'), correct: true, feedback: q('Xương vẫn cứng nhưng hết đàn hồi, nên va đập là dễ nứt.', 'The bone is still hard but no longer springy, so a knock cracks it easily.') },
              { text: q('Mềm ra, dễ uốn cong hơn', 'It is softer and bends more easily'), feedback: q('Chất khoáng vẫn còn đủ nên xương vẫn cứng.', 'All the minerals are still there, so the bone is still hard.') },
              { text: q('Vẫn bền như xương thường', 'It is just as tough as normal bone'), feedback: q('Cứng chưa phải là bền. Xương còn cần chất hữu cơ để chịu va đập.', 'Hard is not the same as tough. Bone also needs organic matter to survive a knock.') }
            ],
            explain: q('Xương thật vừa cứng vừa hơi đàn hồi nhờ có cả hai thành phần. Mất một thành phần thì xương kém bền.', 'Real bone is both hard and slightly springy because it has both parts. Losing either makes it weaker.') } },
          { type: 'chain', title: q('Cơ kéo, khớp quay', 'Muscles pull, joints turn'), items: [
            { svg: picJoints, alt: q('Bên trái, hai xương nối ở một khớp quay được. Bên phải, hộp sọ nhìn nghiêng với những đường nối ngoằn ngoèo.', 'Left, two bones meet at a joint that can turn. Right, a skull from the side with wavy seams.'),
              text: q('Chỗ các xương gặp nhau là **khớp**. Khớp khuỷu quay được, khớp sọ gần như đứng yên. Dây chằng buộc các xương lại.', 'Bones meet at **joints**. The elbow joint turns; skull joints hardly move. Ligaments tie the bones together.') },
            { svg: picTendon, alt: q('Tay gập: cơ trước co ngắn, sợi gân nối cơ với xương cẳng tay, mũi tên lực đi từ chỗ bám lên phía vai.', 'Bent arm: the front muscle is short, a tendon joins it to the forearm bone, and the pull arrow runs from there up towards the shoulder.'),
              text: q('Khoảng **600 cơ**, phần lớn bám vào xương bằng **gân**. Cơ co lại thì kéo xương quay quanh khớp, như đòn bẩy.', 'There are about **600 muscles**, mostly joined to bones by **tendons**. A contracting muscle pulls a bone around its joint, like a lever.') },
            { svg: picPair, alt: q('Hai cánh tay: lúc gập, cơ trước co và kéo; lúc duỗi, cơ sau co và kéo mỏm xương phía sau khuỷu.', 'Two arms: to bend, the front muscle contracts and pulls; to straighten, the back muscle contracts and pulls the bony tip behind the elbow.'),
              text: q('Cơ chỉ kéo, không đẩy. Vì vậy hai bên khớp có hai cơ: cơ này kéo cho gập, cơ kia kéo cho duỗi.', 'Muscles only pull, never push. So a joint has muscles on both sides: one pulls to bend it, the other to straighten it.') }
          ] },
          { type: 'check', question: { id: 'b8-mv-c2', type: 'mcq', kind: 'explain',
            prompt: q('Khi đá bóng, đầu gối đang gập thì duỗi thẳng ra, cẳng chân bật về phía trước. Cơ nào làm việc đó, bằng cách nào?', 'As you kick a ball, a bent knee straightens and the lower leg swings forward. Which muscle does this, and how?'),
            options: [
              { text: q('Cơ mặt trước đùi, kéo cẳng chân ra trước', 'The front thigh muscle pulls the lower leg forward'), correct: true, feedback: q('Cơ trước đùi bám xuống phần trên của xương cẳng chân. Nó co lại thì cẳng chân bị kéo ra trước.', 'The front thigh muscle is attached to the top of the shin bone. When it contracts, the lower leg is pulled forward.') },
              { text: q('Cơ mặt sau đùi, đẩy cẳng chân ra trước', 'The back thigh muscle pushes the lower leg forward'), feedback: q('Cơ không đẩy được xương. Cơ sau đùi mà co thì kéo cẳng chân về sau, gối gập lại.', 'A muscle cannot push a bone. If the back thigh muscle contracts, it pulls the lower leg back and the knee bends.') },
              { text: q('Cả hai cơ cùng co mạnh để đẩy cẳng chân', 'Both muscles contract hard to push the lower leg'), feedback: q('Hai cơ kéo về hai phía ngược nhau. Cùng co mạnh thì gối bị giữ chặt, không duỗi ra.', 'The two muscles pull opposite ways. If both contract hard, the knee is held stiff.') }
            ],
            explain: q('Đầu gối giống khuỷu tay: hai bên khớp đều có cơ, một bên kéo cho gập, một bên kéo cho duỗi.', 'The knee works like the elbow: there are muscles on both sides of the joint, one side pulls to bend it, the other to straighten it.') } },
          { type: 'callout', kind: 'myth', text: q('**“Một cơ vừa kéo tay lên, vừa đẩy tay xuống.”** Không được. Muốn đưa tay về phía ngược lại, phải nhờ **cơ đối kháng** ở bên kia khớp kéo.',
            '**“One muscle pulls the arm up and also pushes it down.”** It cannot. To move the arm back, the **opposing muscle** on the other side of the joint has to pull.') },
          { type: 'chain', title: q('Khi xương và lưng gặp chuyện', 'When bones and back have trouble'), items: [
            { svg: picThin, alt: q('Hai mẩu xương phóng to cùng cỡ: xương khoẻ có lỗ nhỏ, xương loãng có lỗ to.', 'Two magnified pieces of bone of the same size: healthy bone has small holes, bone with osteoporosis has big ones.'),
              text: q('**Loãng xương** là khi lượng xương giảm dần. Lúc đầu thường không đau, nên nhiều người không biết mình bị.', '**Osteoporosis** means bone is slowly lost. At first it often does not hurt, so many people do not know they have it.') },
            { svg: picSpine, alt: q('Hai tấm lưng nhìn từ phía sau: một cột sống thẳng và một cột sống cong sang bên.', 'Two backs seen from behind: one straight spine and one that curves sideways.'),
              text: q('**Vẹo cột sống** là cột sống cong sang một bên. Có nhiều nguyên nhân, thường chưa rõ. Vai lệch mãi thì nên khám.', 'In **scoliosis** the spine curves to one side. It has many causes, often unknown. If your shoulders stay uneven, see a doctor.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Ăn đủ calcium và vitamin D, vận động đều, mang nhẹ, ngồi vừa tầm. Đau xương, đau khớp mãi không hết thì nói với bố mẹ.',
            'Get enough calcium and vitamin D, move often, carry light loads, sit at a desk that fits. If a bone or joint keeps hurting, tell your parents.') }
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
          { svg: picPair, alt: q('Hai cánh tay, một gập một duỗi, mỗi bên do một cơ kéo.', 'Two arms, one bent and one straight, each pulled by a different muscle.'),
            text: q('Cơ kéo xương theo cặp đối kháng kiểu đòn bẩy quanh khớp.', 'Muscles pull bones in opposing pairs like levers around joints.') },
          { svg: picBack, alt: q('Một tấm lưng thẳng nhìn từ phía sau.', 'A straight back seen from behind.'),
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
              { text: q('Cứng hơn và nặng thêm do hút acid vào', 'Gets harder and heavier from the acid'), feedback: q('Chất khoáng là phần làm xương cứng. Con xem sau khi ngâm, phần ấy còn hay mất.', 'Minerals are the part that makes bone hard. Is that part still there after soaking?') },
              { text: q('Khô giòn và gãy vụn ngay khi nhấc lên', 'Dries brittle and snaps when lifted'), feedback: q('Xương giòn gãy là khi mất chất hữu cơ, không phải khi mất chất khoáng.', 'Brittleness occurs when organic matter is lost, not when minerals dissolve.') }
            ],
            explain: q('Trong thí nghiệm của thầy cô: ngâm xương động vật trong acid làm mất chất khoáng nên xương mềm dẻo; xương sống cần đủ cả chất khoáng lẫn chất hữu cơ.', 'In the lab demo, acid dissolves bone minerals so the bone bends; living bone needs both minerals and organic matter.') },

          { id: 'b8-mv-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nói: "Khớp khuỷu là chỗ xương tự sinh lực đẩy tay gập lên." Minh nhầm ở điểm nào?', 'Minh says: "The elbow joint creates the force that pushes the forearm up." What is wrong?'),
            options: [
              { text: q('Lực là do cơ kéo, khớp chỉ là điểm tựa', 'Muscles supply the force; the joint is the pivot'), correct: true, feedback: q('Khớp giúp xương xoay trơn tru quanh điểm tựa, còn lực kéo đến từ cơ bám vào xương.', 'Joints act as fulcrums for smooth turning; muscles generate the pulling force.') },
              { text: q('Khớp khuỷu bất động nên không gập được', 'The elbow is a fixed joint, so it cannot bend'), feedback: q('Khớp khuỷu là khớp động giúp cẳng tay gập duỗi dễ dàng.', 'The elbow is a movable hinge joint that bends and straightens easily.') },
              { text: q('Lực là do xương tự uốn cong mà có', 'The force comes from the bone bending itself'), feedback: q('Xương cứng, không tự uốn cong. Con tìm trong cánh tay xem phần nào co ngắn lại được.', 'Bone is rigid and does not bend itself. Look for the part of the arm that can get shorter.') }
            ],
            explain: q('Trong đòn bẩy cơ thể: khớp là điểm tựa, xương là thanh đòn bẩy, cơ co tạo lực kéo.', 'In body levers: the joint is the fulcrum, bone is the lever arm, and muscle contraction supplies the force.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          { id: 'b8-mv-whatif-cast-joint', type: 'mcq', kind: 'what-if',
            figure: { svg: picCast, alt: q('Cánh tay bó bột trắng từ cánh tay qua khuỷu tới cẳng tay, khuỷu gập vuông góc, các ngón tay để hở.', 'An arm in a white cast from the upper arm over the elbow to the forearm, bent at a right angle, with the fingers free.') },
            prompt: q('Một bạn bó bột từ cánh tay qua khuỷu xuống cẳng tay. Các cơ của tay không bị thương. Bạn ấy gập duỗi khuỷu tay được không?', 'A student has a cast from the upper arm, over the elbow, to the forearm. The arm muscles are not injured. Can the student bend and straighten that elbow?'),
            options: [
              { text: q('Tạm thời không gập duỗi được', 'No, not for now'), correct: true, feedback: q('Cơ vẫn co được, nhưng bột giữ yên khớp khuỷu nên xương không quay được.', 'The muscles can still contract, but the cast holds the elbow still, so the bones cannot turn.') },
              { text: q('Vẫn gập duỗi được', 'Yes, just as well as usual'), feedback: q('Cơ khoẻ chưa đủ. Xương còn phải quay được quanh khớp khuỷu.', 'Healthy muscles are not enough. The bones must also be free to turn at the elbow.') },
              { text: q('Gập duỗi được, nhưng chậm hơn', 'Yes, only more slowly'), feedback: q('Con hình dung lớp bột cứng bọc kín cả phía trên lẫn phía dưới khuỷu. Khuỷu còn chỗ để nhúc nhích không?', 'Picture the hard cast wrapped around the arm above and below the elbow. Is there any room left to move?') }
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
            wrongFeedback: q('Cơ không tự co khi chưa có lệnh. Con xem thêm: lực phải đi qua bộ phận nào mới tới được xương?', 'A muscle does not contract before it gets a signal. Also ask: what must the pull pass through to reach the bone?'),
            explain: q('Vận động là chuỗi phối hợp: thần kinh điều khiển → cơ co → gân kéo → xương xoay quanh khớp.', 'Movement flows in order: nerve command → muscle contraction → tendon pull → joint pivot.') },

          { id: 'b8-mv-p6', type: 'mcq', kind: 'explain',
            figure: { svg: picPorous, alt: q('Hai mẩu xương phóng to cùng cỡ: A có nhiều lỗ nhỏ, B có ít lỗ nhưng lỗ rất to.', 'Two magnified bone pieces of the same size: A has many small holes, B has fewer but very large holes.') },
            prompt: q('Hình vẽ phóng to bên trong hai mẩu xương cùng cỡ, A và B. Khi bị ngã như nhau, mẩu nào dễ gãy hơn?', 'The picture shows the inside of two bone pieces of the same size, A and B. In the same fall, which breaks more easily?'),
            options: [
              { text: q('B, vì ít vách xương để đỡ lực', 'B, as fewer bone walls take the force'), correct: true, feedback: q('Các lỗ của B to, vách mỏng và thưa nên mỗi vách phải chịu nhiều lực hơn.', 'B has big holes and thin, sparse walls, so each wall has to take more force.') },
              { text: q('A, vì xương càng đặc thì càng giòn', 'A, as denser bone is more brittle'), feedback: q('Xương giòn là khi thiếu chất hữu cơ, không phải khi đặc. Con so phần vách xương còn lại trong hai mẩu.', 'Bone turns brittle when it lacks organic matter, not when it is dense. Compare how much bone wall is left in the two pieces.') },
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
              { text: q('Thanh xương cẳng tay', 'The forearm bone as a lever'), feedback: q('Xương vẫn nguyên vẹn: y tá nâng lên thì cẳng tay vẫn quay được như thường.', 'The bone is unharmed: when the nurse lifts it, the forearm still turns as usual.') }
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
              { text: q('Chỉ giúp cơ, không ích gì cho xương', 'It helps muscles but not bones'), feedback: q('Xương là mô sống, đổi theo cách con dùng nó. Con nghĩ xem lúc chạy nhảy, xương phải làm gì.', 'Bone is living tissue and changes with the way you use it. Think about what bones have to do when you run and jump.') },
              { text: q('Thay được việc ăn uống đủ chất', 'It can replace eating well'), feedback: q('Cơ thể vẫn cần ăn đủ đạm, calcium và vitamin D kết hợp với vận động đều.', 'You still need protein, calcium, and vitamin D alongside regular exercise.') }
            ],
            explain: q('Tập thể dục vừa sức kết hợp dinh dưỡng hợp lí góp phần giúp hệ vận động phát triển khoẻ mạnh và dẻo dai.', 'Regular exercise paired with balanced nutrition helps support a strong, resilient musculoskeletal system.') }
        ],
        mission: q('Con thử tự kiểm tra góc học tập ở nhà: khi ngồi viết, lưng có thẳng, hai chân có chạm sàn và khoảng cách từ mắt tới vở có khoảng 25–30 cm chưa? Nếu chưa, con chỉnh lại cùng bố mẹ nhé.',
          'Check your study desk at home: when writing, is your back straight, are both feet flat, and are your eyes 25–30 cm from the notebook? Adjust with a parent if needed.')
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

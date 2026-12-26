/* Skill codes for Sinh học 7 (course 'sinhhoc7', lessons b7-*). Pure data, no views. Load AFTER js/skill-map.js, BEFORE js/today.js.
 *   KL.skillMap.sinhhoc7: the skills of every Sinh 7 lesson, each listing the question ids (why checks, practice, apply) that test it;
 *     same shape as KL.skillMap.vatly7 / hoahoc7. Every scored question of a lesson belongs to exactly one skill.
 *   KL.skillMap.clusters.sinhhoc7: the groups "Con đang ở đâu?" asks about first (one per chapter of the course; the first two
 *     skills with enough questions are asked, the rest are "try next").
 *   KL.skillMap.yccd.sinhhoc7 / KL.skillMap.yccdOf.sinhhoc7: yêu cầu cần đạt (KHTN 7, phần Vật sống), one code per skill.
 * tests/skill-map-sinh7.test.js checks every id here against the real lessons.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var M = KL.skillMap = KL.skillMap || {};
  function S(id, lesson, vi, en, qs) { return { id: id, lesson: lesson, name: { vi: vi, en: en }, qs: qs.split(' ') }; }

  var sinh = [
    /* Chương VII · Trao đổi chất và chuyển hoá năng lượng */
    S('b7-mt-exchange', 'b7-metabolism', 'trao đổi chất: sinh vật lấy gì vào, thải gì ra và vì sao cần nó', 'metabolism: what living things take in and give out, and why they need it', 'p-stop p-plant-in p-error-pair a-water-sport a-own'),
    S('b7-mt-energy', 'b7-metabolism', 'chuyển hoá năng lượng: năng lượng đổi từ dạng này sang dạng khác', 'energy conversion: energy changing from one form to another', 'c-energy p-connect-photo p-run-hungry a-sort-role a-energy-flow-order b7-met-whatif-dark-potato b7-met-apply-cold-hungry'),
    S('b7-ps-equation', 'b7-photosynthesis', 'nguyên liệu và sản phẩm của quang hợp', 'what photosynthesis takes in and gives out', 'c-wood p-sort p-soil-error a-fishtank'),
    S('b7-ps-leaf', 'b7-photosynthesis', 'vì sao lá là nơi quang hợp chính', 'why the leaf is the main place of photosynthesis', 'p-cactus b7-pho-chk-predict-variegated b7-pho-whatif-glass-cover'),
    S('b7-ps-factors', 'b7-photosynthesis', 'các yếu tố ảnh hưởng đến quang hợp', 'the factors that affect photosynthesis', 'c-greenhouse p-lamp p-saturate a-shade a-density a-indoor a-own a-ps-garden-sort b7-pho-chk-claim b7-pho-same-idea b7-pho-led-conclude'),
    S('b7-resp-process', 'b7-respiration', 'chất vào, chất ra và nơi diễn ra hô hấp tế bào', 'what goes in and out of cell respiration, and where it happens', 'c-products p-in-out p-where a-run b7-rsp-whatif-sealed-jar b7-rsp-apply-warm-bag'),
    S('b7-resp-link', 'b7-respiration', 'quan hệ giữa quang hợp và hô hấp', 'how photosynthesis and respiration depend on each other', 'c-depend p-error p-order p-photo a-bedroom'),
    S('b7-resp-store', 'b7-respiration', 'dùng hô hấp để giải thích cách bảo quản nông sản', 'using respiration to explain how to store crops', 'c-peanuts p-wet p-co2 a-soil a-store a-own'),
    S('b7-wn-water', 'b7-water-nutrients', 'vai trò của nước với cơ thể', 'the roles of water in the body', 'c-solvent p-sweat p-error p-connect p-bodywater a-thirst a-own b7-wn-whatif-jellyfish'),
    S('b7-wn-diet', 'b7-water-nutrients', 'các nhóm chất dinh dưỡng và bữa ăn đủ chất', 'the nutrient groups and a balanced meal', 'p-plate p-lowfat p-hydro a-group a-breakfast a-meal-balance-sort b7-wn-apply-nodules'),
    S('b7-sr-calc', 'b7-sweat-refill', 'tính lượng mồ hôi mất từ hai lần cân và nước đã uống', 'working out sweat loss from two weigh-ins and the water drunk', 'b7sr-w1 b7sr-p1 b7sr-p2 b7sr-p5 b7sr-p6 b7sr-a3'),
    S('b7-sr-refill', 'b7-sweat-refill', 'bù nước và muối khoáng sau khi ra mồ hôi một cách an toàn', 'safely replacing water and salts after sweating', 'b7sr-p3 b7sr-p4 b7sr-a1 b7sr-a2 b7sr-a4'),
    S('b7-pt-vessels', 'b7-plant-transport', 'đường đi của nước, chất khoáng và chất hữu cơ trong cây', 'how water, minerals and food travel in a plant', 'c-tuber p-path p-vessels p-error a-fertiliser a-greens b7-pt-apply-sweet-potato-tips'),
    S('b7-pt-stomata', 'b7-plant-transport', 'khí khổng và vai trò của thoát hơi nước', 'stomata and why plants lose water vapour', 'c-noon p-night p-waste p-weather p-photo a-transplant a-shade a-own b7-pt-whatif-cut-leaves'),
    S('b7-ae-gas', 'b7-animal-exchange', 'đường đi của khí oxygen và carbon dioxide trong cơ thể', 'the path of oxygen and carbon dioxide in the body', 'c-o2 p-o2-order p-fish a-coal a-plasma a-own b7-ae-chk-gill-air b7-ae-whatif-skip-lung-loop b7-ae-err-earthworm-lungs'),
    S('b7-ae-matter', 'b7-animal-exchange', 'đường đi của chất dinh dưỡng và chất thải ở động vật', 'the path of nutrients and wastes in animals', 'c-faeces p-flow p-whatif p-multi p-water a-sweat a-hygiene a-connect'),
    /* Chương VIII · Cảm ứng */
    S('b7-cu-plant', 'b7-responses', 'cảm ứng ở thực vật: hướng sáng, hướng nước, hướng tiếp xúc', 'plant responses: towards light, water and touch', 'c-roots-left p-tropism p-no-nerves p-turn-pot p-opposite p-light-test p-shade a-trellis b7-res-whatif-water-both-sides'),
    S('b7-cu-behaviour', 'b7-responses', 'tập tính bẩm sinh với tập tính học được', 'inborn and learned behaviour', 'c-buffalo p-behaviour a-light-trap a-scarecrow a-habit a-own'),
    S('b7-lb-angle', 'b7-light-bend', 'đo góc nghiêng thân cây, góc bù với mặt đất', 'measuring stem tilt and its supplement with the ground', 'b7lb-c1 b7lb-c2 b7lb-p2 b7lb-p3 b7lb-p4 b7lb-a1 b7lb-a2'),
    S('b7-lb-tropism', 'b7-light-bend', 'cây hướng sáng: đọc chiều nghiêng và mức tăng theo ngày', 'phototropism: reading the lean and its daily change', 'b7lb-p1 b7lb-p5 b7lb-a3'),
    S('b7-db-read', 'b7-dog-bite', 'đọc tập tính và tín hiệu cơ thể của chó (bảo vệ thức ăn, con, lãnh thổ) để tránh bị cắn', 'reading dog behaviour and body signals (guarding food, puppies, territory) to avoid a bite', 'b7db-c1 b7db-c2 b7db-p1 b7db-p2 b7db-p3 b7db-p4 b7db-a2'),
    S('b7-db-rabies', 'b7-dog-bite', 'sau khi bị chó cắn, cào: người lớn rửa vết thương ít nhất 15 phút, đi khám ngay; tiêm phòng dại cho chó hằng năm', 'after a dog bite or scratch: an adult washes the wound for at least 15 minutes and you see a doctor at once; dogs get a rabies shot every year', 'b7db-p5 b7db-a1 b7db-a3'),
    S('b7-si-beetle', 'b7-sting-insects', 'kiến ba khoang: không miết, đập; gạt hoặc thổi đi, rửa xà phòng, phòng tránh mùa rộ bằng cửa lưới, rèm, tắt đèn gần cửa', 'rove beetles: never crush; brush or blow them off, wash with soap, and keep them out in peak season with screens, curtains and dimmed lamps', 'b7si-c1 b7si-p3 b7si-a1 b7si-a2 b7si-a3'),
    S('b7-si-bee', 'b7-sting-insects', 'ong: đứng yên, không đập hay phá tổ, lấy ngòi nhanh, nhận dấu hiệu nặng và gọi 115 hoặc 112', 'bees and wasps: keep still, never swat or disturb a nest, remove a stinger quickly, spot severe signs and call 115 or 112', 'b7si-c2 b7si-p1 b7si-p2 b7si-p4 b7si-p5'),
    /* Chương IX · Sinh trưởng và phát triển */
    S('b7-gr-define', 'b7-growth', 'sinh trưởng với phát triển và các giai đoạn của vòng đời', 'growth and development, and the stages of a life cycle', 'c-develop c-mosquito p-grow-or-develop p-frog-order p-rate a-still-water'),
    S('b7-gr-meristem', 'b7-growth', 'mô phân sinh làm cây dài ra, to ra ở đâu', 'where meristems make a plant longer and thicker', 'c-root-tip p-even-growth p-cut-tip a-own b7-gro-whatif-bamboo-mark'),
    S('b7-gr-factors', 'b7-growth', 'yếu tố môi trường và cách điều khiển sinh trưởng', 'environmental factors and controlling growth', 'p-flood p-tilapia a-forest a-garlic a-sunbath b7-gro-apply-tilapia-cold'),
    S('b7-tr-read', 'b7-tree-rings', 'đọc vòng gỗ để ước tuổi cây', 'reading tree rings to estimate age', 'b7tr-w1 b7tr-p1 b7tr-p3 b7tr-p6 b7tr-a1 b7tr-a4'),
    S('b7-tr-climate', 'b7-tree-rings', 'vòng gỗ rộng hẹp và khí hậu, ước tuổi qua chu vi', 'ring width and climate, estimating age from girth', 'b7tr-p2 b7tr-p4 b7tr-p5 b7tr-a2 b7tr-a3'),
    S('b7-hc-graph', 'b7-height-chart', 'vẽ, đọc biểu đồ đoạn thẳng chiều cao, độ dốc, số lạ', 'plotting and reading a height line graph: slope and odd values', 'b7hc-c1 b7hc-p2 b7hc-p3 b7hc-p4 b7hc-p5 b7hc-a1 b7hc-a2'),
    S('b7-hc-puberty', 'b7-height-chart', 'nhịp lớn dậy thì khác nhau và thói quen giúp lớn', 'different puberty timing and habits that help growth', 'b7hc-c2 b7hc-p1 b7hc-a3'),
    S('b7-me-expr', 'b7-meal-energy', 'lập và tính biểu thức năng lượng E = 4p + 4c + 9f', 'building and evaluating the energy expression E = 4p + 4c + 9f', 'b7me-c1 b7me-p2 b7me-p3 b7me-p4 b7me-a1 b7me-a2'),
    S('b7-me-compare', 'b7-meal-energy', 'so sánh năng lượng các bữa; chất béo cho nhiều năng lượng nhất mỗi gam', 'comparing meals; fat gives the most energy per gram', 'b7me-c2 b7me-p1 b7me-p5 b7me-a3'),
    S('b7-ft-volume', 'b7-fish-tank', 'thể tích nước và diện tích mặt thoáng của bể', 'water volume and surface area of a tank', 'b7ft-p1 b7ft-p2 b7ft-p3 b7ft-p4 b7ft-a1 b7ft-a2'),
    S('b7-ft-gas', 'b7-fish-tank', 'cá lấy oxygen hoà tan qua mang', 'fish take dissolved oxygen through their gills', 'b7ft-c1 b7ft-c2 b7ft-p5 b7ft-a3'),
    S('b7-lw-transpire', 'b7-leaf-water', 'lá thoát hơi nước qua khí khổng, nắng gió làm thay đổi', 'leaves lose water through stomata; sun and wind change it', 'b7lw-c1 b7lw-p3 b7lw-p5 b7lw-a2'),
    S('b7-lw-ratio', 'b7-leaf-water', 'lập tỉ lệ thức để ước tính lượng nước', 'using proportions to estimate water loss', 'b7lw-c2 b7lw-p1 b7lw-p2 b7lw-p4 b7lw-a1 b7lw-a3'),
    S('b7-wb-split', 'b7-water-budget', 'cân cả chậu và chậu đối chứng để tách thoát hơi lá với bay hơi đất', 'whole-pot weighing with control pots to split leaf transpiration from soil evaporation', 'b7wb-w2 b7wb-p1 b7wb-p2 b7wb-p4 b7wb-p5 b7wb-a2 b7wb-a3'),
    S('b7-wb-uptake', 'b7-water-budget', 'nước rễ hút khác nước thoát hơi; giới hạn khi suy luận', 'root uptake is not transpiration; the limits of an inference', 'b7wb-w1 b7wb-p3 b7wb-a1'),
    S('b7-sg-conditions', 'b7-seed-germination', 'điều kiện nảy mầm: nước, không khí, nhiệt độ', 'germination needs water, air and warmth', 'b7sg-c1 b7sg-p1 b7sg-p3 b7sg-p5'),
    S('b7-sg-chance', 'b7-seed-germination', 'tỉ lệ thực nghiệm và loại biến cố khi gieo hạt', 'experimental rates and kinds of events when sowing seeds', 'b7sg-c2 b7sg-p2 b7sg-p4 b7sg-a1 b7sg-a2 b7sg-a3'),
    /* Chương X · Sinh sản; cơ thể là một thể thống nhất */
    S('b7-rp-asexual', 'b7-reproduction', 'vì sao sinh sản vô tính cho con giống hệt mẹ', 'why asexual reproduction gives offspring just like the parent', 'c-rose p-cutting-colour p-animal-asexual a-orchid a-graft b7-rep-chk-layering-ring'),
    S('b7-rp-flower', 'b7-reproduction', 'thụ phấn, thụ tinh và tạo quả, hạt ở cây có hoa', 'pollination, fertilisation and making fruit and seeds', 'c-seeds p-no-bees p-stages p-fruit-from a-seedless'),
    S('b7-rp-control', 'b7-reproduction', 'phân biệt vô tính với hữu tính và điều khiển sinh sản', 'telling asexual from sexual reproduction, and controlling reproduction', 'p-sort p-fertilisation-type p-corn a-dragon a-carp a-own'),
    S('b7-ei-stages', 'b7-egg-incubator', 'các mốc ấp trứng gà 21 ngày: soi trứng, ngừng đảo, ngày nở', 'the 21-day hatching timeline: candling, stopping turning, hatch day', 'b7ei-w1 b7ei-p2 b7ei-p3 b7ei-p5 b7ei-a1 b7ei-a4'),
    S('b7-ei-conditions', 'b7-egg-incubator', 'nhiệt độ, độ ẩm và không khí ảnh hưởng tới phôi gà', 'how temperature, humidity and air affect the chick embryo', 'b7ei-p1 b7ei-p4 b7ei-p6 b7ei-a2 b7ei-a3'),
    S('b7-dl-photoperiod', 'b7-dragonfruit-lights', 'cảm ứng với ánh sáng: ngắt đoạn tối để thanh long ra hoa', 'responding to light: breaking the dark period makes dragon fruit flower', 'b7dl-w1 b7dl-p2 b7dl-p4 b7dl-a1 b7dl-a3'),
    S('b7-dl-schedule', 'b7-dragonfruit-lights', 'tính số đêm, số giờ chong đèn và điều khiển cây ra hoa trái vụ', 'counting lighting nights and hours to control off-season flowering', 'b7dl-p1 b7dl-p3 b7dl-p5 b7dl-p6 b7dl-a2 b7dl-a4'),
    S('b7-cr-cutting', 'b7-cutting-roots', 'giâm cành: giữ lá vừa đủ, cây con giống cây mẹ', 'cuttings: keep just enough leaves; new plants match the parent', 'b7cr-c1 b7cr-p1 b7cr-a3'),
    S('b7-cr-percent', 'b7-cutting-roots', 'so tỉ lệ phần trăm ra rễ, chọn biểu đồ, cảnh giác mẫu nhỏ', 'comparing rooting percentages, choosing a chart, wary of small samples', 'b7cr-c2 b7cr-p2 b7cr-p3 b7cr-p4 b7cr-p5 b7cr-a1 b7cr-a2'),
    S('b7-wb-organs', 'b7-whole-body', 'các cơ quan phối hợp khi cơ thể hoạt động', 'how the organs work together when the body is active', 'c-messenger p-chain p-organ-role p-sweat a-water a-brain'),
    S('b7-wb-whole', 'b7-whole-body', 'vì sao cơ thể là một thể thống nhất', 'why the body works as one whole', 'p-fish p-cell-out p-whole a-fever a-own b7-wb-whatif-cell-fed')
  ];

  var clusters = [
    { id: 'metabolism', name: { vi: 'Trao đổi chất và chuyển hoá năng lượng', en: 'Metabolism and energy' },
      skills: ['b7-ps-equation', 'b7-resp-link', 'b7-pt-vessels', 'b7-ae-gas', 'b7-wn-water'] },
    { id: 'responses', name: { vi: 'Cảm ứng', en: 'Responses' }, skills: ['b7-cu-plant', 'b7-cu-behaviour'] },
    { id: 'growth', name: { vi: 'Sinh trưởng và phát triển', en: 'Growth and development' }, skills: ['b7-gr-define', 'b7-gr-meristem'] },
    { id: 'reproduction', name: { vi: 'Sinh sản', en: 'Reproduction' }, skills: ['b7-rp-asexual', 'b7-rp-flower', 'b7-wb-organs'] }
  ];

  /* Yêu cầu cần đạt (Chương trình GDPT 2018, môn Khoa học tự nhiên, lớp 7, phần Vật sống).
   * NGUYÊN VĂN Chương trình giáo dục phổ thông môn Khoa học tự nhiên (ban hành kèm Thông tư 32/2018/TT-BGDĐT), bảng
   * "Nội dung | Yêu cầu cần đạt" của lớp 7; đối chiếu ngày 06/12/2026 với bản PDF của Bộ đăng lại tại
   * cm.pek.edu.vn/uploads/page/11_-ct_khoa-hoc-tu-nhien.pdf và lms.thuvienhoclieu.vn/.../11-CT-Khoa-hoc-tu-nhien.pdf,
   * và bản HTML tại accgroup.vn/thong-tu-32-2018-mon-khtn (ba bản khớp từng chữ). Một mã cho mỗi ô "Nội dung" có yêu cầu,
   * theo thứ tự của văn bản; mã do app đặt. strand là tên chủ đề; với ô có nhiều gạch đầu dòng, content nối các dòng
   * bằng "; ". Mỗi gạch đầu dòng (– hoặc +) của cột yêu cầu là một câu trong vi, giữ nguyên chữ, dấu và lỗi của bản gốc
   * (như "chất kính thích" trong K7-VS-6). Các yêu cầu thực hành, thí nghiệm nằm ngay trong ô tương ứng.
   * tools/skill-coverage.js báo mã nào chưa có kỹ năng. */
  function Y(id, strand, content, vi) { return { id: id, strand: strand, content: content, vi: vi, checked: true }; }
  var TD = 'Trao đổi chất và chuyển hoá năng lượng ở sinh vật', CU = 'Cảm ứng ở sinh vật', ST = 'Sinh trưởng và phát triển ở sinh vật',
    SS = 'Sinh sản ở sinh vật', TN = 'Cơ thể sinh vật là một thể thống nhất';
  var yccd = [
    Y('K7-VS-1', TD, 'Khái quát trao đổi chất và chuyển hoá năng lượng: Vai trò trao đổi chất và chuyển hoá năng lượng', [
      'Phát biểu được khái niệm trao đổi chất và chuyển hoá năng lượng.',
      'Nêu được vai trò trao đổi chất và chuyển hoá năng lượng trong cơ thể.']),
    Y('K7-VS-2', TD, 'Khái quát trao đổi chất và chuyển hoá năng lượng: Chuyển hoá năng lượng ở tế bào (Quang hợp; Hô hấp tế bào)', [
      'Trình bày được quá trình chuyển hoá năng lượng ở tế bào, bao gồm:',
      'Mô tả được một cách tổng quát quá trình quang hợp ở tế bào lá cây: Nêu được vai trò lá cây với chức năng quang hợp. Nêu được khái niệm, nguyên liệu, sản phẩm của quang hợp. Viết được phương trình quang hợp (dạng chữ). Vẽ được sơ đồ diễn tả quang hợp diễn ra ở lá cây, qua đó nêu được quan hệ giữa trao đổi chất và chuyển hoá năng lượng.',
      'Vận dụng hiểu biết về quang hợp để giải thích được ý nghĩa thực tiễn của việc trồng và bảo vệ cây xanh.',
      'Mô tả được một cách tổng quát quá trình hô hấp ở tế bào (ở thực vật và động vật): Nêu được khái niệm; viết được phương trình hô hấp dạng chữ thể hiện hai chiều tổng hợp và phân giải.',
      'Nêu được một số yếu tố chủ yếu ảnh hưởng đến quang hợp, hô hấp tế bào.',
      'Nêu được một số vận dụng hiểu biết về hô hấp tế bào trong thực tiễn (ví dụ: bảo quản hạt cần phơi khô,...).',
      'Tiến hành được thí nghiệm chứng minh quang hợp ở cây xanh.',
      'Tiến hành được thí nghiệm về hô hấp tế bào ở thực vật thông qua sự nảy mầm của hạt.']),
    Y('K7-VS-3', TD, 'Trao đổi chất và chuyển hoá năng lượng: Trao đổi khí', [
      'Sử dụng hình ảnh để mô tả được quá trình trao đổi khí qua khí khổng của lá.',
      'Dựa vào hình vẽ mô tả được cấu tạo khí khổng, nêu được chức năng của khí khổng.',
      'Dựa vào sơ đồ khái quát mô tả được con đường đi của khí qua các cơ quan của hệ hô hấp ở động vật (ví dụ ở người).']),
    Y('K7-VS-4', TD, 'Trao đổi chất và chuyển hoá năng lượng: Trao đổi nước và các chất dinh dưỡng ở sinh vật', [
      'Nêu được vai trò của nước và các chất dinh dưỡng đối với cơ thể sinh vật.',
      'Dựa vào sơ đồ (hoặc mô hình) nêu được thành phần hoá học và cấu trúc, tính chất của nước.',
      'Mô tả được quá trình trao đổi nước và các chất dinh dưỡng, lấy được ví dụ ở thực vật và động vật, cụ thể:',
      'Dựa vào sơ đồ đơn giản mô tả được con đường hấp thụ, vận chuyển nước và khoáng của cây từ môi trường ngoài vào miền lông hút, vào rễ, lên thân cây và lá cây;',
      'Dựa vào sơ đồ, hình ảnh, phân biệt được sự vận chuyển các chất trong mạch gỗ từ rễ lên lá cây (dòng đi lên) và từ lá xuống các cơ quan trong mạch rây (dòng đi xuống);',
      'Nêu được vai trò thoát hơi nước ở lá và hoạt động đóng, mở khí khổng trong quá trình thoát hơi nước;',
      'Nêu được một số yếu tố chủ yếu ảnh hưởng đến trao đổi nước và các chất dinh dưỡng ở thực vật;',
      'Tiến hành được thí nghiệm chứng minh thân vận chuyển nước và lá thoát hơi nước;',
      'Trình bày được con đường trao đổi nước và nhu cầu sử dụng nước ở động vật (lấy ví dụ ở người);',
      'Dựa vào sơ đồ khái quát (hoặc mô hình, tranh ảnh, học liệu điện tử) mô tả được con đường thu nhận và tiêu hoá thức ăn trong ống tiêu hoá ở động vật (đại diện ở người);',
      'Mô tả được quá trình vận chuyển các chất ở động vật (thông qua quan sát tranh, ảnh, mô hình, học liệu điện tử), lấy ví dụ cụ thể ở hai vòng tuần hoàn ở người.',
      'Vận dụng được những hiểu biết về trao đổi chất và chuyển hoá năng lượng ở thực vật vào thực tiễn (ví dụ giải thích việc tưới nước và bón phân hợp lí cho cây).',
      'Vận dụng được những hiểu biết về trao đổi chất và chuyển hoá năng lượng ở động vật vào thực tiễn (ví dụ về dinh dưỡng và vệ sinh ăn uống, ...).']),
    Y('K7-VS-5', CU, 'Khái niệm cảm ứng; Cảm ứng ở thực vật; Cảm ứng ở động vật; Tập tính ở động vật: khái niệm, ví dụ minh hoạ; Vai trò cảm ứng đối với sinh vật', [
      'Phát biểu được khái niệm cảm ứng ở sinh vật. Lấy được ví dụ về các hiện tượng cảm ứng ở sinh vật (ở thực vật và động vật).',
      'Nêu được vai trò cảm ứng đối với sinh vật.',
      'Trình bày được cách làm thí nghiệm chứng minh tính cảm ứng ở thực vật (ví dụ hướng sáng, hướng nước, hướng tiếp xúc).',
      'Phát biểu được khái niệm tập tính ở động vật; lấy được ví dụ minh hoạ.',
      'Nêu được vai trò của tập tính đối với động vật.',
      'Thực hành: quan sát, ghi chép và trình bày được kết quả quan sát một số tập tính của động vật.',
      'Vận dụng được các kiến thức cảm ứng vào giải thích một số hiện tượng trong thực tiễn (ví dụ trong học tập, chăn nuôi, trồng trọt).']),
    Y('K7-VS-6', ST, 'Khái niệm sinh trưởng và phát triển; Cơ chế sinh trưởng ở thực vật và động vật; Các giai đoạn sinh trưởng và phát triển ở sinh vật; Các nhân tố ảnh hưởng – điều hoà sinh trưởng và các phương pháp điều khiển sinh trưởng, phát triển', [
      'Phát biểu được khái niệm sinh trưởng và phát triển ở sinh vật. Nêu được mối quan hệ giữa sinh trưởng và phát triển.',
      'Tiến hành được thí nghiệm chứng minh cây có sự sinh trưởng.',
      'Chỉ ra được mô phân sinh trên sơ đồ cắt ngang thân cây Hai lá mầm và trình bày được chức năng của mô phân sinh làm cây lớn lên.',
      'Dựa vào hình vẽ vòng đời của một sinh vật (một ví dụ về thực vật và một ví dụ về động vật), trình bày được các giai đoạn sinh trưởng và phát triển của sinh vật đó.',
      'Nêu được các nhân tố chủ yếu ảnh hưởng đến sinh trưởng và phát triển của sinh vật (nhân tố nhiệt độ, ánh sáng, nước, dinh dưỡng).',
      'Trình bày được một số ứng dụng sinh trưởng và phát triển trong thực tiễn (ví dụ điều hoà sinh trưởng và phát triển ở sinh vật bằng sử dụng chất kính thích hoặc điều khiển yếu tố môi trường).',
      'Vận dụng được những hiểu biết về sinh trưởng và phát triển sinh vật giải thích một số hiện tượng thực tiễn (tiêu diệt muỗi ở giai đoạn ấu trùng, phòng trừ sâu bệnh, chăn nuôi).',
      'Thực hành quan sát và mô tả được sự sinh trưởng, phát triển ở một số thực vật, động vật.']),
    Y('K7-VS-7', SS, 'Khái niệm sinh sản ở sinh vật; Sinh sản vô tính; Sinh sản hữu tính; Các yếu tố ảnh hưởng đến sinh sản ở sinh vật; Điều hoà, điều khiển sinh sản ở sinh vật', [
      'Phát biểu được khái niệm sinh sản ở sinh vật.',
      'Nêu được khái niệm sinh sản vô tính ở sinh vật.',
      'Dựa vào hình ảnh hoặc mẫu vật, phân biệt được các hình thức sinh sản sinh dưỡng ở thực vật. Lấy được ví dụ minh hoạ.',
      'Dựa vào hình ảnh, phân biệt được các hình thức sinh sản vô tính ở động vật. Lấy được ví dụ minh hoạ.',
      'Nêu được vai trò của sinh sản vô tính trong thực tiễn.',
      'Trình bày được các ứng dụng của sinh sản vô tính vào thực tiễn (nhân giống vô tính cây, nuôi cấy mô).',
      'Nêu được khái niệm sinh sản hữu tính ở sinh vật. Phân biệt được sinh sản vô tính và sinh sản hữu tính.',
      'Dựa vào sơ đồ mô tả được quá trình sinh sản hữu tính ở thực vật:',
      'Mô tả được các bộ phận của hoa lưỡng tính, phân biệt với hoa đơn tính.',
      'Mô tả được thụ phấn; thụ tinh và lớn lên của quả.',
      'Dựa vào sơ đồ (hoặc hình ảnh) mô tả được khái quát quá trình sinh sản hữu tính ở động vật (lấy ví dụ ở động vật đẻ con và đẻ trứng).',
      'Nêu được vai trò của sinh sản hữu tính và một số ứng dụng trong thực tiễn.',
      'Nêu được một số yếu tố ảnh hưởng đến sinh sản ở sinh vật và điều hoà, điều khiển sinh sản ở sinh vật.',
      'Vận dụng được những hiểu biết về sinh sản hữu tính trong thực tiễn đời sống và chăn nuôi (thụ phấn nhân tạo, điều khiển số con, giới tính). Giải thích được vì sao phải bảo vệ một số loài côn trùng thụ phấn cho cây.']),
    Y('K7-VS-8', TN, 'Cơ thể sinh vật là một thể thống nhất', [
      'Dựa vào sơ đồ mối quan hệ giữa tế bào với cơ thể và môi trường (tế bào – cơ thể – môi trường và sơ đồ quan hệ giữa các hoạt động sống: trao đổi chất và chuyển hoá năng lượng – sinh trưởng, phát triển – cảm ứng – sinh sản) chứng minh cơ thể sinh vật là một thể thống nhất.'])
  ];
  /* Mỗi kỹ năng một mã. b7-pt-stomata (khí khổng, thoát hơi nước) nằm giữa hai ô: gắn K7-VS-3 (khí khổng); ý thoát hơi
   * nước thuộc K7-VS-4. */
  var yccdOf = {
    'b7-mt-exchange': 'K7-VS-1', 'b7-mt-energy': 'K7-VS-1',
    'b7-ps-equation': 'K7-VS-2', 'b7-ps-leaf': 'K7-VS-2', 'b7-ps-factors': 'K7-VS-2',
    'b7-resp-process': 'K7-VS-2', 'b7-resp-link': 'K7-VS-2', 'b7-resp-store': 'K7-VS-2',
    'b7-pt-stomata': 'K7-VS-3', 'b7-ae-gas': 'K7-VS-3',
    'b7-wn-water': 'K7-VS-4', 'b7-wn-diet': 'K7-VS-4', 'b7-sr-calc': 'K7-VS-4', 'b7-sr-refill': 'K7-VS-4', 'b7-pt-vessels': 'K7-VS-4', 'b7-ae-matter': 'K7-VS-4',
    'b7-cu-plant': 'K7-VS-5', 'b7-cu-behaviour': 'K7-VS-5', 'b7-lb-angle': 'K7-VS-5', 'b7-lb-tropism': 'K7-VS-5', 'b7-db-read': 'K7-VS-5', 'b7-db-rabies': 'K7-VS-5', 'b7-si-beetle': 'K7-VS-5', 'b7-si-bee': 'K7-VS-5',
    'b7-gr-define': 'K7-VS-6', 'b7-gr-meristem': 'K7-VS-6', 'b7-tr-read': 'K7-VS-6', 'b7-tr-climate': 'K7-VS-6', 'b7-gr-factors': 'K7-VS-6', 'b7-hc-graph': 'K7-VS-6', 'b7-hc-puberty': 'K7-VS-6',
    'b7-lw-transpire': 'K7-VS-4', 'b7-lw-ratio': 'K7-VS-4', 'b7-wb-split': 'K7-VS-4', 'b7-wb-uptake': 'K7-VS-4', 'b7-ft-volume': 'K7-VS-4', 'b7-ft-gas': 'K7-VS-4', 'b7-me-expr': 'K7-VS-4', 'b7-me-compare': 'K7-VS-4', 'b7-sg-conditions': 'K7-VS-6', 'b7-sg-chance': 'K7-VS-6',
    'b7-rp-asexual': 'K7-VS-7', 'b7-rp-flower': 'K7-VS-7', 'b7-rp-control': 'K7-VS-7', 'b7-ei-stages': 'K7-VS-6', 'b7-ei-conditions': 'K7-VS-6', 'b7-dl-photoperiod': 'K7-VS-5', 'b7-dl-schedule': 'K7-VS-7', 'b7-cr-cutting': 'K7-VS-7', 'b7-cr-percent': 'K7-VS-7',
    'b7-wb-organs': 'K7-VS-8', 'b7-wb-whole': 'K7-VS-8'
  };
  sinh.forEach(function (s) { s.yccd = yccdOf[s.id] || null; });

  M.sinhhoc7 = sinh;
  M.clusters = M.clusters || {};
  M.clusters.sinhhoc7 = clusters;
  M.yccd = M.yccd || {};
  M.yccd.sinhhoc7 = yccd;
  M.yccdOf = M.yccdOf || {};
  M.yccdOf.sinhhoc7 = yccdOf;

  /* Câu Sinh của đề thi thử KHTN 7 (exams/khtn7-t*.js) -> kỹ năng Sinh 7, để kết quả thi có nút "Luyện phần này".
   */
  function T(map) { var o = {}; Object.keys(map).forEach(function (skill) { map[skill].split(' ').forEach(function (q) { o[q] = skill; }); }); return o; }
  var examTags = {
    /* Bộ luyện Sinh 7 đời sống (drills/sinh7-doi-song.js): mỗi kỹ năng 2 câu. */
    'luyen-sinh7-co-the': T({ 'b7-sr-calc': 'b7-sr-calc-de1 b7-sr-calc-de2', 'b7-sr-refill': 'b7-sr-refill-de1 b7-sr-refill-de2', 'b7-me-expr': 'b7-me-expr-de1 b7-me-expr-de2', 'b7-me-compare': 'b7-me-compare-de1 b7-me-compare-de2', 'b7-hc-graph': 'b7-hc-graph-de1 b7-hc-graph-de2', 'b7-hc-puberty': 'b7-hc-puberty-de1 b7-hc-puberty-de2' }),
    'luyen-sinh7-nuoc-trong-cay': T({ 'b7-lw-transpire': 'b7-lw-transpire-de1 b7-lw-transpire-de2', 'b7-lw-ratio': 'b7-lw-ratio-de1 b7-lw-ratio-de2', 'b7-wb-split': 'b7-wb-split-de1 b7-wb-split-de2', 'b7-wb-uptake': 'b7-wb-uptake-de1 b7-wb-uptake-de2', 'b7-cr-cutting': 'b7-cr-cutting-de1 b7-cr-cutting-de2', 'b7-cr-percent': 'b7-cr-percent-de1 b7-cr-percent-de2' }),
    'luyen-sinh7-anh-sang-vong-go': T({ 'b7-lb-angle': 'b7-lb-angle-de1 b7-lb-angle-de2', 'b7-lb-tropism': 'b7-lb-tropism-de1 b7-lb-tropism-de2', 'b7-dl-photoperiod': 'b7-dl-photoperiod-de1 b7-dl-photoperiod-de2', 'b7-dl-schedule': 'b7-dl-schedule-de1 b7-dl-schedule-de2', 'b7-tr-read': 'b7-tr-read-de1 b7-tr-read-de2', 'b7-tr-climate': 'b7-tr-climate-de1 b7-tr-climate-de2' }),
    'luyen-sinh7-hat-trung-be-ca': T({ 'b7-sg-conditions': 'b7-sg-conditions-de1 b7-sg-conditions-de2', 'b7-sg-chance': 'b7-sg-chance-de1 b7-sg-chance-de2', 'b7-ei-stages': 'b7-ei-stages-de1 b7-ei-stages-de2', 'b7-ei-conditions': 'b7-ei-conditions-de1 b7-ei-conditions-de2', 'b7-ft-volume': 'b7-ft-volume-de1 b7-ft-volume-de2', 'b7-ft-gas': 'b7-ft-gas-de1 b7-ft-gas-de2' }),
    'luyen-sinh7-cho-ong-kien': T({ 'b7-db-read': 'b7-db-read-de1 b7-db-read-de2', 'b7-db-rabies': 'b7-db-rabies-de1 b7-db-rabies-de2', 'b7-si-beetle': 'b7-si-beetle-de1 b7-si-beetle-de2', 'b7-si-bee': 'b7-si-bee-de1 b7-si-bee-de2' }),
    'exam:khtn7-t1': T({ 'b7-mt-exchange': 'k7-metab', 'b7-ps-equation': 'k7-ps-in k7-ps-eq k7-ps-energy', 'b7-ps-leaf': 'k7-ps-stoma k7-ps-organelle',
      'b7-ps-factors': 'k7-ps-dark', 'b7-resp-process': 'k7-run-energy' }),
    'exam:khtn7-t2': T({ 'b7-ps-factors': 'k7-light k7-co2 k7-temp k7-water k7-shade', 'b7-ps-equation': 'k7-starch k7-alcohol k7-iodine k7-oxygen',
      'b7-resp-process': 'k7-resp-eq k7-mito k7-who k7-energy k7-exercise k7-limewater k7-splint k7-heat', 'b7-resp-link': 'k7-cycle',
      'b7-resp-store': 'k7-fridge k7-dry-seed k7-co2-store k7-flood' }),
    'exam:khtn7-t3': T({ 'b7-pt-stomata': 'k7-stoma k7-co2-in k7-stoma-close k7-transpire k7-dry-day k7-bags',
      'b7-pt-vessels': 'k7-nitrogen k7-root-hair k7-xylem k7-phloem k7-celery', 'b7-ae-gas': 'k7-fish k7-insect k7-worm',
      'b7-wn-water': 'k7-water-role k7-sweat k7-urine', 'b7-wn-diet': 'k7-energy', 'b7-ae-matter': 'k7-absorb k7-carry k7-water-out k7-colon' }),
    'exam:khtn7-t4': T({ 'b7-cu-plant': 'k7-response k7-phototropism k7-hydrotropism k7-tendril k7-mimosa k7-no-nerves',
      'b7-cu-behaviour': 'k7-innate k7-learned k7-light-trap', 'b7-gr-define': 'k7-growth-def k7-development k7-pupa k7-unlike k7-mosquito',
      'b7-gr-meristem': 'k7-apical k7-lateral k7-intercalary k7-nail', 'b7-gr-factors': 'k7-tilapia k7-dark k7-flood k7-cover' }),
    'exam:khtn7-t5': T({ 'b7-gr-define': 'k7-bean-table', 'b7-gr-factors': 'k7-fair-test',
      'b7-rp-asexual': 'k7-asexual k7-kalanchoe k7-hydra k7-starfish k7-drone k7-cassava k7-keep-variety',
      'b7-rp-flower': 'k7-flower-3 k7-ovule k7-fruit k7-pollination k7-bisexual k7-hand-pollinate k7-spray',
      'b7-rp-control': 'k7-internal k7-sexual-adv k7-dragonfruit k7-carp', 'b7-wb-organs': 'k7-run', 'b7-wb-whole': 'k7-drought' }),
    /* Ôn cuối năm KHTN 7 (exams/khtn7-hk2.js): phần Sinh, theo "xem lại" của đề. */
    'exam:khtn7-hk2': T({ 'b7-mt-energy': 'hk7-05', 'b7-ps-equation': 'hk7-06', 'b7-ps-factors': 'hk7-07', 'b7-resp-link': 'hk7-08',
      'b7-resp-process': 'hk7-09 hk7-10', 'b7-ae-gas': 'hk7-11', 'b7-wn-water': 'hk7-12 hk7-15', 'b7-pt-vessels': 'hk7-13', 'b7-pt-stomata': 'hk7-14',
      'b7-cu-plant': 'hk7-16', 'b7-cu-behaviour': 'hk7-17', 'b7-gr-define': 'hk7-18', 'b7-gr-factors': 'hk7-19', 'b7-rp-asexual': 'hk7-20',
      'b7-rp-control': 'hk7-21 hk7-22', 'b7-wb-whole': 'hk7-23', 'b7-wb-organs': 'hk7-24' })
  };
  M.tags = M.tags || {};
  Object.keys(examTags).forEach(function (exam) {
    var into = M.tags[exam] = M.tags[exam] || {};
    Object.keys(examTags[exam]).forEach(function (q) { if (into[q]) throw new Error('skill-map-sinh7: ' + exam + '/' + q + ' already tagged ' + into[q]); into[q] = examTags[exam][q]; });
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Ôn tập Tự nhiên và Xã hội 3 (bản HÌNH LÀ CHÍNH): 43 kỹ năng s3-*, mỗi kỹ năng 2 câu (1 hiểu, 1 vận dụng), 86 câu, và 12 trò chơi (xếp nhóm, sắp thứ tự).
 * Gemini soạn, Claude rà: "Gemini sua tieng Viet/cau-de-tnxh3/cau-de-tnxh3-phan1.md" và "cau-de-tnxh3-phan2-hinh.md" (ngoài repo).
 * TỆP SINH TỰ ĐỘNG từ hai tệp đó; chữ chép y nguyên. Mỗi bài một bộ luyện (js/drills.js), mỗi kỹ năng một nhóm.
 * Lớp 3 học bằng hình: câu nào cũng có hình đề; 28 câu trả lời bằng hình (lựa chọn có svg, js/semester-review.js vẽ thành lưới thẻ hình);
 * trò chơi (set.games) hiện sau các câu, tự chấm, không tính điểm. Hình vẽ ở drills/tnxh3-hinh-1.js … -4.js (KL.tnxh3Art), nạp TRƯỚC tệp này.
 * Gắn kỹ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-on-tap-tnxh3.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var ART = KL.tnxh3Art || {};
  /** Picture of key: { svg, alt } (alt bilingual), or undefined if not drawn. */
  function pic(key) { var a = ART[key]; return a ? { svg: a.svg, alt: { vi: a.vi, en: a.en } } : undefined; }
  function o(qid, letter, vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }, p = pic(qid + ':' + letter);
    if (p) { x.svg = p.svg; x.alt = p.alt; }
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn) {
    return { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn }, figure: pic(id) };
  }
  function card(gid, n, vi, en, extra) {
    var x = { text: { vi: vi, en: en } }, p = pic(gid + ':' + n);
    if (p) { x.svg = p.svg; x.alt = p.alt; }
    Object.keys(extra || {}).forEach(function (k) { x[k] = extra[k]; });
    return x;
  }

  KL.tnxh3ReviewDrills = [
    { id: 'on-tnxh3-plant-parts', title: {"vi":"Ôn tập · Cây cần gì? Các bộ phận của cây","en":"Review · What does a plant need? The parts of a plant"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-plant-parts"],
      levels: [
        { key: "s3-pp-parts", title: {"vi":"Chức năng của rễ, thân, lá, hoa, quả, hạt","en":"Jobs of roots, stem, leaves, flowers, fruit and seeds"}, count: 2 },
        { key: "s3-pp-needs", title: {"vi":"Nhu cầu nước, ánh sáng và chất khoáng của cây","en":"Plants needs for water, light and minerals"}, count: 2 },
        { key: "s3-pp-care", title: {"vi":"Chăm sóc cây trồng và tưới nước vừa đủ","en":"Caring for plants and watering properly"}, count: 2 }],
      questions: [
      q("s3-pp-parts-de1", "explain", "s3-pp-parts", "s3-plant-parts", "Bộ phận nào hút nước dưới đất nuôi cây?", "Which plant part absorbs water from soil?", [
        o("s3-pp-parts-de1", "A", "Lá xanh", "Green leaf", "Lá nhận nắng tạo thức ăn cho cây, không hút nước dưới đất.", "Leaves use sunlight to make food; they do not drink from soil."), // lỗi: nhầm lá với rễ
        o("s3-pp-parts-de1", "B", "Rễ cây", "Plant roots", "Mắt tinh quá! Rễ cắm sâu xuống đất để hút nước và giữ cây đứng vững.", "Sharp eyes! Roots grow into soil to absorb water and hold the plant.", true),
        o("s3-pp-parts-de1", "C", "Bông hoa", "Flower", "Hoa giúp cây tạo quả và hạt, không hút nước từ đất.", "Flowers help make fruits and seeds, not absorb soil water.")  // lỗi: nhầm hoa với rễ
      ], "Rễ cây hút nước và chất khoáng trong đất để nuôi toàn bộ cây.", "Roots absorb water and minerals from soil to feed the plant."),
      q("s3-pp-parts-de2", "connect", "s3-pp-parts", "s3-plant-parts", "Nhìn cây bị cắt mất rễ, trưa nắng cây sẽ ra sao?", "Look at the plant without roots. What happens at sunny noon?", [
        o("s3-pp-parts-de2", "A", "Cây xanh tốt mơn mởn", "Grows greener", "Không có rễ hút nước, cây không thể tươi tốt dưới trời nắng.", "Without roots to absorb water, the plant cannot grow greener."), // lỗi: quên vai trò hút nước của rễ
        o("s3-pp-parts-de2", "B", "Ra hoa ngay", "Blooms right away", "Thiếu nước, cây yếu đi chứ không đủ sức nở hoa.", "Without water, the plant weakens instead of blooming."), // lỗi: tưởng nắng làm cây ra hoa dù thiếu nước
        o("s3-pp-parts-de2", "C", "Cây héo rũ dần", "Wilts without water", "Tuyệt vời! Không có rễ hút nước nên lá mất nước dưới nắng và héo rũ.", "Great job! Without roots to take up water, the plant wilts in the sun.", true)
      ], "Rễ hút nước nuôi thân và lá; mất rễ khiến cây héo nhanh khi trời nắng.", "Roots supply water to stems and leaves; without them, plants wilt."),
      q("s3-pp-needs-de1", "what-if", "s3-pp-needs", "s3-plant-parts", "Đặt chậu cây trong tủ tối một tuần, cây sẽ thế nào?", "Put a potted plant in a dark closet for a week. What happens?", [
        o("s3-pp-needs-de1", "A", "Lá úa vàng", "Yellow leaves", "Chuẩn luôn! Cây thiếu ánh sáng sẽ yếu dần và lá ngả vàng.", "Spot on! Without light, the plant grows weak and turns yellow.", true),
        o("s3-pp-needs-de1", "B", "Lá xanh đậm", "Dark green leaves", "Cây cần ánh sáng Mặt Trời để xanh tốt, ở tủ tối cây không khoẻ được.", "Plants need sunlight to stay green; they fade in the dark."), // lỗi: quên cây cần ánh sáng
        o("s3-pp-needs-de1", "C", "Ra nhiều quả", "Many fruits", "Thiếu ánh sáng, cây không tự tạo đủ chất dinh dưỡng để ra quả.", "Without light, the plant cannot make food to grow fruit.")  // lỗi: nghĩ không cần nắng vẫn ra quả
      ], "Cây xanh cần ánh sáng để sống và phát triển; ở chỗ tối lâu cây sẽ úa vàng.", "Green plants need sunlight to live; in the dark, leaves turn yellow."),
      q("s3-pp-needs-de2", "connect", "s3-pp-needs", "s3-plant-parts", "Trái Đất tự quay tạo ngày sáng. Ban ngày giúp cây điều gì?", "Earth's spin brings daylight. How does daytime help plants?", [
        o("s3-pp-needs-de2", "A", "Giúp cây ngủ thật sâu", "Helps plants sleep", "Ban ngày có ánh sáng Mặt Trời giúp lá cây làm việc tạo chất dinh dưỡng.", "Daytime sunlight helps leaves make food for the plant."), // lỗi: nhầm ban ngày với ban đêm
        o("s3-pp-needs-de2", "B", "Cho cây ánh sáng", "Gives plants light", "Con nối bài giỏi quá! Ban ngày đem ánh sáng Mặt Trời nuôi cây xanh tốt.", "Great connection! Daytime brings sunlight that helps plants grow.", true),
        o("s3-pp-needs-de2", "C", "Làm đất hết nước", "Dries all soil", "Ánh sáng ban ngày rất cần thiết để cây sống, con chỉ cần tưới nước đủ.", "Daylight is vital for plants; just give them enough water.")  // lỗi: chỉ nghĩ mặt làm khô đất
      ], "Trái Đất quay tạo ban ngày nhiều nắng, cung cấp ánh sáng cần thiết cho cây xanh.", "Earth's spin brings sunny daytime, giving plants the light they need."),
      q("s3-pp-care-de1", "find-error", "s3-pp-care", "s3-plant-parts", "Nhìn 3 bạn chăm cây. Bạn nào làm chưa đúng?", "Look at 3 kids caring for plants. Who is doing it wrong?", [
        o("s3-pp-care-de1", "A", "Tưới vừa đủ", "Waters gently", "Bạn An tưới lượng nước vừa đủ là cách chăm cây rất tốt.", "Watering just enough is a great way to care for plants."), // lỗi: nhầm cách làm đúng thành sai
        o("s3-pp-care-de1", "B", "Lau sạch lá", "Wipes leaves", "Lau bụi giúp lá đón ánh sáng tốt hơn, bạn Bi làm đúng rồi.", "Wiping dust helps leaves catch light; Bi is doing great."), // lỗi: tưởng lau lá có hại
        o("s3-pp-care-de1", "C", "Đổ ngập úng", "Floods pot", "Chính xác! Tưới quá nhiều làm đất úng nước, rễ cây dễ bị thối.", "Correct! Too much water floods the soil and rots the roots.", true)
      ], "Chăm cây cần tưới lượng nước vừa đủ ẩm đất, tránh tưới quá nhiều gây úng rễ.", "Give plants just enough water; overwatering floods and harms the roots."),
      q("s3-pp-care-de2", "real-world", "s3-pp-care", "s3-plant-parts", "Chậu hoa ban công hơi khô đất. Con nên tưới lúc nào?", "The balcony flower pot looks dry. When should you water it?", [
        o("s3-pp-care-de2", "A", "Sáng sớm, chiều mát", "Early morning or cool evening", "Giỏi lắm! Sáng sớm hoặc chiều mát trời dịu, cây hút nước tốt nhất.", "Well done! Plants absorb water best in cool morning or evening.", true),
        o("s3-pp-care-de2", "B", "Giữa trưa trời nắng gắt", "Hot sunny noon", "Trưa nắng gắt nước bốc hơi nhanh và dễ làm héo lá cây.", "At hot noon, water evaporates fast and can harm leaves."), // lỗi: tưới trưa nắng dễ hại lá
        o("s3-pp-care-de2", "C", "Không cần tưới nữa", "Never water it", "Đất đã khô nghĩa là cây đang khát, cần tưới nước vừa đủ.", "Dry soil means the plant is thirsty and needs water.")  // lỗi: bỏ mặc cây khô
      ], "Nên tưới cây vào sáng sớm hoặc chiều mát với lượng nước vừa đủ.", "Water plants in early morning or cool evening with just enough water.")
      ],
      games: [
        { id: "s3-pp-parts-game2", type: "order", kind: 'connect', prompt: {"vi":"Xếp 3 bước nước đi từ đất lên nuôi cây nhé!","en":"Put 3 steps of water moving through a plant in order!"}, explain: {"vi":"Nước đi theo thứ tự: Rễ hút nước → Thân dẫn lên → Lá nhận nước.","en":"Water flows in order: Roots absorb → Stem carries → Leaves receive."},
          wrongFeedback: {"vi":"Chưa đúng thứ tự. Con nhìn lại từng hình: việc nào xảy ra trước?","en":"Not in order yet. Look at each picture again: what happens first?"},
          items: [
            card("s3-pp-parts-game2", 1, "Rễ hút nước", "Roots absorb"),
            card("s3-pp-parts-game2", 2, "Thân dẫn lên", "Stem carries"),
            card("s3-pp-parts-game2", 3, "Lá nhận nước", "Leaves receive")] }
      ] },
    { id: 'on-tnxh3-animal-parts', title: {"vi":"Ôn tập · Bộ phận của động vật","en":"Review · Parts of animals"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-animal-parts"],
      levels: [
        { key: "s3-ap-cover", title: {"vi":"Lớp bao phủ cơ thể của các loài động vật","en":"Body coverings of different animals"}, count: 2 },
        { key: "s3-ap-move", title: {"vi":"Cơ quan di chuyển: chân, cánh, vây của động vật","en":"Body parts for moving: legs, wings and fins"}, count: 2 },
        { key: "s3-ap-apply", title: {"vi":"So sánh cây với con vật và thích nghi môi trường","en":"Comparing plants with animals and adaptation"}, count: 2 }],
      questions: [
      q("s3-ap-cover-de1", "explain", "s3-ap-cover", "s3-animal-parts", "Con vật nào có lớp vảy bao phủ cơ thể?", "Which animal has scales covering its body?", [
        o("s3-ap-cover-de1", "A", "Con cá", "Fish", "Quá giỏi! Thân cá có lớp vảy cứng giúp bảo vệ cơ thể dưới nước.", "Great job! Fish have scales that protect their bodies in water.", true),
        o("s3-ap-cover-de1", "B", "Con mèo", "Cat", "Con mèo có lớp lông mao mềm giữ ấm, không có vảy.", "Cats are covered in soft fur, not scales."), // lỗi: nhầm lông mao với vảy
        o("s3-ap-cover-de1", "C", "Con vịt", "Duck", "Con vịt có lớp lông vũ không thấm nước, không phải vảy.", "Ducks have waterproof feathers, not scales.")  // lỗi: nhầm lông vũ với vảy
      ], "Cá có vảy, mèo có lông mao, còn vịt có lông vũ bao phủ cơ thể.", "Fish have scales, cats have fur, and ducks have feathers."),
      q("s3-ap-cover-de2", "find-error", "s3-ap-cover", "s3-animal-parts", "Nhìn con ếch, Bi bảo ếch có lông vũ. Bi sai ở đâu?", "Seeing a smooth wet frog, Bi says frogs have feathers. What is wrong?", [
        o("s3-ap-cover-de2", "A", "Ếch có lông mao", "Frogs have fur", "Ếch không có lông mao như mèo, chó; con nhớ lại lớp ngoài của ếch nhé.", "Frogs do not have fur like cats or dogs; recall what covers a frog's body."), // lỗi: nhầm da trần với lông mao
        o("s3-ap-cover-de2", "B", "Ếch có da trần", "Frogs have bare skin", "Bắt lỗi siêu quá! Ếch có da trần ẩm ướt, còn chim mới có lông vũ.", "Great catch! Frogs have bare moist skin; birds have feathers.", true),
        o("s3-ap-cover-de2", "C", "Bi nói đúng rồi", "Bi is right", "Ếch không có lông vũ như chim; con nhớ lại lớp bao phủ trên mình ếch nhé.", "Frogs do not have feathers like birds; recall what covers a frog's skin.")  // lỗi: nhầm lớp bao phủ của ếch
      ], "Ếch có lớp da trần trơn ẩm, còn các loài chim như gà, vịt mới có lông vũ.", "Frogs have smooth bare skin, while birds have feathers."),
      q("s3-ap-move-de1", "explain", "s3-ap-move", "s3-animal-parts", "Con vật nào di chuyển chủ yếu bằng vây?", "Which animal moves mainly using fins?", [
        o("s3-ap-move-de1", "A", "Con chim", "Bird", "Chim bay bằng cánh và đi bằng chân, không dùng vây.", "Birds fly with wings and walk with legs, not fins."), // lỗi: nhầm cánh với vây
        o("s3-ap-move-de1", "B", "Con chó", "Dog", "Con chó chạy nhảy trên mặt đất bằng bốn chân, không có vây.", "Dogs run on four legs, not with fins."), // lỗi: nhầm chân với vây
        o("s3-ap-move-de1", "C", "Con cá", "Fish", "Chính xác luôn! Cá quạt vây và đuôi để bơi lượn dễ dàng dưới nước.", "Right on! Fish use fins and tails to swim easily in water.", true)
      ], "Cá di chuyển dưới nước nhờ vây; chim bay bằng cánh; chó chạy bằng chân.", "Fish swim using fins, birds fly with wings, and dogs run on legs."),
      q("s3-ap-move-de2", "connect", "s3-ap-move", "s3-animal-parts", "Chim bồ câu có đôi cánh khoẻ. Cánh giúp chim làm gì?", "Pigeons have strong wings. How do wings help them in nature?", [
        o("s3-ap-move-de2", "A", "Bay tìm ăn, tránh thú dữ", "Fly for food and safety", "Tuyệt vời lắm! Đôi cánh giúp chim bay lên cây cao tìm quả và tránh thú dữ.", "Fantastic! Wings help birds reach high food and escape danger.", true),
        o("s3-ap-move-de2", "B", "Đào hang sâu dưới lòng đất", "Dig deep burrows", "Cánh dùng để bay trên không, không dùng để đào hang dưới đất.", "Wings are for flying in the air, not digging underground."), // lỗi: nhầm chức năng của cánh
        o("s3-ap-move-de2", "C", "Bơi lặn dưới đáy biển", "Dive deep underwater", "Chim bồ câu dùng cánh để bay trên trời, không bơi lặn dưới đáy biển.", "Pigeons use wings to fly in the sky, not dive underwater.")  // lỗi: nhầm cánh chim bồ câu với vây cá
      ], "Đôi cánh giúp chim bay lượn tìm thức ăn, làm tổ trên cao và tránh kẻ thù.", "Wings let birds fly to find food, nest high, and escape predators."),
      q("s3-ap-apply-de1", "connect", "s3-ap-apply", "s3-animal-parts", "Con vật nào có bộ lông dày hợp sống ở đới lạnh tuyết trắng?", "Which animal has thick fur suited for the snowy cold zone?", [
        o("s3-ap-apply-de1", "A", "Con cá vàng", "Goldfish", "Cá vàng sống trong nước ấm, không có lông dày chịu lạnh trên băng.", "Goldfish live in water and have no fur for icy snow."), // lỗi: cá vàng không sống trên băng tuyết
        o("s3-ap-apply-de1", "B", "Gấu Bắc Cực", "Polar bear", "Nối bài đỉnh quá! Gấu Bắc Cực có bộ lông trắng rất dày giúp giữ ấm ở đới lạnh.", "Brilliant link! Polar bears have thick white fur to stay warm in cold zones.", true),
        o("s3-ap-apply-de1", "C", "Con thằn lằn", "Lizard", "Thằn lằn không có lông dày nên thích nơi nắng ấm, không sống giữa băng tuyết.", "Lizards lack thick fur and prefer warm sunny places, not snow.")  // lỗi: thằn lằn ưa nắng ấm
      ], "Gấu Bắc Cực có bộ lông dày và lớp mỡ giữ ấm, rất hợp với đới lạnh.", "Polar bears have thick fur that keeps them warm in the cold zone."),
      q("s3-ap-apply-de2", "find-error", "s3-ap-apply", "s3-animal-parts", "Nhìn cây cam và thỏ, Hà bảo cây tự chạy. Hà sai đâu?", "Looking at an orange tree and a rabbit, Ha says trees can run. What is wrong?", [
        o("s3-ap-apply-de2", "A", "Chú thỏ đứng yên một chỗ", "Rabbits stay still", "Thỏ là động vật có chân nên chạy nhảy được, còn cây đứng yên một chỗ.", "Rabbits have legs to hop around, while trees stay in one spot."), // lỗi: đảo ngược cây và con vật
        o("s3-ap-apply-de2", "B", "Cây chạy vào ban đêm", "Trees run at night", "Rễ cây bám chặt vào đất nên cây không tự di chuyển cả ngày lẫn đêm.", "Roots anchor trees in soil, so they never move day or night."), // lỗi: tưởng tượng sai thực tế
        o("s3-ap-apply-de2", "C", "Cây bám đất, đứng yên", "Trees stay rooted in soil", "Chuẩn xác! Điểm khác lớn là động vật tự di chuyển được, còn cây bám rễ cố định.", "Exactly! Animals can move around, while plants stay rooted in place.", true)
      ], "Động vật tự di chuyển tìm thức ăn, còn thực vật bám rễ cố định trong đất.", "Animals move to find food, while plants stay rooted in the ground.")
      ],
      games: [
        { id: "s3-ap-cover-game1", type: "classify", kind: 'connect', prompt: {"vi":"Kéo 6 con vật vào đúng nhóm lớp bao phủ cơ thể nhé!","en":"Sort 6 animals by their body covering!"}, explain: {"vi":"Gà, vịt có lông vũ; cá, rắn có vảy; mèo, chó có lông mao.","en":"Ducks and chickens have feathers; fish and snakes have scales; cats and dogs have fur."},
          buckets: [{ id: 'b1', label: {"vi":"Lông vũ","en":"Feathers"} }, { id: 'b2', label: {"vi":"Vảy","en":"Scales"} }, { id: 'b3', label: {"vi":"Lông mao","en":"Fur"} }],
          items: [
            card("s3-ap-cover-game1", 1, "Con vịt", "Duck", { bucket: 'b1', feedback: {"vi":"Đúng rồi! Vịt có lớp lông vũ không thấm nước.","en":"Right! Ducks have waterproof feathers."} }),
            card("s3-ap-cover-game1", 2, "Con gà", "Chicken", { bucket: 'b1', feedback: {"vi":"Chuẩn luôn! Thân gà phủ lớp lông vũ mềm.","en":"Spot on! Chickens are covered in feathers."} }),
            card("s3-ap-cover-game1", 3, "Con cá", "Fish", { bucket: 'b2', feedback: {"vi":"Mắt tinh quá! Cá có lớp vảy bảo vệ thân.","en":"Sharp eyes! Fish have protective scales."} }),
            card("s3-ap-cover-game1", 4, "Con rắn", "Snake", { bucket: 'b2', feedback: {"vi":"Hay quá! Da rắn có lớp vảy bóng.","en":"Awesome! Snakes are covered in scales."} }),
            card("s3-ap-cover-game1", 5, "Con mèo", "Cat", { bucket: 'b3', feedback: {"vi":"Giỏi lắm! Mèo có bộ lông mao mềm mượt.","en":"Well done! Cats have soft fur."} }),
            card("s3-ap-cover-game1", 6, "Con chó", "Dog", { bucket: 'b3', feedback: {"vi":"Tuyệt vời! Chó có lớp lông mao giữ ấm.","en":"Great job! Dogs have warm fur."} })] }
      ] },
    { id: 'on-tnxh3-use-wisely', title: {"vi":"Ôn tập · Sử dụng hợp lí thực vật và động vật","en":"Review · Using plants and animals wisely"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-use-wisely"],
      levels: [
        { key: "s3-uw-use", title: {"vi":"Nhận ra đồ dùng, thức ăn lấy từ thực vật và động vật","en":"Spotting things and food that come from plants and animals"}, count: 2 },
        { key: "s3-uw-save", title: {"vi":"Tìm chỗ sai khi dùng phí hay săn bắt bừa bãi","en":"Finding wasteful use and careless hunting"}, count: 2 },
        { key: "s3-uw-apply", title: {"vi":"Dùng tiết kiệm giấy, thức ăn, không mua chim hoang dã","en":"Saving paper and food, not buying wild birds"}, count: 2 }],
      questions: [
      q("s3-uw-use-de1", "explain", "s3-uw-use", "s3-use-wisely", "Nhìn ba món trên bàn ăn. Món nào lấy từ động vật?", "Look at the three items on the table. Which one comes from animals?", [
        o("s3-uw-use-de1", "A", "Trứng gà", "Hen egg", "Chính xác luôn! Trứng lấy từ gà, vịt nên là thức ăn có nguồn gốc động vật.", "Spot on! Eggs come from hens or ducks, so they are animal food.", true),
        o("s3-uw-use-de1", "B", "Cơm trắng", "White rice", "Cơm nấu từ gạo của cây lúa, nên cơm có nguồn gốc từ thực vật.", "Rice comes from rice plants, so it is a plant food."), // lỗi: nhầm thực vật với động vật
        o("s3-uw-use-de1", "C", "Rau xanh", "Green veggies", "Rau xanh là lá và thân cây, thuộc nhóm thực vật con nhé.", "Green vegetables come from plants, not from animals.")  // lỗi: nhầm thực vật với động vật
      ], "Trứng lấy từ động vật; còn gạo, rau xanh và bàn gỗ lấy từ thực vật.", "Eggs come from animals, while rice, greens, and wooden tables come from plants."),
      q("s3-uw-use-de2", "connect", "s3-uw-use", "s3-use-wisely", "Quyển vở viết hằng ngày của con làm từ nguồn tự nhiên nào?", "Which natural source is used to make your daily notebook?", [
        o("s3-uw-use-de2", "A", "Sỏi đá ngoài suối", "Stream pebbles", "Sỏi đá rất cứng, không làm được giấy; con nhớ lại giấy vở làm từ nguồn nào nhé.", "Pebbles are too hard to make paper; recall which natural source notebook paper comes from."), // lỗi: nhầm nguyên liệu làm giấy
        o("s3-uw-use-de2", "B", "Gỗ từ cây xanh", "Wood from trees", "Chuẩn bài! Giấy vở làm từ bột gỗ thực vật, nên tiết kiệm giấy là bảo vệ cây xanh.", "Right on! Notebook paper comes from tree wood, so saving paper saves trees.", true),
        o("s3-uw-use-de2", "C", "Vỏ ốc ngoài biển", "Ocean seashells", "Vỏ ốc cứng không làm giấy vở được đâu; con tìm nguồn gốc thực vật dùng để làm giấy nhé.", "Hard seashells cannot make paper; find the plant source used to make notebooks.")  // lỗi: nhầm nguồn gốc giấy
      ], "Giấy vở được sản xuất từ gỗ của thực vật, vì vậy con cần dùng giấy tiết kiệm.", "Paper is made from plant wood, so we should use notebooks carefully."),
      q("s3-uw-save-de1", "find-error", "s3-uw-save", "s3-use-wisely", "Bạn nhỏ xé vở trắng gấp máy bay vứt bừa. Sai ở đâu?", "A kid tears blank notebook pages for paper planes and litters. Why wrong?", [
        o("s3-uw-save-de1", "A", "Máy bay giấy không bay", "Paper planes cannot fly well", "Máy bay giấy vẫn bay được; con xem xé vở còn trắng thì mất đi thứ gì.", "Paper planes can fly; the problem here is the waste of tearing blank notebook pages."), // lỗi: chưa thấy tác hại lãng phí
        o("s3-uw-save-de1", "B", "Vở trắng không thể gấp được", "Blank pages cannot be folded", "Giấy gấp được nhưng xé vở mới là rất lãng phí tài nguyên cây xanh.", "Paper folds easily, yet tearing clean pages wastes tree resources."), // lỗi: nhận xét sai vấn đề
        o("s3-uw-save-de1", "C", "Lãng phí giấy làm từ cây", "Wastes paper from trees", "Con nhận xét rất đúng! Xé vở trắng gây lãng phí giấy và phải chặt thêm nhiều cây.", "Well spotted! Tearing blank pages wastes paper and harms more trees.", true)
      ], "Giấy làm từ gỗ cây; xé vở trắng bừa bãi là lãng phí và hại thiên nhiên.", "Paper comes from trees; tearing blank pages wastes resources and harms nature."),
      q("s3-uw-save-de2", "find-error", "s3-uw-save", "s3-use-wisely", "Thấy người bẫy chim rừng quý, Tú bảo cứ bắt. Tú sai đâu?", "Seeing trappers catch rare forest birds, Tu says it is fine. Why wrong?", [
        o("s3-uw-save-de2", "A", "Làm chim quý cạn kiệt", "Rare birds may vanish", "Rất nhân ái và đúng! Săn bắt bừa bãi khiến chim rừng quý ngày càng ít rồi biến mất.", "Kind and right! Hunting rare birds makes their numbers drop until they vanish.", true),
        o("s3-uw-save-de2", "B", "Chim rừng không biết bay", "Forest birds cannot fly well", "Chim rừng bay rất giỏi, ta cần bảo vệ để chúng sống tự do trong rừng.", "Forest birds fly well; we must protect them so they stay wild."), // lỗi: sai đặc điểm động vật
        o("s3-uw-save-de2", "C", "Rừng sẽ biến mất ngay", "The forest vanishes at once", "Rừng không biến mất ngay; con nghĩ xem bẫy mãi thì đàn chim quý sẽ thế nào.", "The forest will not vanish instantly; check the direct harm hunting causes to rare birds.")  // lỗi: nói quá sự thật
      ], "Săn bắt bừa bãi làm động vật hoang dã cạn kiệt, mất cân bằng thiên nhiên.", "Careless hunting depletes wild animals and upsets the balance of nature."),
      q("s3-uw-apply-de1", "real-world", "s3-uw-apply", "s3-use-wisely", "Mâm cơm nhà có nhiều món ngon. Con chọn cách lấy đồ ăn nào?", "The dinner table has many tasty dishes. How should you serve food?", [
        o("s3-uw-apply-de1", "A", "Xới đầy bỏ thừa", "Take lots and leave", "Lấy nhiều rồi bỏ thừa rất phí công sức người trồng trọt và chăn nuôi.", "Taking too much and leaving leftovers wastes hard work and food."), // lỗi: gây lãng phí thức ăn
        o("s3-uw-apply-de1", "B", "Lấy vừa đủ ăn", "Take just enough", "Ngoan quá đi! Lấy vừa đủ ăn hết giúp tránh lãng phí và trân trọng đồ ăn.", "So good! Taking just enough to finish avoids waste and respects food.", true),
        o("s3-uw-apply-de1", "C", "Chỉ ăn thịt thôi", "Only meat, skip greens", "Con nên ăn cân đối cả rau và thức ăn, lấy lượng vừa sức để ăn hết.", "Eat a balanced meal with greens too, taking only what you can finish.")  // lỗi: ăn lệch chất, bỏ phí rau
      ], "Lấy thức ăn vừa đủ để ăn hết là cách tiết kiệm và trân trọng sản phẩm tự nhiên.", "Taking just enough food to finish saves resources and avoids food waste."),
      q("s3-uw-apply-de2", "what-if", "s3-uw-apply", "s3-use-wisely", "Cuối năm học, vở con còn thừa 20 trang trắng. Con nên làm gì?", "At year end, your notebook has 20 blank pages left. What should you do?", [
        o("s3-uw-apply-de2", "A", "Vứt vào thùng rác", "Throw it straight into rubbish", "Đừng vứt phí thế con! 20 trang vở còn trắng tinh vẫn tận dụng để viết tiếp rất tốt.", "Do not throw them away! Those 20 blank pages can still be reused usefully."), // lỗi: lãng phí giấy còn dùng được
        o("s3-uw-apply-de2", "B", "Xé vụn rải khắp phòng", "Tear bits around the room", "Xé vụn vừa phí giấy vừa bày rác, con hãy giữ lại dùng tiếp nhé.", "Tearing pages wastes paper and makes a mess; save them instead."), // lỗi: lãng phí và xả rác
        o("s3-uw-apply-de2", "C", "Giữ lại làm giấy nháp", "Keep as scratch paper", "Thật tiết kiệm! Tận dụng trang trắng làm giấy nháp giúp giảm chặt cây làm giấy mới.", "Very thrifty! Using blank pages for scratch work helps save more trees.", true)
      ], "Giữ lại trang vở trắng để làm giấy nháp giúp tiết kiệm giấy và bảo vệ cây xanh.", "Keeping blank pages for scratch work saves paper and helps protect trees.")
      ],
      games: [
        { id: "s3-uw-use-game1", type: "classify", kind: 'connect', prompt: {"vi":"Xếp đồ ăn và đồ dùng theo nguồn thực vật hay động vật.","en":"Sort foods and items by plant or animal source."}, explain: {"vi":"Con người dùng nhiều thức ăn, đồ dùng từ cả thực vật và động vật nên cần tiết kiệm.","en":"People use foods and items from both plants and animals, so we should save them."},
          buckets: [{ id: 'b1', label: {"vi":"Từ thực vật","en":"From plants"} }, { id: 'b2', label: {"vi":"Từ động vật","en":"From animals"} }],
          items: [
            card("s3-uw-use-game1", 1, "Quyển vở giấy", "Paper notebook", { bucket: 'b1', feedback: {"vi":"Đúng rồi! Giấy vở làm từ bột gỗ của cây xanh, thuộc nguồn thực vật.","en":"Right! Notebook paper comes from tree wood, a plant source."} }),
            card("s3-uw-use-game1", 2, "Trứng gà luộc", "Boiled egg", { bucket: 'b2', feedback: {"vi":"Chính xác! Trứng lấy từ gà, vịt nên là thức ăn từ động vật.","en":"Correct! Eggs come from hens or ducks, an animal source."} }),
            card("s3-uw-use-game1", 3, "Đĩa rau cải xanh", "Green vegetables", { bucket: 'b1', feedback: {"vi":"Chuẩn bài! Rau xanh là thân và lá cây, lấy trực tiếp từ thực vật.","en":"Spot on! Leafy greens come directly from plants."} }),
            card("s3-uw-use-game1", 4, "Hộp sữa bò tươi", "Fresh cow milk", { bucket: 'b2', feedback: {"vi":"Quá giỏi! Sữa tươi lấy từ bò sữa nên có nguồn gốc từ động vật.","en":"Great job! Fresh milk comes from dairy cows, an animal source."} })] }
      ] },
    { id: 'on-tnxh3-digestion', title: {"vi":"Ôn tập · Cơ quan tiêu hoá","en":"Review · The digestive system"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-digestion"],
      levels: [
        { key: "s3-dg-path", title: {"vi":"Đường đi của thức ăn và các cơ quan tiêu hoá","en":"Food pathway and digestive organs"}, count: 2 },
        { key: "s3-dg-care", title: {"vi":"Vai trò nhai kĩ, nước và nghỉ ngơi sau khi ăn","en":"Chewing well, water and resting after meals"}, count: 2 },
        { key: "s3-dg-habit", title: {"vi":"Chọn thói quen ăn uống lành mạnh bảo vệ tiêu hoá","en":"Choosing healthy eating habits for digestion"}, count: 2 }],
      questions: [
      q("s3-dg-path-de1", "explain", "s3-dg-path", "s3-digestion", "Nhìn sơ đồ tiêu hoá. Cơ quan nào nhai nhỏ thức ăn đầu tiên?", "Look at the digestion diagram. Which part chews food first?", [
        o("s3-dg-path-de1", "A", "Miệng (số 1)", "Mouth (number 1)", "Đúng rồi con ơi! Răng và lưỡi ở miệng nhai nhỏ thức ăn trước khi nuốt xuống.", "Yes! Teeth and tongue in the mouth chew food before you swallow.", true),
        o("s3-dg-path-de1", "B", "Dạ dày (số 2)", "Stomach (number 2)", "Dạ dày nằm ở bụng, nhận thức ăn đã được nhai nhỏ trước đó; con xem chặng đầu tiên nhé.", "The stomach is in the tummy and gets food already chewed; check the very first stage."), // lỗi: nhầm bước đầu tiên với dạ dày
        o("s3-dg-path-de1", "C", "Ruột (số 3)", "Intestines (number 3)", "Ruột nằm sau dạ dày để hấp thụ chất dinh dưỡng, không nhai thức ăn.", "Intestines come after the stomach to absorb nutrients, not chew food.")  // lỗi: nhầm bộ phận phía sau
      ], "Thức ăn đi vào miệng đầu tiên để răng nhai nhỏ rồi mới xuống thực quản, dạ dày, ruột.", "Food enters the mouth first to be chewed, then goes to the stomach and intestines."),
      q("s3-dg-path-de2", "find-error", "s3-dg-path", "s3-digestion", "Nuốt cơm xong, Tú bảo cơm chạy vào tim. Tú sai ở đâu?", "When swallowing rice, Tu says food goes straight to the heart. What is wrong?", [
        o("s3-dg-path-de2", "A", "Cơm chạy vào buồng phổi", "Rice goes to lungs", "Phổi là nơi hít thở không khí, không chứa thức ăn; con xem đường đi của cơm trên hình nhé.", "The lungs are for breathing air, not holding food; trace where the rice goes in the picture."), // lỗi: nhầm đường thở với đường ăn
        o("s3-dg-path-de2", "B", "Cơm xuống dạ dày", "Food goes to the stomach", "Con giỏi ghê! Thức ăn đi theo ống tiêu hoá xuống dạ dày, còn tim bơm máu.", "Great job! Food goes to the stomach; the heart only pumps blood.", true),
        o("s3-dg-path-de2", "C", "Tú nói đúng rồi", "Tu is right", "Tim thuộc cơ quan tuần hoàn bơm máu, không chứa thức ăn con ăn vào.", "The heart pumps blood and never holds the food you eat.")  // lỗi: nhầm cơ quan tuần hoàn với tiêu hoá
      ], "Thức ăn đi từ miệng qua thực quản xuống dạ dày và ruột, không đi vào tim.", "Food moves from mouth through the food pipe to the stomach, never the heart."),
      q("s3-dg-care-de1", "real-world", "s3-dg-care", "s3-digestion", "Ăn trưa xong, bạn nào chăm sóc tiêu hoá đúng cách?", "After lunch, which child cares for digestion properly?", [
        o("s3-dg-care-de1", "A", "Chạy nhảy ngay", "Runs right away", "Chạy nhảy ngay sau ăn dễ gây đau bụng, khó tiêu hoá thức ăn.", "Running right after eating can cause a stomachache."), // lỗi: vận động mạnh ngay sau khi ăn
        o("s3-dg-care-de1", "B", "Nuốt vội không nhai", "Swallows fast", "Nuốt vội làm dạ dày phải làm việc vất vả hơn; cần ăn chậm, nhai kĩ.", "Swallowing fast makes the stomach work harder; chew well instead."), // lỗi: không nhai kĩ làm dạ dày mệt
        o("s3-dg-care-de1", "C", "Nghỉ nhẹ nhàng", "Rests calmly", "Rất đáng khen! Nghỉ ngơi nhẹ nhàng sau bữa ăn giúp dạ dày tiêu hoá êm ái.", "Well done! Resting calmly after meals helps your stomach digest smoothly.", true)
      ], "Sau khi ăn no, con nên nghỉ ngơi nhẹ nhàng để cơ quan tiêu hoá làm việc tốt.", "Resting calmly after eating helps the digestive system work well."),
      q("s3-dg-care-de2", "what-if", "s3-dg-care", "s3-digestion", "Vừa ăn no xong mà chạy nhảy mạnh ngay, bụng con dễ ra sao?", "If you run hard right after a big meal, how might your tummy feel?", [
        o("s3-dg-care-de2", "A", "Đau bụng, khó tiêu", "Tummy ache", "Con hiểu bài lắm! Chạy ngay sau ăn khiến dạ dày bị xóc, dễ đau bụng và khó tiêu.", "You got it! Running on a full stomach can cause cramps and upset digestion.", true),
        o("s3-dg-care-de2", "B", "Khoẻ hơn ngay lập tức", "Stronger right away", "Vận động tốt cho sức khoẻ nhưng cần nghỉ một lúc sau bữa ăn đã con nhé.", "Exercise is great, just wait and rest a bit after eating first."), // lỗi: tưởng chạy ngay sau ăn tốt
        o("s3-dg-care-de2", "C", "Cao thêm ngay 5 cm", "Grows 5 cm", "Chạy ngay lúc bụng no không giúp cao nhanh mà dễ gây đau xóc bụng.", "Running full does not make you taller; it can hurt your tummy.")  // lỗi: suy luận vui không đúng
      ], "Cần nghỉ ngơi nhẹ sau khi ăn; chạy nhảy mạnh ngay dễ gây đau bụng và khó tiêu.", "Rest lightly after eating; running right away can cause a stomachache."),
      q("s3-dg-habit-de1", "real-world", "s3-dg-habit", "s3-digestion", "Bữa ăn nào sạch sẽ và tốt cho tiêu hoá của con?", "Which meal is clean and good for digestion?", [
        o("s3-dg-habit-de1", "A", "Thức ăn ruồi đậu", "Food with flies", "Thức ăn có ruồi đậu dễ mang vi khuẩn gây đau bụng, không nên ăn.", "Flies carry germs onto uncovered food, which can upset your tummy."), // lỗi: ăn đồ mất vệ sinh
        o("s3-dg-habit-de1", "B", "Cơm rau sạch", "Cooked meal", "Quá chuẩn! Ăn chín, uống sôi và đủ rau giúp bụng khoẻ mạnh mỗi ngày.", "Awesome choice! Clean, cooked food with greens keeps your tummy healthy.", true),
        o("s3-dg-habit-de1", "C", "Chỉ ăn bánh kẹo", "Only candy", "Ăn toàn bánh kẹo làm thiếu chất dinh dưỡng và dễ sâu răng, khó tiêu.", "Eating only candy lacks nutrients and harms teeth and digestion.")  // lỗi: ăn toàn đồ ngọt thiếu chất
      ], "Ăn chín, uống sôi, đủ nhóm chất và giữ vệ sinh giúp cơ quan tiêu hoá khoẻ mạnh.", "Clean, cooked, balanced meals keep the digestive system strong."),
      q("s3-dg-habit-de2", "connect", "s3-dg-habit", "s3-digestion", "Ăn thêm rau xanh và trái cây giúp bụng con thế nào?", "How do greens and fruits from plants help your digestion?", [
        o("s3-dg-habit-de2", "A", "Làm bụng con khó tiêu hơn", "Harder to digest", "Rau xanh và trái cây nhiều chất xơ giúp tiêu hoá dễ dàng hơn nhiều.", "Greens and fruits have fibre that actually makes digestion easier."), // lỗi: hiểu ngược tác dụng rau quả
        o("s3-dg-habit-de2", "B", "Làm con buồn ngủ ngay", "Makes you sleepy", "Rau quả tươi giàu vitamin và chất xơ không làm con buồn ngủ; con xem lợi ích với bụng nhé.", "Fresh fruit and vegetables are rich in vitamins and fibre, not sleepy; check how they help your tummy."), // lỗi: không liên quan tiêu hoá
        o("s3-dg-habit-de2", "C", "Bụng tiêu hoá tốt", "Smooth digestion", "Con ăn ngoan quá! Rau quả từ thực vật cung cấp chất xơ giúp bụng tiêu hoá rất tốt.", "Great habit! Plant fibre from veggies and fruit keeps digestion smooth.", true)
      ], "Thực vật cho ta rau xanh và quả chín giàu chất xơ, rất tốt cho tiêu hoá.", "Plants give fibre-rich greens and fruits that support healthy digestion.")
      ],
      games: [
        { id: "s3-dg-habit-game1", type: "classify", kind: 'connect', prompt: {"vi":"Kéo 4 thói quen vào nhóm Tốt cho tiêu hoá và Chưa tốt nhé!","en":"Sort 4 habits into Good for digestion and Not good!"}, explain: {"vi":"Nhai kĩ và uống đủ nước rất tốt; chạy ngay sau ăn và ăn đồ bẩn hại tiêu hoá.","en":"Chewing well and drinking water help digestion; running full and dirty food harm it."},
          buckets: [{ id: 'b1', label: {"vi":"Tốt cho tiêu hoá","en":"Good"} }, { id: 'b2', label: {"vi":"Chưa tốt","en":"Not good"} }],
          items: [
            card("s3-dg-habit-game1", 1, "Nhai thật kĩ", "Chew well", { bucket: 'b1', feedback: {"vi":"Rất ngoan! Nhai kĩ giúp dạ dày tiêu hoá nhẹ nhàng.","en":"Good job! Chewing well helps your stomach."} }),
            card("s3-dg-habit-game1", 2, "Uống đủ nước", "Drink water", { bucket: 'b1', feedback: {"vi":"Chuẩn luôn! Uống đủ nước giúp tiêu hoá trơn tru.","en":"Great! Drinking water keeps digestion smooth."} }),
            card("s3-dg-habit-game1", 3, "Chạy ngay sau ăn", "Run after eating", { bucket: 'b2', feedback: {"vi":"Nhớ nhé! Chạy ngay sau ăn dễ làm đau bụng.","en":"Remember! Running right after eating hurts your tummy."} }),
            card("s3-dg-habit-game1", 4, "Ăn đồ ruồi đậu", "Unclean food", { bucket: 'b2', feedback: {"vi":"Đúng rồi! Đồ ăn mất vệ sinh dễ gây đau bụng.","en":"Right! Unclean food can cause a stomachache."} })] },
        { id: "s3-dg-path-game2", type: "order", kind: 'connect', prompt: {"vi":"Xếp 4 cơ quan theo đúng đường đi của thức ăn nhé!","en":"Put 4 organs in the right order of food's path!"}, explain: {"vi":"Thức ăn đi từ Miệng → Thực quản → Dạ dày → Ruột.","en":"Food travels Mouth → Food pipe → Stomach → Intestines."},
          wrongFeedback: {"vi":"Chưa đúng thứ tự. Con nhìn lại từng hình: việc nào xảy ra trước?","en":"Not in order yet. Look at each picture again: what happens first?"},
          items: [
            card("s3-dg-path-game2", 1, "Miệng", "Mouth"),
            card("s3-dg-path-game2", 2, "Thực quản", "Food pipe"),
            card("s3-dg-path-game2", 3, "Dạ dày", "Stomach"),
            card("s3-dg-path-game2", 4, "Ruột", "Intestines")] }
      ] },
    { id: 'on-tnxh3-circulation', title: {"vi":"Ôn tập · Cơ quan tuần hoàn","en":"Review · The circulatory system"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng.","en":"Look at the pictures and pick the right answer."},
      reviews: ["s3-circulation"],
      levels: [
        { key: "s3-cr-flow", title: {"vi":"Vai trò của tim, mạch máu và vòng tuần hoàn","en":"Role of the heart, blood vessels and circulation"}, count: 2 },
        { key: "s3-cr-pulse", title: {"vi":"Đo nhịp mạch lúc nghỉ, sau vận động và bảo vệ tim","en":"Counting pulse at rest, after exercise and heart care"}, count: 2 }],
      questions: [
      q("s3-cr-flow-de1", "explain", "s3-cr-flow", "s3-circulation", "Nhìn sơ đồ. Bộ phận nào co bóp đẩy máu đi khắp người?", "Look at the circulation diagram. Which organ pumps blood around the body?", [
        o("s3-cr-flow-de1", "A", "Quả tim", "The heart", "Đúng rồi, con nhớ bài tim rồi đấy! Tim co bóp đều đặn đẩy máu đi khắp cơ thể.", "Right on! The heart pumps steadily to move blood through the whole body.", true),
        o("s3-cr-flow-de1", "B", "Dạ dày", "The stomach", "Dạ dày giúp tiêu hoá thức ăn, không phải bộ phận co bóp đẩy máu.", "The stomach digests food; it is not the organ that pumps blood."), // lỗi: nhầm cơ quan tiêu hoá với tuần hoàn
        o("s3-cr-flow-de1", "C", "Đôi bàn tay", "The hand", "Máu chảy qua mạch máu tới bàn tay nhờ một bộ phận ở lồng ngực bơm đi.", "Blood reaches the hands through vessels pumped by an organ in the chest.")  // lỗi: nhầm nơi máu chảy tới với tim
      ], "Tim co bóp liên tục đẩy máu đi qua các mạch máu tới khắp cơ thể.", "The heart pumps continuously, sending blood through blood vessels everywhere."),
      q("s3-cr-flow-de2", "connect", "s3-cr-flow", "s3-circulation", "Ruột hút xong chất dinh dưỡng. Thứ nào chở chất đi nuôi người?", "After intestines absorb nutrients, what carries them to feed the body?", [
        o("s3-cr-flow-de2", "A", "Làn da ngoài", "The skin", "Da bao bọc bảo vệ bên ngoài cơ thể, không chở chất dinh dưỡng đi nuôi các bộ phận.", "Skin covers and protects the outside of the body; it does not carry nutrients."), // lỗi: nhầm lớp bảo vệ ngoài với vận chuyển
        o("s3-cr-flow-de2", "B", "Dòng máu", "Blood in vessels", "Nối hai bài tuyệt lắm! Máu nhận chất dinh dưỡng từ tiêu hoá rồi chở đi nuôi khắp cơ thể.", "Awesome link! Blood picks up nutrients from digestion and feeds every body part.", true),
        o("s3-cr-flow-de2", "C", "Mái tóc", "The hair", "Mái tóc không vận chuyển chất dinh dưỡng; con nhớ lại thứ chảy trong mạch máu nhé.", "Hair does not transport nutrients; recall what flows inside blood vessels.")  // lỗi: chọn bộ phận không vận chuyển máu
      ], "Cơ quan tiêu hoá và tuần hoàn phối hợp: máu chở chất dinh dưỡng đi nuôi mọi bộ phận.", "Digestion and circulation team up as blood carries nutrients throughout the body."),
      q("s3-cr-pulse-de1", "what-if", "s3-cr-pulse", "s3-circulation", "Nghỉ mạch đập 85 lần/phút. Chạy một vòng sân xong, mạch sao?", "At rest your pulse is 85 beats per minute. After running a lap, how does it change?", [
        o("s3-cr-pulse-de1", "A", "Chậm lại dưới 50 lần", "Slows under 50", "Khi chạy cơ thể cần nhiều máu và khí hơn nên tim đập nhanh lên, không chậm lại.", "Running makes your body need more blood, so your heart beats faster, not slower."), // lỗi: hiểu ngược nhịp tim khi vận động
        o("s3-cr-pulse-de1", "B", "Ngừng đập một lúc", "Stops beating", "Tim không bao giờ ngừng đập; sau khi chạy tim đập nhanh và mạnh hơn trước.", "Your heart never stops; after running, it beats faster and stronger."), // lỗi: hiểu sai về hoạt động của tim
        o("s3-cr-pulse-de1", "C", "Đập nhanh hơn 85 lần", "Beats faster than 85", "Giỏi quá đi! Khi vận động, tim đập nhanh hơn để bơm thêm máu nuôi cơ bắp.", "Way to go! During exercise, the heart beats faster to pump extra blood to muscles.", true)
      ], "Khi chạy nhảy, cơ thể cần nhiều năng lượng nên tim đập nhanh hơn lúc ngồi nghỉ.", "Running makes the body work harder, so the heart beats faster than at rest."),
      q("s3-cr-pulse-de2", "connect", "s3-cr-pulse", "s3-circulation", "Tập thể dục và ăn đủ rau quả giúp tim con thế nào?", "How do regular exercise and healthy greens help your heart?", [
        o("s3-cr-pulse-de2", "A", "Tim khoẻ, máu chạy tốt", "Strong heart, smooth blood flow", "Chuẩn không cần chỉnh! Vận động vừa sức và ăn lành mạnh giúp trái tim bền bỉ, khoẻ mạnh.", "Spot on! Regular exercise and healthy food keep your heart strong and steady.", true),
        o("s3-cr-pulse-de2", "B", "Tim mệt yếu dần đi", "Heart grows weak", "Vận động vừa sức hằng ngày giúp cơ tim dẻo dai và khoẻ mạnh hơn nhiều.", "Moderate daily exercise actually trains the heart to become stronger."), // lỗi: tưởng vận động vừa sức làm hại tim
        o("s3-cr-pulse-de2", "C", "Chẳng ảnh hưởng gì tới tim", "No effect on heart", "Thể dục và ăn uống khoa học tác động rất tốt, giúp giữ tim mạch luôn khoẻ mạnh.", "Exercise and balanced food directly keep your heart and blood vessels healthy.")  // lỗi: chưa thấy lợi ích của lối sống lành mạnh
      ], "Tập thể dục đều đặn, ăn đủ chất và nghỉ ngơi hợp lí giúp bảo vệ tim mạch khoẻ mạnh.", "Regular exercise, healthy meals, and good rest keep the heart strong.")
      ],
      games: [] },
    { id: 'on-tnxh3-nervous', title: {"vi":"Ôn tập · Cơ quan thần kinh","en":"Review · The nervous system"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-nervous"],
      levels: [
        { key: "s3-nv-parts", title: {"vi":"Não, tuỷ sống, dây thần kinh và đường đi của tin","en":"Brain, spinal cord, nerves and how messages travel"}, count: 2 },
        { key: "s3-nv-protect", title: {"vi":"Bảo vệ não: ngủ đủ, đội mũ bảo hiểm, phản xạ an toàn","en":"Protecting the brain: sleep, helmets and safe reflexes"}, count: 2 },
        { key: "s3-nv-apply", title: {"vi":"Giữ an toàn cho cơ quan thần kinh mỗi ngày","en":"Keeping the nervous system safe every day"}, count: 2 }],
      questions: [
      q("s3-nv-parts-de1", "explain", "s3-nv-parts", "s3-nervous", "Nhìn sơ đồ thần kinh. Bộ phận số 1 trong hộp sọ là gì?", "Look at the nervous system diagram. What is part 1 inside the skull?", [
        o("s3-nv-parts-de1", "A", "Bộ não", "The brain", "Chuẩn rồi con ơi! Não nằm trong hộp sọ, điều khiển mọi suy nghĩ và hoạt động.", "Right on! The brain sits inside the skull and controls thinking and actions.", true),
        o("s3-nv-parts-de1", "B", "Trái tim", "The heart", "Tim nằm trong lồng ngực để bơm máu, không nằm trong hộp sọ con nhé.", "The heart sits in the chest to pump blood, not inside the skull."), // lỗi: nhầm cơ quan tuần hoàn với thần kinh
        o("s3-nv-parts-de1", "C", "Dạ dày", "The stomach", "Dạ dày nằm ở bụng, không nằm trong hộp sọ; con xem lại bộ phận số 1 nhé.", "The stomach is in the tummy for digestion, not inside the skull; check part number 1 again.")  // lỗi: nhầm cơ quan tiêu hoá với thần kinh
      ], "Cơ quan thần kinh gồm não trong hộp sọ, tuỷ sống ở lưng và các dây thần kinh.", "The nervous system includes the brain, spinal cord, and nerves across the body."),
      q("s3-nv-parts-de2", "connect", "s3-nv-parts", "s3-nervous", "Chạm gai, tay rụt ngay. Nam bảo không cần dây thần kinh. Sai đâu?", "Touching a thorn pulls a hand back fast. Nam says nerves are not needed. Why wrong?", [
        o("s3-nv-parts-de2", "A", "Gai hoa hồng mềm không đau", "Rose thorns feel very soft", "Gai hoa hồng nhọn, chạm vào thì đau; con nhớ lại bộ phận nào truyền tín hiệu đau nhé.", "Rose thorns are sharp and hurt; recall which part carries pain signals very quickly."), // lỗi: nhận định sai thực tế
        o("s3-nv-parts-de2", "B", "Dây thần kinh truyền tin", "Nerves carry the signals", "Giỏi lắm luôn! Dây thần kinh truyền tin đau lên não, tuỷ sống để ra lệnh rụt tay.", "Awesome! Nerves carry pain signals to the brain and spine to pull away.", true),
        o("s3-nv-parts-de2", "C", "Bàn tay tự suy nghĩ", "The hand thinks by itself", "Bàn tay không tự suy nghĩ được; con xem bộ phận nào nối tay với não nhé.", "The hand cannot think on its own; check which part connects the hand to the control centre.")  // lỗi: nhầm vai trò điều khiển
      ], "Dây thần kinh truyền tin từ da đến tuỷ sống, não và truyền lệnh về làm tay rụt lại.", "Nerves carry signals from skin to the spine and brain, then back to move your hand."),
      q("s3-nv-protect-de1", "real-world", "s3-nv-protect", "s3-nervous", "Sắp ngồi xe máy đi học, con đội gì để bảo vệ não?", "Before riding a motorbike to school, what protects your brain?", [
        o("s3-nv-protect-de1", "A", "Mũ lưỡi trai", "Cloth cap", "Mũ vải chỉ che nắng, không đủ cứng để bảo vệ đầu khi đi xe máy.", "A cloth cap only blocks sun; it cannot protect your head in a crash."), // lỗi: chọn mũ không chống va đập
        o("s3-nv-protect-de1", "B", "Mũ cói rộng", "Straw hat", "Mũ cói rất nhẹ và dễ bay, không bảo vệ được hộp sọ và não.", "A straw hat blows off easily and cannot guard your skull and brain."), // lỗi: chọn mũ không an toàn giao thông
        o("s3-nv-protect-de1", "C", "Mũ bảo hiểm", "Helmet", "Chuẩn an toàn! Đội mũ bảo hiểm cài quai chắc giúp bảo vệ đầu và não bộ.", "Safe choice! A strapped helmet protects your head and brain on motorbikes.", true)
      ], "Khi ngồi xe máy, luôn đội mũ bảo hiểm cài quai chắc để bảo vệ não.", "Always wear a fastened helmet on motorbikes to protect your brain."),
      q("s3-nv-protect-de2", "find-error", "s3-nv-protect", "s3-nervous", "Khuya 11 giờ, Hà vẫn chơi game, bảo ngủ 5 tiếng đủ. Sai đâu?", "At 11 PM, Ha still plays games and says 5 hours of sleep is enough. Why wrong?", [
        o("s3-nv-protect-de2", "A", "Thiếu ngủ làm não mệt", "Too little sleep tires brain", "Con hiểu rất rõ! Trẻ lớp 3 cần ngủ đủ giấc để não nghỉ ngơi và học tập tốt.", "Well understood! Third graders need enough sleep so the brain rests and learns well.", true),
        o("s3-nv-protect-de2", "B", "Ngủ nhiều làm quên bài", "Long sleep makes brains forget", "Ngủ đủ giấc giúp não ghi nhớ bài tốt hơn chứ không làm quên bài đâu.", "Getting enough sleep helps the brain remember lessons better."), // lỗi: hiểu ngược lợi ích giấc ngủ
        o("s3-nv-protect-de2", "C", "Ban đêm không cần ngủ", "Bodies never need night sleep", "Ban đêm là lúc cơ quan thần kinh nghỉ ngơi và phục hồi năng lượng.", "Nighttime is when your nervous system rests and recharges.")  // lỗi: phủ nhận nhu cầu nghỉ ngơi
      ], "Ngủ sớm và đủ giấc giúp não khoẻ mạnh, tỉnh táo và học tập tập trung.", "Sleeping early and enough keeps your brain healthy, alert, and focused."),
      q("s3-nv-apply-de1", "real-world", "s3-nv-apply", "s3-nervous", "Buổi tối trước khi ngủ, việc nào giúp cơ quan thần kinh thư giãn?", "At night before bed, which activity helps your nervous system relax?", [
        o("s3-nv-apply-de1", "A", "Xem phim ma thật khuya", "Watch scary movies very late", "Xem phim sợ hãi lúc khuya làm não căng thẳng, dễ giật mình khó ngủ.", "Scary late-night movies stress the brain and make it hard to sleep."), // lỗi: làm thần kinh căng thẳng
        o("s3-nv-apply-de1", "B", "Đọc truyện nhẹ, ngủ sớm", "Read calmly, sleep early", "Thói quen tuyệt vời! Đọc truyện nhẹ nhàng rồi đi ngủ sớm giúp não nghỉ ngơi sâu.", "Great habit! Reading a calm story and sleeping early helps your brain rest.", true),
        o("s3-nv-apply-de1", "C", "Chơi điện thoại sát giờ ngủ", "Play phone games right at bedtime", "Ánh sáng màn hình làm mắt mỏi và khiến cơ quan thần kinh khó đi vào giấc ngủ.", "Screen light tires your eyes and keeps your brain too awake to sleep.")  // lỗi: dùng màn hình trước khi ngủ
      ], "Đọc truyện nhẹ nhàng và đi ngủ đúng giờ giúp cơ quan thần kinh khoẻ mạnh.", "Calm reading and an early bedtime keep your nervous system healthy."),
      q("s3-nv-apply-de2", "connect", "s3-nv-apply", "s3-nervous", "Học bài gần một giờ thấy đầu hơi mệt, con nên làm gì?", "After studying almost an hour and feeling tired, what should you do?", [
        o("s3-nv-apply-de2", "A", "Cố ngồi học tới tận khuya", "Keep studying until midnight", "Ngồi học quá lâu không nghỉ làm não càng mệt và khó nhớ bài hơn.", "Studying non-stop tires the brain more and makes learning harder."), // lỗi: học quá sức không nghỉ
        o("s3-nv-apply-de2", "B", "Gục mặt xem điện thoại", "Stare at a phone screen", "Xem điện thoại vẫn làm mắt và não phải làm việc căng thẳng tiếp.", "Looking at a phone still keeps your eyes and brain working hard."), // lỗi: không cho mắt và não nghỉ
        o("s3-nv-apply-de2", "C", "Vươn vai, nghỉ vài phút", "Stretch and rest briefly", "Rất khoa học! Đứng dậy vươn vai, nhìn cây xanh vài phút giúp não tỉnh táo ngay.", "Very smart! Stretching and resting for a few minutes refreshes your brain.", true)
      ], "Xen kẽ học tập với nghỉ ngơi ngắn giúp cơ quan thần kinh luôn tỉnh táo.", "Mixing study with short breaks keeps your nervous system fresh and alert.")
      ],
      games: [
        { id: "s3-nv-parts-game2", type: "order", kind: 'connect', prompt: {"vi":"Xếp đúng thứ tự đường đi của tin khi tay chạm gai nhọn.","en":"Put the signal steps in order when a hand touches a thorn."}, explain: {"vi":"Dây thần kinh truyền tin lên tuỷ sống, não rồi truyền lệnh về giúp tay rụt lại kịp thời.","en":"Nerves carry the signal to the spine and brain, then back so the hand pulls away fast."},
          wrongFeedback: {"vi":"Chưa đúng thứ tự. Con nhìn lại từng hình: việc nào xảy ra trước?","en":"Not in order yet. Look at each picture again: what happens first?"},
          items: [
            card("s3-nv-parts-game2", 1, "Tay chạm gai nhọn", "Hand hits thorn"),
            card("s3-nv-parts-game2", 2, "Dây thần kinh báo", "Nerves send signal"),
            card("s3-nv-parts-game2", 3, "Tuỷ sống ra lệnh", "Spine sends command"),
            card("s3-nv-parts-game2", 4, "Tay rụt lại ngay", "Hand pulls back")] }
      ] },
    { id: 'on-tnxh3-harmful', title: {"vi":"Ôn tập · Chất và hoạt động có hại cho cơ quan thần kinh","en":"Review · Things that harm the nervous system"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng.","en":"Look at the pictures and pick the right answer."},
      reviews: ["s3-harmful"],
      levels: [
        { key: "s3-hm-know", title: {"vi":"Nhận biết chất và hoạt động có hại cho thần kinh","en":"Recognising things that harm the nervous system"}, count: 2 },
        { key: "s3-hm-say-no", title: {"vi":"Từ chối thuốc lá, rượu bia, chất kích thích và lo sợ kéo dài","en":"Saying no to smoke, alcohol, stimulants and lasting worry"}, count: 2 },
        { key: "s3-hm-apply", title: {"vi":"Chọn cách sống lành mạnh ở nhà, ở hàng quán","en":"Choosing healthy habits at home and when eating out"}, count: 2 }],
      questions: [
      q("s3-hm-know-de1", "explain", "s3-hm-know", "s3-harmful", "Nhìn ba thức uống trên bàn. Thứ nào có hại cho thần kinh?", "Look at three drinks on the table. Which one harms the nervous system?", [
        o("s3-hm-know-de1", "A", "Cốc bia", "Glass of beer", "Chính xác con nhé! Rượu bia chứa chất có hại cho cơ quan thần kinh, trẻ em không uống.", "Right! Beer has alcohol that harms the nervous system; kids should never drink it.", true),
        o("s3-hm-know-de1", "B", "Nước lọc", "Clean water", "Nước lọc rất tốt, giúp cơ thể và não bộ hoạt động khoẻ mạnh mỗi ngày.", "Clean water is healthy and helps your body and brain work well."), // lỗi: nhầm đồ uống lành mạnh
        o("s3-hm-know-de1", "C", "Sữa tươi", "Fresh milk", "Sữa tươi giàu dinh dưỡng, rất tốt cho sự phát triển của trẻ em.", "Fresh milk is rich in nutrients and great for growing kids.")  // lỗi: nhầm sữa có hại
      ], "Rượu bia, thuốc lá và chất kích thích gây hại cho cơ quan thần kinh, cần tránh xa.", "Alcohol, tobacco, and stimulants harm the nervous system and should be avoided."),
      q("s3-hm-know-de2", "connect", "s3-hm-know", "s3-harmful", "Bi xin uống cà phê tối vì nghĩ như nước ngọt. Sai đâu?", "Bi asks for coffee at night, thinking it is like soda. Why is Bi wrong?", [
        o("s3-hm-know-de2", "A", "Cà phê khiến người buồn ngủ", "Coffee makes people sleepy fast", "Cà phê không làm người ta buồn ngủ; con nhớ lại tác dụng của nó vào buổi tối nhé.", "Coffee does not make people sleepy; recall its opposite effect in the evening."), // lỗi: hiểu ngược tác dụng cà phê
        o("s3-hm-know-de2", "B", "Có chất kích thích, khó ngủ", "Stimulant makes sleep hard", "Con nắm bài chắc quá! Cà phê có chất kích thích, trẻ em uống dễ bồn chồn, khó ngủ.", "Great grasp! Coffee has stimulants that make kids restless and hard to sleep.", true),
        o("s3-hm-know-de2", "C", "Cà phê là nước đường", "Coffee is just sugar water", "Cà phê chứa chất kích thích không hợp với cơ quan thần kinh đang lớn của trẻ em.", "Coffee contains stimulants that are not good for a growing child brain.")  // lỗi: chưa biết cà phê có chất kích thích
      ], "Cà phê chứa chất kích thích gây khó ngủ và ảnh hưởng xấu đến thần kinh trẻ em.", "Coffee has stimulants that disrupt sleep and harm children nervous systems."),
      q("s3-hm-say-no-de1", "real-world", "s3-hm-say-no", "s3-harmful", "Người lạ ngoài cổng trường đưa điếu thuốc lá mời thử. Con làm gì?", "A stranger outside school offers you a cigarette. What should you do?", [
        o("s3-hm-say-no-de1", "A", "Cầm thử cho biết mùi", "Try one puff to see", "Tuyệt đối không thử con nhé! Thuốc lá có hại cho phổi và thần kinh.", "Never try it! Cigarettes harm your lungs and nervous system."), // lỗi: không từ chối chất có hại
        o("s3-hm-say-no-de1", "B", "Nhận rồi giấu kín trong cặp", "Take and hide in bag", "Con không nhận thuốc lá từ bất kì ai, hãy từ chối rồi báo người lớn.", "Do not accept cigarettes from anyone; say no and tell an adult."), // lỗi: nhận đồ có hại từ người lạ
        o("s3-hm-say-no-de1", "C", "Từ chối, báo người lớn", "Say no, tell an adult", "Quá bản lĩnh! Con nói không rõ ràng, tránh xa và báo ngay bố mẹ hoặc thầy cô.", "Very brave! Say no clearly, step away, and tell parents or teachers right away.", true)
      ], "Khi có người mời thuốc lá hay rượu bia, cần kiên quyết từ chối và báo người lớn tin cậy.", "When offered tobacco or alcohol, firmly say no and tell a trusted adult."),
      q("s3-hm-say-no-de2", "find-error", "s3-hm-say-no", "s3-harmful", "Ở tiệc, người quen rủ Nam nếm bia. Nam định thử. Sai đâu?", "At a party, an adult offers Nam a sip of beer. He feels shy to refuse. Why wrong?", [
        o("s3-hm-say-no-de2", "A", "Nên từ chối lễ phép", "Politely say no instead", "Rất đúng mực! Con hoàn toàn có thể mỉm cười từ chối lễ phép và chọn nước lọc.", "Very polite and smart! You can smile, politely refuse, and pick water.", true),
        o("s3-hm-say-no-de2", "B", "Nếm một ngụm chẳng sao", "One tiny sip is totally fine", "Dù chỉ một ngụm nhỏ, bia rượu vẫn không tốt cho trẻ em nên con cần từ chối.", "Even a tiny sip of alcohol is unsafe for kids, so always say no."), // lỗi: xem nhẹ tác hại rượu bia
        o("s3-hm-say-no-de2", "C", "Uống cho người lớn vui", "Drink fast to please adults", "Bảo vệ sức khoẻ quan trọng hơn sự ngại ngùng; người lớn sẽ tôn trọng khi con từ chối.", "Your health comes first; trusted adults respect a polite no.")  // lỗi: cả nể làm hại sức khoẻ
      ], "Trẻ em cần từ chối lễ phép nhưng kiên quyết khi được rủ nếm rượu bia.", "Children should politely but firmly refuse whenever offered beer or alcohol."),
      q("s3-hm-apply-de1", "real-world", "s3-hm-apply", "s3-harmful", "Quán ăn có hai khu ngồi. Con khuyên cả nhà chọn khu nào?", "A restaurant has two seating areas. Which area should your family pick?", [
        o("s3-hm-apply-de1", "A", "Khu nhiều khói thuốc", "Smoky seating area", "Hít phải khói thuốc lá cũng gây hại cho sức khoẻ, cả nhà nên tránh khu này.", "Breathing secondhand smoke harms your health, so avoid smoky areas."), // lỗi: hít phải khói thuốc thụ động
        o("s3-hm-apply-de1", "B", "Khu không khói thuốc", "Smoke-free area", "Lựa chọn sáng suốt! Ngồi khu không khói thuốc giúp cả nhà hít thở không khí trong lành.", "Wise choice! Sitting in a smoke-free area keeps the air clean for everyone.", true),
        o("s3-hm-apply-de1", "C", "Sát chỗ hút thuốc", "Right next to smoke", "Ngồi sát nơi hút thuốc sẽ hít rất nhiều khói độc, con hãy chọn chỗ thoáng sạch.", "Sitting near smokers brings in harmful smoke; pick a fresh area instead.")  // lỗi: tiếp xúc gần khói thuốc
      ], "Tránh xa khói thuốc lá ở quán ăn và nơi công cộng giúp bảo vệ sức khoẻ cả nhà.", "Staying away from tobacco smoke in public places protects your whole family."),
      q("s3-hm-apply-de2", "what-if", "s3-hm-apply", "s3-harmful", "Cuối tuần trời đẹp, con chọn hoạt động nào tốt cho thần kinh?", "On a sunny weekend, which activity is best for your nervous system?", [
        o("s3-hm-apply-de2", "A", "Xem ti vi lâu", "Watch TV all morning", "Xem ti vi liên tục suốt sáng làm mắt mỏi và não kém linh hoạt.", "Watching TV all morning tires your eyes and makes your brain sluggish."), // lỗi: ít vận động, mỏi mắt
        o("s3-hm-apply-de2", "B", "Chơi game trong phòng", "Play indoor video games", "Chơi game quá lâu trong phòng kín dễ làm thần kinh căng thẳng.", "Playing video games too long indoors can stress your nervous system."), // lỗi: lạm dụng màn hình điện tử
        o("s3-hm-apply-de2", "C", "Đạp xe ngoài trời", "Bike with family", "Quá vui và khoẻ! Đạp xe ngoài trời giúp tinh thần sảng khoái và não bộ minh mẫn.", "Fun and healthy! Biking outdoors lifts your mood and keeps your brain sharp.", true)
      ], "Vận động ngoài trời cùng gia đình giúp thư giãn đầu óc và tăng cường sức khoẻ.", "Outdoor exercise with family relaxes your mind and boosts overall health.")
      ],
      games: [] },
    { id: 'on-tnxh3-directions', title: {"vi":"Ôn tập · Xác định các phương","en":"Review · Finding the four directions"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng.","en":"Look at the pictures and pick the right answer."},
      reviews: ["s3-directions"],
      levels: [
        { key: "s3-dr-four", title: {"vi":"Bốn phương chính và phương Mặt Trời mọc, lặn","en":"The four directions and where the Sun rises and sets"}, count: 2 },
        { key: "s3-dr-map", title: {"vi":"Xác định phương trên sơ đồ và bằng la bàn","en":"Finding directions on a map and with a compass"}, count: 2 },
        { key: "s3-dr-apply", title: {"vi":"Dùng Mặt Trời và sơ đồ để chỉ phương ngoài đời","en":"Using the Sun and maps to point directions outdoors"}, count: 2 }],
      questions: [
      q("s3-dr-four-de1", "explain", "s3-dr-four", "s3-directions", "Nhìn sơ đồ bốn phương chính. Dấu \"?\" ở bên trái là phương nào?", "Look at the four-direction chart. Which direction is the \"?\" on the left?", [
        o("s3-dr-four-de1", "A", "Phương Tây", "West", "Chính xác 100%! Trên sơ đồ chuẩn, phía trên là Bắc, phải là Đông, dưới là Nam, trái là Tây.", "Spot on! On a standard chart, top is North, right is East, bottom is South, left is West.", true),
        o("s3-dr-four-de1", "B", "Phương Đông", "East", "Phương Đông nằm ở bên phải sơ đồ (chữ Đ), còn dấu \"?\" ở bên trái.", "East is on the right side of the chart, while the \"?\" is on the left."), // lỗi: nhầm bên phải với bên trái
        o("s3-dr-four-de1", "C", "Phương Nam", "South", "Phương Nam nằm ở phía dưới sơ đồ (chữ N); con xem phương nào đối diện với phương Đông nhé.", "South is at the bottom of the diagram; check which direction is opposite east.")  // lỗi: nhầm phía dưới với bên trái
      ], "Bốn phương chính theo chiều kim đồng hồ trên sơ đồ là Bắc, Đông, Nam, Tây.", "Clockwise from the top on a chart, the four main directions are North, East, South, West."),
      q("s3-dr-four-de2", "connect", "s3-dr-four", "s3-directions", "Thấy Mặt Trời lặn trước mặt, Lan bảo là phương Đông. Sai đâu?", "Seeing the sunset ahead, Lan says it is East. Where is Lan wrong?", [
        o("s3-dr-four-de2", "A", "Mặt Trời lặn phương Bắc", "Sun sets in the North", "Mặt Trời không lặn ở phương Bắc đâu; con nhớ lại buổi chiều Mặt Trời lặn về phía nào.", "The Sun does not set in the north; recall which direction the Sun sets in the afternoon."), // lỗi: nhầm phương mọc lặn của Mặt Trời
        o("s3-dr-four-de2", "B", "Mặt Trời lặn phương Tây", "Sun sets in the West", "Con nhớ bài cực chuẩn! Mặt Trời mọc ở phương Đông buổi sáng và lặn ở phương Tây buổi chiều.", "Great memory! The Sun rises in the East in the morning and sets in the West at dusk.", true),
        o("s3-dr-four-de2", "C", "Mặt Trời ở phương Nam", "Sun is in the South", "Mặt Trời không lặn ở phương Nam; con tìm phương đối diện với phương Đông mọc nắng nhé.", "The Sun does not set in the south; find the direction opposite east where it rises.")  // lỗi: nhầm vị trí Mặt Trời
      ], "Mặt Trời mọc ở phương Đông vào buổi sáng và lặn ở phương Tây vào buổi chiều.", "The Sun rises in the East each morning and sets in the West each evening."),
      q("s3-dr-map-de1", "explain", "s3-dr-map", "s3-directions", "Nhìn sơ đồ khu phố. Từ Nhà An, Trường học ở phương nào?", "Look at the neighbourhood map. From An House in the centre, where is the School?", [
        o("s3-dr-map-de1", "A", "Phương Bắc", "North", "Phía trên Nhà An là Công viên ở phương Bắc, còn Trường học nằm bên phải.", "The Park is North above An House, while the School sits to the right."), // lỗi: nhìn nhầm hướng trên và phải
        o("s3-dr-map-de1", "B", "Phương Nam", "South", "Phương Nam ở phía dưới sơ đồ, còn Trường học nằm ngay bên phải Nhà An.", "South is at the bottom, whereas the School is to the right of An House."), // lỗi: nhầm hướng dưới và phải
        o("s3-dr-map-de1", "C", "Phương Đông", "East", "Đọc bản đồ giỏi lắm! Trường học nằm bên phải Nhà An, tức là ở phương Đông.", "Great map reading! The School is to the right of An House, which is East.", true)
      ], "Trên sơ đồ có hoa gió chuẩn, bên phải điểm đứng là phương Đông.", "On a standard map with a compass rose, the right side is East."),
      q("s3-dr-map-de2", "real-world", "s3-dr-map", "s3-directions", "Đặt la bàn ngang. Khi kim đứng yên, đầu đỏ chỉ phương nào?", "Hold a compass flat. When the needle stops, which way does the red tip point?", [
        o("s3-dr-map-de2", "A", "Phương Nam", "South", "Đầu kim còn lại mới chỉ phương Nam; vậy đầu kim sơn đỏ chỉ phương đối diện nào?", "The other end of the needle points south; which opposite direction does the red tip show?"), // lỗi: nhầm hai đầu kim la bàn
        o("s3-dr-map-de2", "B", "Phương Bắc", "North", "Chuẩn la bàn rồi! Khi đặt la bàn nằm ngang, đầu kim đỏ luôn chỉ về phương Bắc.", "Right on! When a compass lies flat, the red needle tip always points North.", true),
        o("s3-dr-map-de2", "C", "Phương Tây", "West", "Kim la bàn không chỉ phương Tây; con nhớ lại đầu kim đỏ luôn chỉ phương nào nhé.", "The compass needle does not point west; recall which main direction the red tip points to.")  // lỗi: nhầm phương kim la bàn chỉ
      ], "La bàn là dụng cụ tìm phương; khi đặt ngang, đầu kim đỏ luôn chỉ phương Bắc.", "A compass helps find directions; when held flat, the red tip points North."),
      q("s3-dr-apply-de1", "connect", "s3-dr-apply", "s3-directions", "Tay phải bé chỉ Mặt Trời mọc. Trước mặt bé là phương nào?", "The child's right hand points to the rising Sun. What is ahead?", [
        o("s3-dr-apply-de1", "A", "Phương Tây", "West", "Phương Tây ở phía tay trái, đối diện Mặt Trời mọc; con xem lại phương ngay trước mặt nhé.", "West is to the left, opposite sunrise; check which direction is straight ahead."), // lỗi: nhầm bên trái với trước mặt
        o("s3-dr-apply-de1", "B", "Phương Nam", "South", "Khi tay phải chỉ phương Đông, phương Nam nằm ở sau lưng chứ không phải trước mặt.", "When East is on your right, South is behind you, not ahead."), // lỗi: đảo ngược trước và sau
        o("s3-dr-apply-de1", "C", "Phương Bắc", "North", "Tư duy không gian đỉnh quá! Tay phải chỉ Đông thì trước mặt là Bắc, sau lưng là Nam.", "Awesome spatial sense! With East on your right, North is straight ahead.", true)
      ], "Khi tay phải chỉ Mặt Trời mọc (Đông), tay trái là Tây, trước mặt là Bắc, sau lưng là Nam.", "When your right hand points to sunrise (East), left is West, ahead is North, behind is South."),
      q("s3-dr-apply-de2", "real-world", "s3-dr-apply", "s3-directions", "Nhìn sơ đồ trường. Từ Cổng sang Thư viện bên trái là phương nào?", "Look at the school map. Walking from the Gate to the Library on the left goes where?", [
        o("s3-dr-apply-de2", "A", "Phương Đông", "East", "Phương Đông ở bên phải sơ đồ, còn Thư viện nằm ở bên trái Cổng trường.", "East is on the right side of the map, while the Library is on the left."), // lỗi: nhầm trái và phải
        o("s3-dr-apply-de2", "B", "Phương Bắc", "North", "Phương Bắc ở phía trên sơ đồ, còn Thư viện ở bên trái Cổng; con xem lại hoa gió.", "North is at the top, while the library is left of the gate; check the compass rose."), // lỗi: nhầm hướng trái và trên
        o("s3-dr-apply-de2", "C", "Phương Tây", "West", "Tuyệt vời ông mặt trời! Trên sơ đồ chuẩn, đi sang bên trái là đi về phương Tây.", "Wonderful! On a standard map, moving to the left heads West.", true)
      ], "Dựa vào hoa gió trên sơ đồ, di chuyển sang phía bên trái là đi về phương Tây.", "Using the map compass rose, moving toward the left side means heading West.")
      ],
      games: [] },
    { id: 'on-tnxh3-day-night', title: {"vi":"Ôn tập · Vì sao có ngày và đêm?","en":"Review · Why do we have day and night?"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-day-night"],
      levels: [
        { key: "s3-dn-spin", title: {"vi":"Trái Đất tự quay tạo ngày, đêm và hướng mọc lặn","en":"Earth spinning creates day, night and sunrise/sunset"}, count: 2 },
        { key: "s3-dn-time", title: {"vi":"Chu kì 24 giờ và so sánh sáng tối hai nửa Trái Đất","en":"24-hour spin and comparing day/night halves"}, count: 2 },
        { key: "s3-dn-apply", title: {"vi":"Mô hình đèn pin, múi giờ và Mặt Trăng","en":"Torch model, time zones and the Moon"}, count: 2 }],
      questions: [
      q("s3-dn-spin-de1", "find-error", "s3-dn-spin", "s3-day-night", "Nam bảo Mặt Trời bay quanh Trái Đất tạo ngày đêm. Nam sai đâu?", "Nam says the sun flies around Earth to make day and night. What is wrong?", [
        o("s3-dn-spin-de1", "A", "Do Trái Đất tự quay", "Earth spins itself", "Đúng phóc! Trái Đất tự quay quanh mình nên có ngày và đêm luân phiên.", "Right on! Earth spins on its axis to create day and night.", true),
        o("s3-dn-spin-de1", "B", "Do Mặt Trăng che nắng", "Moon blocks sun", "Mặt Trăng không che nắng tạo ra ngày đêm mỗi ngày; con nhớ xem nguyên nhân thật sự là gì.", "The Moon does not block sunlight to make day and night; recall the real cause."), // lỗi: nhầm với nhật thực
        o("s3-dn-spin-de1", "C", "Do mây bay che trời", "Clouds cover sky", "Mây chỉ làm trời râm mát thôi; con xem lại chuyển động nào tạo ra ngày và đêm.", "Clouds only make the sky overcast; check which movement causes day and night.")  // lỗi: nhầm mây che với ban đêm
      ], "Trái Đất luôn tự quay quanh trục của nó tạo nên ngày và đêm luân phiên.", "Earth spins continuously on its axis, creating day and night."),
      q("s3-dn-spin-de2", "connect", "s3-dn-spin", "s3-day-night", "Sáng sớm bé nhìn Mặt Trời mọc. Đó là phương nào?", "In early morning, the child sees sunrise. Which direction is it?", [
        o("s3-dn-spin-de2", "A", "Phương Tây", "West", "Phương Tây là phía Mặt Trời lặn buổi chiều; con chọn phía đối diện lúc sáng sớm nhé.", "West is where the Sun sets in the afternoon; pick the opposite direction for sunrise."), // lỗi: nhầm phương mọc với phương lặn
        o("s3-dn-spin-de2", "B", "Phương Đông", "East", "Con nhớ bài phương hướng rồi! Sáng nào Mặt Trời cũng mọc ở phương Đông.", "You remembered directions! The sun always rises in the East.", true),
        o("s3-dn-spin-de2", "C", "Phương Bắc", "North", "Mặt Trời không mọc ở phương Bắc; con nhớ lại buổi sáng nắng lên từ phương nào.", "The Sun does not rise in the north; recall which direction sunrise is in.")  // lỗi: nhầm sang phương Bắc
      ], "Do Trái Đất tự quay, ta luôn thấy Mặt Trời mọc phương Đông và lặn phương Tây.", "Because Earth spins, the sun rises in the East and sets in the West."),
      q("s3-dn-time-de1", "explain", "s3-dn-time", "s3-day-night", "Trái Đất tự quay hết một vòng mất bao nhiêu giờ?", "How many hours does Earth take to spin once?", [
        o("s3-dn-time-de1", "A", "12 giờ", "12 hours", "12 giờ mới là nửa vòng quay; con nhân đôi lên để ra cả một ngày đêm nhé.", "12 hours is only half a turn; double it to get one full day and night."), // lỗi: nhầm nửa ngày với cả ngày đêm
        o("s3-dn-time-de1", "B", "7 giờ", "7 hours", "7 là số ngày trong một tuần, không phải số giờ một ngày đêm; con chọn lại nhé.", "7 is the number of days in a week, not hours in a day; try again."), // lỗi: nhầm số ngày trong tuần
        o("s3-dn-time-de1", "C", "24 giờ", "24 hours", "Hay quá! Một ngày đêm gồm cả sáng và tối dài đúng 24 giờ.", "Awesome! One full day and night lasts exactly 24 hours.", true)
      ], "Trái Đất tự quay một vòng hết đúng 24 giờ, bằng một ngày đêm.", "Earth completes one full spin in 24 hours, which is one day and night."),
      q("s3-dn-time-de2", "what-if", "s3-dn-time", "s3-day-night", "Nhìn Trái Đất nhận nắng bên trái. Nửa bên phải đang là gì?", "Look at sunlight hitting Earth's left side. What is on the right?", [
        o("s3-dn-time-de2", "A", "Đang là ban đêm", "Nighttime", "Quá nhanh! Nửa không được Mặt Trời chiếu sáng luôn là ban đêm.", "So fast! The side facing away from the sun is nighttime.", true),
        o("s3-dn-time-de2", "B", "Đang là buổi trưa", "Noontime", "Buổi trưa ở nửa đang đón nắng; nửa bên phải khuất nắng sẽ là buổi nào?", "Midday is on the sunlit half; what time is it on the shaded right half?"), // lỗi: tưởng cả Trái Đất cùng sáng
        o("s3-dn-time-de2", "C", "Đang là bình minh", "Sunrise", "Bình minh là lúc vừa đón ánh nắng; nửa khuất hẳn nắng bên phải đang tối hay sáng?", "Dawn is when sunlight just arrives; is the shaded right half dark or bright?")  // lỗi: nhầm vùng tối với lúc mọc
      ], "Tại mỗi thời điểm, nửa Trái Đất hướng về Mặt Trời là ngày, nửa khuất là đêm.", "The sunlit half of Earth has day, and the shaded half has night."),
      q("s3-dn-apply-de1", "explain", "s3-dn-apply", "s3-day-night", "Đèn pin chiếu vào quả địa cầu. Điểm nào đang là ban ngày?", "A torch shines on a globe. Which point is in daytime?", [
        o("s3-dn-apply-de1", "A", "Điểm 3", "Point 3", "Điểm 3 nằm trong phần tối không nhận ánh đèn nên đang là ban đêm.", "Point 3 is in the dark side, so it is nighttime there."), // lỗi: chọn điểm trong bóng tối
        o("s3-dn-apply-de1", "B", "Điểm 1", "Point 1", "Chuẩn rồi! Điểm 1 nhận thẳng ánh sáng đèn pin nên đang là ban ngày.", "Right! Point 1 receives direct light, so it is daytime there.", true),
        o("s3-dn-apply-de1", "C", "Điểm 2", "Point 2", "Điểm 2 ở mặt sau khuất ánh đèn nên đang là ban đêm.", "Point 2 is on the shaded back side, so it is night.")  // lỗi: chọn mặt khuất ánh sáng
      ], "Trong mô hình, đèn pin đóng vai Mặt Trời; vùng sáng (điểm 1) là ban ngày.", "The torch models the Sun; the lit Point 1 is in daytime."),
      q("s3-dn-apply-de2", "connect", "s3-dn-apply", "s3-day-night", "Việt Nam đang tối đi ngủ. Nửa kia Trái Đất đang làm gì?", "It is bedtime in Vietnam. What is a friend across Earth doing?", [
        o("s3-dn-apply-de2", "A", "Cũng ngủ ban đêm", "Sleeping at night", "Nửa kia Trái Đất đang hướng về Mặt Trời nên là ban ngày, không phải ban đêm.", "The opposite side faces the sun, so it is daytime there."), // lỗi: tưởng mọi nơi trên Trái Đất cùng giờ
        o("s3-dn-apply-de2", "B", "Ngắm sao giữa khuya", "Watching midnight stars", "Bên nửa sáng đang có nắng ban ngày nên không thể ngắm sao đêm.", "The lit side has daytime sun, not midnight stars."), // lỗi: nhầm nửa sáng thành đêm
        o("s3-dn-apply-de2", "C", "Học bài ban ngày", "Studying in daytime", "Thông minh quá! Khi Việt Nam là đêm thì nửa kia Trái Đất đang là ban ngày.", "So smart! When Vietnam has night, the opposite side has daytime.", true)
      ], "Hai nửa đối diện Trái Đất luôn ngược nhau: bên này là đêm thì bên kia là ngày.", "Opposite sides of Earth alternate: when one has night, the other has day.")
      ],
      games: [
        { id: "s3-dn-spin-game2", type: "order", kind: 'connect', prompt: {"vi":"Xếp 4 cảnh theo đúng thứ tự một ngày đêm nhé!","en":"Put 4 scenes of a day and night in order!"}, explain: {"vi":"Một ngày đêm nối tiếp: Sáng → Trưa → Chiều → Tối.","en":"A day and night flows: Morning → Noon → Evening → Night."},
          wrongFeedback: {"vi":"Chưa đúng thứ tự. Con nhìn lại từng hình: việc nào xảy ra trước?","en":"Not in order yet. Look at each picture again: what happens first?"},
          items: [
            card("s3-dn-spin-game2", 1, "Sáng Mặt Trời mọc", "Sunrise morning"),
            card("s3-dn-spin-game2", 2, "Trưa nắng cao", "Sunny noon"),
            card("s3-dn-spin-game2", 3, "Chiều Mặt Trời lặn", "Sunset evening"),
            card("s3-dn-spin-game2", 4, "Tối trăng sao", "Starry night")] }
      ] },
    { id: 'on-tnxh3-climate-zones', title: {"vi":"Ôn tập · Trái Đất và các đới khí hậu","en":"Review · The Earth and its climate zones"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng.","en":"Look at the pictures and pick the right answer."},
      reviews: ["s3-climate-zones"],
      levels: [
        { key: "s3-cz-map", title: {"vi":"Xích đạo, hai bán cầu và vị trí Việt Nam","en":"Equator, hemispheres and location of Viet Nam"}, count: 2 },
        { key: "s3-cz-zones", title: {"vi":"Đặc điểm năm đới khí hậu trên Trái Đất","en":"Features of the five climate zones on Earth"}, count: 2 },
        { key: "s3-cz-apply", title: {"vi":"Góc chiếu Mặt Trời và chuẩn bị đồ theo khí hậu","en":"Sunlight angle and packing for climates"}, count: 2 }],
      questions: [
      q("s3-cz-map-de1", "explain", "s3-cz-map", "s3-climate-zones", "Nhìn địa cầu. Đường đỏ chia đôi hai bán cầu tên gì?", "Look at the globe. What is the red line splitting two hemispheres?", [
        o("s3-cz-map-de1", "A", "Xích đạo", "Equator", "Nhớ chuẩn quá! Đường Xích đạo chia Trái Đất thành bán cầu Bắc và bán cầu Nam.", "Spot on! The Equator splits Earth into Northern and Southern Hemispheres.", true),
        o("s3-cz-map-de1", "B", "Đầu cực Bắc", "North Pole", "Cực Bắc nằm ở đỉnh trên cùng của quả địa cầu, không phải đường nằm ngang ở giữa.", "The North Pole is at the very top, not the middle line."), // lỗi: nhầm Xích đạo với cực Bắc
        o("s3-cz-map-de1", "C", "Cực Nam", "South Pole", "Cực Nam nằm ở đáy dưới cùng, không phải đường vòng ngang ở chính giữa.", "The South Pole is at the bottom, not the horizontal line around the middle.")  // lỗi: nhầm Xích đạo với cực Nam
      ], "Đường Xích đạo nằm ngang chính giữa quả địa cầu, chia Trái Đất thành hai bán cầu.", "The Equator circles the middle of Earth, dividing it into two hemispheres."),
      q("s3-cz-map-de2", "connect", "s3-cz-map", "s3-climate-zones", "Việt Nam nằm gần Xích đạo. Khí hậu nước ta thế nào?", "Vietnam lies near the Equator. How is its climate?", [
        o("s3-cz-map-de2", "A", "Băng tuyết phủ trắng quanh năm", "Snowy all year", "Nơi băng tuyết quanh năm là gần hai cực (đới lạnh), không phải gần Xích đạo.", "Year-round snow is near the poles, not near the Equator."), // lỗi: nhầm đới nóng với đới lạnh
        o("s3-cz-map-de2", "B", "Đới nóng, nắng ấm", "Warm tropical climate", "Xuất sắc! Việt Nam nằm gần Xích đạo thuộc đới nóng nên có nhiều nắng ấm quanh năm.", "Excellent! Being near the Equator puts Vietnam in the warm zone.", true),
        o("s3-cz-map-de2", "C", "Không bao giờ có nắng", "Never sunny", "Vùng gần Xích đạo đón ánh nắng Mặt Trời rất nhiều nên trời ấm áp.", "Areas near the Equator receive plenty of sunlight and stay warm.")  // lỗi: hiểu ngược vùng gần Xích đạo
      ], "Việt Nam nằm ở bán cầu Bắc gần Xích đạo, thuộc đới nóng nên nhiều nắng ấm.", "Vietnam sits near the Equator in the warm zone, enjoying plenty of sunshine."),
      q("s3-cz-zones-de1", "explain", "s3-cz-zones", "s3-climate-zones", "Hình nào vẽ cảnh vật của đới lạnh quanh năm băng tuyết?", "Which picture shows the cold zone with ice and snow all year?", [
        o("s3-cz-zones-de1", "A", "Rừng dừa xanh nắng", "Sunny palms", "Bãi biển nắng và cây dừa là cảnh quen thuộc của đới nóng, không phải đới lạnh.", "Sunny beaches and palm trees belong to the warm zone, not the cold zone."), // lỗi: nhầm đới nóng với đới lạnh
        o("s3-cz-zones-de1", "B", "Rừng lá vàng", "Autumn woods", "Rừng thay lá bốn mùa rõ rệt là nét đặc trưng của đới ôn hoà.", "Trees changing leaves across four seasons belong to the temperate zone."), // lỗi: nhầm đới ôn hoà với đới lạnh
        o("s3-cz-zones-de1", "C", "Băng tuyết", "Snow and ice", "Rất tinh mắt! Đới lạnh ở gần hai cực có băng tuyết phủ gần như quanh năm.", "Sharp eyes! The cold zone near the poles has ice and snow almost all year.", true)
      ], "Đới lạnh rất giá rét, có băng tuyết phủ quanh năm ở vùng gần hai cực.", "The cold zone near both poles stays icy and snowy almost all year."),
      q("s3-cz-zones-de2", "find-error", "s3-cz-zones", "s3-climate-zones", "Xem bản đồ, Nam bảo đới nóng có băng tuyết. Nam sai đâu?", "Looking at a map, Nam says the hot zone has ice and snow. What is wrong?", [
        o("s3-cz-zones-de2", "A", "Đới nóng nắng ấm quanh năm", "Hot zone is warm all year", "Chính xác rồi! Đới nóng ở quanh Xích đạo luôn nóng ấm, còn băng tuyết ở đới lạnh.", "Correct! The warm zone near the Equator stays warm; snow belongs to the cold zone.", true),
        o("s3-cz-zones-de2", "B", "Đới lạnh mới nóng quanh năm", "Cold zone stays hot", "Đới lạnh ở hai cực rất lạnh giá, còn đới nóng mới ấm nóng quanh năm.", "The cold zone is freezing, while the warm zone stays hot all year."), // lỗi: đảo ngược hai đới
        o("s3-cz-zones-de2", "C", "Nam nói đúng rồi", "Nam is right", "Đới nóng nhận ánh nắng mạnh quanh năm nên nóng ẩm, không có băng tuyết quanh năm.", "The warm zone gets strong sun all year and does not have snowy seasons.")  // lỗi: nhầm đặc điểm đới nóng
      ], "Đới nóng quanh Xích đạo nóng ấm quanh năm; băng tuyết quanh năm thuộc về đới lạnh.", "The warm zone stays warm all year; year-round snow belongs to the cold zone."),
      q("s3-cz-apply-de1", "real-world", "s3-cz-apply", "s3-climate-zones", "Du lịch tới vùng đới lạnh có tuyết rơi, con nên mang đồ nào?", "Visiting a snowy cold-zone place, what clothes should you pack?", [
        o("s3-cz-apply-de1", "A", "Áo ba lỗ", "Tank top", "Đồ mỏng hợp đới nóng mùa hè; tới vùng tuyết rơi mặc thế sẽ rất lạnh.", "Light summer clothes fit hot weather, not freezing snowy places."), // lỗi: chọn đồ mùa hè cho đới lạnh
        o("s3-cz-apply-de1", "B", "Áo ấm, khăn", "Warm coat", "Chuẩn bị giỏi quá! Áo phao dày, mũ len và khăn quàng giúp giữ ấm cơ thể rất tốt.", "Great packing! A thick coat, beanie, and scarf keep you warm in snow.", true),
        o("s3-cz-apply-de1", "C", "Bộ đồ đi bơi", "Swimsuit", "Đồ bơi dùng khi đi biển trời nắng ấm, không giữ ấm được ở vùng tuyết rơi.", "Swimwear is for sunny beaches, not for snowy cold-zone weather.")  // lỗi: chọn đồ đi biển cho vùng tuyết
      ], "Khi tới vùng đới lạnh giá rét, cần mang áo khoác dày, mũ len và khăn giữ ấm.", "Pack thick coats, knit hats, and scarves to stay warm in the cold zone."),
      q("s3-cz-apply-de2", "connect", "s3-cz-apply", "s3-climate-zones", "Nắng chiếu thẳng ở Xích đạo, xiên ở cực. Kết quả sao?", "Sunlight hits straight at the Equator and slanted at poles. What happens?", [
        o("s3-cz-apply-de2", "A", "Hai cực nóng hơn Xích đạo", "Poles hotter than Equator", "Nắng chiếu xiên toả nhiệt yếu hơn nên hai cực lạnh, còn Xích đạo nhận nắng thẳng nên nóng.", "Slanted rays give less heat so poles stay cold, while straight rays warm the Equator."), // lỗi: hiểu ngược góc chiếu nắng
        o("s3-cz-apply-de2", "B", "Mọi nơi đều nóng như nhau", "All places feel same", "Nhờ góc chiếu nắng khác nhau mà Trái Đất chia thành đới nóng, ôn hoà và đới lạnh.", "Different sunlight angles create Earth's warm, temperate, and cold zones."), // lỗi: bỏ qua sự khác nhau của đới khí hậu
        o("s3-cz-apply-de2", "C", "Xích đạo nóng, cực lạnh", "Hot Equator, cold poles", "Con suy luận siêu thế! Nắng chiếu thẳng làm vùng Xích đạo nóng, chiếu xiên làm hai cực lạnh.", "Super reasoning! Straight rays heat the Equator while slanted rays keep poles cold.", true)
      ], "Ánh nắng chiếu thẳng làm vùng Xích đạo nóng, còn chiếu xiên làm hai cực rất lạnh.", "Direct sunlight heats the Equator, while slanted rays leave the poles very cold.")
      ],
      games: [] },
    { id: 'on-tnxh3-landforms', title: {"vi":"Ôn tập · Bề mặt Trái Đất","en":"Review · Earth’s surface"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-landforms"],
      levels: [
        { key: "s3-lf-land", title: {"vi":"Phân biệt núi, đồi, cao nguyên và đồng bằng","en":"Distinguishing mountains, hills, plateaus and plains"}, count: 2 },
        { key: "s3-lf-water", title: {"vi":"Sông, hồ, đại dương và vị trí châu Á","en":"Rivers, lakes, oceans and locating Asia"}, count: 2 }],
      questions: [
      q("s3-lf-land-de1", "explain", "s3-lf-land", "s3-landforms", "Hình nào vẽ dạng địa hình đồng bằng rộng và bằng phẳng?", "Which picture shows a wide, flat plain?", [
        o("s3-lf-land-de1", "A", "Đỉnh núi cao", "Sharp mountain", "Núi có đỉnh nhọn, sườn dốc và rất cao, khác hẳn đồng bằng phẳng rộng.", "Mountains are tall with steep slopes and sharp peaks, unlike flat plains."), // lỗi: nhầm núi cao với đồng bằng
        o("s3-lf-land-de1", "B", "Đồng bằng", "Flat plain", "Tuyệt cú mèo! Đồng bằng là vùng đất rộng lớn, tương đối bằng phẳng, dễ trồng lúa.", "Fantastic! A plain is wide and flat, great for growing rice.", true),
        o("s3-lf-land-de1", "C", "Đồi bát úp", "Round hill", "Đồi có đỉnh tròn nhô lên cao và sườn thoải, không bằng phẳng rộng như đồng bằng.", "Hills rise smoothly with round tops, unlike wide flat plains.")  // lỗi: nhầm đồi tròn với đồng bằng
      ], "Đồng bằng rộng và bằng phẳng; núi cao đỉnh nhọn; đồi thấp hơn và đỉnh tròn.", "Plains are wide and flat; mountains are tall and sharp; hills are lower and rounded."),
      q("s3-lf-land-de2", "connect", "s3-lf-land", "s3-landforms", "Đồng bằng phẳng, đất màu mỡ. Người dân hay trồng cây gì?", "On flat, fertile plains, what crop do farmers often grow?", [
        o("s3-lf-land-de2", "A", "Không trồng được cây nào", "No plants grow", "Đồng bằng có đất màu mỡ và nguồn nước dồi dào, rất dễ trồng trọt.", "Plains have rich soil and plenty of water, making farming easy."), // lỗi: tưởng đất đồng bằng cằn cỗi
        o("s3-lf-land-de2", "B", "Chỉ khai thác băng tuyết", "Only ice mining", "Đồng bằng ở nước ta ấm áp, không có băng tuyết; con chọn hoạt động trồng trọt phù hợp nhé.", "Plains in our country are warm with no ice or snow; choose a suitable farming activity."), // lỗi: nhầm đồng bằng Việt Nam với đới lạnh
        o("s3-lf-land-de2", "C", "Trồng lúa và rau màu", "Rice and veggies", "Đúng ý quá! Đồng bằng đất màu mỡ, nhiều nước nên rất thuận lợi trồng lúa và hoa màu.", "Right on! Flat fertile plains with water are ideal for growing rice and crops.", true)
      ], "Đồng bằng có bề mặt phẳng, đất màu mỡ nên rất thuận lợi để trồng lúa và rau màu.", "Flat, fertile plains provide ideal conditions for growing rice and vegetables."),
      q("s3-lf-water-de1", "explain", "s3-lf-water", "s3-landforms", "Hình nào vẽ dòng sông nước ngọt chảy uốn lượn qua làng?", "Which picture shows a freshwater river winding past a village?", [
        o("s3-lf-water-de1", "A", "Dòng sông chảy", "Flowing river", "Quá chuẩn luôn! Sông là dòng nước chảy tự nhiên, thường uốn lượn qua nhiều vùng đất.", "Spot on! A river is a natural flowing stream winding across the land.", true),
        o("s3-lf-water-de1", "B", "Ao hồ khép kín", "Enclosed lake", "Hồ là vùng nước trũng nằm giữa đất liền có bờ bao quanh, không chảy dài như sông.", "A lake is surrounded by land on all sides, unlike a long flowing river."), // lỗi: nhầm hồ với sông
        o("s3-lf-water-de1", "C", "Biển sóng rộng", "Wide sea", "Biển là vùng nước mặn mênh mông rộng lớn, không phải dòng sông chảy qua làng.", "The sea is a vast body of salty water, not a river flowing past villages.")  // lỗi: nhầm biển mặn với sông
      ], "Sông là dòng nước chảy thường xuyên trên đất liền; hồ có bờ bao quanh; biển rộng mênh mông.", "Rivers flow across land; lakes are enclosed by land; seas are vast salty waters."),
      q("s3-lf-water-de2", "find-error", "s3-lf-water", "s3-landforms", "Bi bảo nước biển ngọt, múc uống thẳng được. Bi sai ở đâu?", "At the beach, Bi says seawater is sweet and safe to drink straight. What is wrong?", [
        o("s3-lf-water-de2", "A", "Nước biển là khối chất rắn", "Seawater is solid", "Nước biển vẫn là chất lỏng, nhưng có vị mặn nên không uống trực tiếp được.", "Seawater is liquid, yet it is too salty to drink directly."), // lỗi: nhầm thể lỏng với thể rắn
        o("s3-lf-water-de2", "B", "Nước biển mặn chát", "Seawater is salty", "Nhớ kĩ quá! Nước biển và đại dương là nước mặn, con cần uống nước ngọt đã đun sôi.", "Great memory! Seawater is salty; always drink clean freshwater instead.", true),
        o("s3-lf-water-de2", "C", "Bi nói đúng rồi", "Bi is right", "Nước biển rất mặn vì chứa nhiều muối, uống vào sẽ càng khát và hại sức khoẻ.", "Seawater is full of salt, making you thirstier and harming your body.")  // lỗi: tưởng nước biển giống nước ngọt
      ], "Nước biển và đại dương là nước mặn nên không thể uống trực tiếp như nước ngọt.", "Sea and ocean water is salty and cannot be drunk directly like freshwater.")
      ],
      games: [
        { id: "s3-lf-land-game1", type: "classify", kind: 'connect', prompt: {"vi":"Xếp 4 thẻ vào đúng nhóm Địa hình trên cạn và Nguồn nước nhé!","en":"Sort 4 cards into Landforms and Water bodies!"}, explain: {"vi":"Núi và đồng bằng là địa hình trên cạn; sông và biển là các nguồn nước.","en":"Mountains and plains are landforms; rivers and seas are water bodies."},
          buckets: [{ id: 'b1', label: {"vi":"Địa hình trên cạn","en":"Landforms"} }, { id: 'b2', label: {"vi":"Nguồn nước","en":"Water bodies"} }],
          items: [
            card("s3-lf-land-game1", 1, "Ngọn núi", "Mountain", { bucket: 'b1', feedback: {"vi":"Đúng rồi! Núi là dạng địa hình cao trên đất liền.","en":"Right! Mountains are tall landforms."} }),
            card("s3-lf-land-game1", 2, "Đồng bằng", "Plain", { bucket: 'b1', feedback: {"vi":"Chính xác! Đồng bằng là vùng đất phẳng rộng lớn.","en":"Correct! Plains are flat landforms."} }),
            card("s3-lf-land-game1", 3, "Dòng sông", "River", { bucket: 'b2', feedback: {"vi":"Chuẩn xác! Sông là dòng nước chảy tự nhiên.","en":"Spot on! Rivers are flowing water bodies."} }),
            card("s3-lf-land-game1", 4, "Biển rộng", "Sea", { bucket: 'b2', feedback: {"vi":"Tuyệt quá! Biển là vùng nước mặn rộng lớn.","en":"Awesome! Seas are vast salty water bodies."} })] }
      ] },
    { id: 'on-tnxh3-materials', title: {"vi":"Ôn tập · Vật liệu quanh em","en":"Review · Materials around you"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-materials"],
      levels: [
        { key: "s3-mt-props", title: {"vi":"Tính chất cứng, mềm, trong suốt, nổi chìm của vật liệu","en":"Hard, soft, clear and floating properties of materials"}, count: 2 },
        { key: "s3-mt-test", title: {"vi":"Dẫn nhiệt và thử nghiệm chọn vật liệu","en":"Heat conduction and testing materials"}, count: 2 },
        { key: "s3-mt-apply", title: {"vi":"Chọn vật liệu phù hợp làm cốc, cửa sổ, hộp","en":"Choosing materials for cups, windows and boxes"}, count: 2 }],
      questions: [
      q("s3-mt-props-de1", "explain", "s3-mt-props", "s3-materials", "Nhìn chậu nước và ba vật. Vật nào thả vào sẽ nổi lên?", "Look at the water basin and three items. Which item will float?", [
        o("s3-mt-props-de1", "A", "Viên sỏi", "Pebble", "Viên sỏi bằng đá, nặng nên sẽ chìm xuống đáy chậu nước.", "A stone pebble is heavy, so it sinks to the bottom."), // lỗi: nhầm vật nặng nổi
        o("s3-mt-props-de1", "B", "Miếng xốp", "Foam piece", "Tinh mắt quá! Miếng xốp nhẹ, có nhiều lỗ khí nên nổi trên mặt nước.", "Sharp eye! Foam is light with air pockets, so it floats on water.", true),
        o("s3-mt-props-de1", "C", "Chìa khoá", "Key", "Chìa khoá làm từ kim loại, nặng nên sẽ chìm xuống đáy chậu.", "A metal key is heavy, so it sinks to the bottom.")  // lỗi: nhầm kim loại nổi
      ], "Vật nhẹ và nhiều lỗ khí như xốp nổi, còn đá và kim loại chìm.", "Light items with air pockets like foam float, while stone and metal sink."),
      q("s3-mt-props-de2", "find-error", "s3-mt-props", "s3-materials", "Bi bảo tấm bìa giấy trong suốt như kính. Bi sai ở đâu?", "Bi says cardboard is clear like glass. Where is Bi wrong?", [
        o("s3-mt-props-de2", "A", "Bìa đục, chắn ánh sáng", "Cardboard blocks light", "Chuẩn xác luôn! Bìa giấy đục nên chắn ánh sáng, không nhìn xuyên qua được.", "Spot on! Cardboard is opaque, so it blocks light and hides objects.", true),
        o("s3-mt-props-de2", "B", "Bìa giấy làm từ kính", "Cardboard is made of glass", "Bìa giấy làm từ bột gỗ, không phải làm từ kính trong suốt.", "Cardboard comes from wood pulp, not from clear glass."), // lỗi: nhầm vật liệu làm giấy
        o("s3-mt-props-de2", "C", "Bìa giấy mềm như dòng nước", "Cardboard is soft like water", "Bìa giấy ở thể rắn, không chảy lỏng như nước.", "Cardboard is a solid, not a flowing liquid like water.")  // lỗi: nhầm tính chất rắn lỏng
      ], "Kính trong suốt cho ánh sáng đi qua, còn bìa giấy đục nên chắn sáng.", "Clear glass lets light pass through, while opaque cardboard blocks light."),
      q("s3-mt-test-de1", "connect", "s3-mt-test", "s3-materials", "Ba thìa gỗ, nhựa, sắt cắm trong canh nóng. Thìa nào nóng nhất?", "Wood, plastic, and metal spoons sit in hot soup. Which gets hottest?", [
        o("s3-mt-test-de1", "A", "Chiếc thìa gỗ", "Wood spoon", "Gỗ dẫn nhiệt kém nên cán thìa gỗ vẫn mát, không nóng nhanh.", "Wood conducts heat poorly, so its handle stays cool."), // lỗi: nhầm gỗ dẫn nhiệt tốt
        o("s3-mt-test-de1", "B", "Chiếc thìa nhựa", "Plastic spoon", "Nhựa dẫn nhiệt kém nên cán thìa nhựa không nóng nhanh bằng kim loại.", "Plastic conducts heat poorly, so it heats up slowly."), // lỗi: nhầm nhựa dẫn nhiệt tốt
        o("s3-mt-test-de1", "C", "Thìa kim loại", "Metal spoon", "Đúng rồi! Kim loại dẫn nhiệt tốt nên truyền hơi nóng lên đầu thìa rất nhanh.", "Right! Metal conducts heat well, so heat travels up the handle fast.", true)
      ], "Kim loại dẫn nhiệt tốt hơn gỗ và nhựa, nên thìa kim loại nóng nhanh nhất.", "Metal conducts heat better than wood or plastic, so it heats up fastest."),
      q("s3-mt-test-de2", "real-world", "s3-mt-test", "s3-materials", "Muốn chọn vải không thấm nước may áo mưa, con thử cách nào?", "To pick waterproof cloth for a raincoat, how should you test it?", [
        o("s3-mt-test-de2", "A", "Nhỏ nước thử lên vải", "Drop water on cloth", "Ý tưởng hay quá! Nhỏ nước giúp con thấy ngay vải nào không thấm.", "Great idea! Dropping water shows right away which cloth stays dry.", true),
        o("s3-mt-test-de2", "B", "Đem vải cân thật kĩ", "Weigh the cloth carefully", "Cân chỉ biết vải nặng hay nhẹ, không biết vải có thấm nước không.", "Weighing only checks weight, not whether water passes through."), // lỗi: thử nhầm tính chất nặng nhẹ
        o("s3-mt-test-de2", "C", "Soi vải dưới ánh đèn", "Hold cloth to light", "Soi đèn chỉ thử độ trong suốt, không thử được khả năng chống thấm.", "Holding to light checks clarity, not waterproofing.")  // lỗi: thử nhầm tính trong suốt
      ], "Muốn biết vật liệu có thấm nước không, cần thử trực tiếp với nước.", "To check if a material is waterproof, test it directly with water."),
      q("s3-mt-apply-de1", "real-world", "s3-mt-apply", "s3-materials", "Khung cửa sổ lớp cần chắn mưa và đón nắng. Chọn vật liệu nào?", "The class window needs to block rain and let light in. Pick one.", [
        o("s3-mt-apply-de1", "A", "Tấm kính trong", "Clear glass", "Tuyệt vời! Kính trong vừa không thấm mưa gió vừa cho ánh nắng chiếu vào lớp.", "Awesome! Clear glass keeps rain out and lets sunlight enter the room.", true),
        o("s3-mt-apply-de1", "B", "Tấm bìa cứng", "Stiff cardboard", "Bìa giấy đục chắn hết ánh sáng và gặp mưa sẽ bị ướt mủn ngay.", "Cardboard blocks sunlight and gets soggy in the rain."), // lỗi: chọn vật liệu thấm nước và đục
        o("s3-mt-apply-de1", "C", "Tấm ván gỗ", "Wood board", "Gỗ chắn mưa tốt nhưng đục nên không đón được ánh sáng vào lớp.", "Wood blocks rain well, but it is opaque and blocks sunlight.")  // lỗi: chọn vật liệu không trong suốt
      ], "Kính trong suốt và không thấm nước nên rất hợp làm cửa sổ.", "Glass is clear and waterproof, making it ideal for windows."),
      q("s3-mt-apply-de2", "find-error", "s3-mt-apply", "s3-materials", "Bé Na hay làm rơi cốc. Mẹ chọn cốc thuỷ tinh. Sai đâu?", "Toddler Na often drops cups. Mum picks a thin glass cup. Why wrong?", [
        o("s3-mt-apply-de2", "A", "Thuỷ tinh mềm nên méo", "Glass is soft and bends", "Thuỷ tinh cứng và giòn, rơi xuống sẽ vỡ chứ không bị méo mềm.", "Glass is hard and brittle, so it breaks instead of bending."), // lỗi: nhầm thuỷ tinh mềm
        o("s3-mt-apply-de2", "B", "Thuỷ tinh dễ vỡ, đứt tay", "Breaks easily, cuts hands", "Rất chính xác! Cốc thuỷ tinh rơi dễ vỡ thành mảnh sắc, rất nguy hiểm cho bé.", "Very accurate! A glass cup shatters easily into sharp pieces for toddlers.", true),
        o("s3-mt-apply-de2", "C", "Thuỷ tinh thấm nước rất nhanh", "Glass soaks up water", "Thuỷ tinh không thấm nước, nhưng dễ vỡ nên không hợp với em bé nhỏ.", "Glass does not soak up water, yet it breaks too easily for toddlers.")  // lỗi: nhầm thuỷ tinh thấm nước
      ], "Với em bé hay làm rơi, nên chọn cốc nhựa an toàn thay vì thuỷ tinh dễ vỡ.", "For toddlers who drop cups, choose safe plastic instead of fragile glass.")
      ],
      games: [
        { id: "s3-mt-props-game1", type: "classify", kind: 'connect', prompt: {"vi":"Xếp các vật vào nhóm nổi hoặc chìm trong nước.","en":"Sort items into floating or sinking in water."}, explain: {"vi":"Vật nhẹ hoặc rỗng chứa khí như xốp, bóng nhựa thì nổi; đá và kim loại nặng thì chìm.","en":"Light or air-filled items like foam and plastic balls float; stone and metal sink."},
          buckets: [{ id: 'b1', label: {"vi":"Vật nổi","en":"Floats"} }, { id: 'b2', label: {"vi":"Vật chìm","en":"Sinks"} }],
          items: [
            card("s3-mt-props-game1", 1, "Miếng xốp vàng", "Yellow foam", { bucket: 'b1', feedback: {"vi":"Đúng rồi! Miếng xốp nhẹ và nhiều lỗ khí nên nổi trên mặt nước.","en":"Right! Foam is light with air pockets, so it floats."} }),
            card("s3-mt-props-game1", 2, "Viên sỏi đá", "Stone pebble", { bucket: 'b2', feedback: {"vi":"Chuẩn xác! Viên sỏi bằng đá nặng nên chìm xuống đáy nước.","en":"Spot on! A heavy stone pebble sinks to the bottom."} }),
            card("s3-mt-props-game1", 3, "Quả bóng nhựa", "Plastic ball", { bucket: 'b1', feedback: {"vi":"Hay lắm! Bóng nhựa rỗng chứa không khí nên nổi bồng bềnh trên nước.","en":"Nice! A hollow plastic ball holds air and floats on water."} }),
            card("s3-mt-props-game1", 4, "Chìa khoá sắt", "Metal key", { bucket: 'b2', feedback: {"vi":"Chính xác! Chìa khoá kim loại nặng nên chìm ngay khi thả vào nước.","en":"Correct! A heavy metal key sinks right into water."} })] }
      ] },
    { id: 'on-tnxh3-states', title: {"vi":"Ôn tập · Ba thể của nước","en":"Review · The three states of water"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-states"],
      levels: [
        { key: "s3-st-three", title: {"vi":"Đặc điểm ba thể rắn, lỏng, khí của vật chất","en":"Properties of solids, liquids and gases"}, count: 2 },
        { key: "s3-st-change", title: {"vi":"Nóng chảy, bay hơi và ngưng tụ của nước","en":"Melting, evaporation and condensation of water"}, count: 2 },
        { key: "s3-st-apply", title: {"vi":"Giải thích gương mờ, vũng nước khô và thoát hơi nước ở lá","en":"Explaining foggy mirrors, drying puddles and leaf vapour"}, count: 2 }],
      questions: [
      q("s3-st-three-de1", "explain", "s3-st-three", "s3-states", "Nhìn ba vật trong hình. Vật nào chứa chất ở thể khí?", "Look at the three items. Which one holds matter in a gas state?", [
        o("s3-st-three-de1", "A", "Viên đá lạnh", "Ice cube", "Viên đá giữ nguyên hình vuông, đó là nước ở thể rắn con nhé.", "An ice cube keeps its shape, so it is water in a solid state."), // lỗi: nhầm thể rắn với thể khí
        o("s3-st-three-de1", "B", "Cốc nước uống", "Glass of water", "Nước trong cốc chảy theo hình chiếc cốc, đó là thể lỏng.", "Water in a glass flows to fit the cup, so it is a liquid."), // lỗi: nhầm thể lỏng với thể khí
        o("s3-st-three-de1", "C", "Quả bóng bay", "Balloon", "Giỏi lắm! Bên trong bóng bay chứa không khí ở thể khí, lan đều làm bóng căng tròn.", "Well done! The balloon holds air, a gas that spreads out inside.", true)
      ], "Viên đá ở thể rắn, nước ở thể lỏng, còn không khí trong bóng bay ở thể khí.", "Ice is solid, water is liquid, and air inside a balloon is gas."),
      q("s3-st-three-de2", "find-error", "s3-st-three", "s3-states", "Sữa đổi hình theo cốc. Nam bảo sữa là chất rắn. Sai đâu?", "Poured milk takes the cup shape. Nam says milk is solid. Why wrong?", [
        o("s3-st-three-de2", "A", "Sữa chảy theo hình cốc", "Milk takes cup shape", "Quá chuẩn! Chất lỏng không có hình dạng riêng mà chảy theo hình vật chứa.", "Spot on! Liquids have no fixed shape and take the shape of their cup.", true),
        o("s3-st-three-de2", "B", "Sữa bay lơ lửng", "Milk floats in the air", "Sữa chảy xuống đáy cốc chứ không bay lơ lửng như chất khí.", "Milk settles in the cup and does not float like a gas."), // lỗi: nhầm thể lỏng với thể khí
        o("s3-st-three-de2", "C", "Sữa cứng như viên đá cuội", "Milk is hard like stone", "Sữa mềm lỏng, chảy được, hoàn toàn không cứng như đá.", "Milk is a flowing liquid, not hard like a stone.")  // lỗi: nhầm tính chất của sữa
      ], "Sữa chảy được và mang hình dạng vật chứa nên sữa là chất lỏng, không phải chất rắn.", "Milk flows and takes its container shape, so it is a liquid, not a solid."),
      q("s3-st-change-de1", "what-if", "s3-st-change", "s3-states", "Đặt viên đá lạnh ra đĩa ngoài trời nắng. Một lúc sau sẽ sao?", "Put an ice cube on a sunny plate. What happens after a while?", [
        o("s3-st-change-de1", "A", "Đá to thêm gấp đôi", "Ice doubles in size", "Gặp nắng nóng, viên đá nhỏ dần rồi tan ra chứ không to lên.", "In the warm sun, ice shrinks and melts instead of growing."), // lỗi: nhầm đá gặp nắng lớn lên
        o("s3-st-change-de1", "B", "Đá nóng chảy thành nước", "Melts into water", "Chính xác rồi! Gặp nhiệt độ cao ngoài nắng, đá rắn nóng chảy thành nước lỏng.", "Correct! Warm sunlight makes solid ice melt into liquid water.", true),
        o("s3-st-change-de1", "C", "Đá biến thành cát trắng", "Ice turns into sand", "Đá là nước ở thể rắn, khi tan ra vẫn là nước lỏng, không thành cát.", "Ice is frozen water, so it melts into liquid water, not sand.")  // lỗi: nhầm nước biến thành chất khác
      ], "Dưới ánh nắng ấm, nước ở thể rắn nóng chảy chuyển sang thể lỏng.", "Under warm sunlight, solid ice melts into liquid water."),
      q("s3-st-change-de2", "find-error", "s3-st-change", "s3-states", "Phơi khăn ướt ngoài nắng thì khô. Lan bảo nước nóng chảy. Sai đâu?", "A wet towel dries in the sun. Lan says water melted. Why wrong?", [
        o("s3-st-change-de2", "A", "Nước đông cứng thành đá", "Water froze into solid ice", "Ngoài trời nắng nóng, nước không thể đóng băng thành đá được.", "In the hot sun, water cannot freeze into ice."), // lỗi: nhầm bay hơi với đông đặc
        o("s3-st-change-de2", "B", "Nước ngấm vào dây phơi", "Water soaked into the line", "Nước không chui vào dây phơi mà biến thành hơi bay vào không khí.", "Water does not soak into the line; it turns into vapour in air."), // lỗi: nhầm nơi nước đi mất
        o("s3-st-change-de2", "C", "Nước đã bay hơi hết", "Water evaporated", "Tuyệt cú mèo! Nước lỏng gặp nắng nóng biến thành hơi nước gọi là bay hơi.", "Fantastic! Liquid water turning into vapour in the sun is evaporation.", true)
      ], "Khăn ướt khô dần là do nước lỏng bay hơi thành hơi nước vào không khí.", "A wet towel dries because liquid water evaporates into the air."),
      q("s3-st-apply-de1", "connect", "s3-st-apply", "s3-states", "Thành ngoài cốc nước đá có giọt nước đọng. Nước từ đâu ra?", "Water drops form outside an iced glass. Where do they come from?", [
        o("s3-st-apply-de1", "A", "Hơi nước gặp lạnh ngưng tụ", "Vapour condenses", "Thông minh quá! Hơi nước trong không khí gặp thành cốc lạnh nên ngưng tụ thành giọt.", "So smart! Water vapour in the air cools on the glass and condenses.", true),
        o("s3-st-apply-de1", "B", "Nước thấm qua thuỷ tinh", "Water leaks through glass", "Thuỷ tinh không thấm nước nên nước bên trong không chảy xuyên ra ngoài được.", "Glass is waterproof, so water inside cannot leak through it."), // lỗi: nhầm thuỷ tinh thấm nước
        o("s3-st-apply-de1", "C", "Viên đá nhảy qua miệng cốc", "Ice jumps out of glass", "Viên đá nằm yên trong cốc, giọt nước đến từ hơi nước ngoài không khí.", "Ice stays inside; the drops come from water vapour in the air.")  // lỗi: giải thích phi thực tế
      ], "Hơi nước quanh ta gặp bề mặt lạnh như thành cốc đá sẽ ngưng tụ thành giọt nước.", "Water vapour in air condenses into drops when it touches a cold surface."),
      q("s3-st-apply-de2", "what-if", "s3-st-apply", "s3-states", "Sân có vũng nước mưa. Trời hửng nắng và gió, vũng nước sao?", "A puddle sits on the yard. Sun and wind arrive. What happens next?", [
        o("s3-st-apply-de2", "A", "Vũng nước dâng cao hơn", "Puddle rises over the yard", "Trời đã tạnh mưa, nắng và gió làm nước mất đi chứ không dâng cao thêm.", "The rain stopped; sun and wind dry water instead of adding more."), // lỗi: nhầm nắng gió làm thêm nước
        o("s3-st-apply-de2", "B", "Nước bay hơi, sớm khô", "Evaporates and dries", "Đỉnh thật! Nắng ấm cùng gió thổi giúp nước bay hơi rất nhanh, sân sớm khô ráo.", "Awesome! Warm sun and wind speed up evaporation so the yard dries fast.", true),
        o("s3-st-apply-de2", "C", "Vũng nước đóng băng cứng", "Puddle freezes solid hard", "Trời nắng ấm làm nước bay hơi chứ không làm nước đóng băng.", "Warm sunlight evaporates water; it does not freeze puddles.")  // lỗi: nhầm nắng làm đóng băng
      ], "Nắng và gió làm tăng tốc độ bay hơi nên vũng nước nhanh chóng khô ráo.", "Sun and wind speed up evaporation, so the puddle dries quickly.")
      ],
      games: [
        { id: "s3-st-three-game1", type: "classify", kind: 'connect', prompt: {"vi":"Xếp mỗi vật vào đúng thể rắn, lỏng hay khí.","en":"Sort each item into solid, liquid, or gas."}, explain: {"vi":"Chất rắn có hình riêng, chất lỏng chảy theo vật chứa, còn chất khí lan toả khắp nơi.","en":"Solids keep their shape, liquids flow to fit containers, and gases spread everywhere."},
          buckets: [{ id: 'b1', label: {"vi":"Thể rắn","en":"Solid"} }, { id: 'b2', label: {"vi":"Thể lỏng","en":"Liquid"} }, { id: 'b3', label: {"vi":"Thể khí","en":"Gas"} }],
          items: [
            card("s3-st-three-game1", 1, "Viên đá lạnh", "Ice cube", { bucket: 'b1', feedback: {"vi":"Chuẩn rồi! Viên đá giữ nguyên hình dạng riêng nên thuộc thể rắn.","en":"Right! An ice cube keeps its own shape, so it is a solid."} }),
            card("s3-st-three-game1", 2, "Cốc sữa tươi", "Glass of milk", { bucket: 'b2', feedback: {"vi":"Giỏi lắm! Sữa chảy được và mang hình dạng chiếc cốc nên là thể lỏng.","en":"Well done! Milk flows and takes the cup shape, so it is a liquid."} }),
            card("s3-st-three-game1", 3, "Khí trong bóng bay", "Air in balloon", { bucket: 'b3', feedback: {"vi":"Tuyệt vời! Không khí bên trong quả bóng bay lan đều, thuộc thể khí.","en":"Awesome! Air inside the balloon spreads out and is a gas."} }),
            card("s3-st-three-game1", 4, "Thước gỗ thẳng", "Wooden ruler", { bucket: 'b1', feedback: {"vi":"Chính xác! Thước gỗ cứng, có hình dạng cố định nên ở thể rắn.","en":"Correct! A wooden ruler is firm with a fixed shape, so it is a solid."} })] },
        { id: "s3-st-change-game2", type: "order", kind: 'connect', prompt: {"vi":"Xếp đúng thứ tự nước đổi thể khi gặp nắng rồi gặp lạnh.","en":"Put water state changes in order from ice to drops."}, explain: {"vi":"Nước rắn gặp nóng chảy thành lỏng, bay thành hơi, gặp lạnh lại ngưng tụ thành giọt.","en":"Solid ice melts to liquid, evaporates to vapour, and cools to condense into drops."},
          wrongFeedback: {"vi":"Chưa đúng thứ tự. Con nhìn lại từng hình: việc nào xảy ra trước?","en":"Not in order yet. Look at each picture again: what happens first?"},
          items: [
            card("s3-st-change-game2", 1, "Viên đá rắn", "Solid ice cube"),
            card("s3-st-change-game2", 2, "Nóng chảy thành nước", "Melts into water"),
            card("s3-st-change-game2", 3, "Bay hơi lên trời", "Evaporates into air"),
            card("s3-st-change-game2", 4, "Ngưng tụ thành giọt", "Condenses into drops")] }
      ] },
    { id: 'on-tnxh3-heat', title: {"vi":"Ôn tập · Nóng và lạnh","en":"Review · Hot and cold"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng.","en":"Look at the pictures and pick the right answer."},
      reviews: ["s3-heat"],
      levels: [
        { key: "s3-ht-flow", title: {"vi":"Chiều truyền nhiệt từ vật nóng sang vật lạnh và nhiệt kế","en":"Heat flow from hot to cold and thermometers"}, count: 2 },
        { key: "s3-ht-safe", title: {"vi":"Vật dẫn nhiệt, cách nhiệt và đọc nhiệt kế an toàn","en":"Conductors, insulators and reading thermometers safely"}, count: 2 },
        { key: "s3-ht-apply", title: {"vi":"Chọn muôi, cách giữ ấm và làm nguội an toàn","en":"Choosing ladles and cooling or keeping drinks warm"}, count: 2 }],
      questions: [
      q("s3-ht-flow-de1", "connect", "s3-ht-flow", "s3-heat", "Đặt cốc nước nóng vào chậu nước mát. Nhiệt truyền theo chiều nào?", "A hot cup sits in a cool basin. Which way does heat flow?", [
        o("s3-ht-flow-de1", "A", "Từ nước mát sang nóng", "Cool water to hot water", "Nhiệt luôn đi từ nơi nóng hơn sang nơi lạnh hơn, không đi ngược lại.", "Heat always moves from hotter to cooler objects, never the reverse."), // lỗi: ngược chiều truyền nhiệt
        o("s3-ht-flow-de1", "B", "Hai bên không truyền nhiệt", "Neither passes heat to other", "Khi chạm nhau, vật nóng sẽ truyền nhiệt cho vật mát cho tới khi bằng nhau.", "When touching, the hot object passes heat to the cool one."), // lỗi: nghĩ hai vật không trao đổi nhiệt
        o("s3-ht-flow-de1", "C", "Từ nước nóng sang mát", "Hot to cool", "Chuẩn không cần chỉnh! Nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn.", "Spot on! Heat always flows from the hotter object to the cooler one.", true)
      ], "Nước nóng truyền nhiệt sang nước mát, nên cốc nước nguội dần còn chậu nước ấm lên.", "Hot water passes heat to cool water, cooling the cup and warming the basin."),
      q("s3-ht-flow-de2", "find-error", "s3-ht-flow", "s3-heat", "Nhiệt kế đo trán Minh báo 38,5°C. Minh bảo chưa sốt. Minh sai đâu?", "Minh has a 38.5°C temperature and says no fever. Where is he wrong?", [
        o("s3-ht-flow-de2", "A", "38,5°C là đã sốt rồi", "38.5°C is a fever", "Con nhớ bài rất kỹ! Thân nhiệt bình thường khoảng 37°C, nên 38,5°C là đã sốt.", "Great memory! Normal body temperature is about 37°C, so 38.5°C is a fever.", true),
        o("s3-ht-flow-de2", "B", "Nhiệt kế chỉ đo nước", "Thermometers only measure water", "Nhiệt kế y tế chuyên dùng đo nhiệt độ cơ thể để biết có sốt không.", "A medical thermometer checks body temperature to spot a fever."), // lỗi: nhầm công dụng nhiệt kế y tế
        o("s3-ht-flow-de2", "C", "Trên 50°C mới là sốt", "Fever starts above 50°C", "Cơ thể người bình thường khoảng 37°C, trên 37,5°C đến 38°C đã là sốt rồi.", "Normal is around 37°C, so 38.5°C is already a fever.")  // lỗi: nhầm ngưỡng sốt
      ], "Nhiệt độ cơ thể bình thường khoảng 37°C; mức 38,5°C báo hiệu đã sốt, cần báo người lớn.", "Normal body temperature is about 37°C; 38.5°C means fever, so tell an adult."),
      q("s3-ht-safe-de1", "connect", "s3-ht-safe", "s3-heat", "Nhìn nồi canh trên bếp. Vì sao hai quai nồi được bọc nhựa dày?", "Look at the soup pot on the stove. Why are its handles wrapped in plastic?", [
        o("s3-ht-safe-de1", "A", "Nhựa làm nồi nóng hơn", "To make the pot hotter", "Nhựa dẫn nhiệt kém, bọc nhựa để ngăn nóng chứ không làm nồi nóng thêm.", "Plastic blocks heat instead of making the pot hotter."), // lỗi: nhầm nhựa dẫn nhiệt tốt
        o("s3-ht-safe-de1", "B", "Nhựa cách nhiệt, đỡ nóng", "Plastic blocks heat", "Xuất sắc! Nhựa là vật cách nhiệt, giúp người lớn cầm quai nồi mà không bị bỏng.", "Excellent! Plastic is an insulator, helping adults hold handles safely.", true),
        o("s3-ht-safe-de1", "C", "Làm chiếc nồi nặng thêm nữa", "To make the pot much heavier", "Nhựa rất nhẹ, bọc nhựa vào quai nồi là để cách nhiệt an toàn.", "Plastic is light; handles use plastic to keep heat away from hands.")  // lỗi: nhầm mục đích bọc nhựa
      ], "Thân nồi bằng kim loại dẫn nhiệt tốt, còn quai bọc nhựa cách nhiệt để tránh bỏng tay.", "The metal pot conducts heat, while plastic handles insulate to prevent burns."),
      q("s3-ht-safe-de2", "real-world", "s3-ht-safe", "s3-heat", "Mẹ đang đun ấm nước sôi. Con chọn cách nào để an toàn?", "Mum is boiling a kettle on the stove. Which choice keeps you safe?", [
        o("s3-ht-safe-de2", "A", "Tự nhấc ấm", "Lift the hot kettle", "Nước sôi và ấm rất nóng, con tuyệt đối không tự chạm vào kẻo bỏng.", "Boiling water and kettles are very hot; never touch them to avoid burns."), // lỗi: chạm vào vật nóng
        o("s3-ht-safe-de2", "B", "Chạy gần bếp", "Play near the stove", "Chạy gần bếp dễ va làm đổ nước sôi, rất nguy hiểm con nhé.", "Running near a stove can tip hot water over, which is unsafe."), // lỗi: đùa nghịch gần nguồn nhiệt
        o("s3-ht-safe-de2", "C", "Đứng xa bếp", "Stay away from stove", "Rất ngoan và an toàn! Con đứng xa bếp, để người lớn nấu và rót nước sôi.", "Very safe choice! Stay away from the stove and let adults handle hot water.", true)
      ], "Khi có bếp nóng hay nước sôi, con luôn đứng xa và để người lớn làm.", "Around hot stoves and boiling water, always stay back and let adults handle it."),
      q("s3-ht-apply-de1", "connect", "s3-ht-apply", "s3-heat", "Mẹ khuấy nồi canh nóng. Mẹ nên chọn muôi nào đỡ nóng tay?", "Mum stirs hot soup on the stove. Which ladle stays cool in hand?", [
        o("s3-ht-apply-de1", "A", "Muôi cán gỗ", "Wood-handle ladle", "Hợp lí quá! Gỗ cách nhiệt tốt nên giúp mẹ khuấy canh mà không bị nóng tay.", "Very sensible! Wood insulates well, keeping hands cool while stirring soup.", true),
        o("s3-ht-apply-de1", "B", "Muôi sắt trần", "Bare iron ladle", "Sắt dẫn nhiệt rất nhanh nên cầm cán sắt trần sẽ rất nóng tay.", "Iron conducts heat fast, so a bare iron handle gets very hot."), // lỗi: chọn vật dẫn nhiệt làm cán
        o("s3-ht-apply-de1", "C", "Muôi đồng trần", "Bare copper ladle", "Đồng cũng là kim loại dẫn nhiệt mạnh, cầm lâu sẽ rất nóng tay.", "Copper is a metal that conducts heat fast and gets too hot to hold.")  // lỗi: chọn kim loại dẫn nhiệt tốt
      ], "Gỗ dẫn nhiệt kém nên dùng làm cán muôi giúp giữ an toàn khi nấu ăn.", "Wood conducts heat poorly, making ladle handles safe for cooking."),
      q("s3-ht-apply-de2", "find-error", "s3-ht-apply", "s3-heat", "Muốn sữa ấm lâu nguội, Bi mở nắp trước quạt. Bi sai đâu?", "To keep milk warm longer, Bi opens the lid by a fan. Why wrong?", [
        o("s3-ht-apply-de2", "A", "Gió quạt làm sữa sôi", "Fan wind makes milk boil", "Gió quạt mát làm nhiệt bay đi nhanh chứ không làm sữa nóng thêm.", "Cool fan wind carries heat away; it never makes milk boil."), // lỗi: nhầm gió làm nóng sữa
        o("s3-ht-apply-de2", "B", "Làm sữa nguội rất nhanh", "Cools milk fast", "Chuẩn ghê! Mở nắp và bật quạt làm nhiệt thoát đi rất nhanh nên sữa mau nguội.", "Spot on! Opening the lid by a fan lets heat escape quickly.", true),
        o("s3-ht-apply-de2", "C", "Cốc sữa biến thành viên đá", "Milk turns into solid ice", "Gió quạt chỉ làm sữa nguội bằng nhiệt độ phòng, không làm đóng băng được.", "A fan only cools milk to room temperature, not into ice.")  // lỗi: nhầm gió quạt làm đóng băng
      ], "Muốn giữ ấm lâu, cần đậy kín nắp và tránh gió thổi trực tiếp.", "To keep drinks warm, close the lid and keep them away from fans.")
      ],
      games: [] },
    { id: 'on-tnxh3-static', title: {"vi":"Ôn tập · Cọ xát làm nhiễm điện","en":"Review · Rubbing makes things charged"},
      goal: {"vi":"Nhìn hình, chọn đáp án đúng, rồi chơi trò xếp hình.","en":"Look at the pictures and pick the right answer, then play the picture game."},
      reviews: ["s3-static"],
      levels: [
        { key: "s3-sc-rub", title: {"vi":"Nhiễm điện do cọ xát và lực hút vật nhẹ","en":"Static electricity from rubbing and attracting light bits"}, count: 2 },
        { key: "s3-sc-storm", title: {"vi":"Sấm sét và quy tắc an toàn khi có dông","en":"Thunder, lightning and storm safety rules"}, count: 2 },
        { key: "s3-sc-apply", title: {"vi":"Giải thích bụi bám quạt, tất dính và tia lửa nhỏ","en":"Explaining dusty fans, clinging socks and tiny sparks"}, count: 2 }],
      questions: [
      q("s3-sc-rub-de1", "explain", "s3-sc-rub", "s3-static", "Cọ thước nhựa vào áo len rồi đưa gần giấy. Chuyện gì xảy ra?", "Rub a plastic ruler on wool, then hold it near paper bits. What happens?", [
        o("s3-sc-rub-de1", "A", "Vụn giấy biến thành nước", "Paper bits turn to water", "Cọ xát không làm giấy biến thành nước, mà giúp thước hút được giấy nhẹ.", "Rubbing does not melt paper; it makes the ruler attract light bits."), // lỗi: nhầm thay đổi vật chất
        o("s3-sc-rub-de1", "B", "Thước nhựa chảy mềm ra", "Plastic ruler melts right away", "Cọ nhẹ vào áo len chỉ tạo điện tích nhỏ, không làm thước nhựa chảy ra.", "Rubbing wool only creates static charge; it does not melt plastic."), // lỗi: nhầm cọ xát làm chảy nhựa
        o("s3-sc-rub-de1", "C", "Thước nhựa hút vụn giấy", "Ruler attracts paper", "Chính xác tuyệt đối! Sau khi cọ xát với áo len, thước nhựa hút được các vụn giấy nhẹ.", "Absolutely right! After rubbing wool, the plastic ruler pulls up light paper bits.", true)
      ], "Nhiều vật sau khi cọ xát có khả năng hút các vật nhẹ như vụn giấy.", "Many objects can attract light things like paper bits after being rubbed."),
      q("s3-sc-rub-de2", "what-if", "s3-sc-rub", "s3-static", "Ngày hanh khô, chải lược nhựa rồi đưa sát tóc. Tóc sẽ sao?", "On a dry day, brush dry hair with a plastic comb. Hold comb near hair?", [
        o("s3-sc-rub-de2", "A", "Tóc bị hút theo lược", "Hair sticks to comb", "Con đoán hay lắm! Lược nhựa cọ xát với tóc khô nên hút các sợi tóc nhẹ bay theo.", "Great guess! Rubbing charges the plastic comb, so light hairs lift toward it.", true),
        o("s3-sc-rub-de2", "B", "Tóc lập tức ướt sũng", "Hair gets soaking wet fast", "Chải lược nhựa không tạo ra nước, mà làm sợi tóc nhẹ bị hút về phía lược.", "Brushing with plastic does not make water; it lifts dry hair strands."), // lỗi: nhầm hiện tượng tĩnh điện
        o("s3-sc-rub-de2", "C", "Lược nhựa tự đổi màu", "Plastic comb changes colour", "Màu chiếc lược vẫn giữ nguyên, chỉ có sợi tóc nhẹ bị hút lên theo lược.", "The comb keeps its colour; only light strands of hair get attracted.")  // lỗi: nhầm tính chất vật lí
      ], "Lược nhựa cọ xát với tóc khô tạo lực hút làm các sợi tóc nhẹ bay theo lược.", "Rubbing a plastic comb on dry hair creates a pull that lifts hair strands."),
      q("s3-sc-storm-de1", "real-world", "s3-sc-storm", "s3-static", "Trời nổi mây đen, chớp sáng và sấm ầm ầm. Con làm gì ngay?", "Dark clouds, lightning, and loud thunder arrive. What should you do now?", [
        o("s3-sc-storm-de1", "A", "Đứng dưới gốc cây", "Stand under a tree", "Tránh xa cây cao nhé con! Sét rất dễ đánh trúng cây cao đứng một mình.", "Stay away from tall trees! Lightning often strikes tall lone trees."), // lỗi: trú mưa dưới cây cao dễ bị sét đánh
        o("s3-sc-storm-de1", "B", "Vào nhà kiên cố", "Go inside house", "Rất an toàn! Khi có dông sét, vào trong nhà kiên cố là cách bảo vệ tốt nhất.", "Very safe! Going inside a sturdy building is the best shelter in storms.", true),
        o("s3-sc-storm-de1", "C", "Ra giữa bãi trống", "Run to open field", "Đứng giữa bãi trống rất nguy hiểm khi có sét, con cần vào nhà ngay.", "Standing in an open field is unsafe during lightning; go indoors fast.")  // lỗi: ở nơi trống trải khi có sét
      ], "Khi thấy mây đen, sấm chớp, cần nhanh chóng vào nhà kiên cố để tránh sét.", "When thunder and lightning start, go inside a sturdy house right away."),
      q("s3-sc-storm-de2", "find-error", "s3-sc-storm", "s3-static", "Trời có dông sét, An rủ trú dưới cây cao. An sai đâu?", "During lightning, An asks friends to shelter under a tall tree. Why wrong?", [
        o("s3-sc-storm-de2", "A", "Sét dễ đánh cây cao", "Lightning hits tall trees", "Quá đúng! Cây cao dễ thu sét đánh xuống và cành cây còn dễ gãy khi gió to.", "So right! Lightning easily strikes tall trees, and wind can snap branches.", true),
        o("s3-sc-storm-de2", "B", "Dưới cây tối không thấy", "Too dark under the tree", "Nguy hiểm lớn nhất là sét rất dễ đánh trúng cây cao đứng ngoài trời.", "The biggest danger is that lightning strikes tall outdoor trees."), // lỗi: chưa nêu đúng nguy cơ sét
        o("s3-sc-storm-de2", "C", "Cây cao làm mưa to", "Tall trees make harder rain", "Cây không làm mưa to thêm, nhưng trú dưới cây cao rất dễ bị sét đánh.", "Trees do not make rain heavier, yet lightning can strike them easily.")  // lỗi: hiểu sai nguyên nhân mưa
      ], "Không bao giờ trú dưới cây cao, cột điện hay bãi trống khi trời có dông sét.", "Never shelter under tall trees, poles, or open fields during a thunderstorm."),
      q("s3-sc-apply-de1", "connect", "s3-sc-apply", "s3-static", "Cánh quạt quay lâu bị bám bụi mịn ở mép. Vì sao vậy?", "Fan blades collect fine dust along their edges over time. Why?", [
        o("s3-sc-apply-de1", "A", "Mép cánh quạt có bôi keo", "Blades are coated with glue", "Cánh quạt không có keo đâu, bụi bám do cánh quạt cọ xát với không khí.", "There is no glue; spinning blades rub against air and attract dust."), // lỗi: nghĩ có keo trên cánh quạt
        o("s3-sc-apply-de1", "B", "Cọ xát không khí hút bụi", "Rubbing air attracts dust", "Giải thích chuẩn quá! Cánh quạt quay cọ xát với không khí nên hút các hạt bụi nhẹ.", "Great explanation! Spinning blades rub the air and pull in tiny dust bits.", true),
        o("s3-sc-apply-de1", "C", "Quạt tự nhả bụi xám", "Fan makes its own dust", "Quạt không tạo ra bụi, nó hút bụi nhẹ trong không khí nhờ cọ xát.", "Fans do not make dust; they attract airborne dust through rubbing.")  // lỗi: nghĩ quạt tự tạo ra bụi
      ], "Cánh quạt quay nhanh cọ xát vào không khí nên hút các hạt bụi nhỏ li ti.", "Fast-spinning fan blades rub against air, creating static that attracts fine dust."),
      q("s3-sc-apply-de2", "what-if", "s3-sc-apply", "s3-static", "Tối hanh khô, cởi áo len nhanh trong phòng tối. Con thấy gì?", "On a dry winter night, take off a wool sweater fast in the dark. What happens?", [
        o("s3-sc-apply-de2", "A", "Áo len bốc cháy to", "Sweater bursts into big flames", "Không cháy đâu con! Chỉ có tiếng lách tách và vài tia sáng tí hon vô hại.", "It will not catch fire! Only tiny harmless sparks and crackles appear."), // lỗi: nhầm tia lửa tĩnh điện với cháy
        o("s3-sc-apply-de2", "B", "Áo len ướt như giặt", "Sweater gets soaking wet", "Áo len vẫn khô ráo, chỉ có tiếng nổ lách tách nhỏ do cọ xát.", "The sweater stays dry; rubbing only causes tiny crackles and sparks."), // lỗi: nhầm hiện tượng
        o("s3-sc-apply-de2", "C", "Tiếng lách tách, tia sáng nhỏ", "Crackles and tiny sparks", "Đúng boong! Áo len cọ xát lúc trời khô tạo tiếng lách tách và tia sáng nhỏ.", "Bullseye! Wool rubbing in dry air makes tiny crackles and little sparks.", true)
      ], "Cởi áo len ngày hanh khô tạo cọ xát, phát ra tiếng lách tách và tia sáng nhỏ.", "Taking off wool in dry air creates rubbing, causing tiny crackles and sparks.")
      ],
      games: [
        { id: "s3-sc-storm-game2", type: "order", kind: 'connect', prompt: {"vi":"Xếp đúng thứ tự xử lí an toàn khi trời sắp có dông sét.","en":"Put the safety steps for a thunderstorm in the right order."}, explain: {"vi":"Khi thấy mây đen sấm chớp, dừng chơi ngay, tránh cây cao và vào nhà kiên cố.","en":"When storm clouds gather, stop playing, avoid tall trees, and go inside a sturdy house."},
          wrongFeedback: {"vi":"Chưa đúng thứ tự. Con nhìn lại từng hình: việc nào xảy ra trước?","en":"Not in order yet. Look at each picture again: what happens first?"},
          items: [
            card("s3-sc-storm-game2", 1, "Thấy mây đen tới", "See dark clouds"),
            card("s3-sc-storm-game2", 2, "Dừng chơi ngoài sân", "Stop outdoor play"),
            card("s3-sc-storm-game2", 3, "Tránh xa cây cao", "Leave tall trees"),
            card("s3-sc-storm-game2", 4, "Vào nhà kiên cố", "Enter sturdy house")] }
      ] }
  ];
})(typeof window === 'undefined' ? globalThis : window);

/* b8-body-overview widget: "b8-body-overview/organ-match". Version 3: three games, guess first and only then see the result
 * (above or below the diaphragm; which system a part belongs to; which system helps another). Only the first guess of a case counts.
 * Left of the picture = the person's RIGHT (liver); heart and stomach lean to the person's left (viewer's right).
 * No state may say what the kidneys do (b8bo-p1), that blood carries oxygen (b8bo-p2) or hormones (b8bo-p6),
 * where the liver is (b8bo-a3), or which control system is fast and which is slow (b8bo-a2). */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;

  var SYSTEMS = [
    { id: 'movement', vi: 'Hệ vận động', en: 'Musculoskeletal', roleVi: 'nâng đỡ, bảo vệ và cử động cơ thể', roleEn: 'supports, protects and moves the body' },
    { id: 'circulation', vi: 'Hệ tuần hoàn', en: 'Circulatory', roleVi: 'vận chuyển chất dinh dưỡng, khí và chất thải', roleEn: 'carries nutrients, gases and wastes' },
    { id: 'respiration', vi: 'Hệ hô hấp', en: 'Respiratory', roleVi: 'trao đổi khí O₂ và CO₂ với môi trường', roleEn: 'exchanges O₂ and CO₂ with the air' },
    { id: 'digestion', vi: 'Hệ tiêu hoá', en: 'Digestive', roleVi: 'biến đổi thức ăn và hấp thụ chất dinh dưỡng', roleEn: 'breaks down food and absorbs nutrients' },
    { id: 'excretion', vi: 'Hệ bài tiết', en: 'Excretory', roleVi: 'đưa chất thừa và cặn bã ra khỏi cơ thể', roleEn: 'removes extra substances and wastes' },
    { id: 'nervous', vi: 'Hệ thần kinh', en: 'Nervous', roleVi: 'nhận tín hiệu và gửi tín hiệu đi khắp cơ thể', roleEn: 'receives signals and sends signals around the body' },
    { id: 'endocrine', vi: 'Hệ nội tiết', en: 'Endocrine', roleVi: 'có các tuyến nằm ở nhiều nơi trong cơ thể', roleEn: 'has glands in many parts of the body' },
    { id: 'reproductive', vi: 'Hệ sinh dục', en: 'Reproductive', roleVi: 'thực hiện việc sinh sản', roleEn: 'makes reproduction possible' }
  ];

  /* cx, cy, rx, ry: the ring around the organ on the person drawn below (middle of the body x = 130); second: a second ring of the same size. */
  var ORGANS = [
    { id: 'brain', vi: 'Não bộ', en: 'Brain', system: 'nervous', cavity: 'head', cx: 130, cy: 36, rx: 34, ry: 27 },
    { id: 'lungs', vi: 'Hai lá phổi', en: 'Lungs', system: 'respiration', cavity: 'thoracic', cx: 130, cy: 156, rx: 66, ry: 54 },
    { id: 'heart', vi: 'Tim', en: 'Heart', system: 'circulation', cavity: 'thoracic', cx: 140, cy: 165, rx: 28, ry: 32 },
    { id: 'stomach', vi: 'Dạ dày', en: 'Stomach', system: 'digestion', cavity: 'abdominal', cx: 157, cy: 238, rx: 35, ry: 31 },
    { id: 'pancreas', vi: 'Tuyến tuỵ', en: 'Pancreas', system: 'endocrine', systems: ['endocrine', 'digestion'], cavity: 'abdominal', cx: 138, cy: 272, rx: 34, ry: 14 },
    { id: 'kidneys', vi: 'Thận', en: 'Kidneys', system: 'excretion', cavity: 'abdominal', cx: 76, cy: 285, rx: 17, ry: 27, second: { cx: 184, cy: 279 } },
    { id: 'femur', vi: 'Xương và cơ đùi', en: 'Thigh bone & muscle', system: 'movement', cavity: 'limb', cx: 96, cy: 382, rx: 30, ry: 33 },
    { id: 'gonads', vi: 'Tử cung (ở nữ)', en: 'Uterus (in females)', system: 'reproductive', cavity: 'abdominal', cx: 130, cy: 327, rx: 21, ry: 17 }
  ];

  function organ(id) { return ORGANS.find(function (x) { return x.id === id; }) || null; }
  function systemOf(organId) { var o = organ(organId); return o ? o.system : null; }
  function acceptsSystem(organId, sysId) {
    var o = organ(organId);
    if (!o) return false;
    return o.systems ? o.systems.indexOf(sysId) >= 0 : o.system === sysId;
  }
  function cavityOf(organId) { var o = organ(organId); return o ? o.cavity : null; }
  function diaphragmSeparates() { return { above: 'thoracic', below: 'abdominal' }; }

  function q(v, e) { return { vi: v, en: e }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- game 1: above the diaphragm, below it, or in neither cavity ---------- */
  var PLACE = { chest: q('Trong khoang ngực', 'In the chest cavity'), belly: q('Trong khoang bụng', 'In the abdominal cavity'), none: q('Không ở hai khoang này', 'In neither of the two') };
  var WHERE = [
    { id: 'back', name: q('Ống nghe', 'Stethoscope'), organ: 'lungs', order: ['chest', 'none', 'belly'],
      say: q('Bác sĩ áp ống nghe vào lưng con, nghe tiếng khí ra vào. Cơ quan phát ra tiếng ấy nằm ở đâu?', 'A doctor puts a stethoscope on your back and hears air going in and out. Where is the organ that makes this sound?'),
      why: q('Đó là phổi. Hai lá phổi nằm sát cả phía trước lẫn phía sau lồng ngực nên nghe từ lưng vẫn rõ.', 'It is the lungs. They lie close to both the front and the back of the rib cage, so you can hear them from behind.') },
    { id: 'rumble', name: q('Bụng kêu', 'A noisy belly'), cavity: 'abdominal', ring: { cx: 128, cy: 298, rx: 34, ry: 23 }, order: ['none', 'chest', 'belly'],
      say: q('Đang ngồi học, con nghe người mình kêu ùng ục. Ruột đang đẩy thức ăn đi. Ruột nằm ở đâu?', 'You are studying and hear a rumble inside you. Your gut is moving food along. Where is the gut?'),
      why: q('Ruột nằm dưới cơ hoành. Phần lớn những tiếng ùng ục như vậy là bình thường.', 'The gut lies below the diaphragm. Most rumbles like this are normal.') },
    { id: 'climb', name: q('Leo cầu thang', 'Climbing stairs'), organ: 'femur', order: ['belly', 'chest', 'none'],
      say: q('Leo năm tầng cầu thang, con thấy mỏi. Các cơ đang mỏi nhất nằm ở đùi. Đùi ở đâu so với hai khoang?', 'After five flights of stairs you feel tired. The most tired muscles are in your thighs. Where are the thighs?'),
      why: q('Hai khoang này chỉ có trong thân. Cơ đùi bọc quanh xương đùi, ở chân.', 'These two cavities are only in the trunk. The thigh muscles wrap around the thigh bone, in the leg.') },
    { id: 'ribs', name: q('Xương sườn che', 'Behind the ribs'), organ: 'kidneys', order: ['chest', 'belly', 'none'],
      say: q('Hai quả thận nằm sát lưng, phần trên được xương sườn che. Thận nằm ở đâu?', 'The two kidneys lie against the back, and ribs cover their upper part. Where are the kidneys?'),
      why: q('Xương sườn che cả một phần khoang bụng. Muốn biết khoang nào, con xem cơ quan ở trên hay dưới cơ hoành.', 'Ribs cover part of the abdominal cavity too. To tell the cavity, see if the organ is above or below the diaphragm.') },
    { id: 'phone', name: q('Số điện thoại', 'A phone number'), organ: 'brain', order: ['belly', 'none', 'chest'],
      say: q('Con đọc thuộc lòng số điện thoại của mẹ. Cơ quan giúp con nhớ nằm ở đâu?', 'You say your mother’s phone number by heart. Where is the organ that helps you remember?'),
      why: q('Đó là não, nằm trong hộp sọ. Người ta hay nói “nhớ trong lòng”, nhưng nhớ là việc của não.', 'It is the brain, inside the skull. We say "by heart", but remembering is the brain’s job.') },
    { id: 'pulse', name: q('Mạch ở cổ tay', 'Pulse at the wrist'), organ: 'heart', order: ['chest', 'belly', 'none'],
      say: q('Con đặt hai ngón tay lên cổ tay và thấy mạch đập. Cơ quan tạo ra nhịp đập ấy nằm ở đâu?', 'You put two fingers on your wrist and feel a beat. Where is the organ that makes this beat?'),
      why: q('Đó là tim. Tim đập trong khoang ngực, nhưng nhịp đập truyền theo mạch máu tới tận cổ tay.', 'It is the heart. It beats in the chest cavity, but the beat travels along the blood vessels to the wrist.') }
  ];
  WHERE.forEach(function (c) {
    c.cavity = c.cavity || cavityOf(c.organ); c.ring = c.ring || organ(c.organ);
    c.result = c.cavity === 'thoracic' ? 'chest' : c.cavity === 'abdominal' ? 'belly' : 'none';
  });

  /* ---------- game 2: a part of the body; which system does it belong to? ---------- */
  var SYS = {};
  SYSTEMS.forEach(function (s) { SYS[s.id] = q(s.vi, s.en); });
  SYS.nervous = q('Hệ thần kinh và giác quan', 'Nervous, with the senses');
  var PART = [
    { id: 'nose', name: q('Ngạt mũi', 'Blocked nose'), part: q('Mũi', 'Nose'), ring: { cx: 130, cy: 50, rx: 15, ry: 15 }, order: ['digestion', 'respiration', 'nervous'], result: 'respiration',
      say: q('Con bị cảm, bên trong mũi sưng lên nên khó thở. Đường dẫn khí ở mũi thuộc hệ nào?', 'You have a cold. The inside of your nose is swollen and it is hard to breathe. Which system does this airway belong to?'),
      why: q('Mũi là cửa vào của đường dẫn khí. Mũi còn ngửi được mùi, nhưng chỗ đang tắc là lối đi của không khí.', 'The nose is the entrance of the airway. It can also smell, but what is blocked here is the path of the air.') },
    { id: 'tooth', name: q('Đau răng', 'Toothache'), part: q('Răng', 'Teeth'), ring: { cx: 130, cy: 65, rx: 17, ry: 12 }, order: ['digestion', 'movement', 'nervous'], result: 'digestion',
      say: q('Con đau răng nên nhai cơm mãi mới xong. Răng thuộc hệ nào?', 'You have a toothache, so chewing takes you a long time. Which system do teeth belong to?'),
      why: q('Răng cắt và nghiền thức ăn. Răng cứng gần như xương nhưng làm việc cho hệ tiêu hoá.', 'Teeth cut and grind food. They are hard like bone, but they work for the digestive system.') },
    { id: 'bruise', name: q('Vết bầm', 'A bruise'), part: q('Vết bầm', 'Bruise'), ring: { cx: 32, cy: 226, rx: 17, ry: 20 }, order: ['circulation', 'movement', 'excretion'], result: 'circulation',
      say: q('Con va tay vào cạnh bàn. Da không rách mà vẫn hiện vết bầm. Bộ phận bị vỡ dưới da thuộc hệ nào?', 'You knock your arm on a table edge. The skin is not cut, yet a bruise appears. Which system owns the parts that broke under the skin?'),
      why: q('Những mạch máu rất nhỏ bị vỡ, máu rỉ ra và nằm lại dưới da.', 'Tiny blood vessels broke. Blood leaked out and stayed under the skin.') },
    { id: 'thyroid', name: q('Khám cổ', 'A neck check'), part: q('Tuyến giáp', 'Thyroid'), ring: { cx: 130, cy: 86, rx: 19, ry: 11 }, order: ['respiration', 'circulation', 'endocrine'], result: 'endocrine',
      say: q('Bác sĩ khám tuyến giáp ở phía trước cổ con. Tuyến này tiết ra hormone. Nó thuộc hệ nào?', 'A doctor checks the thyroid at the front of your neck. This gland makes hormones. Which system does it belong to?'),
      why: q('Tuyến tiết hormone thì thuộc hệ nội tiết, dù nằm ở cổ, gần đường dẫn khí.', 'A gland that makes hormones belongs to the endocrine system, even though it sits in the neck near the airway.') },
    { id: 'board', name: q('Chữ trên bảng', 'Words on the board'), part: q('Mắt', 'Eyes'), ring: { cx: 130, cy: 37, rx: 29, ry: 12 }, order: ['movement', 'endocrine', 'nervous'], result: 'nervous',
      say: q('Ngồi cuối lớp, con thấy chữ trên bảng bị mờ. Mắt thuộc hệ nào?', 'From the back of the class, the words on the board look blurred. Which system do the eyes belong to?'),
      why: q('Mắt nhận ánh sáng rồi báo về não. Nhìn bảng hay bị mờ thì con nói với bố mẹ để đi đo mắt.', 'The eyes take in light and report to the brain. If the board often looks blurred, tell your parents and have your eyes tested.') },
    { id: 'ankle', name: q('Trẹo chân', 'Twisted ankle'), part: q('Cổ chân', 'Ankle'), ring: { cx: 96, cy: 436, rx: 30, ry: 17 }, order: ['circulation', 'movement', 'nervous'], result: 'movement',
      say: q('Con bước hụt, khớp cổ chân bị trẹo, vừa sưng vừa đau. Khớp thuộc hệ nào?', 'You miss a step and twist your ankle joint. It swells and hurts. Which system do joints belong to?'),
      why: q('Dây chằng giữ các xương ở khớp bị kéo quá mức. Khớp, xương và cơ cùng thuộc hệ vận động.', 'The ligaments that hold the bones together at the joint were pulled too far. Joints, bones and muscles all belong to this system.') }
  ];

  /* ---------- game 3: one system leans on another; from -> to, and one of the two is asked ---------- */
  var HELP = [
    { id: 'smell', name: q('Mùi cá kho', 'Smell of fish stew'), from: 'nervous', to: 'digestion', ask: 'from', gives: q('Báo tin', 'A message'), order: ['nervous', 'respiration', 'circulation'],
      say: q('Con mới ngửi mùi cá kho, chưa ăn miếng nào mà nước bọt đã ứa ra. Hệ nào báo cho hệ tiêu hoá?', 'You only smell fish stew and have not eaten a bite, yet your mouth waters. Which system tells the digestive system?'),
      why: q('Mũi nhận mùi và báo về não. Não gửi tín hiệu tới tuyến nước bọt để chuẩn bị đón thức ăn.', 'The nose picks up the smell and reports to the brain. The brain signals the salivary glands to get ready for food.') },
    { id: 'milk', name: q('Cốc sữa', 'A glass of milk'), from: 'digestion', to: 'movement', ask: 'from', gives: q('Calcium', 'Calcium'), order: ['movement', 'digestion', 'respiration'],
      say: q('Xương cần calcium để chắc. Hệ nào lấy calcium trong cốc sữa ra cho cơ thể dùng?', 'Bones need calcium to be strong. Which system takes the calcium out of a glass of milk for the body to use?'),
      why: q('Ruột non hấp thụ calcium. Xương nằm trong hệ vận động nhưng không tự lấy được calcium từ sữa.', 'The small intestine absorbs calcium. Bones are in the movement system, but they cannot take calcium from milk by themselves.') },
    { id: 'breath', name: q('Hít vào', 'Breathing in'), from: 'movement', to: 'respiration', ask: 'from', gives: q('Sức co của cơ', 'Muscle pull'), order: ['digestion', 'movement', 'endocrine'],
      say: q('Con hít vào được là nhờ cơ hoành và các cơ giữa xương sườn co lại. Hệ hô hấp đang nhờ hệ nào?', 'You can breathe in because the diaphragm and the muscles between the ribs contract. Which system is helping the respiratory system?'),
      why: q('Cơ co làm lồng ngực rộng ra, không khí mới vào phổi. Cơ là một phần của hệ vận động.', 'Contracting muscles make the chest wider, and then air enters the lungs. Muscles are part of the movement system.') },
    { id: 'marrow', name: q('Tuỷ đỏ', 'Red marrow'), from: 'movement', to: 'circulation', ask: 'to', gives: q('Tế bào máu', 'Blood cells'), order: ['respiration', 'digestion', 'circulation'],
      say: q('Trong xương có tuỷ đỏ, nơi làm ra các tế bào máu. Ngoài việc nâng đỡ cơ thể, xương còn giúp hệ nào?', 'Bones hold red marrow, which makes blood cells. Besides holding you up, which system do bones help?'),
      why: q('Máu chảy trong hệ tuần hoàn. Tế bào máu mới lại ra đời ở trong xương.', 'Blood flows in the circulatory system, yet new blood cells are made inside bones.') },
    { id: 'grow', name: q('Quần ngắn đi', 'Trousers too short'), from: 'endocrine', to: 'movement', ask: 'from', gives: q('Hormone', 'Hormone'), order: ['nervous', 'circulation', 'endocrine'],
      say: q('Quần năm ngoái giờ đã ngắn. Tuyến yên, một tuyến nhỏ ở đầu, tiết hormone làm xương dài ra. Hệ nào đang điều khiển xương?', 'Last year’s trousers are too short. The pituitary, a small gland in the head, makes a hormone that lengthens bones. Which system is in control here?'),
      why: q('Tuyến yên nằm ngay dưới não nhưng ra lệnh bằng hormone, nên nó thuộc hệ nội tiết.', 'The pituitary sits just under the brain, but it gives orders with a hormone, so it is endocrine.') },
    { id: 'rice', name: q('Bát cơm', 'A bowl of rice'), from: 'circulation', to: 'movement', ask: 'from', gives: q('Đường', 'Sugar'), order: ['circulation', 'digestion', 'nervous'],
      say: q('Ruột đã lấy được đường từ bát cơm. Cơ tay ở xa ruột cũng cần đường ấy. Hệ nào mang đường tới?', 'Your gut has taken sugar from a bowl of rice. Your arm muscles, far from the gut, need that sugar. Which system brings it?'),
      why: q('Hệ tiêu hoá làm xong phần mình ở ruột. Máu chở đường đi tiếp tới cơ tay.', 'The digestive system finishes its part in the gut. Blood then carries the sugar on to the arm muscles.') }
  ];
  HELP.forEach(function (c) { c.result = c[c.ask]; });

  /* ---------- pictures ---------- */
  var SHORT = { movement: q('Vận động', 'Movement'), circulation: q('Tuần hoàn', 'Circulation'), respiration: q('Hô hấp', 'Breathing'), digestion: q('Tiêu hoá', 'Digestion'), nervous: q('Thần kinh', 'Nervous'), endocrine: q('Nội tiết', 'Hormones') };
  function pa(d, f, s, w, cls) {
    return '<path ' + (cls ? 'class="' + cls + '" ' : '') + 'd="' + d + '" fill="' + (f || 'none') + '" stroke="' + (s || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + s + '</g>'; }
  function limb(d, w) { return pa(d, 'none', '#9a3412', w + 4) + pa(d, 'none', '#ffedd5', w); }
  function text(x, y, b, color, size, anchor) { return KL.svg.t(x, y, b.vi, b.en, { size: size || 23, weight: 700, fill: color || '#0f172a', anchor: anchor || 'middle' }); }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  function mark(x, y) { return text(x, y, q('?', '?'), '#64748b', 46); }
  function brain() { return pa('M-26,8C-36,-6 -26,-24 -10,-22C-2,-32 18,-30 22,-18C36,-14 34,6 22,8C14,18 -14,18 -26,8Z', '#fbcfe8', '#9d174d', 2.5, 'brain-shape') + pa('M0,-26V12M-22,-6C-14,-12 -10,-2 -4,-8M22,-6C14,-12 10,-2 4,-8M-14,8C-10,2 -6,6 -4,2M14,8C10,2 6,6 4,2', 'none', '#9d174d', 2); }
  function lungs() { return pa('M-14,-52C-40,-56 -58,-10 -56,34C-40,36 -22,28 -14,20Z', '#fbcfe8', '#be185d', 2.5, 'lung-shape') + pa('M14,-52C40,-56 58,-10 56,34C44,36 36,30 32,18C22,8 14,-4 14,-14Z', '#fbcfe8', '#be185d', 2.5, 'lung-shape') + pa('M0,-80V-58L-12,-40M0,-58L12,-40', 'none', '#64748b', 5); }
  function heart() { return pa('M-2,-18C-16,-30 -30,-12 -16,6L6,28C22,14 30,-2 22,-16C14,-28 2,-26 -2,-18Z', '#dc2626', '#7f1d1d', 2.5, 'heart-shape') + pa('M2,-20C2,-34 14,-34 14,-24M-6,-20V-34', 'none', '#7f1d1d', 4); }
  function gut() { var d = 'M-34,2H30C42,2 42,18 30,18H-24C-36,18 -36,34 -24,34H28C40,34 40,50 28,50H-4'; return pa(d, 'none', '#9a3412', 14) + pa(d, 'none', '#fdba74', 8, 'gut-shape'); }
  function thigh() { return pa('M-12,-26C-20,-12 -16,10 -12,24H12C16,10 20,-12 12,-26Z', '#ef4444', '#991b1b', 2.5, 'muscle-shape') + pa('M0,-28V26', 'none', '#94a3b8', 11) + pa('M0,-28V26', 'none', '#f8fafc', 7, 'bone-shape'); }
  function gland() { return pa('M-4,-12C-22,-26 -34,0 -20,16C-12,22 -8,8 0,6C8,8 12,22 20,16C34,0 22,-26 4,-12Z', '#ddd6fe', '#7c3aed', 2.5, 'gland-shape'); }
  var ICON = { movement: function () { return at(0, 0, 1, thigh()); }, circulation: function () { return at(-2, 2, 0.95, heart()); }, respiration: function () { return at(0, 6, 0.55, lungs()); }, digestion: function () { return at(0, -20, 0.8, gut()); }, nervous: function () { return at(0, 6, 1, brain()); }, endocrine: function () { return at(0, 2, 1, gland()); } };
  function tile(x, y, id, open) {
    return '<rect x="' + x + '" y="' + y + '" width="152" height="124" rx="14" fill="#ffffff" stroke="' + (open ? '#1d4ed8' : '#94a3b8') + '" stroke-width="2.5"/>' +
      (id ? at(x + 76, y + 38, 1, ICON[id]()) + text(x + 76, y + 88, SHORT[id]) : mark(x + 76, y + 78));
  }
  /** A person from the front, middle x = 130, about 460 high: 'plain', 'organs' (inside, with the diaphragm), 'face' or 'bruise'. */
  function person(look) {
    var out = limb('M46,132L30,214L34,280', 18) + limb('M214,132L230,214L226,280', 18) + limb('M96,338V440L88,452', 44) + limb('M164,338V440L172,452', 44) +
      '<ellipse cx="130" cy="42" rx="40" ry="38" fill="#ffedd5" stroke="#9a3412" stroke-width="2.5"/>' +
      pa('M108,76V88C70,92 52,102 50,128L56,250C58,300 70,340 72,352H188C190,340 202,300 204,250L210,128C208,102 190,92 152,88V76', '#ffedd5', '#9a3412', 2.5);
    if (look !== 'organs') out += pa('M64,296H196L190,352V392H140V362H120V392H70V352Z', '#93c5fd', '#1e3a8a', 2.5);
    if (look === 'face' || look === 'bruise') out += '<ellipse cx="114" cy="37" rx="8" ry="5" fill="#ffffff" stroke="#334155" stroke-width="2"/><ellipse cx="146" cy="37" rx="8" ry="5" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="114" cy="37" r="3" fill="#334155"/><circle cx="146" cy="37" r="3" fill="#334155"/>' +
      pa('M130,42L125,54H134', 'none', '#9a3412', 2.5) + pa('M118,63Q130,72 142,63Z', '#ffffff', '#9a3412', 2);
    if (look === 'bruise') out += pa('M24,220C24,212 40,214 39,226C40,236 25,238 24,220Z', '#a78bfa', '#6d28d9', 1.5, 'bruise');
    if (look === 'organs') out += at(130, 43, 0.92, brain()) + at(130, 164, 1, lungs()) + at(138, 168, 0.8, heart()) +
      /* kidneys: the person's right one (left of the picture) lies a little lower, under the liver */
      pa('M80,268C66,264 64,306 80,302C87,299 81,291 81,285C81,279 87,271 80,268Z', '#b45309', '#7c2d12', 2.5, 'kidney-shape') + pa('M180,262C194,258 196,300 180,296C173,293 179,285 179,279C179,273 173,265 180,262Z', '#b45309', '#7c2d12', 2.5, 'kidney-shape') +
      at(130, 230, 1, pa('M14,-18C22,-14 26,-12 38,-12C56,-8 52,24 30,28C16,30 4,24 0,16C10,16 20,12 18,2Z', '#fecaca', '#b91c1c', 2.5, 'stomach-shape') + pa('M-56,-2C-40,-20 -4,-20 18,-14C16,0 0,8 -10,14C-22,28 -48,34 -56,22Z', '#92400e', '#451a03', 2.5, 'liver-shape')) +
      pa('M64,214C90,188 170,188 196,214', 'none', '#dc2626', 7, 'diaphragm') + at(128, 286, 0.5, gut()) + at(96, 382, 1, thigh());
    return out;
  }
  function ringOf(r) {
    return [r].concat(r.second || []).map(function (c) { return '<ellipse class="organ-ring" cx="' + c.cx + '" cy="' + c.cy + '" rx="' + r.rx + '" ry="' + r.ry + '" fill="none" stroke="#1d4ed8" stroke-width="5"/>'; }).join('');
  }
  function drawWhere(c, open) {
    var row = function (y, key, b, color) { var on = c.result === key, t = on ? '✓ ' : ''; return text(200, y, q(t + b.vi, t + b.en), on ? '#1d4ed8' : color, 23, 'start'); };
    return back(300) + at(16, 8, 0.6, person(open ? 'organs' : 'plain') + (open ? ringOf(c.ring) : '')) + (!open ? mark(290, 160) :
      pa('M134,86L188,66', 'none', '#64748b', 2) + row(72, 'chest', q('Khoang ngực', 'Chest cavity'), '#475569') +
      pa('M136,134L188,130', 'none', '#dc2626', 2) + text(200, 136, q('Cơ hoành', 'Diaphragm'), '#b91c1c', 23, 'start') +
      pa('M134,196L188,194', 'none', '#64748b', 2) + row(200, 'belly', q('Khoang bụng', 'Abdomen'), '#475569') + (c.result === 'none' ? row(260, 'none', q('Chỗ khác', 'Elsewhere')) : ''));
  }
  function drawPart(c, open) {
    return back(300) + at(16, 8, 0.6, person(c.id === 'bruise' ? 'bruise' : 'face') + ringOf(c.ring)) + text(290, 60, c.part, '#1d4ed8') + tile(214, 116, open ? c.result : null, open);
  }
  function drawHelp(c, open) {
    var see = function (side) { return open || c.ask !== side ? c[side] : null; };
    return back(230) + text(200, 36, c.gives, '#475569') + tile(14, 82, see('from'), open && c.ask === 'from') + tile(234, 82, see('to'), open && c.ask === 'to') + KL.svg.arrow(174, 144, 226, 144, '#1d4ed8', 6).replace('<path', '<path class="help"');
  }

  var GAMES = {
    where: { task: 'thoracic', list: WHERE, draw: drawWhere, height: 300, labels: PLACE, tab: q('Nằm ở đâu?', 'Where is it?'),
      note: q('Cơ hoành là tấm cơ hình vòm trong thân. Phía trên là khoang ngực, phía dưới là khoang bụng.', 'The diaphragm is a domed muscle in the trunk. Above it is the chest cavity, below it the abdominal cavity.'),
      alt: q('Một người nhìn từ trước; đoán xong mới hiện các cơ quan và cơ hoành', 'A person from the front; the organs and the diaphragm show only after the guess') },
    part: { task: 'abdominal', list: PART, draw: drawPart, height: 300, labels: SYS, tab: q('Thuộc hệ nào?', 'Which system?'),
      note: q('Vòng xanh khoanh bộ phận đang được hỏi.', 'The blue ring marks the part in question.'),
      alt: q('Một người nhìn từ trước, vòng xanh khoanh bộ phận đang hỏi; đoán xong mới hiện tên hệ cơ quan', 'A person from the front with a blue ring on the part in question; the system shows only after the guess') },
    help: { task: 'four', list: HELP, draw: drawHelp, height: 230, labels: SYS, tab: q('Hệ này giúp hệ kia', 'Systems help each other'),
      note: q('Mũi tên đi từ hệ giúp sang hệ được giúp.', 'The arrow goes from the helper to the one being helped.'),
      alt: q('Hai ô nối nhau bằng mũi tên, một ô là dấu hỏi; đoán xong mới hiện hệ cơ quan trong ô đó', 'Two tiles joined by an arrow, one with a question mark; its system shows only after the guess') }
  };

  function organMatch(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-body-overview-w', '.b8bo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bo .wk-seg{flex-wrap:wrap}.b8bo .wk-seg button{min-height:46px;min-width:48px}.b8bo .wk-group{margin-top:.6rem}');
    var wrap = h('div.b8bo'), redraw = [], mode = 'where';
    host.appendChild(wrap);

    /* Buttons are built once; redraw only changes their state and words, so a keyboard user keeps the focus. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Chọn một chuyện', 'Pick a story'), g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg, h('p.muted', { 'data-role': 'note-' + key }, [bi(g.note)])]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  organMatch.model = {
    SYSTEMS: SYSTEMS, ORGANS: ORGANS, systemOf: systemOf, acceptsSystem: acceptsSystem, cavityOf: cavityOf, diaphragmSeparates: diaphragmSeparates,
    marks: marks, WHERE: WHERE, PART: PART, HELP: HELP, NEED: NEED
  };
  KL.registerWidget('b8-body-overview/organ-match', organMatch);
})(typeof window === 'undefined' ? globalThis : window);

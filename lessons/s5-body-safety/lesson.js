/* s5-body-safety · Cơ thể của con, con có quyền nói không (Khoa học 5, CT GDPT 2018).
 * Original Vietnamese-English lesson, gentle age-appropriate tone for Grade 5 (10–11 yrs).
 * Grounded in CT GDPT 2018 (TT 32/2018/TT-BGDĐT), Luật Trẻ em 2016 (102/2016/QH13),
 * Nghị định 56/2017/NĐ-CP (Tổng đài 111, Cục Bà mẹ và Trẻ em – Bộ Y tế),
 * Council of Europe Underwear Rule (2010), NSPCC PANTS (2013), UNICEF child safety guidance.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#b45309', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    return S.t(x, y, vi, en, { size: o.size || 22, weight: o.weight || 800, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function vid(source, title, id) {
    return { kind: 'video', lang: 'vi', source: source, verified: '2026-12-21', title: title,
      url: 'https://www.youtube.com/watch?v=' + id };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- SVG figures (viewBox 400 wide, Grade 5 font >= 22, Rule 91 box-fit verified) ---------- */
  var figHook = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="206" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>' +
      '<circle class="obj-shield" cx="88" cy="116" r="46" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<path d="M88,82 L114,94 L110,126 Q88,148 88,148 Q88,148 66,126 L62,94 Z" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<rect x="150" y="34" width="222" height="166" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
      lbl(261, 78, 'Bị dặn giữ bí mật', 'Told to hide it', { size: 22, fill: RED }) +
      lbl(261, 130, 'Thấy sợ, khó chịu', 'Feeling uneasy', { size: 22, fill: AMBER }) +
      lbl(261, 178, 'Con chọn thế nào?', 'What do you do?', { size: 22, fill: BLUE }), 234),
    alt: b('Biểu tượng chiếc khiên bảo vệ bên trái và tình huống cảm thấy bất an khi bị dặn giữ bí mật bên phải.', 'A safety shield on the left and a prompt about feeling uneasy when told to keep a secret on the right.')
  };

  /* Simple non-graphic swimsuit silhouette with soft tint for private zones */
  var figSwimsuit = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="214" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<circle class="obj-fig" cx="96" cy="54" r="18" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="2.5"/>' +
      '<rect x="70" y="76" width="52" height="76" rx="14" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="2.5"/>' +
      '<rect class="obj-zone" x="72" y="88" width="48" height="58" rx="8" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<rect x="74" y="152" width="18" height="46" rx="6" fill="#cbd5e1"/>' +
      '<rect x="100" y="152" width="18" height="46" rx="6" fill="#cbd5e1"/>' +
      '<rect x="148" y="36" width="224" height="168" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
      lbl(260, 86, 'Vùng đồ bơi che', 'Swimsuit area', { size: 22, fill: BLUE }) +
      lbl(260, 142, 'Là vùng riêng tư', 'Private body zone', { size: 22, fill: INK }), 242),
    alt: b('Hình bóng đơn giản mặc đồ bơi màu xanh nhạt minh hoạ vùng đồ bơi che là vùng riêng tư của cơ thể.', 'A simple figure with a light-blue swimsuit showing that the swimsuit area is private.')
  };

  var figTraffic = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="228" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect class="obj-light" x="28" y="28" width="344" height="54" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(200, 62, 'Xanh: Chạm an toàn', 'Green: Safe touch', { size: 22, fill: GREEN }) +
      '<rect class="obj-light" x="28" y="96" width="344" height="54" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(200, 130, 'Vàng: Khó hiểu, hỏi ngay', 'Yellow: Confusing, ask', { size: 22, fill: AMBER }) +
      '<rect class="obj-light" x="28" y="164" width="344" height="54" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(200, 198, 'Đỏ: Không an toàn', 'Red: Unsafe touch', { size: 22, fill: RED }), 256),
    alt: b('Đèn ba màu về chạm: Xanh là chạm an toàn; Vàng là khó hiểu cần hỏi người lớn; Đỏ là không an toàn cần nói không và kể ngay.', 'Three touch lights: Green safe; Yellow confusing so ask an adult; Red unsafe so say no and tell.')
  };

  var figSecrets = {
    svg: S.card(
      '<rect x="14" y="14" width="178" height="206" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      lbl(103, 66, 'Bí mật vui', 'Good secret', { size: 22, fill: GREEN }) +
      lbl(103, 128, 'Quà sinh nhật', 'Birthday gift', { size: 22, fill: INK }) +
      lbl(103, 182, 'Sẽ được kể', 'Shared soon', { size: 22, fill: SLATE }) +
      '<rect x="208" y="14" width="178" height="206" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      lbl(297, 66, 'Bí mật xấu', 'Bad secret', { size: 22, fill: RED }) +
      lbl(297, 128, 'Bắt giấu mãi', 'Hide forever', { size: 22, fill: INK }) +
      lbl(297, 182, 'Kể ra ngay', 'Tell right away', { size: 22, fill: RED }), 234),
    alt: b('So sánh bí mật vui như quà sinh nhật sẽ sớm được kể với bí mật xấu bị dặn giấu mãi cần kể ngay cho người đáng tin cậy.', 'Good secrets like a birthday gift are shared soon; bad secrets demanding silence must be told right away.')
  };

  var figConnect = {
    svg: S.card(
      '<rect x="14" y="14" width="176" height="204" rx="14" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(102, 58, 'Chất có hại', 'Harmful stuff', { size: 22, fill: AMBER }) +
      lbl(102, 122, 'Từ chối ngay', 'Say no firm', { size: 22, fill: INK }) +
      lbl(102, 178, 'Tránh xa', 'Walk away', { size: 22, fill: SLATE }) +
      '<rect x="210" y="14" width="176" height="204" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(298, 58, 'Trên mạng', 'Online', { size: 22, fill: BLUE }) +
      lbl(298, 122, 'Xin ảnh riêng', 'Photo request', { size: 22, fill: INK }) +
      lbl(298, 178, 'Con chọn gì?', 'Your choice?', { size: 22, fill: RED }), 234),
    alt: b('Nối kỹ năng nói không: từ chối chất có hại ngoài đời và từ chối gửi ảnh riêng tư trên mạng, báo ngay bố mẹ.', 'Connecting say-no skills: refuse harmful items offline and refuse private photo requests online, telling parents.')
  };

  /* Unique summary map layout for s5-body-safety: 3 sequential steps with arrows */
  var figSummary = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="248" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<rect x="28" y="28" width="344" height="56" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(200, 64, '1. NÓI KHÔNG thật rõ', '1. SAY NO clearly', { size: 22, fill: RED }) +
      '<rect x="28" y="106" width="344" height="56" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(200, 142, '2. ĐI NGAY tới nơi an toàn', '2. GO to a safe place', { size: 22, fill: AMBER }) +
      '<rect x="28" y="184" width="344" height="56" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(200, 220, '3. KỂ cho người đáng tin', '3. TELL trusted adults', { size: 22, fill: GREEN }), 276),
    alt: b('Ba bước bảo vệ bản thân: 1. Nói không thật rõ; 2. Đi ngay tới nơi an toàn; 3. Kể cho người lớn đáng tin cậy.', 'Three safety steps: 1. Say no clearly; 2. Go to a safe place; 3. Tell trusted adults.')
  };

  KL.registerLesson({
    id: 's5-body-safety',
    version: 1,
    minutes: 22,
    summary: b(
      'Cơ thể của con thuộc về ai? Khi thấy điều gì làm con sợ hay khó hiểu, con ứng phó và nhờ ai giúp?',
      'Who owns your body? When something feels scary or confusing, how do you respond and get help?'
    ),
    terms: [
      { vi: 'vùng riêng tư', en: 'private parts', note: b('Phần cơ thể được đồ bơi che kín; không ai được chạm, nhìn hay chụp, trừ bác sĩ khám khi có bố mẹ ở bên.', 'Body areas covered by a swimsuit; no one may touch, look at or photograph them, except a doctor with parents present.') },
      { vi: 'bí mật xấu', en: 'bad secret', note: b('Bí mật làm con sợ, lo lắng và bị dặn giấu bố mẹ; con cần kể ra ngay.', 'A secret that makes you scared and asks you to hide it from parents; always tell.') },
      { vi: 'bàn tay tin cậy', en: 'trust network', note: b('Danh sách 5 người lớn đáng tin mà con luôn có thể kể khi cần giúp đỡ.', 'A list of 5 trusted adults you can always talk to for help.') },
      { vi: 'tổng đài 111', en: 'hotline 111', note: b('Đường dây nóng quốc gia bảo vệ trẻ em tại Việt Nam, miễn phí 24/7.', 'Vietnam national child protection hotline, free 24/7.') }
    ],
    videos: [
      vid('VTV7 KIDS', b('Cơ thể tớ là của tớ, số 1 (VTV7 KIDS)', 'My body belongs to me, episode 1 (VTV7 KIDS)'), 'ozfkKTXuQ6g'),
      vid('VTV7 KIDS', b('Cơ thể tớ là của tớ, số 2: Chú hàng xóm thân thiện (VTV7 KIDS)', 'My body belongs to me, episode 2: The friendly neighbour (VTV7 KIDS)'), 'edfDGReh-AI'),
      search('en', b('Quy tắc đồ lót PANTS bảo vệ cơ thể', 'NSPCC PANTS Underwear Rule for kids'), 'NSPCC PANTS underwear rule body safety for kids'),
      search('en', b('Cách nhận biết chạm an toàn và người đáng tin cậy', 'Safe and unsafe touch trusted adults for kids'), 'safe touch unsafe touch trusted adults for kids')
    ],
    steps: {
      hook: {
        scenario: b(
          'Ở một buổi họp mặt, có người quen ôm con rất chặt làm con khó chịu rồi dặn nhỏ: "Giữ bí mật, đừng kể với bố mẹ nhé."',
          'At a gathering, someone you know hugs you tightly in a way that feels wrong and whispers: "Keep this secret from your parents."'
        ),
        figure: figHook,
        prompt: b('Trong tình huống đó, con chọn cách ứng phó nào?', 'In that situation, what is the safest way to respond?'),
        options: [
          { text: b('Im lặng giữ bí mật vì đó là người lớn quen biết', 'Stay silent because they are a known adult') },
          { text: b('Nói không, đi ra chỗ đông người và kể bố mẹ', 'Say no, move to safety and tell parents') },
          { text: b('Không kể với ai vì sợ mọi người sẽ thấy buồn', 'Tell nobody so people won’t feel sad') }
        ],
        answer: 1,
        reveal: b(
          'Con luôn có quyền nói "Không", đi ngay tới nơi có nhiều người và kể với bố mẹ. Bất kỳ bí mật nào làm con sợ đều cần được kể ra, và đó không bao giờ là lỗi của con.',
          'You always have the right to say "No", move to a safe crowded place and tell your parents. Any secret that scares you must be told, and it is never your fault.'
        )
      },
      explore: {
        widget: 's5-body-safety/trust-hand',
        intro: b(
          'Màn 1: chọn 5 người lớn đáng tin cậy cho 5 ngón tay. Màn 2: xếp 4 tình huống vào đèn Xanh, Vàng hoặc Đỏ.',
          'Screen 1: pick 5 trusted adults for your hand. Screen 2: sort 4 situations into Green, Yellow or Red.'
        ),
        tasks: [
          { id: 'pick-trust', auto: true, text: b('Ở Màn 1, chọn đủ 5 người lớn đáng tin cậy cho bàn tay.', 'On Screen 1, pick 5 trusted adults for your hand.') },
          { id: 'sort-one', auto: true, text: b('Ở Màn 2, xếp đúng ít nhất 1 tình huống đèn chạm.', 'On Screen 2, sort at least 1 touch-light situation right.') },
          { id: 'sort-all', auto: true, text: b('Ở Màn 2, xếp đúng cả 4 tình huống đèn chạm.', 'On Screen 2, sort all 4 touch-light situations right.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Quyền với cơ thể và cách nhận biết sớm', 'Your body rights and early warning signs'),
            items: [
              { svg: figSwimsuit.svg, alt: figSwimsuit.alt, text: b('Vùng **đồ bơi che** là riêng tư; chỉ bác sĩ khám cùng bố mẹ.', 'The **swimsuit area** is private; doctors check only with parents present.') },
              { svg: figTraffic.svg, alt: figTraffic.alt, text: b('Ba loại chạm: **an toàn**, **khó hiểu**, **không an toàn**; thấy lạ hỏi ngay.', 'Three touches: **safe**, **confusing** and **unsafe**; if unsure, ask right away.') },
              { svg: figSecrets.svg, alt: figSecrets.alt, text: b('Không giữ **bí mật xấu** gây sợ; **không bao giờ là lỗi của con**.', 'Never keep a **bad secret** that scares you; **it is never your fault**.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: b(
              'Luật Trẻ em 2016 (Điều 25) ghi: trẻ em có quyền được bảo vệ để không bị xâm hại. Cơ thể con là của riêng con (Quy tắc đồ lót, 2010).',
              'Vietnam’s Law on Children 2016 (Art. 25) states children have the right to protection from abuse. Your body belongs to you (Underwear Rule, 2010).'
            )
          },
          {
            type: 'check',
            question: {
              id: 's5bs-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Theo quy tắc đồ bơi, khi nào người khác mới được kiểm tra vùng riêng tư của con?', 'Under the swimsuit rule, when is it okay for someone to check your private area?'),
              options: [
                opt('Khi bác sĩ khám sức khoẻ và có bố mẹ biết, đi cùng', 'When a doctor checks health with parents present', 'Đúng. Ngoại lệ duy nhất là khám sức khoẻ hoặc chăm sóc y tế khi bố mẹ biết và ở bên.', 'Right. Only for medical care when your parents know and are with you.', true),
                opt('Bất cứ khi nào một người quen dặn con không nói ai', 'Whenever someone you know asks you to keep it quiet', 'Không bao giờ: kể cả người quen cũng không được chạm vùng riêng tư hay bắt giữ bí mật.', 'Never: even people you know may not touch private areas or demand secrecy.'),
                opt('Khi người đó hứa tặng con món đồ chơi thật đẹp', 'Whenever someone promises you a nice toy or gift', 'Quà tặng không bao giờ đổi lấy quyền xâm phạm cơ thể con; con luôn có quyền nói không.', 'Gifts never override your body boundaries; you always have the right to say no.')
              ],
              explain: b('Vùng đồ bơi che là riêng tư; chỉ bác sĩ khám sức khoẻ khi có bố mẹ biết và đi cùng.', 'The swimsuit area is private; only medical checks with parents informed and present are okay.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“Hỏi bố mẹ về cơ thể mình là chuyện xấu hổ.” Sai. Con hỏi bố mẹ điều gì về cơ thể cũng được; hỏi là cách giữ an toàn.',
              '“Asking parents about your body is embarrassing.” Wrong. You can ask your parents anything about your body; asking keeps you safe.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's5bs-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Điểm khác nhau rõ nhất giữa "bí mật vui" và "bí mật xấu" là gì?', 'What is the clearest difference between a "good secret" and a "bad secret"?'),
              options: [
                opt('Bí mật vui chỉ có trẻ em biết, người lớn không biết', 'Good secrets are only known by kids, never adults', 'Bí mật vui như tiệc bất ngờ vẫn có người lớn cùng chuẩn bị và sẽ sớm công bố.', 'Good secrets like a surprise party often include adults and are soon shared.'),
                opt('Bí mật vui sớm kể; bí mật xấu ép giấu, gây sợ', 'Good: shared soon; bad: hides and scares', 'Đúng. Bí mật vui làm mọi người hạnh phúc và sớm nói ra; bí mật xấu khiến con lo sợ và bị dặn giấu bố mẹ.', 'Right. Good secrets are shared soon; bad secrets cause fear and demand silence.', true),
                opt('Mọi bí mật do người lớn nói ra đều là bí mật vui', 'Every secret an adult asks for is a good secret', 'Nếu một bí mật làm con sợ hoặc khó chịu, dù người lớn dặn giấu, con vẫn phải kể ngay.', 'If a secret makes you uneasy or scared, always tell a trusted adult.')
              ],
              explain: b('Bí mật vui (như quà sinh nhật) sớm được kể ra; bí mật xấu làm con sợ và bị ép giấu bố mẹ nên phải kể ngay.', 'Good secrets are shared soon; bad secrets cause fear and demand hiding, so tell right away.')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figSwimsuit.svg, alt: figSwimsuit.alt, text: b('Cơ thể con là của riêng con.', 'Your body belongs only to you.') },
          { svg: figTraffic.svg, alt: figTraffic.alt, text: b('Thấy lạ hay sợ thì nói không.', 'If uneasy or scared, say no.') },
          { svg: figSecrets.svg, alt: figSecrets.alt, text: b('Không giữ bí mật xấu làm con sợ.', 'Never keep a scary bad secret.') },
          { svg: figHook.svg, alt: figHook.alt, text: b('Kể người đáng tin; không phải lỗi con.', 'Tell trusted adults; never your fault.') }
        ],
        links: [
          { lesson: 's3-harmful', note: b('Bài Phòng tránh chất có hại: luyện nói "Không" rõ ràng để tự bảo vệ. Bài này dùng kỹ năng đó để bảo vệ cơ thể và an toàn trên mạng.', 'Harmful substances: practice saying a firm "No". This lesson extends that skill to body and online safety.') },
          { lesson: 's3-community-action', note: b('Bài Hành động vì cộng đồng: biết tìm sự giúp đỡ từ người lớn có trách nhiệm. Bài này giúp con lập bàn tay tin cậy và nhớ số hỗ trợ.', 'Community action: know where to get safe help. Here you build your trusted-adult hand and support hotline.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's5bs-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('An nghĩ: "Chỉ người lạ mới có thể làm hại mình, còn người quen thì lúc nào cũng an toàn." Suy nghĩ của An sai ở đâu?', 'An thinks: "Only strangers can be unsafe; people I know are always safe." What is wrong with this idea?'),
            options: [
              opt('Người quen cũng có thể làm điều không an toàn', 'Known people can also act unsafely', 'Đúng. Thực tế nhiều nguy cơ đến từ người quen; bất kể ai làm con khó chịu, con đều có quyền nói không và kể bố mẹ.', 'Right. People you know can also act unsafely; you always have the right to say no and tell.', true),
              opt('An đúng, chỉ cần tránh xa người lạ là đủ', 'An is right; just avoiding strangers is enough', 'Tránh người lạ là tốt nhưng chưa đủ: người quen cũng phải tôn trọng cơ thể con.', 'Avoiding strangers helps, yet it is not enough: people you know must also respect your body.'),
              opt('Con nên tránh nói chuyện với tất cả thầy cô và họ hàng', 'You should stop talking to all teachers and relatives', 'Không cần sợ mọi người; con chỉ cần nhớ quy tắc ranh giới và giữ danh sách 5 người đáng tin cậy.', 'No need to fear everyone; just know your boundaries and your 5 trusted adults.')
            ],
            explain: b('Người làm hại không chỉ là người lạ mà có thể là người quen; con luôn có quyền nói không và kể với người đáng tin.', 'Unsafe behavior can come from people you know too; always say no and tell a trusted adult.')
          },
          {
            id: 's5bs-p2',
            type: 'classify',
            kind: 'explain',
            prompt: b('Phân loại các hành động sau thành Nên làm để tự bảo vệ hay Từ chối / không làm.', 'Sort each action into Safe habit to do or Refuse / do not do.'),
            buckets: [
              { id: 'do', label: b('Nên làm', 'Safe to do') },
              { id: 'dont', label: b('Từ chối / không làm', 'Refuse / do not do') }
            ],
            items: [
              { text: b('Nói rõ "Không" khi ai đó chạm làm con thấy khó chịu', 'Say a firm "No" when a touch feels uncomfortable'), bucket: 'do', feedback: b('Nói rõ ràng và rời đi ngay là quyền bảo vệ cơ thể của con.', 'Saying no clearly and stepping away protects your personal boundaries.') },
              { text: b('Giữ im lặng một mình khi bị dặn giấu bố mẹ chuyện làm con sợ', 'Stay silent when told to hide something scary from parents'), bucket: 'dont', feedback: b('Không giữ bí mật xấu; hãy kể ngay cho bố mẹ hoặc người đáng tin cậy.', 'Never keep a bad secret; tell your parents or a trusted adult.') },
              { text: b('Lưu lại tin nhắn lạ trên mạng và đưa ngay cho bố mẹ xem', 'Save an odd online message and show parents right away'), bucket: 'do', feedback: b('Đưa bố mẹ xem ngay giúp người lớn bảo vệ con kịp thời.', 'Showing parents right away lets them step in and protect you.') },
              { text: b('Đi theo người quen tới chỗ vắng khi bị dặn giấu bố mẹ', 'Go to a quiet spot with someone you know when told to hide it'), bucket: 'dont', feedback: b('Không đi tới chỗ vắng và không giữ bí mật xấu; hãy nói không và báo bố mẹ.', 'Never go to an isolated spot or keep a bad secret; say no and tell parents.') }
            ],
            explain: b('Luôn nói không khi bất an, không giữ bí mật xấu, không tới chỗ vắng và báo ngay cho bố mẹ.', 'Say no when uneasy, never keep bad secrets, avoid isolated spots and tell parents.')
          },
          {
            id: 's5bs-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Một cái chạm làm con thấy bối rối, khó hiểu và không chắc là tốt hay xấu. Con nên làm gì?', 'A touch leaves you feeling confused and unsure whether it is okay or not. What should you do?'),
            figure: figTraffic,
            options: [
              opt('Tạm dừng lại, rời đi và hỏi ý kiến bố mẹ ngay', 'Pause, step back and check with parents', 'Đúng. Khi thấy khó hiểu hay lấn cấn, cứ dừng lại, rời đi và hỏi bố mẹ; không phải lỗi của con.', 'Right. Treat confusing touches as a yellow light: step back and ask a trusted adult.', true),
              opt('Cố gắng quên đi và chờ xem lần sau có lặp lại không', 'Try to forget it and wait to see if it happens again', 'Đừng chờ đợi trong im lặng; hỏi sớm giúp người lớn bảo vệ con ngay từ đầu.', 'Do not wait in silence; asking early helps trusted adults keep you safe.'),
              opt('Tự giữ kín vì sợ nếu mình hiểu nhầm thì sẽ bị mắng', 'Keep it secret in case you misunderstood and get scolded', 'Con sẽ không bị mắng vì hỏi để giữ an toàn; người lớn đáng tin luôn sẵn sàng lắng nghe.', 'You should never be scolded for asking about safety; trusted adults will listen.')
            ],
            explain: b('Chạm khó hiểu (đèn vàng) luôn cần hỏi ngay bố mẹ hoặc người lớn đáng tin cậy.', 'Confusing touches (yellow light) should always be checked with a trusted adult.')
          },
          {
            id: 's5bs-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Bình lo lắng: "Hôm trước có người làm mình sợ mà mình luống cuống chưa kịp nói không, chắc đó là lỗi của mình." Bình nghĩ sai ở đâu?', 'Binh worries: "Someone scared me earlier and I froze instead of saying no, so it must be my fault." What is wrong here?'),
            options: [
              opt('Không bao giờ là lỗi của con; con vẫn kể ngay để được giúp', 'It is never your fault; still tell right away for help', 'Đúng. Khi hoảng sợ, nhiều bạn bị đứng hình; lỗi luôn thuộc về người làm hại, con vẫn kể ngay cho người đáng tin.', 'Right. Freezing when scared is normal; it is never your fault, and you can still tell now.', true),
              opt('Vì đã qua một ngày rồi nên kể ra cũng không còn ích gì', 'Since a day passed, telling someone no longer helps', 'Dù chuyện xảy ra hôm qua hay lâu hơn, kể ra vẫn luôn giúp con được bảo vệ.', 'Whether it happened yesterday or earlier, telling always helps protect you.'),
              opt('Chỉ những bạn nói không thật to mới được người lớn bảo vệ', 'Only kids who shout loudly deserve adult protection', 'Mọi trẻ em đều có quyền được lắng nghe và bảo vệ trong mọi hoàn cảnh.', 'Every child deserves to be heard and protected in every situation.')
            ],
            explain: b('Không bao giờ là lỗi của con nếu con sợ hãi hay chưa kịp phản ứng; hãy kể ngay cho người lớn đáng tin cậy.', 'It is never your fault if you froze or felt scared; tell a trusted adult right away.')
          },
          {
            id: 's5bs-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Con kể chuyện làm con bất an cho một người lớn, nhưng lúc đó họ đang quá bận và chưa chú ý nghe. Con nên làm gì tiếp theo?', 'You tell an adult about something unsettling, but they are rushed and do not listen closely. What should you do next?'),
            options: [
              opt('Thôi không kể nữa vì nghĩ chuyện chắc không quan trọng', 'Stop telling anyone and assume it does not matter', 'Cảm giác bất an của con luôn quan trọng; đừng bỏ cuộc khi người đầu tiên chưa kịp nghe.', 'Your safety feelings always matter; do not give up if the first adult is distracted.'),
              opt('Kể tiếp cho người đáng tin khác cho tới khi được giúp', 'Tell another trusted adult until someone helps you', 'Đúng. Danh sách 5 người đáng tin giúp con luôn có người tiếp theo để kể cho tới khi được hỗ trợ.', 'Right. Your 5 trusted adults ensure you can keep telling until you get real help.', true),
              opt('Chỉ kể cho bạn cùng tuổi rồi hai đứa tự giữ bí mật', 'Only tell a classmate and keep it between you two', 'Bạn cùng tuổi không đủ khả năng bảo vệ con; hãy cùng nhau kể cho người lớn đáng tin cậy.', 'A classmate cannot protect you alone; go together to tell a trusted adult.')
            ],
            explain: b('Hãy kiên trì kể cho người lớn đáng tin khác trong bàn tay tin cậy cho đến khi được giúp đỡ. Nếu người làm con sợ là người thân, con kể với người khác trong bàn tay hoặc gọi 111.', 'Keep telling other trusted adults on your hand list until you receive real help. If the person scaring you is a family member, tell someone else on your hand or call 111.')
          }
        ]
      },
      apply: {
        intro: b('Vận dụng quy tắc an toàn cơ thể vào tình huống thực tế và lập mạng lưới hỗ trợ của riêng con.', 'Apply body safety rules to real situations and build your own support network.'),
        questions: [
          {
            id: 's5bs-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Khi bản thân hoặc một người bạn cần tư vấn, hỗ trợ bảo vệ an toàn trước nguy cơ bị xâm hại tại Việt Nam, con gọi miễn phí 24/7 tới tổng đài nào?', 'In Vietnam, which free 24/7 national hotline helps protect children when you or a friend face a safety risk?'),
            options: [
              opt('Gọi tổng đài 111', 'Call hotline 111', 'Đúng. Tổng đài quốc gia bảo vệ trẻ em 111 (Cục Bà mẹ và Trẻ em, Bộ Y tế) miễn phí cước gọi và tư vấn 24/7.', 'Right. National Child Protection Hotline 111 operates free 24/7 across Vietnam.', true),
              opt('Gọi tổng đài 114', 'Call hotline 114', '114 là báo cháy và cứu nạn cứu hộ; đường dây chuyên về bảo vệ trẻ em là 111.', '114 is for fire and rescue; 111 is dedicated to child protection.'),
              opt('Gọi tổng đài 115', 'Call hotline 115', '115 là cấp cứu y tế; với bảo vệ trẻ em cần tư vấn hay báo tin, gọi 111 (nguy cấp trực tiếp có thể gọi thêm 113).', '115 is for medical emergencies; call 111 for child protection support.')
            ],
            explain: b('Ghi nhớ số 111 — Tổng đài quốc gia bảo vệ trẻ em (miễn phí 24/7), luôn sẵn sàng lắng nghe và hỗ trợ; không bao giờ là lỗi của con.', 'Remember 111 — Vietnam’s free 24/7 Child Protection Hotline, ready to listen and help.')
          },
          {
            id: 's5bs-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figConnect,
            prompt: b('Nối bài Phòng tránh chất có hại: trên mạng có người quen trò chơi nhắn xin ảnh riêng tư của con và bảo "chỉ là ảnh thôi không sao". Con ứng phó thế nào?', 'Connecting to Harmful Substances: an online game contact asks for a private photo and says "it is just a picture". How do you respond?'),
            options: [
              opt('Gửi một tấm rồi xoá ngay cho người đó khỏi hỏi nữa', 'Send one photo and delete it so they stop asking', 'Ảnh đã gửi lên mạng không thể lấy lại được; tuyệt đối không gửi dù chỉ một lần.', 'Once sent online, a photo cannot be taken back; never send it even once.'),
              opt('Từ chối, không gửi ảnh, giữ tin nhắn và báo bố mẹ', 'Refuse, send no photo, keep proof and tell parents', 'Đúng. An toàn trên mạng cũng quan trọng như ngoài đời: nói không, không gửi ảnh và báo ngay bố mẹ.', 'Right. Online safety matters just as much: refuse, send nothing and tell parents right away.', true),
              opt('Im lặng chặn rồi giấu kín không cho bố mẹ biết', 'Quietly block them and hide it from your parents', 'Chặn tài khoản là tốt nhưng con vẫn nên báo bố mẹ để được hỗ trợ an toàn hoàn toàn.', 'Blocking helps, yet telling your parents ensures you stay fully safe.')
            ],
            explain: b('Giống việc nói không với chất có hại, trên mạng con từ chối mọi yêu cầu ảnh riêng tư và báo ngay bố mẹ.', 'Just like refusing harmful items, refuse any online private-photo request and tell parents.')
          },
          {
            id: 's5bs-a3',
            type: 'open',
            kind: 'real-world',
            prompt: b('Con hãy lập danh sách 3–5 người lớn đáng tin cậy của mình (chỉ nêu vai trò như bố, mẹ, thầy cô, không ghi tên thật) và viết 2 câu ngắn con sẽ nói khi cần nhờ họ giúp đỡ.', 'List 3–5 trusted adults by role only (e.g., mom, dad, teacher—no real names) and write 2 short sentences you could say when asking them for help.'),
            points: [
              b('Nêu được 3–5 vai trò người lớn đáng tin cậy trong gia đình hoặc nhà trường.', 'Names 3–5 trusted adult roles from family or school (no real names needed).'),
              b('Viết được lời nhờ giúp rõ ràng, bình tĩnh khi bản thân hoặc bạn bè thấy bất an.', 'Writes a clear, calm request for help when self or a friend feels unsafe.'),
              b('Nhớ rằng kể ra để được bảo vệ và không bao giờ là lỗi của con.', 'Remembers that speaking up keeps you safe and it is never your fault.')
            ],
            model: b(
              '5 người lớn đáng tin của con: bố, mẹ, bà ngoại, cô giáo chủ nhiệm, cô y tế trường. Nếu cần giúp con sẽ nói: "Thưa mẹ/cô, con có chuyện làm con thấy rất lo và không an toàn. Con cần mẹ/cô nghe và giúp con ngay ạ."',
              'My 5 trusted adults: mom, dad, grandmother, homeroom teacher, school nurse. If I need help I will say: "Mom/Teacher, something happened that makes me feel scared and unsafe. Please listen and help me right now."'
            ),
            explain: b('Chuẩn bị sẵn bàn tay tin cậy và câu mở lời giúp con bình tĩnh nhờ hỗ trợ nhanh khi cần; không bao giờ là lỗi của con.', 'Having your trusted-adult hand and words ready helps you ask for help calmly; it is never your fault.')
          }
        ],
        mission: b(
          'Cùng bố mẹ vẽ "Bàn tay tin cậy" gồm 5 người lớn con có thể trò chuyện bất cứ lúc nào và ghi nhớ số tổng đài 111.',
          'With your parents, draw a "Trusted Hand" of 5 adults you can talk to anytime and remember hotline 111.'
        )
      },
      review: {
        cards: [
          { id: 's5bs-r1', front: b('Vùng riêng tư trên cơ thể con là phần nào?', 'Which parts of your body are private parts?'), back: b('Phần được đồ bơi che kín; không ai được chạm, nhìn hay chụp, trừ bác sĩ khám khi có bố mẹ ở bên.', 'Areas covered by a swimsuit; no one may touch, look at or photograph them, except a doctor with parents present.') },
          { id: 's5bs-r2', front: b('Ba bước ứng phó khi thấy chạm hay tình huống không an toàn là gì?', 'What are the three steps when a touch or situation feels unsafe?'), back: b('Nói "Không" thật rõ — Đi ngay tới nơi an toàn — Kể cho người lớn đáng tin cậy.', 'Say "No" clearly — Go to a safe place — Tell a trusted adult.') },
          { id: 's5bs-r3', front: b('Bí mật vui khác gì bí mật xấu?', 'How is a good secret different from a bad secret?'), back: b('Bí mật vui sớm được kể ra; bí mật xấu làm con sợ và bị dặn giấu bố mẹ, cần kể ngay.', 'Good secrets are shared soon; bad secrets cause fear and ask you to hide them, so tell right away.') },
          { id: 's5bs-r4', front: b('Nếu con sợ hãi chưa kịp nói không, đó có phải lỗi của con không?', 'If you felt scared and could not say no right away, is it your fault?'), back: b('Không bao giờ là lỗi của con; hãy kể ngay cho người đáng tin cậy để được bảo vệ.', 'It is never your fault; tell a trusted adult right away to stay safe.') },
          { id: 's5bs-r5', front: b('Tổng đài quốc gia bảo vệ trẻ em tại Việt Nam là số nào?', 'What is Vietnam’s national child protection hotline number?'), back: b('Số 111 — miễn phí cước gọi và tư vấn 24/7 (Cục Bà mẹ và Trẻ em, Bộ Y tế).', 'Number 111 — free 24/7 calls and support.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

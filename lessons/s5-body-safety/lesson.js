/* s5-body-safety · Cơ thể của con, con có quyền nói không (Khoa học 5, CT GDPT 2018).
 * Original Vietnamese-English lesson, gentle age-appropriate tone for Grade 5 (10–11 yrs).
 * Grounded in CT GDPT 2018 (TT 32/2018/TT-BGDĐT), Luật Trẻ em 2016 (102/2016/QH13),
 * Nghị định 56/2017/NĐ-CP (Tổng đài 111, Cục Bà mẹ và Trẻ em – Bộ Y tế),
 * Council of Europe Underwear Rule (2010), NSPCC PANTS (2013), UNICEF child safety guidance.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', RED = '#b91c1c', GREEN = '#15803d', BLUE = '#0369a1', AMBER = '#92400e', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    return S.t(x, y, vi, en, { size: o.size || 23, weight: o.weight || 800, fill: o.fill || INK, anchor: o.anchor || 'middle' });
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

  /* ---------- SVG figures (viewBox 400 wide, Grade 5 font >= 23 so EN >= 18, Rule 91 box-fit verified) ---------- */
  var figHook = {
    svg: S.card(
      '<circle class="obj-shield" cx="66" cy="112" r="44" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<path d="M66,78 L92,88 V112 Q90,134 66,146 Q42,134 40,112 V88 Z" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>' +
      lbl(256, 48, 'Bị dặn giữ bí mật', 'Told to hide it', { fill: RED }) +
      lbl(256, 112, 'Thấy sợ, khó chịu', 'Feeling uneasy', { fill: AMBER }) +
      lbl(256, 176, 'Con chọn thế nào?', 'What do you do?', { fill: BLUE }), 216),
    alt: b('Biểu tượng chiếc khiên bảo vệ bên trái và tình huống cảm thấy bất an khi bị dặn giữ bí mật bên phải.', 'A safety shield on the left and a prompt about feeling uneasy when told to keep a secret on the right.')
  };

  /* Simple non-graphic swimsuit silhouette with soft tint for private zones (preserved gently) */
  var figSwimsuit = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="214" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<circle class="obj-fig" cx="92" cy="54" r="18" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="2.5"/>' +
      '<rect x="66" y="76" width="52" height="76" rx="14" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="2.5"/>' +
      '<rect class="obj-zone" x="68" y="88" width="48" height="58" rx="8" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<rect x="70" y="152" width="18" height="46" rx="6" fill="#cbd5e1"/>' +
      '<rect x="96" y="152" width="18" height="46" rx="6" fill="#cbd5e1"/>' +
      '<rect x="140" y="36" width="234" height="168" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
      lbl(257, 86, 'Vùng đồ bơi che', 'Swimsuit area', { size: 23, fill: BLUE }) +
      lbl(257, 142, 'Là vùng riêng tư', 'Private body zone', { size: 23, fill: INK }), 242),
    alt: b('Hình bóng đơn giản mặc đồ bơi màu xanh nhạt minh hoạ vùng đồ bơi che là vùng riêng tư của cơ thể.', 'A simple figure with a light-blue swimsuit showing that the swimsuit area is private.')
  };

  /** Three wide bands, one bilingual line each; dot = a round lamp at the left */
  function bands(rows, dot) {
    return S.card(rows.map(function (r, i) {
      var y = 10 + i * 84;
      return '<rect class="obj-band" x="14" y="' + y + '" width="372" height="76" rx="12" fill="' + r[3] + '" stroke="' + r[2] + '" stroke-width="2.5"/>' +
        (dot ? '<circle class="obj-light" cx="48" cy="' + (y + 38) + '" r="15" fill="' + r[2] + '"/>' : '') +
        lbl(dot ? 222 : 200, y + 32, r[0], r[1], { fill: r[2] });
    }).join(''), 268);
  }

  var figTraffic = {
    svg: bands([
      ['Xanh: An toàn', 'Green: Safe', GREEN, '#dcfce7'],
      ['Vàng: Khó hiểu, hỏi', 'Yellow: Unsure, ask', AMBER, '#fef3c7'],
      ['Đỏ: Không an toàn', 'Red: Not safe', RED, '#fee2e2']], true),
    alt: b('Đèn ba màu: Xanh là an toàn; Vàng là khó hiểu, cần hỏi người lớn; Đỏ là không an toàn, cần nói không, rời đi và kể ngay.', 'Three lights: Green is safe; Yellow is unsure, so ask an adult; Red is not safe, so say no, leave and tell.')
  };

  var figSecrets = {
    svg: S.card(
      '<rect x="10" y="12" width="184" height="238" rx="12" fill="#f0fdf4" stroke="#4ade80" stroke-width="2.5"/>' +
      '<rect x="206" y="12" width="184" height="238" rx="12" fill="#fef2f2" stroke="#f87171" stroke-width="2.5"/>' +
      '<rect x="82" y="36" width="40" height="28" rx="3" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<rect x="78" y="28" width="48" height="12" rx="3" fill="#86efac" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<path d="M102,28 V64" fill="none" stroke="' + GREEN + '" stroke-width="4"/>' +
      '<path d="M102,28 Q88,15 84,24 Q88,30 102,28 Q116,15 120,24 Q116,30 102,28" fill="none" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      '<circle cx="298" cy="46" r="18" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' +
      '<path d="M298,36 V48" fill="none" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/><circle cx="298" cy="55" r="2.6" fill="' + RED + '"/>' +
      lbl(102, 98, 'Bí mật vui', 'Good secret', { fill: GREEN }) +
      lbl(102, 154, 'Quà sinh nhật', 'Birthday gift') +
      lbl(102, 210, 'Sẽ được kể', 'Shared soon', { fill: SLATE }) +
      lbl(298, 98, 'Bí mật xấu', 'Bad secret', { fill: RED }) +
      lbl(298, 154, 'Bắt giấu mãi', 'Hide forever') +
      lbl(298, 210, 'Kể ra ngay', 'Tell right away', { fill: RED }), 262),
    alt: b('So sánh bí mật vui như quà sinh nhật sẽ sớm được kể với bí mật xấu bị dặn giấu mãi cần kể ngay cho người đáng tin cậy.', 'Good secrets like a birthday gift are shared soon; bad secrets that must be hidden forever should be told right away.')
  };

  /* p3: a camera and the request, no advice in the picture */
  var figPhoto = {
    svg: S.card(
      '<rect x="62" y="50" width="44" height="22" rx="5" fill="#334155"/>' +
      '<rect x="28" y="66" width="120" height="84" rx="12" fill="#334155"/>' +
      '<circle cx="88" cy="108" r="29" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>' +
      '<circle cx="88" cy="108" r="16" fill="' + BLUE + '" stroke="#0f172a" stroke-width="2"/>' +
      '<circle cx="130" cy="82" r="5" fill="#fde047"/>' +
      '<rect x="172" y="42" width="214" height="84" rx="16" fill="#f1f5f9" stroke="' + SLATE + '" stroke-width="2.5"/>' +
      '<path d="M174,94 L154,108 L180,112 Z" fill="#f1f5f9"/><path d="M172,95 L154,108 L178,112" fill="none" stroke="' + SLATE + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      lbl(280, 78, 'Chụp 1 tấm nhé?', 'One photo, okay?') +
      '<text x="280" y="178" text-anchor="middle" font-size="40" font-weight="800" fill="' + RED + '">?</text>', 200),
    alt: b('Một chiếc máy ảnh và lời hỏi: Chụp một tấm nhé?', 'A camera and the question: One photo, okay?')
  };

  /* a2: the message only, no advice in the picture */
  var figMessage = {
    svg: S.card(
      '<rect x="30" y="14" width="250" height="196" rx="22" fill="#f8fafc" stroke="#334155" stroke-width="5"/>' +
      '<rect x="118" y="24" width="74" height="8" rx="4" fill="#334155"/>' +
      '<rect x="46" y="48" width="218" height="76" rx="16" fill="#e2e8f0"/>' +
      lbl(155, 80, 'Chỉ là ảnh thôi', 'Just a picture') +
      '<rect x="46" y="142" width="218" height="44" rx="14" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
      '<text x="155" y="170" text-anchor="middle" font-size="26" font-weight="800" fill="' + SLATE + '">…</text>' +
      '<text x="336" y="132" text-anchor="middle" font-size="56" font-weight="800" fill="' + RED + '">?</text>', 224),
    alt: b('Điện thoại hiện tin nhắn: Chỉ là ảnh thôi, bên cạnh là dấu hỏi.', 'A phone shows the message: Just a picture, with a question mark beside it.')
  };

  /* Unique summary map layout for s5-body-safety: 3 sequential steps */
  var figSummary = {
    svg: bands([
      ['1. Nói KHÔNG thật rõ', '1. Say NO clearly', RED, '#fee2e2'],
      ['2. ĐI tới chỗ an toàn', '2. GO to a safe place', AMBER, '#fef3c7'],
      ['3. KỂ tới khi được giúp', '3. TELL until helped', GREEN, '#dcfce7']]),
    alt: b('Ba bước bảo vệ bản thân: 1. Nói không thật rõ; 2. Đi tới chỗ an toàn; 3. Kể cho người lớn tin cậy tới khi được giúp.', 'Three safety steps: 1. Say no clearly; 2. Go to a safe place; 3. Tell trusted adults until you are helped.'),
    caption: b('**Không bao giờ là lỗi của con.** Cần giúp: **111** (miễn phí, 24/7). Nguy hiểm khẩn cấp: **113**.', '**It is never your fault.** For help: **111** (free, 24/7). In immediate danger: **113**.')
  };

  KL.registerLesson({
    id: 's5-body-safety',
    version: 2,
    minutes: 22,
    summary: b(
      'Cơ thể của con thuộc về ai? Khi thấy điều gì làm con sợ hay khó hiểu, con ứng phó và nhờ ai giúp?',
      'Who owns your body? When something feels scary or confusing, how do you respond and get help?'
    ),
    terms: [
      { vi: 'vùng riêng tư', en: 'private parts', note: b('Phần cơ thể được đồ bơi che kín; không ai được chạm, nhìn hay chụp, trừ bác sĩ khám khi có bố mẹ ở bên.', 'Body areas covered by a swimsuit; no one may touch, look at or photograph them, except a doctor with parents present.') },
      { vi: 'bí mật xấu', en: 'bad secret', note: b('Bí mật làm con sợ, lo lắng và bị dặn giấu bố mẹ; con cần kể ra ngay.', 'A secret that makes you scared and asks you to hide it from parents; always tell.') },
      { vi: 'bàn tay tin cậy', en: 'trusted hand', note: b('Danh sách 5 người lớn đáng tin mà con luôn có thể kể khi cần giúp đỡ.', 'A list of 5 trusted adults you can always talk to for help.') },
      { vi: 'tổng đài 111', en: 'hotline 111', note: b('Đường dây nóng quốc gia bảo vệ trẻ em tại Việt Nam, miễn phí 24/7; nguy hiểm khẩn cấp gọi 113.', 'Vietnam national child protection hotline, free 24/7; call 113 in an immediate emergency.') }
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
        prompt: b('Trong tình huống đó, con chọn cách ứng phó nào?', 'In that situation, what do you choose to do?'),
        options: [
          { text: b('Im lặng giữ bí mật vì đó là người lớn quen biết', 'Stay silent because they are a known adult') },
          { text: b('Nói không, đi ra chỗ đông người và kể bố mẹ', 'Say no, move to safety and tell parents') },
          { text: b('Không kể với ai vì sợ mọi người sẽ thấy buồn', 'Tell nobody, in case people feel sad') }
        ],
        answer: 1,
        reveal: b(
          'Con luôn có quyền nói "Không", đi ngay tới nơi có nhiều người và kể với bố mẹ hoặc người lớn tin cậy, **kể tiếp tới khi được giúp**. Bí mật làm con sợ thì cần kể ra, và đó **không bao giờ là lỗi của con**. Con cũng có thể gọi **111** (miễn phí, 24/7); nguy hiểm khẩn cấp thì gọi **113**.',
          'You always have the right to say "No", move to a place with other people and tell your parents or a trusted adult, and **keep telling until you are helped**. A secret that scares you should be told, and it is **never your fault**. You can also call **111** (free, 24/7); in immediate danger call **113**.'
        )
      },
      explore: {
        widget: 's5-body-safety/trust-hand',
        intro: b(
          'Màn 1: chọn 5 người lớn đáng tin cậy cho 5 ngón tay. Màn 2: xếp 4 tình huống vào đèn Xanh, Vàng hoặc Đỏ. Mỗi lượt tính lần chọn đầu tiên.',
          'Screen 1: pick 5 trusted adults for your hand. Screen 2: sort 4 situations into Green, Yellow or Red. Your first choice counts in each round.'
        ),
        tasks: [
          { id: 'pick-trust', auto: true, text: b('Ở Màn 1, chọn đủ 5 người lớn đáng tin cậy cho bàn tay.', 'On Screen 1, pick 5 trusted adults for your hand.') },
          { id: 'sort-one', auto: true, text: b('Ở Màn 2, xếp đúng ngay lần đầu ít nhất 1 tình huống.', 'On Screen 2, get at least 1 situation right on your first choice.') },
          { id: 'sort-all', auto: true, text: b('Ở Màn 2, xếp đúng ngay lần đầu cả 4 tình huống trong một lượt.', 'On Screen 2, get all 4 situations right on your first choice in one round.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Quyền với cơ thể và cách nhận biết sớm', 'Your body rights and early warning signs'),
            items: [
              { svg: figSwimsuit.svg, alt: figSwimsuit.alt, text: b('Vùng **đồ bơi che** là riêng tư; cơ thể con thuộc về con.', 'The **swimsuit area** is private; your body belongs to you.') },
              { svg: figTraffic.svg, alt: figTraffic.alt, text: b('Ba loại chạm: **an toàn**, **khó hiểu**, **không an toàn**; thấy lạ hỏi ngay.', 'Three touches: **safe**, **confusing** and **unsafe**; if unsure, ask right away.') },
              { svg: figSecrets.svg, alt: figSecrets.alt, text: b('Không giữ **bí mật xấu** gây sợ; **không bao giờ là lỗi của con**.', 'Never keep a **bad secret** that scares you; **it is never your fault**.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: b(
              'Luật Trẻ em 2016 (Điều 25): trẻ em có quyền được bảo vệ để không bị xâm hại. Cần giúp, gọi **111** (miễn phí, 24/7). Nguy hiểm khẩn cấp, gọi **113**.',
              'Law on Children 2016 (Art. 25): children have the right to be protected from abuse. For help call **111** (free, 24/7). In immediate danger call **113**.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's5bs-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Theo quy tắc đồ bơi, khi nào người khác được khám vùng riêng tư của con?', 'Under the swimsuit rule, when may someone check your private area?'),
              options: [
                opt('Khi bác sĩ khám bệnh và có bố mẹ ở cạnh con', 'When a doctor checks you with a parent beside you', 'Đúng. Bác sĩ giải thích trước khi khám và bố mẹ ở cạnh. Nếu thấy lo hay đau, con cứ xin dừng và nói với bố mẹ.', 'Right. The doctor explains first and your parent stays with you. If you feel worried or it hurts, you may ask to stop and tell your parent.', true),
                opt('Khi một người quen dặn con không nói với ai', 'When someone you know asks you to tell nobody', 'Khám bệnh không phải chuyện bí mật. Ai dặn giấu thì con nói không, rời đi và kể ngay cho người lớn tin cậy.', 'A health check is never a secret. If anyone says to hide it, say no, leave and tell a trusted adult right away.'),
                opt('Khi người đó hứa tặng con món đồ chơi đẹp', 'When that person promises to give you a nice toy', 'Quà không đổi được quyền của con với cơ thể mình. Con luôn được nói không, rời đi và kể cho người lớn tin cậy.', 'A gift never changes your right over your own body. You can always say no, leave and tell a trusted adult.')
              ],
              explain: b('Vùng đồ bơi che là riêng tư. Bác sĩ chỉ khám khi có bố mẹ ở cạnh, có giải thích, và con được xin dừng.', 'The swimsuit area is private. A doctor checks it only with a parent there, explains why, and you may ask to stop.')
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
              prompt: b('Bố dặn giữ kín món quà tặng mẹ tới tối. Người khác dặn giấu mãi chuyện làm con sợ. Con làm gì?', 'Dad asks you to keep Mum’s gift secret until tonight. Someone else tells you to always hide something that scares you. What do you do?'),
              options: [
                opt('Giữ kín cả hai chuyện vì con đã lỡ hứa rồi', 'Keep both secret because you already promised', 'Chuyện làm con sợ thì không cần giữ lời hứa. Con kể ngay cho người lớn tin cậy; đó không bao giờ là lỗi của con.', 'You never have to keep a promise about something that scares you. Tell a trusted adult right away; it is never your fault.'),
                opt('Giữ kín chuyện quà, kể ngay chuyện làm con sợ', 'Keep the gift secret, tell about the scary thing', 'Đúng. Món quà là bí mật vui, tối nay mọi người sẽ biết. Chuyện làm con sợ thì kể cho người lớn tin cậy, kể tiếp tới khi được giúp.', 'Right. The gift is a good secret that everyone will know tonight. Tell a trusted adult about the scary thing, and keep telling until you are helped.', true),
                opt('Kể hết cả hai ngay vì bí mật nào cũng là xấu', 'Tell both right now because all secrets are bad', 'Chuyện quà làm mọi người vui và sắp được nói ra. Chỉ bí mật làm con sợ hay khó chịu mới cần kể ngay.', 'The gift makes people happy and will be shared soon. It is a secret that scares or upsets you that you must tell at once.')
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
          { svg: figHook.svg, alt: figHook.alt, text: b('Kể ngay; không bao giờ là lỗi con.', 'Tell right away; it is never your fault.') }
        ],
        links: [
          { lesson: 's3-harmful', note: b('Bài Phòng tránh chất có hại: luyện nói "Không" rõ ràng để tự bảo vệ. Bài này dùng kỹ năng đó để bảo vệ cơ thể và an toàn trên mạng.', 'Harmful substances: practise saying a firm "No". This lesson extends that skill to body and online safety.') },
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
              opt('Người quen cũng có thể làm điều không an toàn', 'Known people can also act unsafely', 'Đúng. Thực tế nhiều nguy cơ đến từ người quen; bất kể ai làm con khó chịu, con đều có quyền nói không, rời đi và kể bố mẹ.', 'Right. People you know can also act unsafely; you always have the right to say no, leave and tell.', true),
              opt('An đúng, chỉ cần tránh xa người lạ là đủ', 'An is right; just avoiding strangers is enough', 'Tránh người lạ là tốt nhưng chưa đủ: người quen cũng phải tôn trọng cơ thể con; thấy khó chịu con cứ nói không và kể bố mẹ.', 'Avoiding strangers helps, yet people you know must also respect your body; say no and tell parents if uneasy.'),
              opt('Con nên tránh nói chuyện với tất cả thầy cô và họ hàng', 'You should stop talking to all teachers and relatives', 'Không cần sợ mọi người; con chỉ cần nhớ quy tắc ranh giới và giữ danh sách 5 người đáng tin cậy để kể khi cần.', 'No need to fear everyone; just know your boundaries and your 5 trusted adults to talk to anytime.')
            ],
            explain: b('Người làm hại không chỉ là người lạ mà có thể là người quen; con luôn có quyền nói không, rời đi và kể với người đáng tin.', 'Unsafe behaviour can come from people you know too; always say no, leave and tell a trusted adult.')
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
            prompt: b('Một người quen xin chụp ảnh làm con thấy ngượng, không chắc có nên đồng ý không. Con nên làm gì?', 'Someone you know asks to take your photo and you feel awkward and unsure. What should you do?'),
            figure: figPhoto,
            options: [
              opt('Từ chối, lùi lại và hỏi ý kiến bố mẹ ngay', 'Say no, step back and check with parents', 'Đúng. Khi thấy ngượng hay lấn cấn, con có quyền từ chối, rời đi và hỏi bố mẹ. Đó không phải lỗi của con.', 'Right. When you feel awkward or unsure, you may say no, step away and ask your parents. It is not your fault.', true),
              opt('Đồng ý đại cho xong vì sợ từ chối sẽ mất lịch sự', 'Agree anyway so you do not seem impolite', 'Con không bao giờ phải làm điều khiến mình khó chịu chỉ để giữ lịch sự; hãy nói không nhẹ nhàng và hỏi bố mẹ.', 'You never have to feel uncomfortable just to be polite; say no calmly and check with parents.'),
              opt('Tự giữ kín vì sợ nếu mình hiểu nhầm thì bị mắng', 'Keep it secret in case you misunderstood it', 'Con sẽ không bị mắng vì hỏi để giữ an toàn; người lớn đáng tin luôn sẵn sàng lắng nghe con.', 'You should never be scolded for asking about safety; trusted adults will always listen.')
            ],
            explain: b('Khi thấy ngượng hay khó hiểu (đèn vàng), con có quyền từ chối, rời đi và hỏi ngay bố mẹ hoặc người lớn tin cậy.', 'When feeling awkward or unsure (yellow light), say no, step back and check with a trusted adult.')
          },
          {
            id: 's5bs-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Hôm qua có người làm Bình sợ. Bình đứng im, chưa kịp nói không, rồi lo đó là lỗi của mình. Con nói gì với Bình?', 'Yesterday someone scared Binh. Binh froze, had no time to say no, and now worries about being at fault. What do you tell Binh?'),
            options: [
              opt('Không phải lỗi của bạn; cứ kể ngay cho người tin cậy', 'It is never your fault; still tell a trusted adult', 'Đúng. Khi hoảng sợ, nhiều bạn bị đứng hình; lỗi không bao giờ ở trẻ em, Bình cứ kể ngay cho người tin cậy để được giúp.', 'Right. Freezing when scared is normal; it is never a child’s fault, and Binh can tell a trusted adult now.', true),
              opt('Qua một ngày rồi nên giờ kể ra cũng không giúp ích nữa', 'A day passed, so telling someone now no longer helps', 'Dù chuyện xảy ra hôm qua hay lâu hơn, kể ra với người lớn tin cậy vẫn luôn giúp con được bảo vệ.', 'Whether it happened yesterday or earlier, telling a trusted adult always helps keep you safe.'),
              opt('Chỉ bạn nào nói không thật to mới được người lớn giúp', 'Only kids who shout no loudly get help from adults', 'Mọi trẻ em đều có quyền được lắng nghe và bảo vệ; con cứ kể cho người lớn tin cậy hoặc gọi 111.', 'Every child deserves to be heard and protected; tell a trusted adult or call 111.')
            ],
            explain: b('Con luôn có quyền nói không và rời đi. Sợ quá nên đứng im thì cũng không bao giờ là lỗi của con. Con kể cho người lớn tin cậy, kể tiếp tới khi được giúp, hoặc gọi 111 (miễn phí, 24/7). Nguy hiểm khẩn cấp, gọi 113.', 'You always have the right to say no and leave. If you were too scared to move, it is still never your fault. Tell a trusted adult and keep telling until you are helped, or call 111 (free, 24/7). In immediate danger, call 113.')
          },
          {
            id: 's5bs-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Con kể chuyện làm con bất an cho một người lớn, nhưng lúc đó họ đang quá bận và chưa chú ý nghe. Con nên làm gì tiếp theo?', 'You tell an adult about something unsettling, but they are rushed and do not listen closely. What should you do next?'),
            options: [
              opt('Thôi không kể nữa vì nghĩ chuyện chắc không quan trọng', 'Stop telling anyone and assume it does not matter', 'Cảm giác bất an của con luôn quan trọng; hãy tìm người tin cậy khác trong bàn tay để kể cho tới khi được giúp.', 'Your safety feelings always matter; tell another trusted adult on your hand until someone helps.'),
              opt('Kể tiếp cho người đáng tin khác cho tới khi được giúp', 'Tell another trusted adult until someone helps you', 'Đúng. Danh sách 5 người đáng tin giúp con luôn có người tiếp theo để kể cho tới khi được hỗ trợ.', 'Right. Your 5 trusted adults ensure you can keep telling until you get real help.', true),
              opt('Chỉ kể cho bạn cùng tuổi rồi hai đứa tự giữ bí mật', 'Only tell a classmate and keep it between you two', 'Bạn cùng tuổi không đủ khả năng bảo vệ con; hãy cùng nhau kể cho người lớn đáng tin cậy hoặc gọi 111.', 'A classmate cannot protect you alone; go together to tell a trusted adult or call 111.')
            ],
            explain: b('Hãy kiên trì kể cho người lớn đáng tin khác trong bàn tay tin cậy cho đến khi được giúp đỡ. Nếu người làm con sợ là người thân, con kể với người khác trong bàn tay hoặc gọi 111.', 'Keep telling other trusted adults on your hand list until you receive real help. If the person scaring you is a family member, tell someone else on your hand or call 111.')
          }
        ]
      },
      apply: {
        intro: b('Con thử dùng các quy tắc vào chuyện hằng ngày và nghĩ xem ai sẽ giúp con.', 'Try the rules in everyday situations and think about who can help you.'),
        questions: [
          {
            id: 's5bs-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Khi bản thân hoặc một người bạn cần tư vấn, hỗ trợ bảo vệ an toàn trước nguy cơ bị xâm hại tại Việt Nam, con gọi miễn phí 24/7 tới tổng đài nào?', 'In Vietnam, which free 24/7 national hotline helps protect children when you or a friend face a safety risk?'),
            options: [
              opt('Gọi tổng đài 111', 'Call hotline 111', 'Đúng. Tổng đài quốc gia bảo vệ trẻ em 111 (Cục Bà mẹ và Trẻ em, Bộ Y tế) miễn phí 24/7; nếu nguy hiểm khẩn cấp gọi ngay 113.', 'Right. National Child Protection Hotline 111 operates free 24/7 across Vietnam; call 113 in an immediate emergency.', true),
              opt('Gọi tổng đài 114', 'Call hotline 114', '114 là báo cháy và cứu nạn cứu hộ; đường dây bảo vệ trẻ em miễn phí 24/7 là 111, khẩn cấp gọi 113.', '114 is for fire and rescue; call 111 free 24/7 for child protection, or 113 in immediate danger.'),
              opt('Gọi tổng đài 115', 'Call hotline 115', '115 là cấp cứu y tế; với bảo vệ trẻ em cần tư vấn hay báo tin, gọi 111 miễn phí 24/7 (nguy hiểm khẩn cấp gọi 113).', '115 is for medical emergencies; call 111 free 24/7 for child protection, or 113 in immediate danger.')
            ],
            explain: b('Ghi nhớ số 111, Tổng đài quốc gia bảo vệ trẻ em (miễn phí, 24/7); nguy hiểm khẩn cấp gọi 113. Con vẫn nói không, rời đi và kể cho người lớn tin cậy tới khi được giúp. Không bao giờ là lỗi của con.', 'Remember 111, Vietnam’s Child Protection Hotline (free, 24/7); in immediate danger call 113. Still say no, leave and tell trusted adults until you are helped. It is never your fault.')
          },
          {
            id: 's5bs-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figMessage,
            prompt: b('Nối bài Phòng tránh chất có hại: một người con chỉ quen qua trò chơi trên mạng xin ảnh riêng tư của con và bảo "chỉ là ảnh thôi". Con làm gì?', 'Connecting to Harmful Substances: someone you only know from an online game asks for a private photo and says "it is just a picture". What do you do?'),
            options: [
              opt('Gửi một tấm rồi xoá ngay cho người đó khỏi hỏi nữa', 'Send one photo and delete it so they stop asking', 'Ảnh đã gửi thì khó lấy lại, nên đừng gửi. Nếu lỡ gửi rồi, con vẫn kể ngay cho bố mẹ. Đó không bao giờ là lỗi của con.', 'A sent photo is hard to take back, so do not send one. If you already did, still tell your parents right away. It is never your fault.'),
              opt('Từ chối, không gửi ảnh, giữ tin nhắn và báo bố mẹ', 'Refuse, send no photo, keep proof and tell parents', 'Đúng. An toàn trên mạng cũng quan trọng như ngoài đời: nói không, không gửi ảnh và báo ngay bố mẹ.', 'Right. Online safety matters just as much: refuse, send nothing and tell parents right away.', true),
              opt('Im lặng chặn rồi giấu kín không cho bố mẹ biết', 'Quietly block them and hide it from your parents', 'Chặn tài khoản là tốt nhưng con vẫn nên kể ngay với bố mẹ để được hỗ trợ an toàn hoàn toàn.', 'Blocking helps, yet telling your parents right away ensures you stay fully safe.')
            ],
            explain: b('Giống việc nói không với chất có hại, trên mạng con từ chối mọi yêu cầu ảnh riêng tư và báo ngay bố mẹ.', 'Just like refusing harmful items, refuse any online private-photo request and tell parents.')
          },
          {
            id: 's5bs-a3',
            type: 'open',
            kind: 'real-world',
            prompt: b('Con hãy lập danh sách 3–5 người lớn đáng tin cậy của mình (chỉ nêu vai trò như bố, mẹ, thầy cô, không ghi tên thật hay số điện thoại) và viết 2 câu ngắn con sẽ nói khi cần nhờ họ giúp đỡ.', 'List 3–5 trusted adults by role only (e.g., mum, dad, teacher—no real names or phone numbers) and write 2 short sentences you could say when asking them for help.'),
            points: [
              b('Nêu được 3–5 vai trò người lớn đáng tin cậy trong gia đình hoặc nhà trường.', 'Names 3–5 trusted adult roles from family or school (no real names or phone numbers).'),
              b('Viết được lời nhờ giúp rõ ràng, bình tĩnh khi bản thân hoặc bạn bè thấy bất an.', 'Writes a clear, calm request for help when self or a friend feels unsafe.'),
              b('Nhớ rằng kể ra để được bảo vệ và không bao giờ là lỗi của con.', 'Remembers that speaking up keeps you safe and it is never your fault.')
            ],
            model: b(
              '5 người lớn đáng tin của con: bố, mẹ, bà ngoại, cô giáo chủ nhiệm, cô y tế trường. Nếu cần giúp con sẽ nói: "Thưa mẹ/cô, con có chuyện làm con thấy rất lo và không an toàn. Con cần mẹ/cô nghe và giúp con ngay ạ."',
              'My 5 trusted adults: mum, dad, grandmother, homeroom teacher, school nurse. If I need help I will say: "Mum/Teacher, something happened that makes me feel scared and unsafe. Please listen and help me right now."'
            ),
            explain: b('Có sẵn bàn tay tin cậy và câu mở lời, con dễ nhờ giúp hơn. Khi thấy không an toàn, con nói không, rời đi rồi kể cho người lớn tin cậy, kể tiếp tới khi được giúp. Con cũng có thể gọi 111 (miễn phí, 24/7); nguy hiểm khẩn cấp gọi 113. Không bao giờ là lỗi của con.', 'With your trusted hand and words ready, asking for help is easier. When something is not safe, say no, leave and tell a trusted adult, and keep telling until you are helped. You can also call 111 (free, 24/7); in immediate danger call 113. It is never your fault.')
          }
        ],
        mission: b(
          'Cùng bố mẹ vẽ "Bàn tay tin cậy" gồm 5 người lớn con có thể trò chuyện bất cứ lúc nào và ghi nhớ số tổng đài 111 (khẩn cấp 113).',
          'With your parents, draw a "Trusted Hand" of 5 adults you can talk to anytime and remember hotline 111 (113 for emergencies).'
        )
      },
      review: {
        cards: [
          { id: 's5bs-r1', front: b('Vùng riêng tư trên cơ thể con là phần nào?', 'Which parts of your body are private parts?'), back: b('Phần được đồ bơi che. Không ai được chạm, nhìn hay chụp. Bác sĩ chỉ khám khi có bố mẹ ở cạnh, có giải thích, và con được xin dừng.', 'The parts a swimsuit covers. No one may touch, look at or photograph them. A doctor checks only with a parent there, explains why, and you may ask to stop.') },
          { id: 's5bs-r2', front: b('Ba bước ứng phó khi thấy chạm hay tình huống không an toàn là gì?', 'What are the three steps when a touch or situation feels unsafe?'), back: b('Nói "Không" thật rõ — Đi ngay tới nơi an toàn — Kể cho người lớn đáng tin cậy, kể tiếp tới khi được giúp.', 'Say "No" clearly — Go to a safe place — Tell a trusted adult, and keep telling until you get help.') },
          { id: 's5bs-r3', front: b('Bí mật vui khác gì bí mật xấu?', 'How is a good secret different from a bad secret?'), back: b('Bí mật vui sớm được kể ra; bí mật xấu làm con sợ và bị dặn giấu bố mẹ, cần kể ngay.', 'Good secrets are shared soon; bad secrets cause fear and ask you to hide them, so tell right away.') },
          { id: 's5bs-r4', front: b('Nếu con sợ hãi chưa kịp nói không, đó có phải lỗi của con không?', 'If you felt scared and could not say no right away, is it your fault?'), back: b('Không bao giờ là lỗi của con; hãy kể ngay cho người đáng tin cậy để được bảo vệ.', 'It is never your fault; tell a trusted adult right away to stay safe.') },
          { id: 's5bs-r5', front: b('Tổng đài quốc gia bảo vệ trẻ em tại Việt Nam là số nào?', 'What is Vietnam’s national child protection hotline number?'), back: b('Số 111 — miễn phí 24/7 (Cục Bà mẹ và Trẻ em, Bộ Y tế); nguy hiểm khẩn cấp gọi 113.', 'Number 111 — free 24/7 calls and support; call 113 in an immediate emergency.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

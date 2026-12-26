/* Widget for b8-memory: (1) at which stage a memory was lost; (2) which way of studying leaves more, less or about the same.
 * Every guess comes before its result; only the first guess of a case counts. Game 2 follows the studies listed in lesson.js; its bars only compare. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:phút|ngày|từ)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }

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

  /* v: the stage that failed. 0 it never got in, 1 it got in but faded, 2 it is kept but does not come out now */
  var SLIP = [
    { id: 's1', art: 'quarrel', opts: [0, 2, 1], answer: 0, ask: q('Cô dặn mai mang màu vẽ, đúng lúc Nam đang mải cãi nhau với bạn. Chiều về, Nam ngạc nhiên: “Cô có dặn gì đâu?” Lời dặn dễ hỏng ở khâu nào nhất?', 'The teacher says to bring paints tomorrow, just while Nam is busy quarrelling. That afternoon Nam is surprised: “Nobody told us anything.” Where did it most likely slip?'), why: q('Nam đang chú ý vào cuộc cãi nhau, nên lời dặn gần như chưa lọt vào.', 'Nam was attending to the quarrel, so the reminder hardly got in at all.') },
    { id: 's2', art: 'teacher', opts: [1, 0, 2], answer: 2, ask: q('Lan gặp lại cô giáo lớp 1. Tên cô cứ ở đầu lưỡi mà không nói ra được. Bạn nhắc “chữ H”, Lan reo lên ngay: “Cô Hạnh!” Lúc trước Lan kẹt ở khâu nào?', 'Lan meets a teacher from year 1. The name is on the tip of Lan\'s tongue but will not come. A friend hints “it starts with H” and Lan cries: “Miss Hanh!” Where was Lan stuck?'), why: q('Chỉ cần một gợi ý nhỏ là tên bật ra, vậy tên vẫn còn đó, chỉ là chưa tìm thấy.', 'One small hint brings the name out, so it was still there, just not found.') },
    { id: 's3', art: 'words', opts: [2, 0, 1], answer: 2, ask: q('Đầu hè, Tú thuộc 10 từ tiếng Anh. Cả hè Tú không dùng tới. Cuối hè, có gợi ý, có cả đáp án trước mặt, Tú vẫn thấy mấy từ ấy như mới. Hỏng ở khâu nào nhiều nhất?', 'At the start of summer Tu knows 10 English words. Tu never uses them. By the end, even with hints and the answers in view, the words look new. Which stage failed most?'), why: q('Lúc đầu Tú thuộc rồi, nên từ đã lọt vào. Lâu không dùng tới, dấu của chúng phai đi nhiều.', 'Tu knew them at first, so they did get in. Left unused for long, their traces faded a lot.') },
    { id: 's4', art: 'keys', opts: [1, 0, 2], answer: 1, ask: q('Mai vừa nói điện thoại vừa bước vào nhà, tay đặt chìa khoá xuống đâu đó. Năm phút sau, Mai không hình dung nổi mình đã để ở đâu. Hỏng ở khâu nào là dễ nhất?', 'Mai walks in talking on the phone and puts the keys down somewhere. Five minutes later Mai cannot picture where. Where did it most likely slip?'), why: q('Tay đặt chìa khoá mà đầu óc ở cuộc gọi, nên chỗ để gần như không được ghi lại.', 'The hand put the keys down but the mind was on the call, so the place was hardly recorded.') },
    { id: 's5', art: 'song', opts: [0, 2, 1], answer: 1, ask: q('Bà bảo Khoa hát bài hồi mẫu giáo. Khoa chịu, không nhớ câu nào. Bà hát hai chữ đầu, thế là Khoa hát tiếp được cả bài. Lúc trước Khoa kẹt ở khâu nào?', 'Grandma asks Khoa for a nursery school song. Khoa cannot recall a line. Grandma sings the first two words, and Khoa sings the rest. Where was Khoa stuck?'), why: q('Cả bài hát vẫn còn. Hai chữ đầu là đầu dây giúp Khoa lần ra phần còn lại.', 'The whole song was still there. The first two words were a thread to pull out the rest.') },
    { id: 's6', art: 'number', opts: [1, 2, 0], answer: 0, ask: q('Bình đọc số điện thoại trên tấm biển, nhẩm mãi cho tới lúc bấm gọi xong, đúng số. Một tiếng sau, Bình không còn nhớ số nào, có người gợi ý cũng vậy. Hỏng ở khâu nào?', 'Binh reads a phone number on a sign and repeats it until the call is made, correctly. An hour later none of it is left, even with hints. Which stage failed?'), why: q('Số đã vào đầu, vì Bình bấm đúng. Nhưng nó chỉ ở tạm trong chốc lát rồi phai.', 'It did get in, as Binh dialled correctly. But it stayed only for a moment and then faded.') }
  ];
  /* v: right-hand way compared with the left. 1 more is left, 0 about the same, -1 less */
  var LEFT = [
    { id: 'm1', art: ['read', 'colour'], opts: [1, -1, 0], answer: 2, names: [q('chỉ đọc', 'just read'), q('đọc, tô màu', 'highlight')], ask: q('Hai nhóm đọc cùng một bài. Nhóm bên phải vừa đọc vừa tô màu những câu thấy quan trọng, rồi thôi. Vài hôm sau, nhóm bên phải nhớ bài thế nào so với bên trái?', 'Two groups read the same text. The group on the right also highlights the lines that seem important, and does nothing more. A few days later, how does the right side compare?'), why: q('Xem nhiều nghiên cứu, tô màu không giúp điểm cao lên một cách đều đặn. Tay bận mà trí nhớ chưa phải làm việc.', 'Across many studies, highlighting does not reliably raise scores. The hand is busy, but memory has not had to work.') },
    { id: 'm2', art: ['twice', 'gap'], opts: [1, 0, -1], answer: 0, names: [q('học liền', 'back to back'), q('cách 2 ngày', '2 days apart')], ask: q('Ai cũng học một danh sách hai lượt. Bên trái học hai lượt liền nhau. Bên phải học lượt hai sau đó 2 ngày. Một tuần sau lượt cuối, bên phải nhớ thế nào?', 'Everyone studies a list twice. On the left, both rounds come one after the other. On the right, round two comes 2 days later. A week after the last round, how does the right side compare?'), why: q('Cách ra vài ngày thì thường nhớ được nhiều hơn, dù tổng thời gian học bằng nhau.', 'With a gap of a few days people usually remember more, for the same study time.') },
    { id: 'm3', art: ['sleep', 'awake'], opts: [-1, 1, 0], answer: 0, names: [q('học rồi ngủ', 'then sleep'), q('thức trắng', 'up all night')], ask: q('Tối nay hai nhóm học cùng một bài. Bên trái học xong đi ngủ. Bên phải học xong thức trắng đêm. Vài hôm sau, bên phải nhớ bài thế nào?', 'Tonight two groups learn the same lesson. On the left, they then go to sleep. On the right, they stay up all night. A few days later, how does the right side compare?'), why: q('Mất đêm ngủ ấy, não thiếu dịp cất bài vừa học, nên thường nhớ kém hơn.', 'Without that night\'s sleep the brain misses a chance to store the lesson, so less is usually left.') },
    { id: 'm4', art: ['stop', 'quiz'], opts: [0, 1, -1], answer: 1, names: [q('thôi hỏi', 'stop asking'), q('vẫn hỏi lại', 'keep asking')], ask: q('Học từ mới, nhớ đúng một từ rồi thì sao? Bên trái không tự hỏi từ ấy nữa, chỉ xem lại. Bên phải vẫn tự hỏi thêm vài lượt. Một tuần sau, bên phải nhớ thế nào?', 'You are learning new words and get one right. On the left, that word is never asked again, only looked at. On the right, it is asked a few more times. A week later, how does the right side compare?'), why: q('Nhớ đúng một lần chưa đủ chắc. Tự hỏi thêm vài lượt giúp nhiều, còn chỉ xem thêm thì gần như không giúp gì.', 'Being right once is not enough. A few more rounds of asking help a lot, while extra looking hardly helps.') },
    { id: 'm5', art: ['listen', 'picture'], opts: [-1, 0, 1], answer: 1, names: [q('không hợp gu', 'not my style'), q('hợp gu', 'my style')], ask: q('Nhiều bạn nói: “Tớ là người học bằng hình.” Bên phải, các bạn ấy được học bằng hình, đúng ý thích. Bên trái, các bạn ấy phải học bằng cách nghe. Kết quả bên phải thường thế nào?', 'Many students say: “I am a visual learner.” On the right, such students learn from pictures, as they like. On the left, such students have to learn by listening. How does the right side usually compare?'), why: q('Có ý thích là thật. Nhưng tới nay chưa có bằng chứng rõ rằng học đúng “kiểu” thì nhớ tốt hơn.', 'Preferences are real. But so far there is no clear evidence that matching a “style” makes you remember better.') },
    { id: 'm6', art: ['read', 'chat'], opts: [0, 1, -1], answer: 2, names: [q('một việc', 'one task'), q('vừa nhắn tin', 'and texting')], ask: q('Cùng học một bài trong 30 phút. Bên trái cất điện thoại. Bên phải vừa học vừa nhắn tin liên tục. Bên phải thường nhớ bài thế nào?', 'The same lesson for 30 minutes. On the left the phone is put away. On the right students text all the time as they study. How does the right side usually compare?'), why: q('Chú ý cứ nhảy qua nhảy lại, nên phần bài lọt vào thường ít hơn.', 'Attention keeps jumping back and forth, so less of the lesson usually gets in.') }
  ];
  var GAMES = [
    { id: 'slip', task: 'b8mm-t1', name: q('Quên ở khâu nào', 'Where did it slip'), rule: q('Muốn nhớ, một điều phải lọt vào, được giữ lại, rồi gọi ra được. Con đoán khâu dễ hỏng nhất. Ngoài đời có khi nhiều khâu cùng hỏng.', 'To be remembered, a thing must get in, be kept, and then come out. Guess the stage most likely to have failed. In real life several may fail together.'), names: { '0': q('Chưa lọt vào', 'It never got in'), '1': q('Vào rồi nhưng phai', 'It got in, then faded'), '2': q('Còn đó, chưa gọi ra được', 'Still there, will not come out') }, cases: SLIP },
    { id: 'left', task: 'b8mm-t2', name: q('Lần sau nhớ ra sao', 'How much is left'), rule: q('Hai bên chỉ khác nhau một điều. Con đoán bên phải nhớ được nhiều hay ít hơn bên trái.', 'The two sides differ in one thing only. Guess whether the right side remembers more or less than the left.'), names: { '1': q('Bên phải nhiều hơn', 'More on the right'), '0': q('Gần như nhau', 'About the same'), '-1': q('Bên phải ít hơn', 'Less on the right') }, cases: LEFT }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#166534', RED = '#b91c1c', NIGHT = '#1e293b';
  function path(d, stroke, w, fill, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function child(x, y, k, shirt, mouth) { return at(x, y, k, path('M-26,44 Q-26,14 0,14 Q26,14 26,44 Z', LINE, 2, shirt) + dot(0, -6, 20, '#fcd9b6', ' stroke="' + LINE + '" stroke-width="2"') + path('M-20,-8 Q-20,-30 0,-28 Q20,-30 20,-8 Q8,-18 -20,-8 Z', INK, 1.5, '#292524') + dot(-7, -3, 2.2, INK) + dot(7, -3, 2.2, INK) + path(mouth || 'M-5,5 Q0,8 5,5', INK, 2)); }
  function openBook(x, y, k, colour) { return at(x, y, k, path('M0,-14 Q-16,-24 -36,-18 V16 Q-16,10 0,20 Q16,10 36,16 V-18 Q16,-24 0,-14 Z', LINE, 2, '#ffffff') + (colour ? path('M-28,-9 Q-16,-12 -7,-6 M28,0 Q16,-3 7,3', '#fde047', 8) + path('M-28,0 Q-16,-3 -7,3', '#f9a8d4', 8) : '') + path('M0,-14 V20 M-28,-9 Q-16,-12 -7,-6 M-28,0 Q-16,-3 -7,3 M28,-9 Q16,-12 7,-6 M28,0 Q16,-3 7,3', '#64748b', 2)); }
  function phone(x, y, k) { return at(x, y, k, box(-13, -24, 26, 48, '#334155', 5) + box(-10, -18, 20, 33, '#bae6fd', 1) + box(-7, -14, 11, 7, '#ffffff', 2) + box(-3, -3, 11, 7, '#86efac', 2)); }
  function bubble(x, y, k, inner) { return at(x, y, k, path('M-30,-22 H30 Q38,-22 38,-14 V10 Q38,18 30,18 H-8 L-20,30 V18 H-30 Q-38,18 -38,10 V-14 Q-38,-22 -30,-22 Z', LINE, 2, '#ffffff') + (inner || '')); }
  function note(x, y, k) { return at(x, y, k, path('M-8,14 V-16 L14,-20 V8', LINE, 4) + dot(-13, 14, 7, LINE) + dot(9, 9, 7, LINE)); }
  function ask(x, y, k, color) { return at(x, y, k, path('M-10,-10 Q-10,-24 2,-24 Q15,-24 14,-11 Q13,-3 2,1 V9', color || BLUE, 5) + dot(2, 20, 3.5, color || BLUE)); }
  function moon(x, y, k) { return at(x, y, k, path('M6,-20 Q-20,-14 -14,8 Q-6,26 16,16 Q-4,10 -4,-4 Q-4,-14 6,-20 Z', '#ca8a04', 1.5, '#fef08a')); }
  function lines(n) { return path(n > 1 ? 'M-24,-8 H24 M-24,4 H10' : 'M-20,-2 H20', '#64748b', 4); }
  function key(x, y, k) { return at(x, y, k, '<circle cx="-14" cy="0" r="10" fill="none" stroke="#a16207" stroke-width="6"/>' + path('M-4,0 H26 M16,0 V10 M25,0 V10', '#a16207', 6)); }
  function brush(x, y, k) { return at(x, y, k, path('M-14,18 L10,-10', '#a16207', 6) + path('M8,-14 L18,-24 L20,-10 L12,-6 Z', LINE, 1.5, '#f472b6')); }
  function t(x, y, s, f, z) { return KL.svg.t(x, y, s.vi, s.en, { size: z || 22, weight: 700, fill: f || INK }); }

  /* Scenes of game 1, drawn between y = 10 and y = 118. They show the story, never the stage. */
  var SCENE = {
    quarrel: function () { return child(60, 62, 1, '#fca5a5') + bubble(110, 34, 0.55, lines(1)) + bubble(156, 34, 0.55, lines(1)) + child(204, 62, 1, '#93c5fd', 'M-6,9 Q0,2 6,9') + bubble(300, 44, 0.95, brush(0, -2, 0.7)) + child(362, 74, 0.8, '#86efac'); },
    teacher: function () { return child(80, 62, 1, '#93c5fd') + bubble(170, 40, 1, ask(0, -2, 0.6)) + child(300, 62, 1.05, '#c4b5fd'); },
    words: function () { return openBook(74, 62, 1.1) + path('M136,62 H232 M222,52 L234,62 L222,72', '#64748b', 4) + dot(184, 32, 13, '#facc15') + child(300, 62, 1, '#93c5fd', 'M-5,7 H5') + ask(352, 48, 0.9, BLUE); },
    keys: function () { return child(90, 62, 1, '#fcd34d') + phone(128, 52, 0.7) + bubble(196, 38, 0.9, lines(2)) + key(320, 78, 1) + path('M276,96 H372', LINE, 4); },
    song: function () { return child(80, 62, 1, '#93c5fd', 'M-5,7 H5') + ask(132, 46, 0.8, BLUE) + note(212, 52, 1) + note(256, 66, 0.8) + child(330, 62, 1, '#f9a8d4'); },
    number: function () { return box(24, 26, 116, 56, '#fef08a', 6, LINE) + dot(44, 54, 5, INK) + dot(62, 54, 5, INK) + dot(80, 54, 5, INK) + dot(98, 54, 5, INK) + dot(116, 54, 5, INK) + path('M82,82 V112', LINE, 6) + child(230, 62, 1, '#86efac') + phone(310, 62, 1.2); }
  };
  var STAGE = [q('lọt vào', 'gets in'), q('giữ lại', 'is kept'), q('gọi ra', 'recalled')];
  /** Three stages under the scene. After the guess, the failed stage gets a cross and earlier ones a tick. */
  function drawSlip(c, open) {
    var v = c.opts[c.answer], s = SCENE[c.art]();
    return s + STAGE.map(function (n, i) {
      var x = 10 + i * 134, m = x + 56, bad = open && i === v;
      return box(x, 128, 112, 116, bad ? '#fee2e2' : '#ffffff', 12, bad ? RED : '#94a3b8') + (open && i < v ? path('M' + (m - 12) + ',154 l9,10 l16,-20', GREEN, 6) : bad ? '<path class="fail" data-v="' + i + '" d="M' + (m - 11) + ',143 l22,22 m0,-22 l-22,22" fill="none" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>' : dot(m, 154, 9, '#cbd5e1')) + t(m, 200, n) + (i < 2 ? path('M' + (x + 116) + ',186 H' + (x + 129) + ' M' + (x + 124) + ',180 L' + (x + 130) + ',186 L' + (x + 124) + ',192', LINE, 3) : '');
    }).join('');
  }
  function days(x, on) { return [0, 1, 2].map(function (d) { return box(x + 14 + d * 54, 48, 48, 58, '#ffffff', 5, '#94a3b8') + Array.from({ length: on[d] }, function (_, i) { return at(x + 38 + d * 54, 64 + i * 26, 0.5, box(-26, -18, 52, 36, '#2563eb', 4, LINE)); }).join(''); }).join(''); }
  /* Halves of game 2; x is the left edge of a panel 184 wide. */
  var HALF = {
    read: function (x) { return child(x + 54, 72, 1, '#93c5fd') + openBook(x + 132, 82, 0.95); },
    colour: function (x) { return child(x + 54, 72, 1, '#93c5fd') + openBook(x + 132, 82, 0.95, true) + brush(x + 144, 40, 0.8); },
    chat: function (x) { return child(x + 48, 72, 1, '#93c5fd') + openBook(x + 118, 92, 0.8) + phone(x + 156, 50, 0.9) + bubble(x + 106, 38, 0.5, lines(1)); },
    twice: function (x) { return days(x, [2, 0, 0]); },
    gap: function (x) { return days(x, [1, 0, 1]); },
    sleep: function (x) { return box(x, 10, 184, 136, NIGHT, 12) + moon(x + 150, 42, 0.8) + box(x + 20, 104, 140, 14, '#a16207', 4) + box(x + 26, 86, 36, 18, '#f8fafc', 7) + dot(x + 54, 80, 15, '#fcd9b6', ' stroke="#0f172a" stroke-width="2"') + path('M' + (x + 47) + ',82 q4,3 7,0 M' + (x + 58) + ',82 q3,3 5,0', INK, 2) + path('M' + (x + 72) + ',104 Q' + (x + 74) + ',78 ' + (x + 96) + ',82 L' + (x + 158) + ',88 V104 Z', LINE, 2, '#60a5fa'); },
    awake: function (x) { return box(x, 10, 184, 136, NIGHT, 12) + moon(x + 150, 42, 0.8) + child(x + 72, 82, 1.05, '#93c5fd', 'M-5,8 H5') + path('M' + (x + 61) + ',87 h7 M' + (x + 76) + ',87 h7', '#7c3aed', 2) + box(x + 118, 88, 36, 26, '#e2e8f0', 3) + path('M' + (x + 112) + ',118 H' + (x + 162), '#94a3b8', 5); },
    stop: function (x) { return child(x + 52, 72, 1, '#93c5fd') + box(x + 96, 48, 68, 52, '#ffffff', 6, LINE) + path('M' + (x + 108) + ',66 H' + (x + 150) + ' M' + (x + 108) + ',82 H' + (x + 138), '#64748b', 4); },
    quiz: function (x) { return child(x + 52, 72, 1, '#93c5fd') + box(x + 112, 34, 58, 46, '#dbeafe', 6, LINE) + box(x + 104, 44, 58, 46, '#dbeafe', 6, LINE) + box(x + 96, 54, 58, 52, '#ffffff', 6, LINE) + ask(x + 124, 82, 0.8, BLUE); },
    listen: function (x) { return child(x + 54, 72, 1, '#fcd34d') + path('M' + (x + 96) + ',54 q10,12 0,26 M' + (x + 108) + ',46 q17,21 0,42 M' + (x + 120) + ',38 q24,29 0,58', LINE, 4) + note(x + 156, 68, 0.8); },
    picture: function (x) { return child(x + 54, 72, 1, '#fcd34d') + box(x + 100, 40, 70, 62, '#e0f2fe', 4, LINE) + path('M' + (x + 104) + ',98 L' + (x + 124) + ',66 L' + (x + 138) + ',84 L' + (x + 148) + ',74 L' + (x + 166) + ',98 Z', '#166534', 1.5, '#4ade80') + dot(x + 154, 56, 7, '#facc15'); }
  };
  function drawLeft(c, open) {
    var v = c.opts[c.answer], w = [60, 110, 160][v + 1];
    function bar(x, n) { return '<rect class="bar" data-w="' + n + '" x="' + x + '" y="216" width="' + n + '" height="24" rx="6" fill="' + BLUE + '"/>'; }
    return box(10, 10, 184, 136, '#dbeafe', 12) + box(206, 10, 184, 136, '#fef3c7', 12) + HALF[c.art[0]](10) + HALF[c.art[1]](206) + t(102, 174, c.names[0]) + t(298, 174, c.names[1]) + (open ? bar(22, 110) + bar(218, w) : '');
  }
  function draw(c, open) { return '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' + (c.names ? drawLeft(c, open) : drawSlip(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-memory-w', '.b8mm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8mm .wk-seg{flex-wrap:wrap}.b8mm .wk-seg button{min-height:46px;min-width:48px}.b8mm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8mm'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 250, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture of the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: GAMES[st.game].names[now().opts[i]] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, SLIP: SLIP, LEFT: LEFT, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-memory/memory-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

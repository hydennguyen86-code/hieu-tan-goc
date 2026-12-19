/* Phòng thử · Toán 3 · m3-survey-sample · bài m3-data-compare · kỹ năng dc-conclude (Lô VD-4).
 * Does asking only the football team tell us which sport the whole class likes most? (Simulated survey: "Số giả sử").
 * Control: group in ['football', 'chess', 'random10', 'all30'] -> 4 combos.
 * Votes (football, badminton, swim, chess):
 *   football (6):  5, 1, 0, 0 -> football
 *   chess (6):     1, 0, 1, 4 -> chess
 *   random10 (10): 3, 3, 2, 2 -> football & badminton tied (equal case)
 *   all30 (30):    9, 8, 7, 6 -> football
 * Grade 3 rules: all vi text font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Countable vote circles (data-vote="1" data-sport="...") per luật 36.
 * Question ids xp-sv-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (Chủ đề 15: Thu thập, phân loại, ghi chép số liệu. Bảng số liệu), REPO-GOC commit 8f71218 (lessons/m3-data-compare/lesson.js); lời, số giả sử và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';

  var SPORTS = [
    { id: 'football', vi: 'Bóng đá', en: 'Football', fill: '#2563eb', light: '#dbeafe' },
    { id: 'badminton', vi: 'Cầu lông', en: 'Badminton', fill: '#15803d', light: '#dcfce7' },
    { id: 'swim', vi: 'Bơi', en: 'Swim', fill: '#0284c7', light: '#e0f2fe' },
    { id: 'chess', vi: 'Cờ vua', en: 'Chess', fill: '#c2410c', light: '#ffedd5' }
  ];

  var GROUPS = {
    football: {
      total: 6,
      votes: [5, 1, 0, 0],
      titleVi: 'Hỏi 6 bạn đội bóng (giả sử)',
      titleEn: 'Ask 6 on football team (sim.)',
      shortVi: 'Đội bóng đá (6 bạn)',
      shortEn: 'Football team (6)'
    },
    chess: {
      total: 6,
      votes: [1, 0, 1, 4],
      titleVi: 'Hỏi 6 bạn CLB cờ vua (giả sử)',
      titleEn: 'Ask 6 in chess club (sim.)',
      shortVi: 'CLB cờ vua (6 bạn)',
      shortEn: 'Chess club (6)'
    },
    random10: {
      total: 10,
      votes: [3, 3, 2, 2],
      titleVi: 'Hỏi 10 bạn bốc thăm (giả sử)',
      titleEn: 'Ask 10 picked at random (sim.)',
      shortVi: '10 bạn bốc thăm',
      shortEn: '10 random students'
    },
    all30: {
      total: 30,
      votes: [9, 8, 7, 6],
      titleVi: 'Hỏi cả lớp 30 bạn (giả sử)',
      titleEn: 'Ask all 30 in class (sim.)',
      shortVi: 'Cả lớp (30 bạn)',
      shortEn: 'Whole class (30)'
    }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function topSports(votes) {
    var mx = Math.max.apply(null, votes);
    var tops = [];
    for (var i = 0; i < votes.length; i++) {
      if (votes[i] === mx) tops.push(SPORTS[i]);
    }
    return { max: mx, tops: tops };
  }

  function drawChart(groupId) {
    var g = GROUPS[groupId];
    var top = topSports(g.votes);
    var s = '<rect width="400" height="360" rx="14" fill="#f8fafc"/>';

    // Header
    s += T(200, 28, g.titleVi, g.titleEn, { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // 4 horizontal rows of countable vote circles (y=80, 142, 204, 266)
    var y0 = 84, rowStep = 62;
    for (var i = 0; i < SPORTS.length; i++) {
      var sp = SPORTS[i];
      var cnt = g.votes[i];
      var ry = y0 + i * rowStep;
      var isTop = (cnt === top.max);

      // Subtle row backdrop
      s += '<rect x="12" y="' + (ry - 14) + '" width="376" height="54" rx="10" fill="' + (isTop ? sp.light : '#ffffff') + '" stroke="' + (isTop ? sp.fill : '#e2e8f0') + '" stroke-width="' + (isTop ? '2' : '1.4') + '"/>';

      // Sport label on left (vi + en)
      s += T(22, ry + 10, sp.vi, sp.en, { size: 22, weight: 700, fill: isTop ? sp.fill : INK, anchor: 'start' });

      // Countable circles for each vote (up to 9: cx = 148 + k * 23, ends at 332)
      s += '<g data-row="' + sp.id + '" data-count="' + cnt + '">';
      for (var k = 0; k < cnt; k++) {
        var cx = 148 + k * 23;
        s += '<circle data-vote="1" data-sport="' + sp.id + '" cx="' + cx + '" cy="' + (ry + 13) + '" r="8.5" fill="' + sp.fill + '"/>';
      }
      s += '</g>';

      // Count label on right
      s += '<text x="368" y="' + (ry + 21) + '" font-size="22" font-weight="800" fill="' + (isTop ? sp.fill : MUTED) + '" text-anchor="middle">' + cnt + '</text>';
    }

    // Footer summary
    var footVi = top.tops.length > 1
      ? ('Đứng đầu: ' + top.tops[0].vi + ', ' + top.tops[1].vi + ' (' + top.max + ')')
      : ('Nhiều nhất: ' + top.tops[0].vi + ' (' + top.max + ' / ' + g.total + ' bạn)');
    var footEn = top.tops.length > 1
      ? ('Tied top: ' + top.tops[0].en + ', ' + top.tops[1].en + ' (' + top.max + ')')
      : ('Top: ' + top.tops[0].en + ' (' + top.max + ' of ' + g.total + ')');
    s += T(200, 326, footVi, footEn, { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    return svg(400, 360, s);
  }

  KL.labs.define({
    id: 'm3-survey-sample',
    lesson: 'm3-data-compare',
    skill: 'dc-conclude',
    minutes: [1, 3, 2],
    use: B('Đổi nhóm bạn được hỏi (đội bóng, CLB cờ vua, 10 bạn bốc thăm, cả lớp 30 bạn) để thấy hỏi một nhóm cùng sở thích làm kết quả lệch hẳn so với cả lớp.',
      'Switch which group is surveyed (football team, chess club, 10 random students, all 30) to see how asking one interest group skews results compared with the whole class.'),
    hero: {
      tag: B('Hỏi ai để biết ý cả lớp?', 'Who should you ask?'),
      question: B('Hỏi các bạn trong đội bóng, có biết được cả lớp thích môn thể thao nào nhất không?',
        'If you ask only the football team, can you tell which sport the whole class likes most?'),
      lead: B('Đổi nhóm được hỏi để xem số phiếu của bốn môn thể thao thay đổi ra sao.',
        'Switch the surveyed group to see how the votes for all four sports change.')
    },
    base: {
      text: B('Lớp 3A có 30 bạn (số giả sử), mỗi bạn chọn một môn thể thao thích nhất. Nam chỉ hỏi 6 bạn trong đội bóng đá của lớp: 5 bạn chọn bóng đá, 1 bạn chọn cầu lông. Nam kết luận: "Cả lớp thích bóng đá nhất, gần như ai cũng chọn bóng đá."',
        'Class 3A has 30 students (simulated), each picking one favorite sport. Nam asks only 6 students on the class football team: 5 pick football and 1 picks badminton. Nam concludes: "The whole class likes football most—almost everyone picked it."'),
      draw: function () { return drawChart('football'); },
      alt: B('Biểu đồ phiếu giả sử khi hỏi 6 bạn đội bóng đá: bóng đá 5 phiếu, cầu lông 1 phiếu, bơi 0, cờ vua 0.',
        'Simulated vote chart for asking 6 football team members: football 5, badminton 1, swim 0, chess 0.')
    },
    predict: {
      question: B('Kết luận của Nam ("Cả lớp thích bóng đá nhất, gần như ai cũng chọn bóng đá") thế nào?',
        'What do you think of Nam’s conclusion ("Almost everyone in the class picked football")?'),
      options: [
        B('Chưa đủ căn cứ, vì Nam chỉ hỏi các bạn trong đội bóng', 'Not enough evidence, because Nam only asked the football team'),
        B('Đúng, vì đa số các bạn Nam hỏi đều chọn bóng đá', 'Right, because most students Nam asked picked football'),
        B('Sai, vì cả lớp thật ra thích môn cầu lông nhiều nhất', 'Wrong, because the whole class actually likes badminton most')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi nhóm bạn được hỏi trong lớp 3A', 'Change which group is asked in Class 3A'),
      keep: B('Giữ nguyên cùng lớp 3A (30 bạn) và bốn môn thể thao theo cùng thứ tự (số phiếu giả sử).',
        'Keep the same Class 3A (30 students) and the same four sports in order (simulated votes).'),
      controls: [
        {
          id: 'group', kind: 'choice',
          label: B('Nhóm được hỏi', 'Group surveyed'),
          values: ['football', 'chess', 'random10', 'all30'], start: 'football',
          text: function (id) { return B(GROUPS[id].shortVi, GROUPS[id].shortEn); },
          spec: {
            change: B('nhóm học sinh được hỏi ý kiến trong lớp 3A', 'which group of students in Class 3A is surveyed'),
            unit: B('nhóm khảo sát', 'survey group'),
            range: B('đội bóng (6), CLB cờ vua (6), 10 bạn bốc thăm hoặc cả lớp (30)', 'football team (6), chess club (6), 10 random, or whole class (30)'),
            keep: B('cùng lớp 3A gồm 30 bạn và bốn môn thể thao (số liệu giả sử)', 'the same 30-student class and four sports (simulated data)'),
            rule: B('hỏi nhóm cùng sở thích làm môn của nhóm đó chiếm áp đảo; bốc thăm từ cả lớp cho bức tranh gần cả lớp hơn, còn hỏi cả lớp cho kết quả đúng của lớp đó', 'asking one interest group skews votes toward that group; random sampling reflects the class better, and asking all 30 gives the exact class result')
          }
        }
      ],
      draw: function (v) { return drawChart(v.group); },
      alt: function (v) {
        var g = GROUPS[v.group];
        return B(g.titleVi + ': bóng đá ' + g.votes[0] + ', cầu lông ' + g.votes[1] + ', bơi ' + g.votes[2] + ', cờ vua ' + g.votes[3] + '.',
          g.titleEn + ': football ' + g.votes[0] + ', badminton ' + g.votes[1] + ', swim ' + g.votes[2] + ', chess ' + g.votes[3] + '.');
      },
      readout: function (v) {
        var g = GROUPS[v.group];
        var line1 = B(g.shortVi + ': bóng đá ' + g.votes[0] + ', cầu lông ' + g.votes[1] + ', bơi ' + g.votes[2] + ', cờ vua ' + g.votes[3] + ' (số giả sử).',
          g.shortEn + ': football ' + g.votes[0] + ', badminton ' + g.votes[1] + ', swim ' + g.votes[2] + ', chess ' + g.votes[3] + ' (simulated).');
        var line2;
        if (v.group === 'football') {
          line2 = B('Nhiều nhất: bóng đá (5 trên 6 bạn). Nhóm này vốn thích bóng đá nên không phản ánh đúng cả lớp.',
            'Most votes: football (5 of 6). This group already plays football, so it skews the class picture.');
        } else if (v.group === 'chess') {
          line2 = B('Nhiều nhất: cờ vua (4 trên 6 bạn). Đổi sang nhóm cùng sở thích khác là kết quả đổi ngược ngay.',
            'Most votes: chess (4 of 6). Asking a different club flips the top sport right away.');
        } else if (v.group === 'random10') {
          line2 = B('Hai môn bằng nhau (bóng đá 3, cầu lông 3). Bốc thăm 10 bạn cho thấy cả 4 môn đều có người thích, gần với cả lớp hơn.',
            'Two sports tie (football 3, badminton 3). A random sample of 10 shows all 4 sports have fans, closer to the whole class.');
        } else {
          line2 = B('Nhiều nhất: bóng đá (9 trên 30 bạn). Bóng đá đứng đầu nhưng 21 bạn chọn môn khác, nên nói "gần như ai cũng chọn bóng đá" là sai.',
            'Most votes: football (9 of 30). Football leads, yet 21 students picked other sports, so "almost everyone" is false.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Muốn biết ý cả lớp, hãy hỏi nhóm đại diện cho cả lớp', 'To know what the whole class likes, survey a group that represents the whole class'),
      lines: [
        B('Khi hỏi đội bóng (5 trên 6 chọn bóng đá) hay CLB cờ vua (4 trên 6 chọn cờ vua), kết quả nghiêng hẳn về môn của nhóm đó.',
          'Asking the football team (5 of 6) or chess club (4 of 6) strongly skews the result toward that club’s sport.'),
        B('Cả lớp 30 bạn vẫn có bóng đá nhiều nhất nhưng mới là 9 trên 30 bạn (21 bạn chọn môn khác), nên câu "gần như ai cũng chọn bóng đá" của Nam là sai.',
          'Across all 30 students, football still leads with 9 votes, but 21 students chose other sports—so Nam’s claim that "almost everyone" picked football is wrong.'),
        B('Muốn biết cả lớp thích gì, cần hỏi những bạn đại diện cho cả lớp (như bốc thăm từ cả lớp), không chỉ hỏi một nhóm cùng sở thích. Hỏi cả lớp thì chắc chắn biết đúng cho lớp đó.',
          'To learn the class’s favorite, ask students who represent the whole class (such as drawing names at random), not one club. Asking everyone in the class gives the exact answer for that class.')
      ],
      limit: B('Hỏi ít bạn bốc thăm có thể vẫn lệch một chút (10 bạn bốc thăm cho bóng đá và cầu lông bằng nhau 3 phiếu, trong khi cả lớp bóng đá hơn 1 phiếu); hỏi càng nhiều bạn bốc thăm thì kết quả càng gần cả lớp.',
        'A small random sample can still differ slightly (10 random students gave a 3–3 tie while the whole class had football ahead by 1); asking more random students gets closer to the whole class.')
    },
    transfer: [
      {
        id: 'xp-sv-count',
        question: B('Cả lớp 3A có 30 bạn (số giả sử), trong đó 9 bạn chọn bóng đá. Số bạn không chọn bóng đá là bao nhiêu?',
          'Class 3A has 30 students (simulated), and 9 chose football. How many students did not choose football?'),
        options: [
          { text: B('21 bạn', '21 students') },
          { text: B('9 bạn', '9 students'),
            hint: B('9 là số bạn chọn bóng đá. Đề hỏi số bạn không chọn bóng đá trong cả lớp.',
              '9 is the number who chose football. The question asks how many did not choose football.') },
          { text: B('39 bạn', '39 students'),
            hint: B('Con đã cộng thêm thay vì trừ đi. Số bạn không chọn bóng đá phải ít hơn tổng số bạn của cả lớp.',
              'You added instead of subtracting. The number who did not pick football must be less than the class total.') },
          { text: B('25 bạn', '25 students'),
            hint: B('Con hãy lấy tổng số bạn của cả lớp trừ đi số bạn chọn bóng đá và kiểm tra lại phép trừ có nhớ.',
              'Subtract the football voters from the class total and double-check your borrowing.') }
        ],
        correct: 0,
        proof: B('Lớp có 30 bạn, trong đó 9 bạn chọn bóng đá, nên số bạn không chọn bóng đá là 30 − 9 = 21 bạn.',
          'There are 30 students and 9 chose football, so 30 − 9 = 21 students did not choose football.')
      },
      {
        id: 'xp-sv-error',
        question: B('Lan chỉ hỏi 6 bạn trong câu lạc bộ cờ vua, thấy 4 bạn chọn cờ vua, rồi viết: "Cả lớp thích cờ vua nhất." Nhận xét nào đúng?',
          'Lan asks only 6 students in the chess club, sees 4 choose chess, and writes: "The whole class likes chess most." Which statement is right?'),
        options: [
          { text: B('Lan sai vì chỉ hỏi các bạn vốn thích cờ vua, không đại diện cả lớp', 'Lan is wrong because asking only chess club members does not represent the class') },
          { text: B('Lan đúng vì trong 6 bạn được hỏi có quá nửa chọn môn cờ vua', 'Lan is right because more than half of the 6 students asked chose chess'),
            hint: B('Đa số trong 6 bạn đó chọn cờ vua, nhưng 6 bạn ấy thuộc nhóm nào trong lớp?',
              'Most of those 6 chose chess, but which group in the class do those 6 belong to?') },
          { text: B('Lan sai vì 4 phiếu là số nhỏ nên không thể là môn nhiều nhất', 'Lan is wrong because 4 votes is too small to ever be the top choice'),
            hint: B('Trong 6 bạn thì 4 bạn là nhiều nhất rồi. Vấn đề của Lan nằm ở cách chọn người để hỏi hay ở con số 4?',
              'Among 6 students, 4 is indeed the most. Is Lan’s mistake the number 4 or who she asked?') },
          { text: B('Lan đúng vì câu lạc bộ cờ vua cũng là học sinh của lớp 3A', 'Lan is right because the chess club members are also in Class 3A'),
            hint: B('Các bạn CLB cờ vua đúng là ở lớp 3A, nhưng sở thích của riêng nhóm đó có giống cả lớp không? Con thử so hai nhóm trên mô hình.',
              'They are in Class 3A, but do their favorites match the whole class? Compare the groups on the model.') }
        ],
        correct: 0,
        proof: B('Các bạn trong câu lạc bộ cờ vua vốn đã thích cờ vua nên 6 bạn này không đại diện cho sở thích của cả lớp 30 bạn.',
          'Chess club members already like chess, so those 6 students do not represent the preferences of all 30 classmates.')
      },
      {
        id: 'xp-sv-design',
        question: B('Muốn biết cả trường thích món ăn sáng nào nhất, cách hỏi nào đáng tin nhất?',
          'To find out which breakfast food the whole school likes most, which survey method is most reliable?'),
        options: [
          { text: B('Bốc thăm hỏi vài bạn ở mỗi lớp của cả trường', 'Draw several students at random from every class in the school') },
          { text: B('Hỏi 10 bạn đang đứng xếp hàng mua bánh mì', 'Ask 10 students standing in line to buy bread'),
            hint: B('Các bạn đang xếp hàng mua bánh mì thường đã thích món gì? Nhóm đó có đại diện cho cả trường không?',
              'What food do students already in the bread line probably like? Does that represent the whole school?') },
          { text: B('Chỉ hỏi các bạn ngồi trong lớp mình', 'Ask only the students in your own class'),
            hint: B('Sở thích của một lớp có chắc giống các khối lớp khác trong cả trường không?',
              'Do the preferences of one class necessarily match every grade in the school?') },
          { text: B('Hỏi 3 bạn thân chơi cùng mình mỗi ngày', 'Ask 3 close friends who play with you every day'),
            hint: B('3 bạn thân vừa quá ít vừa hay có sở thích giống nhau. Muốn biết ý cả trường thì nên hỏi rộng ra thế nào?',
              '3 close friends are too few and often share tastes. How should you sample the whole school instead?') }
        ],
        correct: 0,
        proof: B('Bốc thăm vài bạn ở mỗi lớp giúp mọi khối lớp đều có mặt và tránh nghiêng về một nhóm cùng sở thích.',
          'Sampling several random students from every class includes all grades and avoids leaning toward one group.')
      }
    ],
    done: B('Muốn biết cả lớp thích gì, cần hỏi những bạn đại diện cho cả lớp (như bốc thăm) thay vì chỉ hỏi một nhóm cùng sở thích; hỏi càng nhiều bạn bốc thăm thì càng gần kết quả cả lớp, còn hỏi cả lớp thì chắc chắn biết đúng cho lớp đó.',
      'To know what a class likes, survey students who represent the whole class (such as random sampling) rather than one club; larger random samples get closer to the whole class, and asking everyone gives the exact answer for that class.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
